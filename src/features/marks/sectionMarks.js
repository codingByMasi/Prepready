// Marks section by section from right and wrong counts: each section's own marks per question and its own cut for a wrong answer.
import { round2 } from '../../shared/lib/timeText.js';

const count = (v) => (v === '' || v === null || v === undefined ? null : Number(v));
const whole = (n) => n === null || (Number.isInteger(n) && n >= 0);

// One section: { questions, max (its full marks), cut (marks cut for one wrong answer), counted (false when qualifying only) }.
// Returns { error } or { right, wrong, left, plus, minus, total, max }.
export function scoreSection(sec, rightIn, wrongIn) {
  const [r, w] = [count(rightIn), count(wrongIn)];
  if (![r, w].every(whole)) return { error: 'marksErrWhole' };
  const right = r ?? 0;
  const wrong = w ?? 0;
  if (right + wrong > sec.questions) return { error: 'marksErrSection' };
  // right × max / questions keeps 35 right of 35 at exactly 30 when 35 questions carry 30 marks.
  const plus = (right * sec.max) / sec.questions;
  const minus = wrong * sec.cut;
  return { right, wrong, left: sec.questions - right - wrong, plus: round2(plus), minus: round2(minus), total: round2(plus - minus), max: sec.max, raw: { plus, minus } };
}

// The whole paper. inputs: { [section key]: { right, wrong } }. Sections with counted: false are scored but left out of the total.
export function scorePaper(exam, inputs) {
  const rows = exam.sections.map((s) => ({ key: s.key, counted: s.counted !== false, ...scoreSection(s, inputs[s.key]?.right ?? '', inputs[s.key]?.wrong ?? '') }));
  const bad = rows.filter((r) => r.error);
  if (bad.length) return { rows, error: true };
  const counted = rows.filter((r) => r.counted);
  // Add the unrounded marks, so that rounding happens once, on the total.
  const plus = counted.reduce((n, r) => n + r.raw.plus, 0);
  const minus = counted.reduce((n, r) => n + r.raw.minus, 0);
  const right = rows.reduce((n, r) => n + r.right, 0);
  const wrong = rows.reduce((n, r) => n + r.wrong, 0);
  return {
    rows, error: false, total: round2(plus - minus), max: round2(counted.reduce((n, r) => n + r.max, 0)), plus: round2(plus), minus: round2(minus),
    right, wrong, left: rows.reduce((n, r) => n + r.left, 0), accuracy: right + wrong ? Math.round((right / (right + wrong)) * 1000) / 10 : null,
  };
}

// The marks a qualifying percentage stands for on this paper's counted total.
export const percentOf = (max, percent) => round2((max * percent) / 100);
