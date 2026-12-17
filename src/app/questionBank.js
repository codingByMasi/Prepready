// Build time: every practice question of a country in one language, keyed by id, for the "My mistakes" page to look up.
import { setsIn } from '../content/catalog.js';
import { scienceIn } from '../content/science.js';
import { awarenessIn } from '../content/awareness.js';
import { languageIn } from '../content/language.js';
import { pedagogyIn } from '../content/pedagogy.js';
import { pick } from '../shared/i18n/i18n.js';

// Where each kind of question lives on the site: practice sets, science quizzes, and the quiz notes pages (GA, English, Hindi, pedagogy).
const sources = (country, lang) => [
  ...setsIn(country).map((s) => ({ s, title: s.title, href: `/${country}/${lang}/practice/${s.slug}/` })),
  ...scienceIn(country).map((s) => ({ s, title: s.name, href: `/${country}/${lang}/science/${s.slug}/` })),
  ...[...awarenessIn(country), ...languageIn(country), ...pedagogyIn(country)].map((s) => ({ s, title: s.name, href: `/${country}/${lang}/notes/${s.slug}/` })),
];

// { [id]: { q, options, answer, explain, title, href } }. Two questions with one id would mix up answers, so the build stops.
export function questionBank(country, lang) {
  const bank = {};
  for (const { s, title, href } of sources(country, lang)) {
    for (const q of s.questions) {
      if (bank[q.id]) throw new Error(`Question id ${q.id} is used twice`);
      bank[q.id] = { q: pick(q.q, lang), options: pick(q.options, lang), answer: q.answer, explain: pick(q.explain, lang), title: pick(title, lang), href };
    }
  }
  return bank;
}

// Where the browser fetches the bank from.
export const bankUrl = (country, lang) => `/data/${country}/${lang}/questions.json`;
