// Checks "Useful for" and "Related" lists: real exams only, never the page's own exam, same state for state exams.
import { describe, expect, it } from 'vitest';
import { examsIn, setsIn } from '../content/catalog.js';
import { poolOf } from '../content/examGroups.js';
import { examFamilies, examLinks, examsUsing, relatedExams, sameTopicSets } from './relatedData.js';

describe('related data', () => {
  it('lists every exam whose practice uses a set, the set\'s own exams first', () => {
    const set = setsIn('in')[0];
    const users = examsUsing('in', set.exams);
    expect(users.slice(0, set.exams.length).map((e) => e.id)).toEqual(set.exams.filter((id) => examsIn('in').some((e) => e.id === id)));
    for (const e of users) expect(poolOf(e).some((id) => set.exams.includes(id))).toBe(true);
  });

  it('keeps related exams in the same group or state, without the exam itself', () => {
    for (const exam of examsIn('in')) {
      for (const r of relatedExams('in', exam, 'en')) {
        const other = examsIn('in').find((e) => e.id === r.id);
        expect(r.id).not.toBe(exam.id);
        if (exam.group === 'state') expect(other.state).toBe(exam.state);
        else expect(other.group).toBe(exam.group);
      }
    }
  });

  it('cuts long lists and counts the rest', () => {
    const { list, more } = examLinks(examsIn('in'), 'hi', 10);
    expect(list).toHaveLength(10);
    expect(more).toBe(examsIn('in').length - 10);
    expect(examFamilies([{ id: 'x', group: 'banking' }, { id: 'up-police', group: 'state' }, { id: 'y', group: 'ssc' }])).toEqual(['ssc', 'police', 'banking']);
  });

  it('finds other sets on the same topic only', () => {
    const set = setsIn('in')[0];
    for (const s of sameTopicSets('in', set, 'en')) expect(setsIn('in').find((x) => x.slug === s.slug).topic).toBe(set.topic);
  });
});
