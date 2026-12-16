// Picks the day's 10 questions from the pool: 3 maths, 3 reasoning, 2 science, 2 general awareness. Same date, same quiz.
import { seededShuffle } from '../../shared/lib/seeded.js';

export const dailyMix = [['maths', 3], ['reasoning', 3], ['science', 2], ['awareness', 2]];

export function pickDaily(pool, day) {
  return dailyMix.flatMap(([subject, k]) => seededShuffle(pool[subject] || [], `${day}/${subject}`).slice(0, k));
}
