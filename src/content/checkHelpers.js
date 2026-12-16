// Small helpers that question "check" expressions may use, for letter coding questions.
const A = 'A'.charCodeAt(0);

// shift('CAT', 1) -> 'DBU'; wraps Z to A.
export const shift = (word, n) => word.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - A + n) % 26 + 26) % 26 + A));
// rev('ROAD') -> 'DAOR'
export const rev = (word) => word.split('').reverse().join('');
// pos('C') -> 3
export const pos = (letter) => letter.toUpperCase().charCodeAt(0) - A + 1;
// opp('ABZ') -> 'ZYA' (A<->Z, B<->Y ...)
export const opp = (word) => word.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCharCode(A + 25 - (c.charCodeAt(0) - A)));

export const helpers = { shift, rev, pos, opp };

// Runs a check expression from our own content files (never visitor input) with the helpers in scope.
export function runCheck(expr) {
  const names = Object.keys(helpers);
  return new Function(...names, `"use strict"; return (${expr});`)(...names.map((n) => helpers[n]));
}

// Reads the number from an option such as "₹ 1,250", "12.5%" or "45 km/h"; null if none.
export function optionNumber(text) {
  const m = String(text).replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
}

export const normText = (s) => String(s).replace(/\s+/g, '').toLowerCase();

// True if the option matches the check value. Numbers may be shown rounded to 2 decimals.
export function optionMatches(option, value) {
  if (typeof value === 'number') {
    const n = optionNumber(option);
    if (n === null) return false;
    return Math.abs(n - value) < 1e-6 || Math.abs(n - Math.round(value * 100) / 100) < 1e-9;
  }
  return normText(option) === normText(value);
}
