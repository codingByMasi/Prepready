// Lists what is wrong with one quiz question (both languages, 4 distinct options, numbers match, answer proven). Used by tests.
import { optionMatches, runCheck } from './checkHelpers.js';

// Every number in a text, sorted, so the English and Hindi versions can be compared.
export const numbersIn = (s) => (String(s).replace(/,/g, '').match(/\d+(\.\d+)?/g) || []).map(Number).sort((a, b) => a - b);

const filled = (o) => o && o.length > 0;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export function questionProblems(q) {
  const out = [];
  for (const f of ['q', 'explain']) {
    if (!filled(q[f]?.en) || !filled(q[f]?.hi)) out.push(`${f} needs English and Hindi`);
  }
  for (const l of ['en', 'hi']) {
    const opts = q.options?.[l] || [];
    if (opts.length !== 4) out.push(`${l} needs 4 options`);
    else if (new Set(opts.map((o) => o.trim())).size !== 4) out.push(`${l} options must differ`);
  }
  (q.options?.en || []).forEach((o, i) => {
    if (!same(numbersIn(q.options.hi?.[i]), numbersIn(o))) out.push(`option ${i} numbers differ between languages`);
  });
  if (!same(numbersIn(q.q?.hi), numbersIn(q.q?.en))) out.push('question numbers differ between languages');
  if (![0, 1, 2, 3].includes(q.answer)) out.push('answer must be 0 to 3');
  if (q.checkedBy === 'hand') {
    if (!q.checkNote) out.push('hand-checked questions need a note');
    return out;
  }
  if (!q.check) return [...out, 'every question needs a check or a hand-check note'];
  const value = runCheck(q.check);
  if (!optionMatches(q.options.en[q.answer], value)) out.push(`answer should be ${value}`);
  q.options.en.forEach((o, i) => { if (i !== q.answer && optionMatches(o, value)) out.push(`option ${i} is also right`); });
  return out;
}
