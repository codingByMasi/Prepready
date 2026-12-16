// Safe read and write of one JSON value in this browser's localStorage. Never throws (private mode just skips saving).
function storage() {
  try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}

export function readJson(key, fallback, store = storage()) {
  try { return JSON.parse(store?.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}

export function writeJson(key, value, store = storage()) {
  try { store?.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked: keep going */ }
}
