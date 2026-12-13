// يولّد favicon.ico و icon.png و apple-icon.png من رمز لوجو كايروس 2026
// (public/brand/kairos-symbol-color-dark.svg: أبيض + ذهبي #E5AD1E) على مربع غامق،
// وصورة اللوجو لـSchema.org (public/brand/kairos-logo-512.png).
//   node scripts/gen-favicon.mjs
import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";

const SYMBOL = readFileSync("public/brand/kairos-symbol-color-dark.svg");
const STACKED = readFileSync("public/brand/kairos-stacked-color-light.svg");
const OUT_DIR = "src/app";
const INK = { r: 22, g: 19, b: 12, alpha: 1 }; // #16130c

async function fit(svg, w, h) {
  return sharp(svg, { density: 600 })
    .resize(w, h, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png().toBuffer();
}

async function makeTile(size, markRatio = 0.72, radius = 0.18) {
  const m = Math.round(size * markRatio);
  const tile = await sharp({ create: { width: size, height: size, channels: 4, background: INK } })
    .composite([{ input: await fit(SYMBOL, m, m), gravity: "center" }])
    .png().toBuffer();
  if (!radius) return tile;
  const r = Math.round(size * radius);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}"/></svg>`);
  return sharp(tile).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + images.length * 16;
  for (const img of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(img.size >= 256 ? 0 : img.size, 0);
    e.writeUInt8(img.size >= 256 ? 0 : img.size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(img.data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += img.data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const icoImages = [];
for (const size of [16, 32, 48, 64]) {
  icoImages.push({ size, data: await makeTile(size, size <= 32 ? 0.86 : 0.78) });
}
writeFileSync(`${OUT_DIR}/favicon.ico`, buildIco(icoImages));
writeFileSync(`${OUT_DIR}/icon.png`, await makeTile(512));
writeFileSync(`${OUT_DIR}/apple-icon.png`, await makeTile(180, 0.68, 0)); // مربع كامل؛ iOS يدوّره

// لوجو Schema.org: مربع أبيض 512 والنسخة العمودية الملوّنة بالنص.
const logo = await sharp({ create: { width: 512, height: 512, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } } })
  .composite([{ input: await fit(STACKED, 420, 420), gravity: "center" }])
  .png().toBuffer();
writeFileSync("public/brand/kairos-logo-512.png", logo);

console.log("✓ favicon.ico, icon.png, apple-icon.png, brand/kairos-logo-512.png generated");
