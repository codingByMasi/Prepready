// Saves mock test results in this browser only: best and last marks for each mock.
import { readJson, writeJson } from '../../shared/lib/localStore.js';

const KEY = 'readyprep.mocks.v1';

export const readMocks = (store) => readJson(KEY, {}, store);

export function saveMock(id, total, max, store, now = Date.now()) {
  const all = readMocks(store);
  const old = all[id];
  all[id] = { best: Math.max(total, old?.best ?? -Infinity), last: total, max, attempts: (old?.attempts ?? 0) + 1, at: now };
  writeJson(KEY, all, store);
  return all[id];
}
