// Checks height and chest against one group's limits. At or above the limit meets it; values are compared in tenths of a cm.
const tenths = (v) => Math.round(Number(v) * 10);

// '' -> null (not filled), out of range or not a number -> 'bad', else tenths of a cm.
export function readCm(v, min, max) {
  if (v === '' || v === null || v === undefined) return null;
  const n = Number(v);
  if (!Number.isFinite(n) || n < min || n > max) return 'bad';
  return tenths(n);
}

export const meets = (value, limit) => tenths(value) >= tenths(limit);

export function checkPhysical(group, { gender, height, chestU, chestE }) {
  const rows = [];
  const bad = [];
  const h = readCm(height, 100, 230);
  if (h === 'bad') bad.push('height');
  else if (h !== null) rows.push({ key: 'height', ok: h >= tenths(group.height[gender]), limit: group.height[gender], value: h / 10, para: group.heightPara });

  let need = 1;
  if (gender === 'male') {
    need = 3;
    const u = readCm(chestU, 40, 150);
    const e = readCm(chestE, 40, 160);
    if (u === 'bad') bad.push('chestU');
    else if (u !== null) rows.push({ key: 'chest', ok: u >= tenths(group.chest.unexpanded), limit: group.chest.unexpanded, value: u / 10, para: group.chestPara });
    if (e === 'bad' || (e !== null && typeof u === 'number' && e < u)) bad.push('chestE');
    else if (e !== null && typeof u === 'number') {
      rows.push({ key: 'expansion', ok: e - u >= tenths(group.chest.expansion), limit: group.chest.expansion, value: (e - u) / 10, para: group.chestPara });
    }
  }

  let state = 'incomplete';
  if (rows.some((r) => !r.ok)) state = 'no';
  else if (rows.length === need && bad.length === 0) state = 'yes';
  return { state, rows, bad };
}

// BMI = weight in kg / (height in metres)^2, rounded to 0.01. The corrigendum rejects below min and above max, so the ends count as in range.
export function checkBmi(rule, { height, weight }) {
  if (weight === '' || weight === null || weight === undefined) return null;
  const w = Number(weight);
  if (!Number.isFinite(w) || w < 25 || w > 200) return { bad: true };
  const h = readCm(height, 100, 230);
  if (typeof h !== 'number') return { needHeight: true };
  const value = Math.round((w / ((h / 1000) ** 2)) * 100) / 100;
  return { value, ok: value >= rule.min && value <= rule.max };
}
