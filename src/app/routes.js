// Turns a route object into its address, and lists the other-language versions of a page.
import { countryById, siteLangs } from '../content/countries.js';

export const infoPages = ['about', 'how-we-check', 'privacy', 'contact'];

export function pathFor(r) {
  switch (r.kind) {
    case 'world': return '/';
    case 'country': return `/${r.country}/${r.lang}/`;
    case 'exam': return `/${r.country}/${r.lang}/${r.exam}/`;
    case 'practiceIndex': return `/${r.country}/${r.lang}/practice/`;
    case 'set': return `/${r.country}/${r.lang}/practice/${r.set}/`;
    case 'info': return `/${r.lang}/${r.page}/`;
    default: return '/404';
  }
}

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
