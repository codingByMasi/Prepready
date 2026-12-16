// Counts answered and correct questions, and picks the result message.
export function scoreSet(questions, chosen) {
  let answered = 0;
  let correct = 0;
  for (const q of questions) {
    if (chosen[q.id] === undefined) continue;
    answered += 1;
    if (chosen[q.id] === q.answer) correct += 1;
  }
  return { answered, correct, total: questions.length, done: answered === questions.length };
}

export const percent = (correct, total) => (total ? Math.round((correct / total) * 100) : 0);

export const resultMessageKey = (p) => (p >= 80 ? 'resultGreat' : p >= 50 ? 'resultOk' : 'resultLow');
