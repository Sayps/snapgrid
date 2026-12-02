// Download helpers for SnapGrid: blob utilities and a small dependency-free
// PDF writer. The PDF embeds the strip as a JPEG (DCTDecode) on an A4 page.

const PDF_PAGE_WIDTH = 595.28;
const PDF_PAGE_HEIGHT = 841.89;

function formatNumber(value) {
  return (Math.round(value * 100) / 100).toString();
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function buildPdfFromJpegBytes(jpegBytes, imageWidth, imageHeight, options = {}) {
  if (!jpegBytes || !jpegBytes.length) throw new Error('Missing image data for the PDF.');
  const width = Math.round(Number(imageWidth) || 0);
  const height = Math.round(Number(imageHeight) || 0);
  if (!width || !height) throw new Error('Missing image size for the PDF.');

  const pageWidth = options.pageWidth || PDF_PAGE_WIDTH;
  const pageHeight = options.pageHeight || PDF_PAGE_HEIGHT;
  const margin = options.margin === undefined ? 36 : options.margin;
  const scale = Math.min(
    (pageWidth - margin * 2) / width,
    (pageHeight - margin * 2) / height
  );
  const drawWidth = width * scale;
  const drawHeight = height * scale;
  const offsetX = (pageWidth - drawWidth) / 2;
  const offsetY = (pageHeight - drawHeight) / 2;

  const encoder = new TextEncoder();
  const parts = [];
  let byteLength = 0;
  const pushBytes = (bytes) => {
    parts.push(bytes);
    byteLength += bytes.length;
  };
  const pushText = (text) => pushBytes(encoder.encode(text));

  // Header: %PDF-1.4 plus a binary marker (ensures PDF-safe transfer).
  pushText('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  const offsets = new Array(6).fill(0);
  const startObject = (number) => {
    offsets[number] = byteLength;
    pushText(`${number} 0 obj\n`);
  };
  const endObject = () => pushText('endobj\n');

  // 1: catalog
  startObject(1);
  pushText('<< /Type /Catalog /Pages 2 0 R >>\n');
  endObject();

  // 2: page tree
  startObject(2);
  pushText('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\n');
  endObject();

  // 3: page
  startObject(3);
  pushText(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${formatNumber(pageWidth)} ${formatNumber(pageHeight)}]` +
    ' /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\n'
  );
  endObject();

  // 4: image XObject (binary JPEG stream, length = raw byte count)
  startObject(4);
  pushText(
    `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height}` +
    ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode' +
    ` /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushText('\nendstream\n');
  endObject();

  // 5: content stream (draws the image once)
  const content =
    `q\n${formatNumber(drawWidth)} 0 0 ${formatNumber(drawHeight)} ` +
    `${formatNumber(offsetX)} ${formatNumber(offsetY)} cm\n/Im0 Do\nQ`;
  const contentBytes = encoder.encode(content);
  startObject(5);
  pushText(`<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushText('\nendstream\n');
  endObject();

  // Cross-reference table with byte-accurate offsets.
  const xrefOffset = byteLength;
  pushText('xref\n0 6\n0000000000 65535 f \n');
  for (let i = 1; i <= 5; i++) {
    pushText(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushText(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  const output = new Uint8Array(byteLength);
  let position = 0;
  for (const part of parts) {
    output.set(part, position);
    position += part.length;
  }
  return output;
}

export function buildPdfFromCanvas(canvas, options = {}) {
  if (!canvas) throw new Error('Missing canvas for the PDF.');
  const dataURL = canvas.toDataURL('image/jpeg', 0.92);
  return buildPdfFromDataUrl(dataURL, canvas.width, canvas.height, options);
}

export function buildPdfFromDataUrl(dataURL, imageWidth, imageHeight, options = {}) {
  const match = /^data:image\/jpeg;base64,([A-Za-z0-9+/=\s]+)$/i.exec(dataURL || '');
  if (!match) throw new Error('Could not encode the strip for PDF export.');
  return buildPdfFromJpegBytes(base64ToBytes(match[1].replace(/\s+/g, '')), imageWidth, imageHeight, options);
}

export function canvasToBlob(canvas, type = 'image/png', quality) {
  return new Promise((resolve, reject) => {
    if (!canvas) {
      reject(new Error('Missing canvas for the download.'));
      return;
    }
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Could not create the image file.'))),
      type,
      quality
    );
  });
}

export function dataURLToBlob(dataURL) {
  const match = /^data:([^;,]+)?(;base64)?,(.*)$/i.exec(String(dataURL || ''));
  if (!match) throw new Error('Invalid image data.');
  const mime = match[1] || 'application/octet-stream';
  const payload = match[3] || '';
  const bytes = match[2] ? base64ToBytes(payload) : new TextEncoder().encode(decodeURIComponent(payload));
  return new Blob([bytes], { type: mime });
}

export function blobToDataURL(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error || new Error('Could not read the image file.'));
    reader.readAsDataURL(blob);
  });
}

export function triggerDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

export function downloadDataURL(dataURL, fileName) {
  triggerDownload(dataURLToBlob(dataURL), fileName);
}

if (typeof window !== 'undefined') {
  window.SnapGridExport = {
    buildPdfFromJpegBytes,
    buildPdfFromCanvas,
    buildPdfFromDataUrl,
    canvasToBlob,
    dataURLToBlob,
    blobToDataURL,
    triggerDownload,
    downloadDataURL
  };
}
