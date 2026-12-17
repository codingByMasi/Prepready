// Checks height, chest and weight against one exam group's limits for one gender. At or above each limit meets it.
import { readCm } from './checkPhysical.js';

// The measures this group asks for, in order. limits: { height, chestU?, chestE?, expansion?, weight? }.
export const measuresOf = (limits) => ['height', 'chestU', 'chestE', 'weight'].filter((k) => limits[k] !== undefined || (k === 'chestE' && limits.expansion !== undefined));

const ranges = { height: [100, 230], chestU: [40, 150], chestE: [40, 160], weight: [25, 200] };

// input: { height, chestU, chestE, weight } as typed. Returns { state: 'yes' | 'no' | 'incomplete', rows, bad }.
export function checkStandards(limits, input) {
  const rows = [];
  const bad = [];
  const v = {};
  for (const k of measuresOf(limits)) {
    const n = readCm(input[k], ...ranges[k]);
    if (n === 'bad') bad.push(k); else v[k] = n;
  }
  if (typeof v.chestE === 'number' && typeof v.chestU === 'number' && v.chestE < v.chestU) { bad.push('chestE'); v.chestE = null; }
  const add = (key, value, limit) => rows.push({ key, value: value / 10, limit, ok: value >= Math.round(limit * 10) });
  if (typeof v.height === 'number') add('height', v.height, limits.height);
  if (typeof v.chestU === 'number' && limits.chestU !== undefined) add('chestU', v.chestU, limits.chestU);
  if (typeof v.chestE === 'number' && limits.chestE !== undefined) add('chestE', v.chestE, limits.chestE);
  if (typeof v.chestE === 'number' && typeof v.chestU === 'number' && limits.expansion !== undefined) add('expansion', v.chestE - v.chestU, limits.expansion);
  if (typeof v.weight === 'number') add('weight', v.weight, limits.weight);
  const need = measuresOf(limits).length + (limits.chestE !== undefined && limits.expansion !== undefined ? 1 : 0);
  let state = 'incomplete';
  if (rows.some((r) => !r.ok)) state = 'no';
  else if (rows.length === need && bad.length === 0) state = 'yes';
  return { state, rows, bad };
}
