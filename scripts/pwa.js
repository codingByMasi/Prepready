// After the build: writes the web app manifest, the app icons and the service worker (sw.js) into dist, so the site can be installed and used offline.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { iconFiles, iconPng } from './pwaIcons.js';
import { buildServiceWorker, swVersion } from './buildSw.js';
import { en } from '../src/shared/i18n/en.js';

// Colours from src/styles/main.css (--brand and --bg).
export const THEME = '#0f5f4a';
export const BACKGROUND = '#f7faf9';

export function manifest(config) {
  return {
    name: config.siteName,
    short_name: config.siteName,
    description: en.pwaDescription,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    lang: 'en',
    dir: 'ltr',
    theme_color: THEME,
    background_color: BACKGROUND,
    icons: [
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
      ...iconFiles.filter((f) => f.path !== '/icons/apple-touch-icon.png').map((f) => ({ src: f.path, sizes: `${f.size}x${f.size}`, type: 'image/png', purpose: f.round ? 'any' : 'maskable' })),
    ],
  };
}

// Files the service worker keeps at install: the world home, the two offline pages, the build files, the icons and the manifest.
export const shellPages = ['/', '/en/offline/', '/hi/offline/'];

// swSources: the text of each src/sw file, in SW_FILES order.
export function writePwaFiles(dist, config, swSources) {
  const write = (path, content) => {
    mkdirSync(dirname(join(dist, path)), { recursive: true });
    writeFileSync(join(dist, path), content);
  };
  write('/manifest.webmanifest', `${JSON.stringify(manifest(config), null, 2)}\n`);
  for (const f of iconFiles) write(f.path, iconPng(f));
  const assets = readdirSync(join(dist, 'assets')).filter((f) => /\.(js|css)$/.test(f)).sort().map((f) => `/assets/${f}`);
  const fileFor = (p) => (p.endsWith('/') ? `${p}index.html` : p);
  const precache = [...shellPages, ...assets, '/favicon.svg', '/manifest.webmanifest', ...iconFiles.map((f) => f.path)];
  const version = swVersion([...precache.map((path) => ({ path, content: readFileSync(join(dist, fileFor(path))) })), ...[].concat(swSources).map((content, i) => ({ path: `sw-${i}`, content }))]);
  write('/sw.js', buildServiceWorker(swSources, version, precache));
  return { version, precache };
}
