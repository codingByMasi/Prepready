// Formats seconds as m:ss or h:mm:ss for timers.
export function clock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

// Today's date in the visitor's own time zone, as YYYY-MM-DD.
export function localDay(now = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

// The YYYY-MM-DD date a number of days before the given one.
export function dayBefore(iso, days = 1) {
  const [y, m, d] = iso.split('-').map(Number);
  return localDay(new Date(y, m - 1, d - days));
}

// Rounds to at most 2 decimals and drops trailing zeros: 63.333 -> 63.33, 70 -> 70.
export const round2 = (n) => Math.round(n * 100) / 100;
