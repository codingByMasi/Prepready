// Turns a route object into its address, and lists the other-language versions of a page.
import { countryById, siteLangs } from '../content/countries.js';

export const infoPages = ['about', 'how-we-check', 'privacy', 'contact'];

// How many full mock tests each exam has.
export const mockNumbers = [1, 2, 3];

export function pathFor(r) {
  switch (r.kind) {
    case 'world': return '/';
    case 'country': return `/${r.country}/${r.lang}/`;
    case 'exam': return `/${r.country}/${r.lang}/${r.exam}/`;
    case 'practiceIndex': return `/${r.country}/${r.lang}/practice/`;
    case 'set': return `/${r.country}/${r.lang}/practice/${r.set}/`;
    case 'daily': return `/${r.country}/${r.lang}/daily-quiz/`;
    case 'marks': return `/${r.country}/${r.lang}/marks-calculator/`;
    case 'typing': return `/${r.country}/${r.lang}/typing-test/`;
    case 'eligibility': return `/${r.country}/${r.lang}/eligibility/`;
    case 'dates': return `/${r.country}/${r.lang}/exam-dates/`;
    case 'gdPhysical': return `/${r.country}/${r.lang}/ssc-gd-physical/`;
    case 'scienceIndex': return `/${r.country}/${r.lang}/science/`;
    case 'scienceTopic': return `/${r.country}/${r.lang}/science/${r.topic}/`;
    case 'notesIndex': return `/${r.country}/${r.lang}/notes/`;
    case 'notesTopic': return `/${r.country}/${r.lang}/notes/${r.topic}/`;
    case 'mistakes': return `/${r.country}/${r.lang}/mistakes/`;
    case 'mock': return `/${r.country}/${r.lang}/${r.exam}/mock-test-${r.mock}/`;
    case 'info': return `/${r.lang}/${r.page}/`;
    default: return '/404';
  }
}

// Private pages (built from this browser's own data) that search engines should not list.
export const isNoindex = (r) => r.kind === 'notFound' || r.kind === 'mistakes';

// Languages this page exists in.
export function langsFor(r) {
  if (r.kind === 'world' || r.kind === 'notFound') return [];
  if (r.kind === 'info') return siteLangs;
  return countryById(r.country)?.langs || [];
}

// The same page in another language, or null.
export function inLang(r, lang) {
  return langsFor(r).includes(lang) ? { ...r, lang } : null;
}

// hreflang code, for example hi-IN.
export const hreflang = (r, lang) => (r.country ? `${lang}-${r.country.toUpperCase()}` : lang);
