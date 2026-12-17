// Saves daily quiz scores in this browser only, and counts the run of days in a row.
import { readJson, writeJson } from '../../shared/lib/localStore.js';
import { dayBefore } from '../../shared/lib/timeText.js';

const KEY = 'readyprep.daily.v1';

export const readDaily = (store) => readJson(KEY, {}, store);

// Keeps the best score for the day and returns the updated record.
export function saveDaily(day, score, total, store) {
  const all = readDaily(store);
  all[day] = { best: Math.max(score, all[day]?.best ?? 0), total };
  writeJson(KEY, all, store);
  return all;
}

// Days in a row with a finished quiz, ending today (or yesterday, if today is not done yet).
export function streak(all, today) {
  let day = all[today] ? today : dayBefore(today);
  let n = 0;
  while (all[day]) {
    n += 1;
    day = dayBefore(day);
  }
  return n;
}

// Removes every saved daily quiz score (and so the run of days) from this browser.
export const clearDaily = (store) => writeJson(KEY, {}, store);
