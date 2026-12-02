import sharp from 'sharp';
import fs from 'fs';

const svg = fs.readFileSync('./public/favicon.svg');

async function generateIcon() {
  await sharp(svg)
    .resize(180, 180)
    .png()
    .toFile('./public/apple-touch-icon.png');
  
  console.log('Apple touch icon generated!');
}

generateIcon().catch(console.error);