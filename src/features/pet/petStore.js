// Saves the fastest 1000 m run time a student checked, per exam and per men's or women's standard, in this browser only.
import { readJson, writeJson } from '../../shared/lib/localStore.js';
import { FASTEST, SLOWEST } from './runTime.js';

const KEY = 'readyprep.pet.v1';
export const petGenders = ['male', 'female'];

const usable = (x) => x && Number.isInteger(x.best) && x.best >= FASTEST && x.best < SLOWEST;

// { male: { best, at }, female: { best, at } } for an exam, leaving out anything broken.
export function readBest(exam, store) {
  const all = readJson(KEY, {}, store);
  const own = all && typeof all === 'object' ? all[exam] : null;
  const out = {};
  for (const g of petGenders) if (own && usable(own[g])) out[g] = { best: own[g].best, at: own[g].at || 0 };
  return out;
}

// Records one checked time; keeps it only when it is faster than the saved best. Returns { best, at, isNew }.
export function saveRun(exam, gender, seconds, store, now = Date.now()) {
  const all = readJson(KEY, {}, store);
  const safe = all && typeof all === 'object' ? all : {};
  const old = readBest(exam, store)[gender];
  if (old && old.best <= seconds) return { ...old, isNew: false };
  const entry = { best: seconds, at: now };
  writeJson(KEY, { ...safe, [exam]: { ...(safe[exam] || {}), [gender]: entry } }, store);
  return { ...entry, isNew: true };
}
