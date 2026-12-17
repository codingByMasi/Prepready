// Calendar sums on plain YYYY-MM-DD dates (no time zones), used by the eligibility checker.
const pad = (n, w = 2) => String(n).padStart(w, '0');
const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();

export const toIso = (y, m, d) => `${pad(y, 4)}-${pad(m)}-${pad(d)}`;
const parts = (iso) => iso.split('-').map(Number);

// A real calendar date from day, month and year boxes, or null.
export function makeDate(day, month, year) {
  const d = Number(day); const m = Number(month); const y = Number(year);
  if (![d, m, y].every(Number.isInteger) || y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1) return null;
  return d <= daysIn(y, m) ? toIso(y, m, d) : null;
}

// Moves a date by whole months; a day past the month's end becomes the last day (31 Jan + 1 month = 28/29 Feb).
export function addMonths(iso, months) {
  const [y, m, d] = parts(iso);
  const total = y * 12 + (m - 1) + months;
  const ny = Math.floor(total / 12); const nm = (total % 12) + 1;
  return toIso(ny, nm, Math.min(d, daysIn(ny, nm)));
}

export const addYears = (iso, years) => addMonths(iso, years * 12);

// Completed years, months and days from birth to a date (null if born after it).
export function ageOn(dob, on) {
  if (dob > on) return null;
  const [by, bm, bd] = parts(dob); const [y, m, d] = parts(on);
  let years = y - by; let months = m - bm; let days = d - bd;
  if (days < 0) { months -= 1; days += daysIn(m === 1 ? y - 1 : y, m === 1 ? 12 : m - 1); }
  if (months < 0) { years -= 1; months += 12; }
  return { years, months, days };
}

// 2026-01-01 -> 01.01.2026, as Indian notices write it.
export const showDate = (iso) => { const [y, m, d] = parts(iso); return `${pad(d)}.${pad(m)}.${pad(y, 4)}`; };
