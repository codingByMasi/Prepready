// Saves the chosen days and hours of each exam's study plan in this browser only, the same way mock and practice scores are saved.
import { readJson, writeJson } from '../../shared/lib/localStore.js';
import { cleanChoice } from './buildPlan.js';

const KEY = 'readyprep.studyplan.v1';

// The saved { days, hours } for an exam, or null when nothing (or nothing usable) was saved.
export function readPlanChoice(exam, store) {
  const saved = readJson(KEY, {}, store)?.[exam];
  if (!saved) return null;
  const c = cleanChoice(saved);
  return c.days === saved.days && c.hours === saved.hours ? c : null;
}

export function savePlanChoice(exam, choice, store) {
  const all = readJson(KEY, {}, store);
  const next = { ...(all && typeof all === 'object' ? all : {}), [exam]: cleanChoice(choice) };
  writeJson(KEY, next, store);
  return next[exam];
}
