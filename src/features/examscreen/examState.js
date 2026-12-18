// The five question states of a computer-based exam screen, and their counts for the summary before submitting.
export const STATES = ['answered', 'notAnswered', 'notVisited', 'marked', 'answeredMarked'];

// An answer that is also marked for review is still an answer: it counts in the score.
export function stateOf(id, { answers, marked, visited }) {
  const has = answers[id] !== undefined;
  if (marked[id]) return has ? 'answeredMarked' : 'marked';
  if (has) return 'answered';
  return visited[id] ? 'notAnswered' : 'notVisited';
}

export function countStates(questions, st) {
  const out = Object.fromEntries(STATES.map((s) => [s, 0]));
  for (const q of questions) out[stateOf(q.id, st)] += 1;
  return out;
}
