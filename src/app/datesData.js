// Build time: picks the exam dates for one country and language, in stage order, with exam names.
import { datesFor, stageOrder } from '../content/examDates.js';
import { examById } from '../content/catalog.js';
import { pick } from '../shared/i18n/i18n.js';

export function datesData(country, lang) {
  const d = datesFor(country);
  if (!d) return null;
  return {
    lastChecked: d.lastChecked,
    exams: d.exams.map((e) => ({
      id: e.exam,
      name: pick(examById(country, e.exam).name, lang),
      site: e.site,
      cycles: e.cycles.map((c) => ({
        id: c.id, name: pick(c.name, lang), current: c.current,
        rows: [...c.rows]
          .sort((a, b) => stageOrder.indexOf(a.stage) - stageOrder.indexOf(b.stage))
          .map((r) => ({ stage: r.stage, status: r.status, value: r.value ? pick(r.value, lang) : null, source: r.source })),
      })),
    })),
  };
}
