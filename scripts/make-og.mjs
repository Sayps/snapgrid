import sharp from 'sharp';
import { mkdirSync } from 'fs';

mkdirSync('public', { recursive: true });

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#0e3a4a"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
    <linearGradient id="p1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fde68a"/>
      <stop offset="100%" stop-color="#fb7185"/>
    </linearGradient>
    <linearGradient id="p2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#a5f3fc"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <linearGradient id="p3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#bbf7d0"/>
      <stop offset="100%" stop-color="#0ea5e9"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#020617" flood-opacity="0.45"/>
    </filter>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="2" fill="#ffffff" opacity="0.10"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <g opacity="0.9">
    <circle cx="1050" cy="90" r="120" fill="#22d3ee" opacity="0.18"/>
    <circle cx="120" cy="560" r="160" fill="#ec4899" opacity="0.14"/>
  </g>
  <g transform="translate(90, 150)" filter="url(#shadow)">
    <rect width="210" height="290" rx="10" fill="#ffffff"/>
    <rect x="14" y="14" width="182" height="150" rx="4" fill="url(#p1)"/>
    <rect x="14" y="176" width="182" height="74" rx="4" fill="url(#p2)"/>
    <text x="105" y="275" font-family="Arial, sans-serif" font-size="13" fill="#64748b" text-anchor="middle" letter-spacing="3">SNAPGRID</text>
  </g>
  <g transform="translate(320, 120) rotate(-4 105 145)" filter="url(#shadow)">
    <rect width="210" height="290" rx="10" fill="#ffffff"/>
    <rect x="14" y="14" width="182" height="150" rx="4" fill="url(#p2)"/>
    <rect x="14" y="176" width="182" height="74" rx="4" fill="url(#p3)"/>
    <text x="105" y="275" font-family="Arial, sans-serif" font-size="13" fill="#64748b" text-anchor="middle" letter-spacing="3">SNAPGRID</text>
  </g>
  <g transform="translate(760, 210)">
    <text x="0" y="0" font-family="Arial, sans-serif" font-size="64" font-weight="800" fill="#ffffff">SnapGrid</text>
    <text x="2" y="48" font-family="Arial, sans-serif" font-size="28" font-weight="600" fill="#a5f3fc">Free online photobooth</text>
    <text x="2" y="92" font-family="Arial, sans-serif" font-size="20" fill="#e2e8f0">4-shot strips · Polaroid cards · film looks</text>
    <text x="2" y="122" font-family="Arial, sans-serif" font-size="20" fill="#e2e8f0">stickers · doodles · PNG &amp; PDF</text>
    <g transform="translate(2, 158)">
      <rect width="150" height="40" rx="20" fill="#22d3ee"/>
      <text x="75" y="26" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#083344" text-anchor="middle">NO SIGNUP</text>
      <rect x="164" width="170" height="40" rx="20" fill="#ffffff" fill-opacity="0.12"/>
      <text x="249" y="26" font-family="Arial, sans-serif" font-size="15" font-weight="600" fill="#ffffff" text-anchor="middle">STAYS ON DEVICE</text>
    </g>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
console.log('wrote public/og-image.png');
