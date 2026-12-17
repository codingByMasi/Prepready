// Loads the current affairs items (one file per month, written from PIB press releases) and gives them newest first (build time only).
const files = import.meta.glob('./currentAffairs/*-*.js', { eager: true, import: 'default' });

export { caCategories } from './caCategories.js';

// PIB is the Government of India's press office, so these pages exist for India only.
const caCountries = ['in'];

// Questions get ids from their item, so a question id never has to be typed by hand: ca-...-q1, ca-...-q2.
const withIds = (item) => ({ ...item, questions: item.questions.map((q, i) => ({ ...q, id: `${item.id}-q${i + 1}` })) });

const byNewest = (a, b) => (a.date === b.date ? a.id.localeCompare(b.id) : b.date.localeCompare(a.date));

// [{ month: '2026-12', items: [...] }], newest month first; items newest first inside each month.
export const caMonths = Object.entries(files)
  .map(([path, items]) => ({ month: path.match(/(\d{4}-\d{2})\.js$/)[1], items: items.map(withIds).sort(byNewest) }))
  .sort((a, b) => b.month.localeCompare(a.month));

export const caItems = caMonths.flatMap((m) => m.items);

export const currentAffairsIn = (country) => (caCountries.includes(country) ? caMonths : []);
export const caMonth = (country, month) => currentAffairsIn(country).find((m) => m.month === month) || null;

// The practice id a monthly quiz saves its score under; the "current-affairs-" prefix keeps it apart from every set slug.
export const caQuizSlug = (month) => `current-affairs-${month}`;
export const caDailySlug = 'current-affairs-daily';

// Questions of the newest items, newest first, until there are at least `min`: the daily quiz picks its 10 from these.
export function latestQuestions(country, min = 30) {
  const out = [];
  for (const item of currentAffairsIn(country).flatMap((m) => m.items)) {
    if (out.length >= min) break;
    out.push(...item.questions.map((q) => ({ q, item })));
  }
  return out;
}
