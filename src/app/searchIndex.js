// Build time: the site search index of one country and language, made from the same page list as the sitemap, so it never goes stale.
import { allRoutes, dataFor } from './pageData.js';
import { pathFor } from './routes.js';
import { pageSeo } from './pageSeo.js';
import { examById, setBySlug } from '../content/catalog.js';
import { groupById, stateById } from '../content/examGroups.js';
import { scienceTopic } from '../content/science.js';
import { notesTopic } from '../content/notes.js';
import { awarenessTopic } from '../content/awareness.js';
import { languageTopic } from '../content/language.js';
import { pedagogyTopic } from '../content/pedagogy.js';
import { searchAliases } from '../content/searchAliases.js';
import { makeT, pick } from '../shared/i18n/i18n.js';
import { normalize, romanKey, tokens } from '../shared/lib/searchText.js';

const tEn = makeT('en');
const tHi = makeT('hi');
// A content name or an interface word in both languages, so a Hindi search also finds an English page and the other way round.
const both = (obj) => (obj ? [pick(obj, 'en'), pick(obj, 'hi')] : []);
const bothT = (key, vars) => [tEn(key, vars), tHi(key, vars)];

// Short titles for the one-of-a-kind pages: lists ('page') and tools ('tool').
const pageTitles = {
  practiceIndex: ['practiceTitle', 'page'], scienceIndex: ['sciIndexTitle', 'page'], notesIndex: ['notesIndexTitle', 'page'],
  daily: ['dailyTitle', 'tool'], marks: ['marksTitle', 'tool'], typing: ['typingTitle', 'tool'], dates: ['datesTitle', 'tool'],
  eligibility: ['eligTitle', 'tool'], gdPhysical: ['physTitle', 'tool'], mistakes: ['mistakesTitle', 'tool'], saved: ['savedTitle', 'tool'],
  standards: ['stdTitle', 'tool'], normalisation: ['normTitle', 'page'], cutoffIndex: ['cutIndexTitle', 'page'],
  caHub: ['caHubTitle', 'page'], caDaily: ['caDailyTitle', 'tool'],
};
const infoTitles = { about: 'aboutTitle', 'how-we-check': 'howTitle', privacy: 'privacyTitle', contact: 'contactTitle' };
// Pages that are not results: the home pages (every result is reachable from them) and the search page itself.
const notSearched = new Set(['world', 'country', 'search', 'notFound']);

const examWords = (e) => [...both(e.name), ...both(e.fullName), ...both(groupById(e.group)?.name), ...both(stateById(e.state)?.name), e.id.replace(/-/g, ' ')];
const quizTopic = (country, slug) => notesTopic(country, slug) || awarenessTopic(country, slug) || languageTopic(country, slug) || pedagogyTopic(country, slug);

// The page's own search-result title and description (the version that fits, not the list of shorter options).
const fittedSeo = (r) => {
  const d = dataFor(r);
  return pageSeo(r, d, d.seo);
};

// { title, kind, words, desc } for one page. Page kinds added later still get found, by their SEO title.
function describe(r, lang) {
  const t = makeT(lang);
  switch (r.kind) {
    case 'exam': {
      const e = examById(r.country, r.exam);
      return { title: pick(e.name, lang), kind: 'exam', desc: pick(e.fullName, lang), words: [...examWords(e), ...bothT('examPattern')] };
    }
    case 'mock': {
      const e = examById(r.country, r.exam);
      return { title: t('mockSeoTitle', { exam: pick(e.name, lang), n: r.mock }), kind: 'mock', words: [...examWords(e), ...bothT('searchKind_mock')] };
    }
    case 'set': {
      const s = setBySlug(r.country, r.set);
      const subject = `subject_${s.subject}`;
      return {
        title: pick(s.title, lang), kind: 'set', desc: `${t('setMeta', { n: s.questions.length, level: t(`level_${s.level}`) })} · ${t(subject)}`,
        words: [...both(s.title), ...both(s.topicName), ...bothT(subject), ...bothT('searchKind_set')],
      };
    }
    case 'scienceTopic': {
      const s = scienceTopic(r.country, r.topic);
      return { title: pick(s.name, lang), kind: 'notes', desc: pick(s.summary, lang), words: [...both(s.name), ...bothT('subject_science'), ...bothT('sciIndexShort')] };
    }
    case 'notesTopic': {
      const s = quizTopic(r.country, r.topic);
      return { title: pick(s.name, lang), kind: 'notes', desc: pick(s.summary, lang), words: [...both(s.name), ...bothT(`subject_${s.area}`), ...bothT('notesIndexShort')] };
    }
    case 'cutoff': {
      const e = examById(r.country, r.exam);
      return { title: t('cutTitle', { exam: pick(e.name, lang) }), kind: 'page', words: [...examWords(e), ...bothT('cutIndexShort')] };
    }
    case 'weightage': {
      const e = examById(r.country, r.exam);
      return { title: t('wtTitle', { exam: pick(e.name, lang) }), kind: 'page', words: [...examWords(e), ...bothT('wtCrumb'), ...bothT('wtSearchWords')] };
    }
    case 'studyPlan': {
      const e = examById(r.country, r.exam);
      return { title: t('spTitle', { exam: pick(e.name, lang) }), kind: 'page', words: [...examWords(e), ...bothT('spCrumb'), ...bothT('spSearchWords')] };
    }
    case 'stage': case 'stagePractice': case 'stageMock': {
      // A later stage (RRB NTPC CBT 2): found by its exam's words and "cbt 2", "second stage", "dusra charan" (the Hinglish list adds more).
      const e = examById(r.country, r.exam);
      const kind = r.kind === 'stageMock' ? 'mock' : 'page';
      return { title: fittedSeo(r).title, kind, words: [...examWords(e), ...bothT('stgSearchWords'), ...(kind === 'mock' ? bothT('searchKind_mock') : [])] };
    }
    case 'pet': case 'petChecker': {
      // The PET guide (a page) and the run checker (a tool): found by the exam's words and "PET", "physical test", "run", "daud".
      const e = examById(r.country, r.exam);
      const name = pick(e.name, lang);
      const title = r.kind === 'pet' ? t('petGuideLink', { exam: name }) : t('petCkTitle', { exam: name });
      return { title, kind: r.kind === 'pet' ? 'page' : 'tool', words: [...examWords(e), ...bothT('petSearchWords')] };
    }
    case 'info':
      return { title: t(infoTitles[r.page]), kind: 'page', words: bothT(infoTitles[r.page]) };
    default: {
      const [key, kind] = pageTitles[r.kind] || [];
      return key ? { title: t(key), kind, words: bothT(key) } : { title: fittedSeo(r).title, kind: 'page', words: [] };
    }
  }
}

// Cuts a description to about 160 characters at a word break.
const short = (s) => (s.length <= 160 ? s : `${s.slice(0, 160).replace(/\s+\S*$/, '')}…`);

// The pages of one country and language (and the site pages in that language) that search can show.
const searchedRoutes = (country, lang) => allRoutes().filter((r) => !notSearched.has(r.kind) && r.lang === lang && (r.kind === 'info' || r.country === country));

// One result: t title, d description, k kind, u address, w extra search words (normalised, without the title's own words).
function item(r, lang) {
  const { title, kind, desc, words } = describe(r, lang);
  const own = new Set(tokens(title));
  const extra = [...new Set(words.flatMap((w) => tokens(w)))].filter((w) => !own.has(w));
  return { t: title, d: short(desc ?? fittedSeo(r).description), k: kind, u: pathFor(r), w: extra.join(' ') };
}

// The Hinglish list as { romanised key: [normalised words to look for] }. A key written twice would hide one meaning, so the build stops.
export function aliasMap(list = searchAliases) {
  const map = {};
  const row = {};
  list.forEach(([forms, meanings], i) => {
    const found = [...new Set(meanings.flatMap((m) => tokens(m)))];
    for (const form of forms.split(' ')) {
      const key = romanKey(normalize(form));
      if (key in row && row[key] !== i) throw new Error(`Search alias "${form}" is in two rows`);
      row[key] = i;
      map[key] = found;
    }
  });
  return map;
}

// Search shows equally good results in index order, so exam guides are placed: guides with full mock tests first, then the
// bigger pack (more facts, syllabus and notes), then by address. Never by the order of the pack files.
const hasMocks = (e) => (e.patternConfirmed === false || e.mock === false ? 1 : 0);
const examOrder = (a, b) => hasMocks(a) - hasMocks(b) || JSON.stringify(b).length - JSON.stringify(a).length || a.id.localeCompare(b.id);

function examsInOrder(country, routes) {
  const at = routes.flatMap((r, i) => (r.kind === 'exam' ? [i] : []));
  const sorted = at.map((i) => routes[i]).sort((a, b) => examOrder(examById(country, a.exam), examById(country, b.exam)));
  const out = [...routes];
  at.forEach((i, k) => { out[i] = sorted[k]; });
  return out;
}

export const searchIndex = (country, lang) => ({ v: 1, aliases: aliasMap(), items: examsInOrder(country, searchedRoutes(country, lang)).map((r) => item(r, lang)) });
