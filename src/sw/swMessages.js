// Service worker answers to the site's own pages (save pages, refresh old copies after an update, clear copies). Joined after swCore.js into /sw.js.
import { MIGRATE_LIMIT, PAGE_LIMIT, PREFIX, SAVED_LIMIT, cacheNames, cleanPaths, keepable, trim, urlOf, versionOf } from './swCore.js';

// "Save for offline": fetches fresh copies of the asked pages into the saved cache (the newest 60 are kept).
export async function savePages(deps, version, list) {
  const n = cacheNames(version);
  const saved = await deps.caches.open(n.saved);
  const pages = await deps.caches.open(n.pages);
  let ok = 0;
  let failed = 0;
  for (const url of cleanPaths(list, deps.origin)) {
    try {
      const res = await deps.fetch(url, { cache: 'no-cache' });
      if (!keepable(res)) { failed += 1; continue; }
      await saved.delete(url);
      await saved.put(url, res.clone());
      await pages.delete(url);
      await pages.put(url, res);
      ok += 1;
    } catch {
      failed += 1;
    }
  }
  await trim(saved, SAVED_LIMIT);
  return { ok, failed };
}

// Moves the previous version's pages to this version with fresh copies, then drops what is no longer needed.
// Stops at the first network failure (offline) and tries again on a later visit. Returns true when nothing is left to move.
export async function migrate({ caches, fetch }, version) {
  const n = cacheNames(version);
  const current = Object.values(n);
  const old = (await caches.keys()).filter((x) => /^rp-(pages|saved)-/.test(x) && !current.includes(x));
  for (const name of old) {
    const from = await caches.open(name);
    const to = await caches.open(name.startsWith(`${PREFIX}saved-`) ? n.saved : n.pages);
    const keys = await from.keys();
    for (const [i, req] of keys.entries()) {
      const url = urlOf(req);
      if (i < keys.length - MIGRATE_LIMIT) { await from.delete(url); continue; }
      let res;
      try {
        res = await fetch(url, { cache: 'no-cache' });
      } catch {
        return false;
      }
      if (keepable(res)) await to.put(url, res);
      else if (res.status !== 404 && res.status !== 410) return false;
      await from.delete(url);
    }
    await caches.delete(name);
  }
  await trim(await caches.open(n.pages), PAGE_LIMIT);
  await trim(await caches.open(n.saved), SAVED_LIMIT);
  // An older version whose pages have all moved no longer needs its build files.
  const left = await caches.keys();
  for (const name of left.filter((x) => x.startsWith(`${PREFIX}shell-`) && x !== n.shell)) {
    const v = versionOf(name);
    if (!left.includes(`${PREFIX}pages-${v}`) && !left.includes(`${PREFIX}saved-${v}`)) await caches.delete(name);
  }
  return true;
}

// "Remove offline copies": deletes every kept page and data file; the build files stay so the site still opens fast.
export async function clearCopies({ caches }) {
  for (const name of await caches.keys()) if (/^rp-(pages|saved)-/.test(name)) await caches.delete(name);
  return { cleared: true };
}

// Messages from the site's own pages: save pages, refresh old copies after an update, or clear copies.
export function onMessage(deps, version, data) {
  const type = data && data.type;
  if (type === 'save') return savePages(deps, version, data.urls);
  if (type === 'refresh') return migrate(deps, version).then((done) => ({ done }));
  if (type === 'clear') return clearCopies(deps);
  return Promise.resolve({ ignored: true });
}
