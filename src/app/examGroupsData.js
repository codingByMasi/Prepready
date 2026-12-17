// Build time: the country's exams in groups for the home page: central groups first, then one group per state.
import { examsIn } from '../content/catalog.js';
import { examGroups, states } from '../content/examGroups.js';
import { pick } from '../shared/i18n/i18n.js';

export function examGroupsFor(country, lang) {
  const list = examsIn(country);
  const central = examGroups.filter((g) => g.id !== 'state')
    .map((g) => ({ id: g.id, name: pick(g.name, lang), exams: list.filter((e) => e.group === g.id).map((e) => e.id) }));
  const byState = states
    .map((s) => ({ id: `state-${s.id}`, name: pick(s.name, lang), state: true, exams: list.filter((e) => e.group === 'state' && e.state === s.id).map((e) => e.id) }));
  return [...central, ...byState].filter((g) => g.exams.length);
}
