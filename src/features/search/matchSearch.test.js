// Checks the search matcher on the real index: English, Hindi and Hinglish searches find the right pages, best first.
import { describe, expect, it } from 'vitest';
import { searchIndex } from '../../app/searchIndex.js';
import { MAX_RESULTS, prepareIndex, searchSite } from './matchSearch.js';

const site = { en: prepareIndex(searchIndex('in', 'en')), hi: prepareIndex(searchIndex('in', 'hi')) };
const urls = (lang, q) => searchSite(site[lang], q).map((r) => r.u);
const top = (lang, q, n) => urls(lang, q).slice(0, n);

describe('search matcher: Hinglish', () => {
  it('"railway bharti" finds the railway exam guides first', () => {
    for (const lang of ['en', 'hi']) {
      const first = top(lang, 'railway bharti', 10);
      expect(first[0]).toBe(`/in/${lang}/notes/indian-railways/`);
      expect(first).toContain(`/in/${lang}/rrb-group-d/`);
      expect(first).toContain(`/in/${lang}/rrb-ntpc/`);
      expect(first.some((u) => u.includes('ibps'))).toBe(false);
    }
  });
  it('"samanya gyan" and "saamanya gyaan" find the notes list, general awareness sets and notes', () => {
    for (const q of ['samanya gyan', 'saamanya gyaan', 'Samanya Gyan', 'सामान्य ज्ञान']) {
      for (const lang of ['en', 'hi']) {
        expect(top(lang, q, 1), q).toEqual([`/in/${lang}/notes/`]);
        expect(top(lang, q, 5), q).toContain(`/in/${lang}/practice/indian-geography-set-1/`);
        expect(top(lang, q, MAX_RESULTS), q).toContain(`/in/${lang}/notes/indian-constitution/`);
      }
    }
  });
  it('"ganit" finds the maths notes and maths sets', () => {
    const all = urls('hi', 'ganit');
    expect(top('hi', 'ganit', 6)).toContain('/in/hi/notes/');
    expect(all).toContain('/in/hi/notes/percentage/');
    expect(all).toContain('/in/hi/practice/percentage-set-1/');
    expect(all).not.toContain('/in/hi/practice/indian-polity-set-1/');
  });
  it('"police sipahi" finds the police constable guides first', () => {
    for (const lang of ['en', 'hi']) {
      const first = top(lang, 'police sipahi', 6);
      expect(first).toContain(`/in/${lang}/up-police-constable/`);
      expect(first).toContain(`/in/${lang}/bihar-police-constable/`);
    }
  });
  it('finds topics from common romanised words', () => {
    expect(top('en', 'bijli', 1)).toEqual(['/in/en/science/electricity/']);
    expect(top('en', 'pratishat', 4)).toContain('/in/en/notes/percentage/');
    expect(top('hi', 'samvidhan', 1)).toEqual(['/in/hi/notes/indian-constitution/']);
    expect(top('en', 'typing', 1)).toEqual(['/in/en/typing-test/']);
    expect(top('hi', 'galtiyan', 1)).toEqual(['/in/hi/mistakes/']);
    expect(top('en', 'daroga', 6)).toContain('/in/en/up-police-si/');
  });
});

describe('search matcher: Hindi and English', () => {
  it('finds Hindi words on both language pages', () => {
    expect(top('hi', 'गणित', 6)).toContain('/in/hi/notes/');
    expect(top('en', 'प्रतिशत', 1)).toEqual(['/in/en/notes/percentage/']);
    expect(top('hi', 'पुलिस सिपाही', 6)).toContain('/in/hi/up-police-constable/');
    expect(top('hi', 'रेलवे भर्ती', 10)).toContain('/in/hi/rrb-group-d/');
    expect(top('hi', 'दरोगा', 6)).toContain('/in/hi/up-police-si/');
  });
  it('matches simple Hindi spelling differences', () => {
    expect(urls('hi', 'हिन्दी')).toEqual(urls('hi', 'हिंदी'));
    expect(urls('hi', 'अंग्रेजी')).toEqual(urls('hi', 'अंग्रेज़ी'));
    expect(urls('hi', 'हिन्दी').length).toBeGreaterThan(5);
  });
  it('puts the exam guide, its study plan and its mocks first for an exam name', () => {
    const first = top('en', 'ssc gd', 6);
    expect(first).toContain('/in/en/ssc-gd/');
    expect(first).toContain('/in/en/ssc-gd/study-plan/');
    expect(first).toContain('/in/en/ssc-gd/mock-test-1/');
    expect(top('en', 'rrb group d study plan', 1)).toEqual(['/in/en/rrb-group-d/study-plan/']);
    expect(top('hi', 'ntpc time table', 1)).toEqual(['/in/hi/rrb-ntpc/study-plan/']);
    expect(top('en', 'rrb group d mock 2', 1)).toEqual(['/in/en/rrb-group-d/mock-test-2/']);
    expect(top('en', 'percentage set 3', 1)).toEqual(['/in/en/practice/percentage-set-3/']);
  });
  it('matches the start of a word but whole short words only', () => {
    expect(top('en', 'perc', 1)).toEqual(['/in/en/notes/percentage/']);
    expect(urls('en', 'd').every((u) => !u.includes('direction'))).toBe(true);
  });
  it('ignores joining words unless they are all that was typed', () => {
    expect(urls('en', 'time and work')).toEqual(urls('en', 'time work'));
    expect(urls('hi', 'समय और कार्य')).toEqual(urls('hi', 'समय कार्य'));
    expect(urls('en', 'and').length).toBeGreaterThan(0);
  });
  it('returns nothing for an empty or unknown search', () => {
    expect(searchSite(site.en, '')).toEqual([]);
    expect(searchSite(site.en, '   !!! ')).toEqual([]);
    expect(searchSite(site.en, 'xyzzyqq')).toEqual([]);
  });
  it('can return more results than the page shows', () => {
    expect(urls('en', 'set').length).toBeGreaterThan(MAX_RESULTS);
  });
});

describe('search matcher: a bad index file', () => {
  it('drops entries that are not links on this site and survives junk', () => {
    const p = prepareIndex({ items: [
      { t: 'Good', u: '/in/en/good/', k: 'exam', d: 'fine', w: '' },
      { t: 'Elsewhere', u: '//evil.example/', k: 'exam' },
      { t: 'Script', u: 'javascript:alert(1)', k: 'exam' },
      { t: 'Odd kind', u: '/in/en/odd/', k: 'weird' },
      null, 5,
    ], aliases: ['not', 'a', 'map'] });
    expect(p.items.map((i) => i.u)).toEqual(['/in/en/good/', '/in/en/odd/']);
    expect(p.items[1].k).toBe('page');
    expect(p.aliases).toEqual({});
    expect(searchSite(p, 'good').map((i) => i.t)).toEqual(['Good']);
    expect(prepareIndex(null).items).toEqual([]);
    expect(prepareIndex({ items: 'x' }).items).toEqual([]);
  });
  it('uses only word lists from the alias map', () => {
    const p = prepareIndex({ items: [{ t: 'Maths notes', u: '/a/', k: 'notes' }], aliases: { ganit: ['maths'], bad: 'maths', toString: ['maths'] } });
    expect(searchSite(p, 'ganit')).toHaveLength(1);
    expect(searchSite(p, 'bad')).toHaveLength(0);
    expect(searchSite(p, 'constructor')).toHaveLength(0);
  });
});
