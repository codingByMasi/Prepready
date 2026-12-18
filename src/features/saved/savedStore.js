// Keeps the ids of questions the visitor saved (bookmarked), in this browser only. Newest first, at most 300, never throws.
import { readJson, writeJson } from '../../shared/lib/localStore.js';

const KEY = 'readyprep.saved.v1';
export const MAX_SAVED = 300;

const valid = (e) => e && typeof e.id === 'string' && e.id.length > 0 && e.id.length < 120 && Number.isFinite(e.at);

// Every saved question as { id, at }, newest first. Broken data is skipped.
export function readSaved(store) {
  const list = readJson(KEY, [], store);
  return Array.isArray(list) ? list.filter(valid).map((e) => ({ id: e.id, at: e.at })) : [];
}

export const isSaved = (id, store) => readSaved(store).some((e) => e.id === id);

export function saveQuestion(id, store, now = Date.now()) {
  if (typeof id !== 'string' || !id) return readSaved(store);
  const list = [{ id, at: now }, ...readSaved(store).filter((e) => e.id !== id)].slice(0, MAX_SAVED);
  writeJson(KEY, list, store);
  return list;
}

export function removeSaved(ids, store) {
  const drop = new Set(Array.isArray(ids) ? ids : [ids]);
  const list = readSaved(store).filter((e) => !drop.has(e.id));
  writeJson(KEY, list, store);
  return list;
}

// Saves or un-saves one question and returns whether it is saved now.
export function toggleSaved(id, store, now) {
  if (isSaved(id, store)) {
    removeSaved(id, store);
    return false;
  }
  saveQuestion(id, store, now);
  return isSaved(id, store);
}

export function clearSaved(store) {
  writeJson(KEY, [], store);
  return [];
}
