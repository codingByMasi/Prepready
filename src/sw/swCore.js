// Service worker logic for offline use, as plain functions that take caches and fetch, so tests can run them with fakes. scripts/buildSw.js joins it with swMessages.js into /sw.js.
// No secrets here: the file is served as it is. The one line of words (the last-resort offline answer) is in both languages.

export const PREFIX = 'rp-';
// Pages and data files kept from visits (oldest dropped first), pages saved on purpose, and old pages refreshed after a new build.
export const PAGE_LIMIT = 150;
export const SAVED_LIMIT = 60;
export const MIGRATE_LIMIT = 120;

// One set of caches per build version: build files (shell), visited pages and data, and pages saved for offline.
export const cacheNames = (version) => ({ shell: `${PREFIX}shell-${version}`, pages: `${PREFIX}pages-${version}`, saved: `${PREFIX}saved-${version}` });
export const versionOf = (name) => name.replace(/^rp-(shell|pages|saved)-/, '');
export const urlOf = (req) => (typeof req === 'string' ? req : req.url);

// The offline page in the page's language: "/in/hi/..." and "/hi/..." get Hindi, everything else English.
export const offlinePath = (pathname) => `/${/^\/([a-z]{2}\/)?hi\//.test(pathname) ? 'hi' : 'en'}/offline/`;

// What a request is: 'asset' (hashed build file), 'data' (JSON), 'page', 'static' (other precached file), or null to leave it to the network.
export function kindOf(request, origin, precache) {
  if (request.method !== 'GET') return null;
  const url = new URL(request.url);
  if (url.origin !== origin || url.pathname === '/sw.js') return null;
  if (url.pathname.startsWith('/assets/')) return 'asset';
  if (url.pathname.startsWith('/data/') && url.pathname.endsWith('.json')) return 'data';
  if (request.mode === 'navigate') return 'page';
  if (precache.includes(url.pathname)) return 'static';
  return null;
}

// Pages and data are kept by address without "?..." or "#...", so "search/?q=x" does not make a new copy each time.
export const keyOf = (address) => {
  const u = new URL(address);
  return u.origin + u.pathname;
};

// Only plain, complete answers from our own site are kept: no errors, no redirects, nothing from another site.
export const keepable = (res) => Boolean(res) && res.status === 200 && !res.redirected && (res.type === 'basic' || res.type === 'default');

// Up to 5 addresses on this site, as full addresses without "?..." (what a page may ask the worker to save).
export function cleanPaths(list, origin) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const p of list.slice(0, 5)) {
    if (typeof p !== 'string' || !p.startsWith('/') || p.startsWith('//')) continue;
    const u = new URL(p, origin);
    if (u.origin === origin) out.push(keyOf(u.href));
  }
  return [...new Set(out)];
}

export async function trim(cache, limit) {
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(k);
}

// Install: keeps the build files, the home page, the offline pages and the icons. If one fails, the worker does not install and the site works as before.
export async function install({ caches, fetch, origin }, version, precache) {
  const cache = await caches.open(cacheNames(version).shell);
  await Promise.all(precache.map(async (path) => {
    const url = new URL(path, origin).href;
    const res = await fetch(url, { cache: 'reload' });
    if (!keepable(res)) throw new Error(`Could not keep ${path}`);
    await cache.put(url, res);
  }));
}

// The current version's cache names, plus the version just before it: its pages may still wait for a fresh copy. Cache names come in the order they were made.
export function keepNames(names, version) {
  const now = cacheNames(version);
  const older = names.filter((n) => n.startsWith(`${PREFIX}shell-`) && n !== now.shell);
  const prev = older.length ? versionOf(older[older.length - 1]) : null;
  return new Set([...Object.values(now), ...(prev ? Object.values(cacheNames(prev)) : [])]);
}

// Activate: deletes caches older than the version before this one, so nothing is kept forever.
export async function activate({ caches }, version) {
  const names = await caches.keys();
  const keep = keepNames(names, version);
  for (const name of names) if (name.startsWith(PREFIX) && !keep.has(name)) await caches.delete(name);
}

// A kept copy: this version's visited pages, then its saved pages, then any older copy (whose build files are still kept with it).
async function lookup({ caches }, version, key) {
  const n = cacheNames(version);
  for (const name of [n.pages, n.saved]) {
    const hit = await (await caches.open(name)).match(key);
    if (hit) return hit;
  }
  return caches.match(key);
}

// Fetches a page or data file and keeps the answer (also refreshing a saved copy).
async function fetchAndKeep({ caches, fetch }, version, request, key) {
  const res = await fetch(request);
  if (keepable(res)) {
    const n = cacheNames(version);
    const pages = await caches.open(n.pages);
    const forSaved = res.clone();
    await pages.delete(key);
    await pages.put(key, res.clone());
    await trim(pages, PAGE_LIMIT);
    const saved = await caches.open(n.saved);
    if (await saved.match(key)) await saved.put(key, forSaved);
  }
  return res;
}

async function offlineAnswer({ caches, origin }, version, pathname) {
  const key = new URL(offlinePath(pathname), origin).href;
  const page = (await (await caches.open(cacheNames(version).shell)).match(key)) || (await caches.match(key));
  if (page) return page;
  return new Response('<!doctype html><meta charset="utf-8"><title>Offline</title><p>You are offline. / आप ऑफ़लाइन हैं।</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

// Pages and data: the kept copy at once (refreshed in the background), else the network, else the offline page (pages) or a 503 (data).
async function staleWhileRevalidate(deps, version, request, waitUntil, kind) {
  const key = keyOf(request.url);
  const cached = await lookup(deps, version, key);
  const fresh = fetchAndKeep(deps, version, request, key);
  if (cached) {
    waitUntil(fresh.catch(() => undefined));
    return cached;
  }
  try {
    return await fresh;
  } catch {
    if (kind === 'page') return offlineAnswer(deps, version, new URL(request.url).pathname);
    return new Response('', { status: 503 });
  }
}

// Build files (their names change with their content) and icons: the kept copy first, else the network.
async function cacheFirst({ caches, fetch }, version, request) {
  const shell = await caches.open(cacheNames(version).shell);
  const hit = (await shell.match(request.url)) || (await caches.match(request.url));
  if (hit) return hit;
  const res = await fetch(request);
  if (keepable(res)) await shell.put(request.url, res.clone());
  return res;
}

export function answer(deps, version, kind, request, waitUntil) {
  if (kind === 'asset' || kind === 'static') return cacheFirst(deps, version, request);
  return staleWhileRevalidate(deps, version, request, waitUntil, kind);
}
