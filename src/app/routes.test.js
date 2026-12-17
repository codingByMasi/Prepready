// Checks addresses and language versions.
import { describe, expect, it } from 'vitest';
import { inLang, pathFor, hreflang } from './routes.js';

describe('routes', () => {
  it('builds addresses', () => {
    expect(pathFor({ kind: 'world' })).toBe('/');
    expect(pathFor({ kind: 'country', country: 'in', lang: 'hi' })).toBe('/in/hi/');
    expect(pathFor({ kind: 'set', country: 'in', lang: 'en', set: 'x' })).toBe('/in/en/practice/x/');
    expect(pathFor({ kind: 'info', lang: 'hi', page: 'about' })).toBe('/hi/about/');
    expect(pathFor({ kind: 'dates', country: 'in', lang: 'en' })).toBe('/in/en/exam-dates/');
    expect(pathFor({ kind: 'eligibility', country: 'in', lang: 'hi' })).toBe('/in/hi/eligibility/');
    expect(pathFor({ kind: 'gdPhysical', country: 'in', lang: 'en' })).toBe('/in/en/ssc-gd-physical/');
    expect(pathFor({ kind: 'scienceIndex', country: 'in', lang: 'hi' })).toBe('/in/hi/science/');
    expect(pathFor({ kind: 'scienceTopic', country: 'in', lang: 'en', topic: 'light' })).toBe('/in/en/science/light/');
    expect(pathFor({ kind: 'notesIndex', country: 'in', lang: 'hi' })).toBe('/in/hi/notes/');
    expect(pathFor({ kind: 'notesTopic', country: 'in', lang: 'en', topic: 'time-and-work' })).toBe('/in/en/notes/time-and-work/');
    expect(pathFor({ kind: 'weightage', country: 'in', lang: 'hi', exam: 'rrb-group-d' })).toBe('/in/hi/rrb-group-d/topic-weightage/');
  });
  it('switches language only where the page exists', () => {
    expect(inLang({ kind: 'exam', country: 'in', lang: 'en', exam: 'ssc-gd' }, 'hi').lang).toBe('hi');
    expect(inLang({ kind: 'exam', country: 'in', lang: 'en', exam: 'ssc-gd' }, 'fr')).toBeNull();
    expect(inLang({ kind: 'world' }, 'hi')).toBeNull();
    expect(hreflang({ country: 'in' }, 'hi')).toBe('hi-IN');
  });
});
