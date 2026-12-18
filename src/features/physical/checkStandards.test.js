// Checks the multi-exam physical standards: limits from the notices, edges at the limit, expansion and weight.
import { describe, expect, it } from 'vitest';
import { checkStandards, measuresOf } from './checkStandards.js';
import { standardsFor } from '../../content/standards.js';
import { examById } from '../../content/catalog.js';
import { officialSource } from '../../content/officialSource.js';

const data = standardsFor('in');
const entry = (id) => data.entries.find((e) => e.id === id);
const group = (id, g) => entry(id).groups.find((x) => x.id === g);

describe('physical standards data', () => {
  it.each(data.entries.map((e) => [e.id, e]))('%s: official source, real exams, both languages', (id, e) => {
    expect(officialSource(e.source.url)).toBe(true);
    for (const x of e.exams) expect(examById('in', x), x).toBeTruthy();
    for (const t of [e.name, e.source.ref, ...Object.values(e.tests), ...e.notes, ...e.groups.map((g) => g.name)]) {
      expect(t.en && t.hi).toBeTruthy();
      const nums = (x) => (x.match(/\d+(\.\d+)?/g) || []).sort().join(' ');
      expect(nums(t.hi), t.en).toBe(nums(t.en));
    }
    for (const g of e.groups) {
      expect(g.male || g.female).toBeTruthy();
      for (const l of [g.male, g.female].filter(Boolean)) {
        expect(l.height).toBeGreaterThanOrEqual(140);
        expect(l.height).toBeLessThanOrEqual(175);
        if (l.chestE !== undefined) expect(l.chestE).toBeGreaterThan(l.chestU);
      }
    }
  });
  it('has the numbers typed again from the notices', () => {
    expect(group('up-police-constable-2026', 'other').male).toEqual({ height: 168, chestU: 79, chestE: 84, expansion: 5 });
    expect(group('up-police-constable-2026', 'st').female).toEqual({ height: 147, weight: 40 });
    expect(group('rpf-constable-2024', 'sc-st').male).toEqual({ height: 160, chestU: 76.2, chestE: 81.2 });
    expect(group('capf-ac-2026', 'all').male).toEqual({ height: 165, chestU: 81, weight: 50 });
    expect(group('haryana-police-constable-2026', 'reserved').female).toEqual({ height: 156 });
  });
});

describe('checking a person', () => {
  const up = group('up-police-constable-2026', 'other').male;
  it('meets every limit exactly at the limit', () => {
    expect(checkStandards(up, { height: '168', chestU: '79', chestE: '84' }).state).toBe('yes');
  });
  it('fails one tenth of a cm below', () => {
    const r = checkStandards(up, { height: '167.9', chestU: '79', chestE: '84' });
    expect(r.state).toBe('no');
    expect(r.rows.find((x) => x.key === 'height').ok).toBe(false);
  });
  it('checks expansion as expanded minus unexpanded', () => {
    const r = checkStandards(up, { height: '170', chestU: '80', chestE: '84.5' });
    expect(r.rows.find((x) => x.key === 'expansion')).toMatchObject({ value: 4.5, ok: false });
  });
  it('waits for every measure, and rejects nonsense', () => {
    expect(checkStandards(up, { height: '170' }).state).toBe('incomplete');
    expect(checkStandards(up, { height: '300' }).bad).toContain('height');
    expect(checkStandards(up, { height: '170', chestU: '85', chestE: '80' }).bad).toContain('chestE');
  });
  it('checks weight where the notice sets one', () => {
    const w = group('up-police-constable-2026', 'other').female;
    expect(measuresOf(w)).toEqual(['height', 'weight']);
    expect(checkStandards(w, { height: '152', weight: '39.9' }).state).toBe('no');
    expect(checkStandards(w, { height: '152', weight: '40' }).state).toBe('yes');
  });
  it('height only where that is all the notice gives', () => {
    expect(checkStandards({ height: 157 }, { height: '157' }).state).toBe('yes');
  });
});
