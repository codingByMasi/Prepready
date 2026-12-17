// Saves practice scores in this browser only (localStorage). Never throws: private mode just skips saving.
const KEY = 'readyprep.progress.v1';

function storage() {
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}

export function readAll(store = storage()) {
  try { return JSON.parse(store?.getItem(KEY) || '{}') || {}; } catch { return {}; }
}

export function readSet(id, store = storage()) {
  return readAll(store)[id] || null;
}

// Records one finished attempt and returns the updated entry.
export function saveAttempt(id, score, total, store = storage(), now = Date.now()) {
  const all = readAll(store);
  const old = all[id];
  const entry = { best: Math.max(score, old?.best ?? 0), last: score, total, attempts: (old?.attempts ?? 0) + 1, at: now };
  all[id] = entry;
  try { store?.setItem(KEY, JSON.stringify(all)); } catch { /* storage full or blocked: keep going */ }
  return entry;
}

export const isWeak = (entry) => !!entry && entry.total > 0 && entry.best / entry.total < 0.6;
