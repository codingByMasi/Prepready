// Keeps the ids of questions answered wrong, in this browser only (no account). Newest first, at most 200, never throws.
import { readJson, writeJson } from '../../shared/lib/localStore.js';

const KEY = 'readyprep.mistakes.v1';
export const MAX_MISTAKES = 200;

const valid = (e) => e && typeof e.id === 'string' && e.id.length > 0 && e.id.length < 120 && Number.isFinite(e.at);

// Every saved mistake as { id, at }, newest first. Broken or old data is skipped.
export function readMistakes(store) {
  const list = readJson(KEY, [], store);
  return Array.isArray(list) ? list.filter(valid) : [];
}

// Adds questions answered wrong. A question already in the list moves to the top; the oldest drop off past 200.
export function addMistakes(ids, store, now = Date.now()) {
  const fresh = [...new Set(ids.filter((id) => typeof id === 'string' && id))];
  if (!fresh.length) return readMistakes(store);
  const keep = readMistakes(store).filter((e) => !fresh.includes(e.id));
  const list = [...fresh.map((id) => ({ id, at: now })), ...keep].slice(0, MAX_MISTAKES);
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

// Called on every answer in practice sets, quizzes and the daily quiz: a wrong answer is saved, a right one changes nothing.
export function noteAnswer(q, chosen, store) {
  if (q && chosen !== undefined && chosen !== q.answer) addMistake(q.id, store);
}
