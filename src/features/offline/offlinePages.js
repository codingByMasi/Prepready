// Remembers which pages the visitor saved for offline (address and title), in this browser only, for the offline page's list. At most 60.
import { readJson, writeJson } from '../../shared/lib/localStore.js';

const KEY = 'readyprep.offline.v1';
export const MAX_OFFLINE = 60;

const valid = (e) => e && typeof e.path === 'string' && /^\/[a-z0-9][a-z0-9/-]*$/i.test(e.path) && e.path.length < 200 && typeof e.title === 'string' && Number.isFinite(e.at);

export function readOfflinePages(store) {
  const list = readJson(KEY, [], store);
  return Array.isArray(list) ? list.filter(valid).map((e) => ({ path: e.path, title: e.title.slice(0, 200), at: e.at })) : [];
}

export function addOfflinePage(path, title, store, now = Date.now()) {
  const list = [{ path, title: String(title || path).slice(0, 200), at: now }, ...readOfflinePages(store).filter((e) => e.path !== path)].slice(0, MAX_OFFLINE);
  writeJson(KEY, list, store);
  return list;
}

export const clearOfflinePages = (store) => writeJson(KEY, [], store);
