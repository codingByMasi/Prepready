// Keeps the ids of questions answered wrong, in this browser only (no account), with a simple revision plan. Newest first, at most 200, never throws.
import { readJson, writeJson } from '../../shared/lib/localStore.js';
import { dayBefore, localDay } from '../../shared/lib/timeText.js';

const KEY = 'readyprep.mistakes.v1';
export const MAX_MISTAKES = 200;
// Days until the next revision: a wrong answer comes back after 1 day; each right revision moves it to 3, then 7 days; one more right answer and it leaves the list.
export const REVISE_DAYS = [1, 3, 7];

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const valid = (e) => e && typeof e.id === 'string' && e.id.length > 0 && e.id.length < 120 && Number.isFinite(e.at);
const later = (day, n) => dayBefore(day, -n);
const today = (now) => localDay(new Date(now));

// Older entries were only { id, at }: they get step 0, due the day after they were saved.
const tidy = (e) => {
  const box = Number.isInteger(e.box) && e.box >= 0 && e.box < REVISE_DAYS.length ? e.box : 0;
  const due = typeof e.due === 'string' && DAY.test(e.due) ? e.due : later(today(e.at), REVISE_DAYS[0]);
  return { id: e.id, at: e.at, box, due };
};

// Every saved mistake as { id, at, box, due }, newest first. Broken or old data is skipped or tidied.
export function readMistakes(store) {
  const list = readJson(KEY, [], store);
  return Array.isArray(list) ? list.filter(valid).map(tidy) : [];
}

// Adds questions answered wrong. A question already in the list moves to the top and starts its revision again; the oldest drop off past 200.
export function addMistakes(ids, store, now = Date.now()) {
  const fresh = [...new Set(ids.filter((id) => typeof id === 'string' && id))];
  if (!fresh.length) return readMistakes(store);
  const keep = readMistakes(store).filter((e) => !fresh.includes(e.id));
  const due = later(today(now), REVISE_DAYS[0]);
  const list = [...fresh.map((id) => ({ id, at: now, box: 0, due })), ...keep].slice(0, MAX_MISTAKES);
  writeJson(KEY, list, store);
  return list;
}

export const addMistake = (id, store, now) => addMistakes([id], store, now);

export function removeMistakes(ids, store) {
  const drop = new Set(ids);
  const list = readMistakes(store).filter((e) => !drop.has(e.id));
  writeJson(KEY, list, store);
  return list;
}

export const removeMistake = (id, store) => removeMistakes([id], store);

// A right answer while revising: the question comes back later (3, then 7 days); after the last step it leaves the list.
export function reviseRight(id, store, now = Date.now()) {
  const list = readMistakes(store);
  const e = list.find((x) => x.id === id);
  if (!e) return list;
  const box = e.box + 1;
  const next = box >= REVISE_DAYS.length
    ? list.filter((x) => x !== e)
    : list.map((x) => (x === e ? { ...x, box, due: later(today(now), REVISE_DAYS[box]) } : x));
  writeJson(KEY, next, store);
  return next;
}

// Mistakes whose revision day has come (today or earlier), in list order.
export const dueMistakes = (list, day) => list.filter((e) => e.due <= day);

export function clearMistakes(store) {
  writeJson(KEY, [], store);
  return [];
}

// Called on every answer in practice sets, quizzes and the daily quiz: a wrong answer is saved, a right one changes nothing.
export function noteAnswer(q, chosen, store) {
  if (q && chosen !== undefined && chosen !== q.answer) addMistake(q.id, store);
}
