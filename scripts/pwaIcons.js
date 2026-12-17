// Draws the app icons as PNG files from the shapes of public/favicon.svg (the white "R" on the green square), with no image library.
import { deflateSync } from 'node:zlib';

const GREEN = [15, 95, 74];
const WHITE = [255, 255, 255];

// Points along an SVG arc (same radius both ways), converted from SVG's end-point form to a centre and angles.
export function arcPoints(x1, y1, x2, y2, r0, large, sweep, steps = 24) {
  const xp = (x1 - x2) / 2;
  const yp = (y1 - y2) / 2;
  const r = Math.max(r0, Math.sqrt(xp * xp + yp * yp));
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (r * r - xp * xp - yp * yp) / (xp * xp + yp * yp)));
  const cx = k * yp + (x1 + x2) / 2;
  const cy = -k * xp + (y1 + y2) / 2;
  const a1 = Math.atan2(y1 - cy, x1 - cx);
  let d = Math.atan2(y2 - cy, x2 - cx) - a1;
  if (sweep && d < 0) d += 2 * Math.PI;
  if (!sweep && d > 0) d -= 2 * Math.PI;
  return Array.from({ length: steps }, (_, i) => [cx + r * Math.cos(a1 + (d * (i + 1)) / steps), cy + r * Math.sin(a1 + (d * (i + 1)) / steps)]);
}

// The favicon's two paths on its 64 x 64 grid: the R, and the hole inside its bowl.
const OUTER = [[20, 48], [20, 16], [34, 16], ...arcPoints(34, 16, 36, 35.8, 10, 0, 1), [46, 48], [37, 48], [28, 36.5], [27.5, 36.5], [27.5, 48]];
const HOLE = [[27.5, 23], [27.5, 30], [33, 30], ...arcPoints(33, 30, 33, 23, 3.5, 0, 0)];

export function inPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Inside the background: a square with round corners (radius 14 of 64, as the favicon), or the full square for icons the phone shapes itself.
const inBackground = (x, y, round) => {
  if (!round) return x >= 0 && x <= 64 && y >= 0 && y <= 64;
  const cx = Math.min(Math.max(x, 14), 50);
  const cy = Math.min(Math.max(y, 14), 50);
  return (x - cx) ** 2 + (y - cy) ** 2 <= 196;
};
export const inLetter = (x, y) => inPolygon(x, y, OUTER) && !inPolygon(x, y, HOLE);

// RGBA pixels of a size x size icon, smoothed with 3 x 3 samples per pixel.
export function iconPixels(size, { round = true } = {}) {
  const S = 3;
  const out = new Uint8Array(size * size * 4);
  for (let py = 0; py < size; py += 1) {
    for (let px = 0; px < size; px += 1) {
      let a = 0;
      const c = [0, 0, 0];
      for (let sy = 0; sy < S; sy += 1) {
        for (let sx = 0; sx < S; sx += 1) {
          const x = ((px + (sx + 0.5) / S) * 64) / size;
          const y = ((py + (sy + 0.5) / S) * 64) / size;
          if (!inBackground(x, y, round)) continue;
          const col = inLetter(x, y) ? WHITE : GREEN;
          a += 1;
          for (let k = 0; k < 3; k += 1) c[k] += col[k];
        }
      }
      const o = (py * size + px) * 4;
      for (let k = 0; k < 3; k += 1) out[o + k] = a ? Math.round(c[k] / a) : 0;
      out[o + 3] = Math.round((a * 255) / (S * S));
    }
  }
  return out;
}

const CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
export function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

// A plain 8-bit RGBA PNG file.
export function encodePng(width, height, rgba) {
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head.set([8, 6, 0, 0, 0], 8);
  const rows = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) Buffer.from(rgba.buffer, rgba.byteOffset + y * width * 4, width * 4).copy(rows, y * (width * 4 + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

// The icon files: Android "any" and "maskable" icons, and the iPhone home screen icon (iPhone rounds the corners itself).
export const iconFiles = [
  { path: '/icons/icon-192.png', size: 192, round: true },
  { path: '/icons/icon-512.png', size: 512, round: true },
  { path: '/icons/icon-maskable-512.png', size: 512, round: false },
  { path: '/icons/apple-touch-icon.png', size: 180, round: false },
];

export const iconPng = (f) => encodePng(f.size, f.size, iconPixels(f.size, { round: f.round }));
