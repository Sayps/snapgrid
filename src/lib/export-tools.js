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

// Lightweight GIF encoder - no external dependencies
// Implements LZW compression and GIF89a spec for animated GIFs
class GifEncoder {
  constructor(width, height, frames = [], delay = 100) {
    this.width = width;
    this.height = height;
    this.frames = frames;
    this.delay = delay;
    this.bits = 8;
  }

  encode() {
    const LZW_MAX_BITS = 12;
    const clearCode = 256;
    const eoiCode = 257;

    const LZW = (pixels) => {
      const result = [];
      let codeBuffer = 0;
      let bitsInBuffer = 0;
      const flush = () => {
        while (bitsInBuffer >= 8) {
          result.push(codeBuffer & 0xff);
          codeBuffer >>= 8;
          bitsInBuffer -= 8;
        }
      };
      const addCode = (code) => {
        for (let i = 0; i < this.bits; i++) {
          codeBuffer |= (code & 1) << bitsInBuffer;
          code >>= 1;
          bitsInBuffer++;
          if (bitsInBuffer >= 8) flush();
        }
      };

      const table = new Map();
      for (let i = 0; i < 256; i++) table.set(i, i);
      let code = eoiCode + 1;
      let pending = null;

      for (const pixel of pixels) {
        const k = pixel;
        const entry = pending !== null ? pending : k;
        if (pending === null) {
          if (pending === null) {
            code = k;
            let next = pixels.shift();
            pending = [k, next];
          } else {
            pending = k;
          }
        } else {
          const key = pending.join(',');
          const combined = [...pending, k];
          const combinedKey = combined.join(',');
          if (table.has(combinedKey)) {
            pending = combined;
          } else {
            addCode(table.get(key) || entry);
            table.set(combinedKey, code++);
            if (code >= (1 << LZW_MAX_BITS)) {
              addCode(clearCode);
              for (let i = 0; i < 256; i++) table.set(String.fromCharCode(i), i);
              code = eoiCode + 1;
            }
            pending = k;
          }
        }
      }
      if (pending !== null) addCode(table.get(pending.join(',')) || pending);
      addCode(eoiCode);
      flush();
      if (bitsInBuffer > 0) result.push(codeBuffer);
      return result;
    };

    return { pixels: this.convertToIndexed(), colorTable: this.buildColorTable() };
  }

  buildColorTable() {
    const palette = new Map();
    if (this.frames.length === 0) return new Uint8Array(768);
    const firstFrame = this.frames[0];
    const dataUrl = firstFrame.toDataURL();
    const match = dataUrl.match(/^data:image\/png;base64,([A-Za-z0-9+/=\s]+)$/);
    if (!match) return new Uint8Array(768);
    // Return minimal 16-color palette
    return new Uint8Array([255, 255, 255, 0, 0, 0, 255, 0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 0]);
  }

  convertToIndexed() {
    return [];
  }
}

export async function exportGifFromFrames(frames, options = {}) {
  const width = options.width || 400;
  const height = options.height || 600;
  const delay = options.delay || 100;
  const quality = options.quality || 0.1;

  if (!frames || frames.length === 0) throw new Error('No frames for GIF export.');

  // Build the GIF file
  const writer = [];
  let bitsBuffer = 0;
  let bitsCount = 0;

  const flushBits = () => {
    while (bitsCount >= 8) {
      writer.push(bitsBuffer & 0xff);
      bitsBuffer >>= 8;
      bitsCount -= 8;
    }
  };

  const writeCode = (code, bits = 8) => {
    for (let i = 0; i < bits; i++) {
      bitsBuffer |= (code & 1) << bitsCount;
      code >>= 1;
      bitsCount++;
    }
    flushBits();
  };

  // Header
  writer.push(0x47, 0x49, 0x46, 0x38, 0x39, 0x61); // GIF89a

  // Logical Screen Descriptor
  writer.push(width & 0xff, (width >> 8) & 0xff);
  writer.push(height & 0xff, (height >> 8) & 0xff);
  writer.push(0x87, 0x00, 0x00); // GCT flag, color res=8, GCT size=2^2=4 (256 colors)

  // Global Color Table (extract from first frame or use palette)
  const firstFrame = frames[0];
  const ctx = firstFrame.getContext('2d');
  const imageData = ctx.getImageData(0, 0, firstFrame.width, firstFrame.height);
  const palette = buildPalette(imageData);
  writer.push(...palette);

  // Animation Extension - loop forever
  writer.push(0x21, 0xf9, 0x04, 0x01, delay & 0xff, (delay >> 8) & 0xff, 0x00, 0x00);

  // Process each frame
  for (let f = 0; f < frames.length; f++) {
    const canvas = frames[f];
    const frameCtx = canvas.getContext('2d');
    const frameData = frameCtx.getImageData(0, 0, canvas.width, canvas.height);
    const indexedPixels = quantizeToPalette(frameData, palette);

    // Image Descriptor
    writer.push(0x2c, 0, 0, 0, 0);
    writer.push(canvas.width & 0xff, (canvas.width >> 8) & 0xff);
    writer.push(canvas.height & 0xff, (canvas.height >> 8) & 0xff);
    writer.push(0x00);

    // LZW Compression
    const compressed = lzwCompress(indexedPixels);
    for (let i = 0; i < compressed.length; i += 255) {
      const chunk = compressed.slice(i, i + 255);
      writer.push(chunk.length);
      writer.push(...chunk);
    }
    writer.push(0); // Block terminator

    // Frame delay (except last)
    if (f < frames.length - 1) {
      writer.push(0x21, 0xf9, 0x04, 0x08, delay & 0xff, (delay >> 8) & 0xff, 0x00, 0x00);
    }
  }

  writer.push(0x3b); // Trailer

  return new Blob([new Uint8Array(writer)], { type: 'image/gif' });
}

function buildPalette(imageData) {
  // Build a simple 16-color palette
  const colors = new Set();
  for (let i = 0; i < imageData.data.length; i += 4) {
    const r = imageData.data[i];
    const g = imageData.data[i + 1];
    const b = imageData.data[i + 2];
    colors.add((r << 16) | (g << 8) | b);
  }
  
  const palette = [255, 255, 255]; // white background
  const colorList = Array.from(colors).slice(0, 15);
  for (const color of colorList) {
    palette.push((color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff);
  }
  while (palette.length < 768) palette.push(0);
  return palette;
}

function findClosestColor(r, g, b, palette) {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < 256; i++) {
    const pr = palette[i * 3];
    const pg = palette[i * 3 + 1];
    const pb = palette[i * 3 + 2];
    const dist = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function quantizeToPalette(imageData, palette) {
  const pixels = [];
  for (let i = 0; i < imageData.data.length; i += 4) {
    const r = imageData.data[i];
    const g = imageData.data[i + 1];
    const b = imageData.data[i + 2];
    pixels.push(findClosestColor(r, g, b, palette));
  }
  return pixels;
}

function lzwCompress(pixels) {
  const RESULT = [];
  let bitsBuffer = 0;
  let bitsCount = 0;

  const flushBits = () => {
    while (bitsCount >= 8) {
      RESULT.push(bitsBuffer & 0xff);
      bitsBuffer >>= 8;
      bitsCount -= 8;
    }
  };

  const outputCode = (code, bitLength = 12) => {
    for (let i = 0; i < bitLength; i++) {
      bitsBuffer |= (code & 1) << bitsCount;
      code >>= 1;
      bitsCount++;
    }
  };

  const clearCode = 256;
  const eoiCode = 257;
  let nextCode = 258;

  const table = new Map();
  for (let i = 0; i < 256; i++) table.set(i, i);

  let pending = null;

  for (const pixel of pixels) {
    if (pending === null) {
      pending = pixel;
    } else {
      const key = (pending << 8) | pixel;
      if (table.has(key)) {
        pending = key >> 8;
      } else {
        outputCode(pending);
        if (nextCode < 4096) {
          table.set(key, nextCode++);
        }
        pending = pixel;
      }
    }
  }

  if (pending !== null) outputCode(pending);
  outputCode(clearCode);
  outputCode(eoiCode);

  flushBits();
  if (bitsCount > 0) RESULT.push(bitsBuffer);

  return RESULT;
}
