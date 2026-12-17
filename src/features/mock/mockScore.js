// Scores a finished mock test: right, wrong and left per section, and marks with negative marking.
import { round2 } from '../../shared/lib/timeText.js';

// Marks for n questions of a section. A section with its own marks (sectionMarks for sectionQuestions questions,
// such as IBPS PO maths: 30 marks for 35 questions) is worked out as one fraction so 35 × 30/35 stays exactly 30.
const marksOf = (s, n, marksPerQuestion) => (s.sectionMarks != null ? (n * s.sectionMarks) / s.sectionQuestions : n * marksPerQuestion);

// negValue is the marks cut for one wrong answer; with negOfQuestion it is a share of that question's own marks (IBPS: one fourth).
export function scoreMock(sections, answers, marksPerQuestion, negValue, negOfQuestion = false) {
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
    const cut = negOfQuestion ? negValue * marksOf(s, wrong, marksPerQuestion) : wrong * negValue;
    return { name: s.name, right, wrong, left, marks: round2(marksOf(s, right, marksPerQuestion) - cut), max: round2(marksOf(s, s.questions.length, marksPerQuestion)) };
  });
  const sum = (k) => rows.reduce((n, r) => n + r[k], 0);
  return { rows, right: sum('right'), wrong: sum('wrong'), left: sum('left'), total: round2(sum('marks')), max: round2(sum('max')) };
}
