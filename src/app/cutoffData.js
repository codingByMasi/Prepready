// Build time: the cut-off history pages, one per exam with official cut-offs, and the list page.
import { cutoffsFor } from '../content/cutoffs.js';
import { examById } from '../content/catalog.js';
import { calcExams } from '../content/calcExams.js';
import { pick } from '../shared/i18n/i18n.js';

// Exams on the list page as "not on the site yet", because no official result PDF could be read for them (see the check-later list).
export const cutoffPending = ['ssc-cgl', 'rrb-group-d', 'up-police-constable'];

const localTable = (c, lang) => ({
  ...c, cycle: pick(c.cycle, lang), stage: pick(c.stage, lang), scope: pick(c.scope, lang),
  source: { ...c.source, name: pick(c.source.name, lang) }, rows: c.rows.map((r) => ({ ...r, label: pick(r.label, lang) })),
});

export const cutoffExams = (country) => (cutoffsFor(country)?.exams || []).map((e) => e.exam);

export function cutoffData(country, exam, lang) {
  const file = cutoffsFor(country);
  const entry = file?.exams.find((e) => e.exam === exam);
  const e = examById(country, exam);
  if (!entry || !e) return null;
  return {
    lastChecked: file.lastChecked, exam: { id: e.id, name: pick(e.name, lang), official: { name: pick(e.official.name, lang), url: e.official.url } },
    tables: entry.tables.map((c) => localTable(c, lang)), inCalc: calcExams(country).some((x) => x.id === exam),
  };
}

export function cutoffIndexData(country, lang) {
  const file = cutoffsFor(country);
  if (!file) return null;
  const name = (id) => pick(examById(country, id)?.name, lang);
  return {
    lastChecked: file.lastChecked,
    exams: file.exams.map((e) => ({ id: e.exam, name: name(e.exam), cycles: e.tables.map((c) => pick(c.cycle, lang)) })),
    pending: cutoffPending.filter((id) => examById(country, id)).map((id) => ({ id, name: name(id) })),
  };
}
