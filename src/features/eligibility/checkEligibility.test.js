// Edge tests for the eligibility checker: the cut-off day, one day either side, and each relaxation.
import { describe, expect, it } from 'vitest';
import { eligibilityFor } from '../../content/eligibility.js';
import { checkEligibility } from './checkEligibility.js';
import { addMonths, addYears, ageOn, makeDate, showDate } from './dateMath.js';

const rules = eligibilityFor('in').cycles;
const rule = (exam) => rules.find((r) => r.exam === exam);
const base = { category: 'UR', pwbd: false, esm: false, serviceMonths: 0, qual: '10th' };
const check = (exam, dob, more = {}) => checkEligibility(rule(exam), { ...base, dob, ...more });

describe('date sums', () => {
  it('reads real dates only', () => {
    expect(makeDate(29, 2, 2004)).toBe('2004-02-29');
    expect(makeDate(29, 2, 2005)).toBeNull();
    expect(makeDate(31, 4, 2005)).toBeNull();
    expect(makeDate('', 1, 2005)).toBeNull();
  });
  it('moves by months and years', () => {
    expect(addMonths('2005-01-31', 1)).toBe('2005-02-28');
    expect(addYears('1993-01-02', -5)).toBe('1988-01-02');
    expect(addMonths('2000-11-15', 14)).toBe('2002-01-15');
  });
  it('counts age in years, months and days', () => {
    expect(ageOn('2008-01-01', '2026-01-01')).toEqual({ years: 18, months: 0, days: 0 });
    expect(ageOn('2008-01-02', '2026-01-01')).toEqual({ years: 17, months: 11, days: 30 });
    expect(ageOn('2027-01-01', '2026-01-01')).toBeNull();
    expect(showDate('2026-01-01')).toBe('01.01.2026');
  });
});

describe('RRB Group D CEN 09/2025 (18 to 33 on 01.01.2026)', () => {
  it('youngest edge: born 01.01.2008 is in, 02.01.2008 is out', () => {
    expect(check('rrb-group-d', '2008-01-01').state).toBe('yes');
    expect(check('rrb-group-d', '2008-01-02')).toMatchObject({ state: 'no', reasons: ['young'] });
    expect(check('rrb-group-d', '2007-12-31').state).toBe('yes');
  });
  it('oldest edge for UR: born 02.01.1993 is in, 01.01.1993 is out', () => {
    expect(check('rrb-group-d', '1993-01-02')).toMatchObject({ state: 'yes', upperAge: 33, earliestDob: '1993-01-02' });
    expect(check('rrb-group-d', '1993-01-01')).toMatchObject({ state: 'no', reasons: ['old'] });
    expect(check('rrb-group-d', '1993-01-03').state).toBe('yes');
  });
  it.each([['EWS', 0, '1993-01-02'], ['OBC', 3, '1990-01-02'], ['SC', 5, '1988-01-02'], ['ST', 5, '1988-01-02']])(
    '%s gets %i years', (category, years, edge) => {
      expect(check('rrb-group-d', edge, { category })).toMatchObject({ state: 'yes', upperAge: 33 + years });
      expect(check('rrb-group-d', addYears(edge, 0).replace(/-02$/, '-01'), { category }).state).toBe('no');
    },
  );
  it('PwBD gets 10, 13 or 15 years', () => {
    expect(check('rrb-group-d', '1983-01-02', { pwbd: true })).toMatchObject({ state: 'yes', upperAge: 43, ground: 'pwbd' });
    expect(check('rrb-group-d', '1983-01-01', { pwbd: true }).state).toBe('no');
    expect(check('rrb-group-d', '1978-01-02', { pwbd: true, category: 'SC' })).toMatchObject({ state: 'yes', upperAge: 48 });
    expect(check('rrb-group-d', '1980-01-02', { pwbd: true, category: 'OBC' }).upperAge).toBe(46);
  });
  it('ex-servicemen: service is taken off the age, then 3, 6 or 8 years', () => {
    // Born 02.01.1988 (38 on the day) with 2 years of service: counted as 36, limit 36.
    expect(check('rrb-group-d', '1988-01-02', { esm: true, serviceMonths: 24 })).toMatchObject({ state: 'yes', ground: 'esm', deducted: true });
    expect(check('rrb-group-d', '1988-01-01', { esm: true, serviceMonths: 24 }).state).toBe('no');
    expect(check('rrb-group-d', '1983-01-02', { esm: true, serviceMonths: 24, category: 'SC' }).state).toBe('yes');
  });
  it('ex-serviceman with under 6 months of service gets no ex-serviceman relaxation', () => {
    const r = check('rrb-group-d', '1992-06-01', { esm: true, serviceMonths: 5 });
    expect(r).toMatchObject({ state: 'no', esmShort: true });
    expect(check('rrb-group-d', '2000-06-01', { esm: true, serviceMonths: 5 })).toMatchObject({ state: 'yes', esmShort: true });
  });
  it('relaxations are not added together', () => {
    // SC (5) and PwBD SC (15): the biggest one, 15, not 20.
    expect(check('rrb-group-d', '1978-01-01', { pwbd: true, category: 'SC' }).state).toBe('no');
  });
  it('needs 10th, ITI or higher', () => {
    expect(check('rrb-group-d', '2000-06-01', { qual: 'below10' })).toMatchObject({ state: 'no', reasons: ['qual'] });
    expect(check('rrb-group-d', '2000-06-01', { qual: 'iti' }).state).toBe('yes');
  });
});

describe('SSC GD 2026 (18 to 23 on 01.01.2026)', () => {
  it('edges: 02.01.2003 to 01.01.2008', () => {
    expect(check('ssc-gd', '2003-01-02').state).toBe('yes');
    expect(check('ssc-gd', '2003-01-01').state).toBe('no');
    expect(check('ssc-gd', '2008-01-01').state).toBe('yes');
    expect(check('ssc-gd', '2008-01-02').state).toBe('no');
  });
  it.each([['OBC', '2000-01-02', 26], ['SC', '1998-01-02', 28], ['ST', '1998-01-02', 28], ['EWS', '2003-01-02', 23]])(
    '%s edge %s, upper age %i', (category, edge, upper) => {
      expect(check('ssc-gd', edge, { category })).toMatchObject({ state: 'yes', upperAge: upper });
      expect(check('ssc-gd', edge.replace(/-02$/, '-01'), { category }).state).toBe('no');
    },
  );
  it('PwBD cannot apply', () => {
    expect(check('ssc-gd', '2004-06-01', { pwbd: true })).toMatchObject({ state: 'no', reasons: ['pwbd'] });
  });
  it('ex-servicemen: 3 years after service is taken off', () => {
    expect(check('ssc-gd', '1999-01-02', { esm: true, serviceMonths: 12 })).toMatchObject({ state: 'yes', ground: 'esm' });
    expect(check('ssc-gd', '1999-01-01', { esm: true, serviceMonths: 12 }).state).toBe('no');
  });
  it('says "check the notice" when only adding ex-serviceman and category relaxations would make it', () => {
    // SC alone allows from 02.01.1998; ESM alone (1 year service) from 02.01.1999; both added from 02.01.1994.
    expect(check('ssc-gd', '1996-01-02', { esm: true, serviceMonths: 12, category: 'SC' }).state).toBe('check');
    expect(check('ssc-gd', '1994-01-01', { esm: true, serviceMonths: 12, category: 'SC' }).state).toBe('no');
  });
});

describe('RRB NTPC CEN 07/2025', () => {
  it('is not confirmed, but still shows the age on 01.01.2026', () => {
    expect(check('rrb-ntpc', '2005-03-15')).toEqual({ state: 'unconfirmed', age: { years: 20, months: 9, days: 17 } });
  });
});

describe('cycles where some relaxations are not on the site yet', () => {
  const cgl = rules.find((r) => r.id === 'ssc-cgl-2026-18-27');
  const steno = rules.find((r) => r.id === 'ssc-steno-2026-c');
  const go = (r, dob, more = {}) => checkEligibility(r, { ...base, qual: 'graduate', dob, ...more });
  it('SSC CGL 18 to 27 on 01-08-2026: edges and the OBC and SC relaxations', () => {
    expect(go(cgl, '1999-08-02').state).toBe('yes');
    expect(go(cgl, '1999-08-01').state).toBe('no');
    expect(go(cgl, '2008-08-01').state).toBe('yes');
    expect(go(cgl, '2008-08-02').reasons).toContain('young');
    expect(go(cgl, '1996-08-02', { category: 'OBC' }).state).toBe('yes');
    expect(go(cgl, '1996-08-01', { category: 'OBC' }).state).toBe('no');
    expect(go(cgl, '1994-08-02', { category: 'SC' })).toMatchObject({ state: 'yes', upperAge: 32 });
  });
  it('a category whose relaxation is not on the site gives "check", never a wrong "no"', () => {
    const r = go(cgl, '1998-01-01', { category: 'EWS' });
    expect(r).toMatchObject({ state: 'check', unknownRelax: true });
    expect(go(steno, '1990-01-01', { category: 'OBC' }).state).toBe('check');
    expect(go(steno, '1990-01-01').state).toBe('no');
  });
  it('PwBD and ex-servicemen without rules on the site also give "check" when over age', () => {
    expect(go(steno, '1990-01-01', { pwbd: true }).state).toBe('check');
    expect(go(steno, '1990-01-01', { esm: true, serviceMonths: 60 }).state).toBe('check');
    expect(go(steno, '2000-01-01', { pwbd: true }).state).toBe('yes');
  });
  it('qualification is still checked', () => {
    expect(go(cgl, '2000-01-01', { qual: '12th' }).reasons).toEqual(['qual']);
  });
});
