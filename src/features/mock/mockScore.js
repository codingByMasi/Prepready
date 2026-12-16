// Scores a finished mock test: right, wrong and left per section, and marks with negative marking.
import { round2 } from '../../shared/lib/timeText.js';

export function scoreMock(sections, answers, marksPerQuestion, negValue) {
  const rows = sections.map((s) => {
    let right = 0;
    let wrong = 0;
    for (const q of s.questions) {
      const a = answers[q.id];
      if (a === undefined) continue;
      if (a === q.answer) right += 1;
      else wrong += 1;
    }
    const left = s.questions.length - right - wrong;
    return { name: s.name, right, wrong, left, marks: round2(right * marksPerQuestion - wrong * negValue), max: s.questions.length * marksPerQuestion };
  });
  const sum = (k) => rows.reduce((n, r) => n + r[k], 0);
  return { rows, right: sum('right'), wrong: sum('wrong'), left: sum('left'), total: round2(sum('marks')), max: sum('max') };
}
