// Raw marks with negative marking: right × marks per question − wrong × marks cut per wrong answer.
import { round2 } from '../../shared/lib/timeText.js';

const count = (v) => (v === '' || v === null || v === undefined ? 0 : Number(v));

// Returns { error } for bad input, or { plus, minus, total, max, left } in marks.
export function marksFor(exam, rightIn, wrongIn) {
  const right = count(rightIn);
  const wrong = count(wrongIn);
  if (![right, wrong].every((n) => Number.isInteger(n) && n >= 0)) return { error: 'marksErrWhole' };
  if (right + wrong > exam.questions) return { error: 'marksErrTooMany' };
  const plus = right * exam.marksPerQuestion;
  const minus = wrong * exam.negValue;
  return {
    plus: round2(plus), minus: round2(minus), total: round2(plus - minus),
    max: exam.questions * exam.marksPerQuestion, left: exam.questions - right - wrong,
  };
}
