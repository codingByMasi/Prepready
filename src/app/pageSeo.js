// Build time: the final title (with and without the site name) and description of every page, written for what people search.
import { config } from '../config.js';
import { examById, setBySlug } from '../content/catalog.js';
import { stateById } from '../content/examGroups.js';
import { makeT, pick } from '../shared/i18n/i18n.js';
import { examSeo } from './seoExam.js';
import { capFirst, fitDescription, fitTitle, joinList } from './seoFit.js';
import { examFamilies, examsUsing } from './relatedData.js';

const lines = (text) => text.split('\n');
const titleCase = (s, lang) => (lang === 'en' ? capFirst(s) : s);

function setSeo(r, data, t) {
  const s = setBySlug(r.country, r.set);
  const lang = r.lang;
  const topic = pick(s.topicName, lang);
  const n = (s.slug.match(/-set-(\d+)$/) || [])[1];
  const fams = s.region ? [pick(stateById(s.region)?.name, lang)] : examFamilies(examsUsing(r.country, s.exams)).map((g) => t(`seoGroup_${g}`));
  const and = t('seoAnd');
  const titles = n ? [
    ...[3, 2, 1].filter((k) => k <= fams.length).map((k) => t('seoSetTitle', { topic: titleCase(topic, lang), exams: joinList(fams.slice(0, k), and), n })),
    t('seoSetTitleShort', { topic: titleCase(topic, lang), n }),
  ] : [];
  const level = lang === 'en' ? t(`level_${s.level}`).toLowerCase() : t(`level_${s.level}`);
  const descs = [3, 2, 1].filter((k) => k <= fams.length).flatMap((k) => lines(t('seoSetDesc', { title: data.set.title, count: s.questions.length, level, topic, exams: joinList(fams.slice(0, k), and) })));
  return { ...fitTitle([...titles, data.set.title]), description: fitDescription(descs) };
}

// Title options for a topic; a topic name with its own colon skips the options that add a second colon.
const topicTitles = (text, name) => lines(text).filter((o) => !(name.includes(':') && o.slice(name.length).includes(':')));

// A topic's summary, then the exams it is written for (up to three, by name), then a free-practice line; shorter mixes after.
function topicDesc(topic, tails, t) {
  const names = (topic.exams || []).map((e) => e.name).filter(Boolean);
  const fors = [3, 2, 1].filter((k) => k <= names.length).map((k) => t('seoForExams', { exams: joinList(names.slice(0, k), t('seoAnd')) }));
  const heads = [...fors.map((f) => `${topic.summary} ${f}`), topic.summary];
  return fitDescription([...heads.flatMap((h) => tails.map((x) => `${h} ${x}`)), ...heads]);
}

function notesSeo(r, data, t) {
  const { topic } = data;
  const name = titleCase(topic.name, r.lang);
  if (r.kind === 'scienceTopic' || data.quiz) {
    const key = r.kind === 'scienceTopic' ? 'seoSciTitle' : { awareness: 'seoGaTitle', pedagogy: 'seoPedTitle' }[topic.area] || 'seoLangTitle';
    const tails = lines(t('seoQuizTail'));
    return { ...fitTitle(topicTitles(t(key, { topic: name }), name)), description: topicDesc(topic, tails, t) };
  }
  const tails = lines(t('seoNotesTail'));
  return { ...fitTitle(topicTitles(t('seoNotesTitle', { topic: name }), name)), description: topicDesc(topic, tails, t) };
}

// base: the plain { title, description } from pageData. Returns { title, full, description }.
export function pageSeo(r, data, base) {
  const t = makeT(r.lang || 'en');
  switch (r.kind) {
    case 'world':
      return { title: base.title, full: `${config.siteName}: ${base.title}`, description: base.description };
    case 'exam':
      return examSeo(examById(r.country, r.exam), data.exam, data.mocks, r.lang);
    case 'mock': {
      const vars = { exam: data.mock.exam.name, n: r.mock, q: data.mock.count, min: data.mock.minutes };
      return { ...fitTitle(lines(t('seoMockTitle', vars))), description: fitDescription(lines(t('seoMockDesc', vars))) };
    }
    case 'set':
      return setSeo(r, data, t);
    case 'notesTopic':
    case 'scienceTopic':
      return notesSeo(r, data, t);
    default:
      // Plain pages may give shorter versions of their title and description on separate lines; the first that fits wins.
      return { ...fitTitle(lines(base.title)), description: fitDescription(lines(base.description)) };
  }
}
