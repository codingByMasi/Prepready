// Tests the physical standards check at every limit in the notice and 0.1 cm either side.
import { describe, expect, it } from 'vitest';
import { checkBmi, checkPhysical, meets, readCm } from './checkPhysical.js';
import { physicalFor } from '../../content/physical.js';

const data = physicalFor('in');
const step = (v, d) => Math.round((v + d) * 10) / 10;
const row = (res, key) => res.rows.find((r) => r.key === key);

describe('reading a measurement', () => {
  it('empty is not filled, nonsense and out of range is bad', () => {
    expect(readCm('', 100, 230)).toBeNull();
    expect(readCm('abc', 100, 230)).toBe('bad');
    expect(readCm('99.9', 100, 230)).toBe('bad');
    expect(readCm('170.04', 100, 230)).toBe(1700);
  });
  it('compares in tenths so 162.5 is not lost to rounding', () => {
    expect(meets(162.5, 162.5)).toBe(true);
    expect(meets(162.4, 162.5)).toBe(false);
    expect(meets(0.1 + 0.2, 0.3)).toBe(true);
  });
});

describe.each(data.groups.map((g) => [g.id, g]))('%s', (id, g) => {
  it.each(['male', 'female'])('%s height: limit meets, 0.1 cm below fails, 0.1 cm above meets', (gender) => {
    const limit = g.height[gender];
    const at = (h) => checkPhysical(g, { gender, height: String(h), chestU: '', chestE: '' });
    expect(row(at(limit), 'height').ok).toBe(true);
    expect(row(at(step(limit, -0.1)), 'height').ok).toBe(false);
    expect(row(at(step(limit, 0.1)), 'height').ok).toBe(true);
    expect(at(step(limit, -0.1)).state).toBe('no');
  });

  it('male chest: unexpanded limit and 5 cm expansion, 0.1 cm either side', () => {
    const { unexpanded: u, expansion: x } = g.chest;
    const tall = step(g.height.male, 1);
    const at = (cu, ce) => checkPhysical(g, { gender: 'male', height: String(tall), chestU: String(cu), chestE: String(ce) });
    expect(at(u, step(u, x)).state).toBe('yes');
    expect(row(at(step(u, -0.1), step(u, x)), 'chest').ok).toBe(false);
    expect(at(step(u, 0.1), step(u, x + 0.1)).state).toBe('yes');
    expect(row(at(u, step(u, x - 0.1)), 'expansion').ok).toBe(false);
    expect(at(u, step(u, x - 0.1)).state).toBe('no');
    expect(at(u, step(u, x + 0.1)).state).toBe('yes');
  });

  it('female: height alone decides, chest is not taken', () => {
    const res = checkPhysical(g, { gender: 'female', height: String(g.height.female), chestU: '70', chestE: '71' });
    expect(res.state).toBe('yes');
    expect(res.rows.map((r) => r.key)).toEqual(['height']);
  });
});

describe('unfinished or wrong input', () => {
  const g = data.groups[0];
  it('waits until every male measure is in', () => {
    expect(checkPhysical(g, { gender: 'male', height: '172', chestU: '', chestE: '' }).state).toBe('incomplete');
    expect(checkPhysical(g, { gender: 'male', height: '172', chestU: '81', chestE: '' }).state).toBe('incomplete');
  });
  it('a failed measure shows no even before the rest is in', () => {
    expect(checkPhysical(g, { gender: 'male', height: '160', chestU: '', chestE: '' }).state).toBe('no');
  });
  it('expanded smaller than unexpanded is flagged, not passed', () => {
    const res = checkPhysical(g, { gender: 'male', height: '172', chestU: '82', chestE: '80' });
    expect(res.bad).toEqual(['chestE']);
    expect(res.state).toBe('incomplete');
  });
});

describe('BMI at the medical test (corrigendum of 29.04.2026)', () => {
  const bmi = data.bmi;
  // At 170 cm, (1.7 m)^2 = 2.89, so 18 is 52.02 kg and 25 is 72.25 kg.
  const at = (weight) => checkBmi(bmi, { height: '170', weight: String(weight) });
  it('18 and 25 are in range, just outside is not', () => {
    expect(at(52.02)).toEqual({ value: 18, ok: true });
    expect(at(51.99).ok).toBe(false);
    expect(at(72.25)).toEqual({ value: 25, ok: true });
    expect(at(72.3).ok).toBe(false);
  });
  it('needs a height and a sensible weight', () => {
    expect(checkBmi(bmi, { height: '', weight: '60' })).toEqual({ needHeight: true });
    expect(checkBmi(bmi, { height: '170', weight: '5' })).toEqual({ bad: true });
    expect(checkBmi(bmi, { height: '170', weight: '' })).toBeNull();
  });
});
