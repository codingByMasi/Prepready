// Build time: the marks calculator's data, joining each exam's name with its official marking rules and last cut-off.
import { examsIn } from '../content/catalog.js';
import { markCategories, markingFor } from '../content/marking.js';
import { pick } from '../shared/i18n/i18n.js';

export function marksData(country, lang) {
  const marking = markingFor(country);
  const rules = Object.fromEntries((marking?.exams || []).map((m) => [m.exam, m]));
  const exams = examsIn(country).filter((e) => rules[e.id]).map((e) => {
    const { exam, ...rule } = rules[e.id];
    return { ...rule, id: exam, name: pick(e.name, lang), neg: pick(e.negative.label, lang) };
  });
  return { exams, categories: markCategories };
}
