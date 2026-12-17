// Build time: the marks calculator's data in one language, from the exams it can score.
import { calcExams } from '../content/calcExams.js';
import { markCategories } from '../content/marking.js';
import { examGroups } from '../content/examGroups.js';
import { pick } from '../shared/i18n/i18n.js';

const local = (x, lang) => (x && typeof x === 'object' && 'en' in x ? pick(x, lang) : x);

function localExam(e, lang) {
  return {
    ...e, name: pick(e.name, lang), neg: pick(e.negLabel, lang), negLabel: undefined, note: local(e.note, lang),
    sections: e.sections.map((s) => ({ ...s, name: pick(s.name, lang) })),
    source: { ...e.source, name: pick(e.source.name, lang) },
    pass: e.pass && { ...e.pass, ref: pick(e.pass.ref, lang) },
    official: { name: pick(e.official.name, lang), url: e.official.url },
    cutoffs: e.cutoffs && e.cutoffs.map((c) => ({
      ...c, cycle: pick(c.cycle, lang), stage: pick(c.stage, lang), scope: pick(c.scope, lang),
      source: { ...c.source, name: pick(c.source.name, lang) }, rows: c.rows.map((r) => ({ ...r, label: pick(r.label, lang) })),
    })),
  };
}

export function marksData(country, lang) {
  const exams = calcExams(country).map((e) => localExam(e, lang));
  const groups = examGroups.filter((g) => exams.some((e) => e.group === g.id)).map((g) => ({ id: g.id, name: pick(g.name, lang) }));
  return { exams, groups, categories: markCategories };
}
