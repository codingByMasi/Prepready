// Checks the SSC GD physical standards file: official source, both languages, and every number against the notice.
import { describe, expect, it } from 'vitest';
import { physicalFor } from './physical.js';
import { examById } from './catalog.js';
import { officialHost } from './examDates.js';

const data = physicalFor('in');

// Typed again from the SSC GD 2026 notice, paras 12.4, 12.5.1.3 and 12.5.2.3: [male height, female height, chest unexpanded].
const fromNotice = {
  general: [170, 157, 80], st: [162.5, 150, 76], 'st-north-east': [157, 147.5, 76], 'st-lwe': [160, 147.5, 76],
  hill: [165, 155, 78], 'north-east-states': [162.5, 152.5, 77], gta: [157, 152.5, 77],
};

describe('SSC GD physical standards for India', () => {
  it('comes from the official notice on ssc.gov.in', () => {
    expect(data.notice.url.startsWith('https://')).toBe(true);
    expect(officialHost(data.notice.url)).toBe(true);
    expect(data.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(data.notice.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(examById('in', data.exam)).toBeTruthy();
  });

  it('has every group in the notice, once, with names in both languages', () => {
    expect(data.groups.map((g) => g.id).sort()).toEqual(Object.keys(fromNotice).sort());
    for (const g of data.groups) expect(g.name.en && g.name.hi, g.id).toBeTruthy();
  });

  it.each(data.groups.map((g) => [g.id, g]))('%s: numbers match the notice', (id, g) => {
    const [male, female, chest] = fromNotice[id];
    expect(g.height).toEqual({ male, female });
    expect(g.chest).toEqual({ unexpanded: chest, expansion: 5 });
    expect(g.heightPara).toMatch(/^12\.5\.1\./);
    expect(g.chestPara).toMatch(/^12\.5\.2\./);
  });

  it('no relaxed limit is above the general one', () => {
    const base = data.groups.find((g) => g.id === 'general');
    for (const g of data.groups) {
      expect(g.height.male).toBeLessThanOrEqual(base.height.male);
      expect(g.height.female).toBeLessThanOrEqual(base.height.female);
      expect(g.chest.unexpanded).toBeLessThanOrEqual(base.chest.unexpanded);
    }
  });

  it('BMI rule matches the corrigendum of 29.04.2026, also on ssc.gov.in', () => {
    const c = data.bmi.corrigendum;
    expect(officialHost(c.url)).toBe(true);
    expect(c.date).toBe('2026-04-29');
    expect(c.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect([data.bmi.min, data.bmi.max, data.bmi.para]).toEqual([18, 25, '2(d)(iv)']);
    expect(data.notice.date).toBe('2025-12-01');
  });

  it('race matches para 12.4', () => {
    expect(data.race.para).toBe('12.4');
    expect(data.race.other).toEqual({ male: { metres: 5000, minutes: 24 }, female: { metres: 1600, minutes: 8.5 } });
    expect(data.race.ladakh).toEqual({ male: { metres: 1600, minutes: 7 }, female: { metres: 800, minutes: 5 } });
  });
});
