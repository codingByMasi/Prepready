// Fakes for the service worker tests: a browser-like cache store and a small fake site with an on/off network. Used only by tests.
export const ORIGIN = 'https://examtestify.com';
const urlOf = (k) => (typeof k === 'string' ? k : k.url);

// A cache like the browser's: entries keep the order they were put in, and put replaces (moving the entry to the end).
export class FakeCache {
  constructor() { this.entries = []; }
  async match(k) { const e = this.entries.find(([u]) => u === urlOf(k)); return e ? e[1].clone() : undefined; }
  async put(k, res) { await this.delete(k); this.entries.push([urlOf(k), res.clone()]); }
  async delete(k) { const n = this.entries.length; this.entries = this.entries.filter(([u]) => u !== urlOf(k)); return n !== this.entries.length; }
  async keys() { return this.entries.map(([url]) => ({ url })); }
}
export class FakeStorage {
  constructor() { this.map = new Map(); }
  async open(name) { if (!this.map.has(name)) this.map.set(name, new FakeCache()); return this.map.get(name); }
  async keys() { return [...this.map.keys()]; }
  async delete(name) { return this.map.delete(name); }
  async match(k) { for (const c of this.map.values()) { const hit = await c.match(k); if (hit) return hit; } return undefined; }
  urls(name) { return (this.map.get(name)?.entries || []).map(([u]) => u.replace(ORIGIN, '')); }
}

// A fake site: every address answers its own name, except the ones listed as missing; offline throws like fetch does.
export function site({ missing = [], redirected = [] } = {}) {
  const net = { online: true, calls: [], version: 'v1' };
  net.fetch = async (req) => {
    const url = urlOf(req);
    net.calls.push(url.replace(ORIGIN, ''));
    if (!net.online) throw new TypeError('Failed to fetch');
    const path = new URL(url).pathname;
    if (missing.includes(path)) return new Response('not found', { status: 404 });
    const res = new Response(`${net.version} ${path}`, { status: 200 });
    if (redirected.includes(path)) Object.defineProperty(res, 'redirected', { value: true });
    return res;
  };
  return net;
}
export const setup = (opts) => {
  const caches = new FakeStorage();
  const net = site(opts);
  return { caches, net, deps: { caches, fetch: (...a) => net.fetch(...a), origin: ORIGIN } };
};
export const page = (path) => ({ url: ORIGIN + path, method: 'GET', mode: 'navigate' });
export const get = (path) => ({ url: ORIGIN + path, method: 'GET', mode: 'cors' });
export const PRE = ['/', '/en/offline/', '/hi/offline/', '/assets/app-1.js', '/favicon.svg'];
const later = [];
export const waitUntil = (p) => later.push(p);
export const settle = () => Promise.all(later.splice(0));
