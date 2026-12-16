// Picks words for a language and fills {placeholders}.
import { en } from './en.js';
import { hi } from './hi.js';

const all = { en, hi };

export const words = (lang) => all[lang] || en;

// fill('Answered {a} of {n}', { a: 1, n: 5 }) -> 'Answered 1 of 5'
export const fill = (text, vars = {}) => String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));

// Content objects are { en: ..., hi: ... }; fall back to English.
export const pick = (obj, lang) => (obj && (obj[lang] ?? obj.en)) ?? '';

export const makeT = (lang) => {
  const w = words(lang);
  return (key, vars) => fill(w[key] ?? en[key] ?? key, vars);
};
