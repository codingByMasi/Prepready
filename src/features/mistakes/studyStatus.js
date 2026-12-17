// Reads this browser's study status for one day: daily quiz days in a row, revisions due, mistakes and saved questions.
import { readDaily, streak } from '../daily/dailyStore.js';
import { dueMistakes, readMistakes } from './mistakesStore.js';
import { readSaved } from '../saved/savedStore.js';

export function studyStatus(day, store) {
  const list = readMistakes(store);
  return { streak: streak(readDaily(store), day), due: dueMistakes(list, day).length, mistakes: list.length, saved: readSaved(store).length };
}
