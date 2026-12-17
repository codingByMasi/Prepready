// Build time: the current affairs hub, month, monthly quiz and daily quiz pages (data, titles and breadcrumbs) in the page language.
import { caDailySlug, caMonth, caQuizSlug, currentAffairsIn, latestQuestions } from '../content/currentAffairs.js';
import { makeT, pick } from '../shared/i18n/i18n.js';
import { showDate } from '../shared/lib/dates.js';
import { pathFor } from './routes.js';

// "December 2026" or "दिसंबर 2026".
export const monthName = (month, lang) => {
  const [y, m] = month.split('-').map(Number);
  return `${makeT(lang)(`caMonth_${m}`)} ${y}`;
};

// The PIB link for the page language: the Hindi release where one was found, else the English one.
const sourceFor = (item, lang) => ({ url: lang === 'hi' && item.source.urlHi ? item.source.urlHi : item.source.url, hiMissing: lang === 'hi' && !item.source.urlHi });

const localItem = (item, lang) => ({
  id: item.id, date: item.date, dateText: showDate(item.date, lang), category: item.category,
  title: pick(item.title, lang), summary: pick(item.summary, lang), source: sourceFor(item, lang), questions: item.questions.length,
});

// One quiz question in the shape the practice engine uses, with where it came from for the footer.
const localQuestion = (q, item, month, lang) => ({
  id: q.id, q: pick(q.question, lang), options: pick(q.options, lang), answer: q.answer, explain: pick(q.explanation, lang),
  item: item.id, itemTitle: pick(item.title, lang), month, src: sourceFor(item, lang).url,
});

const crumb = (name, r) => ({ name, path: pathFor(r) });
const hubCrumbs = (country, lang) => {
  const t = makeT(lang);
  return [crumb(t('home'), { kind: 'country', country, lang }), crumb(t('caHubTitle'), { kind: 'caHub', country, lang })];
};

const monthSummary = (m, lang) => ({ month: m.month, name: monthName(m.month, lang), items: m.items.length, questions: m.items.reduce((n, i) => n + i.questions.length, 0) });

export function caHubData(country, lang) {
  const months = currentAffairsIn(country);
  if (!months.length) return null;
  return { crumbs: hubCrumbs(country, lang), months: months.map((m) => monthSummary(m, lang)), latest: months.flatMap((m) => m.items).slice(0, 10).map((i) => ({ ...localItem(i, lang), month: i.date.slice(0, 7) })) };
}

export function caMonthData(country, month, lang) {
  const m = caMonth(country, month);
  if (!m) return null;
  const all = currentAffairsIn(country);
  const i = all.indexOf(m);
  const near = (x) => (x ? { month: x.month, name: monthName(x.month, lang) } : null);
  return {
    crumbs: [...hubCrumbs(country, lang), crumb(monthName(month, lang), { kind: 'caMonth', country, lang, month })],
    ...monthSummary(m, lang), list: m.items.map((it) => localItem(it, lang)), newer: near(all[i - 1]), older: near(all[i + 1]),
  };
}

export function caQuizData(country, month, lang) {
  const m = caMonth(country, month);
  if (!m) return null;
  const t = makeT(lang);
  const name = monthName(month, lang);
  return {
    crumbs: [...hubCrumbs(country, lang), crumb(name, { kind: 'caMonth', country, lang, month }), crumb(t('caQuizCrumb'), { kind: 'caQuiz', country, lang, month })],
    ...monthSummary(m, lang),
    set: { slug: caQuizSlug(month), title: t('caQuizTitle', { month: name }), next: null, questions: m.items.flatMap((it) => it.questions.map((q) => localQuestion(q, it, month, lang))) },
  };
}

export function caDailyData(country, lang) {
  const pool = latestQuestions(country);
  if (!pool.length) return null;
  const t = makeT(lang);
  return {
    crumbs: [...hubCrumbs(country, lang), crumb(t('caDailyCrumb'), { kind: 'caDaily', country, lang })],
    slug: caDailySlug, title: t('caDailyTitle'), latest: pool[0].item.date, latestText: showDate(pool[0].item.date, lang),
    pool: pool.map(({ q, item }) => localQuestion(q, item, item.date.slice(0, 7), lang)),
  };
}

// True for exams whose sections, syllabus or pattern facts (from the official notice) name current affairs or general awareness: their guides link to the hub.
const CA_WORDS = /current affairs|current events|general awareness/i;
export const caForExam = (e) => CA_WORDS.test(JSON.stringify([e.sections.map((s) => s.name?.en), (e.syllabus || []).map((s) => [s.name?.en, s.topics?.en]), (e.facts || []).map((f) => f.value?.en)]));

// Every current affairs page of a country, for the page list.
export function caRoutes(country, lang) {
  const months = currentAffairsIn(country);
  if (!months.length) return [];
  return [
    { kind: 'caHub', country, lang }, { kind: 'caDaily', country, lang },
    ...months.flatMap((m) => [{ kind: 'caMonth', country, lang, month: m.month }, { kind: 'caQuiz', country, lang, month: m.month }]),
  ];
}

// Titles and descriptions for the four kinds of page.
function caSeo(r, d, t) {
  switch (r.kind) {
    case 'caHub': return { title: t('caHubSeoTitle'), description: t('caHubSeoDesc', { month: d.months[0].name }) };
    case 'caMonth': return { title: t('caMonthSeoTitle', { month: d.name }), description: t('caMonthSeoDesc', { month: d.name, n: d.items, q: d.questions }) };
    case 'caQuiz': return { title: t('caQuizSeoTitle', { month: d.name }), description: t('caQuizSeoDesc', { month: d.name, q: d.questions }) };
    default: return { title: t('caDailySeoTitle'), description: t('caDailySeoDesc', { date: d.latestText }) };
  }
}

// The data of any current affairs page, with its title, description and breadcrumbs (for the BreadcrumbList in the head); null if it does not exist.
export function caPageData(r) {
  const make = { caHub: () => caHubData(r.country, r.lang), caMonth: () => caMonthData(r.country, r.month, r.lang), caQuiz: () => caQuizData(r.country, r.month, r.lang), caDaily: () => caDailyData(r.country, r.lang) }[r.kind];
  const d = make && make();
  return d ? { seo: { ...caSeo(r, d, makeT(r.lang)), crumbs: d.crumbs }, ...d } : null;
}

export const hasCurrentAffairs = (country) => currentAffairsIn(country).length > 0;
