// Raw marks from an answer key count: right × marks − wrong × (num/den), with accuracy and the marks lost to wrong answers.
import { round2 } from '../../shared/lib/timeText.js';

const count = (v) => (v === '' || v === null || v === undefined ? null : Number(v));
const whole = (n) => n === null || (Number.isInteger(n) && n >= 0);

// rule: { questions, marksPerQuestion, negative: { num, den } }. blank is optional; when given, the three must add up to the paper.
// Returns { error, sum? } or { plus, minus, total, max, left, attempted, accuracy } (accuracy null when nothing was attempted).
export function marksFor(rule, rightIn, wrongIn, blankIn = '') {
  const [r, w, b] = [count(rightIn), count(wrongIn), count(blankIn)];
  if (![r, w, b].every(whole)) return { error: 'marksErrWhole' };
  const right = r ?? 0;
  const wrong = w ?? 0;
  if (right + wrong > rule.questions) return { error: 'marksErrTooMany' };
  if (b !== null && right + wrong + b !== rule.questions) return { error: 'marksErrSum', sum: right + wrong + b };
  const plus = right * rule.marksPerQuestion;
  const minus = (wrong * rule.negative.num) / rule.negative.den;
  const attempted = right + wrong;
  return {
    plus: round2(plus), minus: round2(minus), total: round2(plus - minus),
    max: rule.questions * rule.marksPerQuestion, left: rule.questions - attempted, attempted,
    accuracy: attempted ? Math.round((right / attempted) * 1000) / 10 : null,
  };
}

// The marks a qualifying percentage stands for on this paper.
export const qualifyingMarks = (rule, percent) => round2((rule.questions * rule.marksPerQuestion * percent) / 100);
