// Turns src/sw/swCore.js and swMessages.js into the service worker file /sw.js: drops "export" and the import between them, adds the build version, the files to keep, and the event wiring.
import { createHash } from 'node:crypto';

// The version is a short hash of every precached file's address and content, so any change to the build files makes a new version.
export function swVersion(files) {
  const h = createHash('sha256');
  for (const f of [...files].sort((a, b) => (a.path < b.path ? -1 : 1))) h.update(`${f.path}\n`).update(f.content).update('\n');
  return h.digest('hex').slice(0, 12);
}

const boot = `
const deps = { caches: self.caches, fetch: (...a) => self.fetch(...a), origin: self.location.origin };
self.addEventListener('install', (e) => {
  e.waitUntil(install(deps, VERSION, PRECACHE).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(activate(deps, VERSION).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const kind = kindOf(e.request, deps.origin, PRECACHE);
  if (!kind) return;
  e.respondWith(answer(deps, VERSION, kind, e.request, (p) => e.waitUntil(p)).catch(() => self.fetch(e.request)));
});
self.addEventListener('message', (e) => {
  const port = e.ports && e.ports[0];
  const reply = (v) => { if (port) port.postMessage(v); };
  e.waitUntil(onMessage(deps, VERSION, e.data).then(reply, () => reply({ ok: 0, failed: 1, error: true })));
});
`;

// The files of src/sw/, in order. Each may import only from another of them (one line, "import { ... } from './swX.js';").
export const SW_FILES = ['swCore.js', 'swMessages.js'];

export function buildServiceWorker(sources, version, precache) {
  if (!/^[a-f0-9]{6,64}$/.test(version)) throw new Error('Bad service worker version');
  const core = [].concat(sources)
    .map((src) => src.replace(/^\/\/.*\n/, '').replace(/^import \{[\w\s,]+\} from '\.\/sw\w+\.js';\n/gm, ''))
    .join('\n')
    .replace(/^export (?=(async function|function|const) )/gm, '');
  if (/^\s*(export|import)\b/m.test(core)) throw new Error('src/sw files may only use "export function", "export const" and imports from each other');
  return [
    `// ExamTestify service worker, written at build time by scripts/buildSw.js from src/sw/. Version ${version}.`,
    "'use strict';",
    `const VERSION = ${JSON.stringify(version)};`,
    `const PRECACHE = ${JSON.stringify(precache)};`,
    core,
    boot,
  ].join('\n');
}
