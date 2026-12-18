// Checks the app manifest, the icon drawing and the PNG files.
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { crc32, encodePng, iconFiles, iconPixels, inLetter } from './pwaIcons.js';
import { BACKGROUND, THEME, manifest } from './pwa.js';
import { config } from '../src/config.js';

const pixel = (px, size, x, y) => Array.from(px.slice((y * size + x) * 4, (y * size + x) * 4 + 4));

describe('app manifest', () => {
  it('takes the name from config and the colours from the site', () => {
    const m = manifest(config);
    expect(m.name).toBe(config.siteName);
    expect(m.short_name).toBe(config.siteName);
    expect(m.start_url).toBe('/');
    expect(m.display).toBe('standalone');
    expect([m.theme_color, m.background_color]).toEqual([THEME, BACKGROUND]);
    expect(m.description.length).toBeGreaterThan(20);
    const png = m.icons.filter((i) => i.type === 'image/png');
    expect(png.map((i) => i.sizes)).toEqual(['192x192', '512x512', '512x512']);
    expect(png.some((i) => i.purpose === 'maskable')).toBe(true);
  });
});

describe('icons', () => {
  it('draws the favicon letter: the stem is in it, the hole of the bowl is not', () => {
    expect(inLetter(23, 40)).toBe(true);
    expect(inLetter(30, 26)).toBe(false);
    expect(inLetter(40, 22)).toBe(true);
    expect(inLetter(10, 10)).toBe(false);
  });

  it('has see-through round corners on "any" icons and a full square for maskable ones', () => {
    const round = iconPixels(64, { round: true });
    const full = iconPixels(64, { round: false });
    expect(pixel(round, 64, 0, 0)[3]).toBe(0);
    expect(pixel(full, 64, 0, 0)).toEqual([15, 95, 74, 255]);
    expect(pixel(round, 64, 23, 40)).toEqual([255, 255, 255, 255]);
    expect(pixel(round, 64, 5, 32)).toEqual([15, 95, 74, 255]);
  });

  it('writes valid PNG files', () => {
    expect(crc32(Buffer.from('123456789'))).toBe(0xcbf43926);
    const rgba = new Uint8Array(2 * 2 * 4).fill(200);
    const png = encodePng(2, 2, rgba);
    expect([...png.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
    expect(png.readUInt32BE(16)).toBe(2);
    expect(png.readUInt32BE(20)).toBe(2);
    const idatLen = png.readUInt32BE(33);
    const rows = inflateSync(png.subarray(41, 41 + idatLen));
    expect(rows.length).toBe((2 * 4 + 1) * 2);
    expect(rows[0]).toBe(0);
    expect(iconFiles.map((f) => f.size)).toEqual([192, 512, 512, 180]);
  });
});
