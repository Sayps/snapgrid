// Shared account + gallery storage for SnapGrid.
// Plain ES module so the account page and the photobooth page use exactly
// the same auth and IndexedDB code. Accounts are device-local: the registry
// lives in localStorage and photostrips live in IndexedDB in this browser.

const DB_NAME = 'SnapGridDB';
const DB_VERSION = 3;
const STRIPS_STORE = 'strips';
const PREFERENCES_STORE = 'preferences';
const USERS_KEY = 'snapgrid_users_v1';
const SESSION_KEY = 'snapgrid_session_v1';
const PBKDF2_ITERATIONS = 120000;
const USERNAME_PATTERN = /^[a-z0-9._-]{3,20}$/;

let dbPromise = null;

function makeError(message, code) {
  const error = new Error(message);
  if (code) error.code = code;
  return error;
}

function openDatabase() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(makeError('This browser cannot store photos locally.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error || makeError('Could not open local storage.'));
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STRIPS_STORE)) {
        const store = database.createObjectStore(STRIPS_STORE, { keyPath: 'id', autoIncrement: true });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('owner', 'owner', { unique: false });
      } else {
        const store = request.transaction.objectStore(STRIPS_STORE);
        if (!store.indexNames.contains('owner')) {
          store.createIndex('owner', 'owner', { unique: false });
        }
      }
      if (!database.objectStoreNames.contains(PREFERENCES_STORE)) {
        database.createObjectStore(PREFERENCES_STORE, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
  });
  return dbPromise;
}

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function setSession(usernameKey) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      username: usernameKey,
      signedInAt: new Date().toISOString()
    }));
  } catch {
    throw makeError('Could not start a session in this browser.');
  }
}

function normalizeUsername(username) {
  return String(username || '').trim().toLowerCase();
}

function randomHex(byteCount) {
  const bytes = new Uint8Array(byteCount);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  }
  return bytes;
}

function bytesToHex(bytes) {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function derivePasswordHash(password, saltHex, iterations) {
  if (!globalThis.crypto || !globalThis.crypto.subtle) {
    throw makeError('Secure context required. Open SnapGrid over https:// or localhost to sign in.');
  }
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: hexToBytes(saltHex), iterations, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return bytesToHex(bits);
}

export async function register(username, password) {
  const displayName = String(username || '').trim();
  const key = normalizeUsername(displayName);
  if (!USERNAME_PATTERN.test(key)) {
    throw makeError('Usernames must be 3-20 characters: letters, numbers, dot, dash or underscore.');
  }
  if (typeof password !== 'string' || password.length < 6) {
    throw makeError('Passwords need at least 6 characters.');
  }
  const users = readUsers();
  if (users[key]) {
    throw makeError('That username is already taken on this device.');
  }
  const salt = randomHex(16);
  const hash = await derivePasswordHash(password, salt, PBKDF2_ITERATIONS);
  users[key] = {
    username: displayName,
    salt,
    hash,
    iterations: PBKDF2_ITERATIONS,
    createdAt: new Date().toISOString()
  };
  writeUsers(users);
  setSession(key);
  return displayName;
}

export async function login(username, password) {
  const key = normalizeUsername(username);
  const user = readUsers()[key];
  const failure = makeError('Incorrect username or password.');
  if (!user) throw failure;
  if (typeof password !== 'string' || !password) throw failure;
  const hash = await derivePasswordHash(password, user.salt, user.iterations || PBKDF2_ITERATIONS);
  if (hash !== user.hash) throw failure;
  setSession(key);
  return user.username;
}

export function logout() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Nothing stored, nothing to clear.
  }
}

export function currentUser() {
  const session = readSession();
  if (!session || !session.username) return null;
  const user = readUsers()[session.username];
  return user ? user.username : null;
}

export async function saveStrip(dataURL, fileName) {
  const owner = normalizeUsername(currentUser());
  if (!owner) throw makeError('Sign in to save your photos.', 'SIGN_IN_REQUIRED');
  if (typeof dataURL !== 'string' || !dataURL.startsWith('data:image/')) {
    throw makeError('Only image strips can be saved.');
  }
  const database = await openDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction([STRIPS_STORE], 'readwrite');
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || makeError('Could not save the strip.'));
    transaction.objectStore(STRIPS_STORE).add({
      owner,
      dataURL,
      createdAt: new Date().toISOString(),
      fileName: fileName || `photostrip-${new Date().toISOString().slice(0, 10)}.png`
    });
  });
}

export async function listStrips() {
  const owner = normalizeUsername(currentUser());
  if (!owner) return [];
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STRIPS_STORE], 'readonly');
    const store = transaction.objectStore(STRIPS_STORE);
    const request = store.indexNames.contains('owner')
      ? store.index('owner').getAll(owner)
      : store.getAll();
    request.onsuccess = () => {
      const rows = (request.result || [])
        .filter((row) => normalizeUsername(row.owner) === owner)
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      resolve(rows);
    };
    request.onerror = () => reject(request.error || makeError('Could not load saved strips.'));
  });
}

export async function deleteStrip(id) {
  const owner = normalizeUsername(currentUser());
  if (!owner) throw makeError('Sign in first.');
  const database = await openDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction([STRIPS_STORE], 'readwrite');
    const store = transaction.objectStore(STRIPS_STORE);
    const lookup = store.get(id);
    let denied = false;
    lookup.onsuccess = () => {
      const row = lookup.result;
      if (!row || normalizeUsername(row.owner) !== owner) {
        denied = true;
        reject(makeError('That strip was not found.'));
        return;
      }
      store.delete(id);
    };
    transaction.oncomplete = () => {
      if (!denied) resolve();
    };
    transaction.onerror = () => reject(transaction.error || makeError('Could not delete the strip.'));
  });
}

export async function savePreference(key, value) {
  const database = await openDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction([PREFERENCES_STORE], 'readwrite');
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || makeError('Could not save the preference.'));
    transaction.objectStore(PREFERENCES_STORE).put({
      key,
      value,
      updatedAt: new Date().toISOString()
    });
  });
}

export async function getPreference(key) {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([PREFERENCES_STORE], 'readonly');
    const request = transaction.objectStore(PREFERENCES_STORE).get(key);
    request.onsuccess = () => resolve(request.result ? request.result.value : undefined);
    request.onerror = () => reject(request.error || makeError('Could not read the preference.'));
  });
}

export async function exportAccountData() {
  const user = currentUser();
  if (!user) throw makeError('Sign in before exporting.');
  const strips = await listStrips();
  const database = await openDatabase();
  const preferences = await new Promise((resolve, reject) => {
    const transaction = database.transaction([PREFERENCES_STORE], 'readonly');
    const request = transaction.objectStore(PREFERENCES_STORE).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
  return {
    app: 'SnapGrid',
    version: 2,
    exportedAt: new Date().toISOString(),
    user,
    strips: strips.map(({ id, owner, ...rest }) => rest),
    preferences
  };
}

export async function importAccountData(data) {
  const user = currentUser();
  if (!user) throw makeError('Sign in before importing.');
  if (!data || typeof data !== 'object' || !Array.isArray(data.strips)) {
    throw makeError('That file is not a SnapGrid account export.');
  }
  const owner = normalizeUsername(user);
  const stripRows = data.strips.filter((row) => row && typeof row.dataURL === 'string');
  const prefRows = Array.isArray(data.preferences) ? data.preferences.filter((row) => row && row.key) : [];
  if (!stripRows.length) {
    throw makeError('That file does not contain any photostrips.');
  }
  const database = await openDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction([STRIPS_STORE, PREFERENCES_STORE], 'readwrite');
    const strips = transaction.objectStore(STRIPS_STORE);
    for (const row of stripRows) {
      strips.add({
        owner,
        dataURL: row.dataURL,
        createdAt: row.createdAt || new Date().toISOString(),
        fileName: row.fileName || `photostrip-${new Date().toISOString().slice(0, 10)}.png`
      });
    }
    const preferences = transaction.objectStore(PREFERENCES_STORE);
    for (const row of prefRows) {
      preferences.put(row);
    }
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || makeError('Could not import that account file.'));
  });
  return stripRows.length;
}

const api = {
  account: { register, login, logout, currentUser },
  strips: { save: saveStrip, list: listStrips, remove: deleteStrip },
  preferences: { save: savePreference, get: getPreference },
  exportAccountData,
  importAccountData
};

if (typeof window !== 'undefined') {
  window.SnapGrid = api;
  // Legacy aliases other page scripts may reference.
  window.savePhotostripToAccount = (dataURL) => saveStrip(dataURL);
  window.saveLayoutPreference = savePreference;
  window.getLayoutPreference = getPreference;
}

export default api;
