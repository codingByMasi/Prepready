// Build time: the short questions and answers of a later exam stage's pages (RRB NTPC CBT 2), built only from the stage pack and its sets.
import { makeT } from '../shared/i18n/i18n.js';
import { joinList } from './seoFit.js';

// "General Awareness 50, Mathematics 35 and ..." from [{ name, questions }].
const split = (rows, t) => joinList(rows.map((s) => t('stgFaqPart', { name: s.name, n: s.questions })), t('seoAnd'));
const secs = (min, q) => Math.round((min * 60) / q);

// The stage guide: count, marking, the difference from CBT 1, PwBD time and who is called.
export function guideFaq(d, lang) {
  const t = makeT(lang);
  const s = d.stage;
  const c = d.compare;
  const who = d.facts[0];
  return [
    { q: t('stgFaqCountQ', { name: s.name }), a: t('stgFaqCountA', { q: s.questions, min: s.minutes, split: split(d.sections, t), m: s.marksPerQuestion, ref: s.ref }) },
    { q: t('stgFaqNegQ', { name: s.name }), a: t('stgFaqNegA', { neg: s.neg, first: c.first }) },
    {
      q: t('stgFaqDiffQ', { name: s.name, first: c.first }),
      a: t('stgFaqDiffA', {
        first: c.first, short: s.short, q1: c.total[0], q2: c.total[1], min: s.minutes,
        split1: split(c.rows.map((r) => ({ name: r.name, questions: r.n[0] })), t), split2: split(d.sections, t),
        s1: secs(c.minutes[0], c.total[0]), s2: secs(c.minutes[1], c.total[1]),
      }),
    },
    { q: t('stgFaqPwbdQ', { name: s.name }), a: t('stgFaqPwbdA', { pwbd: s.pwbdMinutes, min: s.minutes, ref: s.ref }) },
    { q: t('stgFaqWhoQ', { name: s.name }), a: t('stgFaqWhoA', { value: who.value, ref: who.ref }) },
  ];
}

// The practice page: how many free questions, and where they come from.
export function practiceFaq(d, lang) {
  const t = makeT(lang);
  const s = d.stage;
  const n = d.groups.reduce((k, g) => k + g.count, 0);
  const sets = d.groups.reduce((k, g) => k + g.sets.length, 0);
  const have = d.groups.map((g) => ({ name: g.name, questions: g.count }));
  return [
    { q: t('stgPracFaqQ', { name: s.name }), a: t('stgPracFaqA', { n, sets, split: split(have, t) }) },
    { q: t('stgPracFaqOldQ', { name: s.name }), a: t('stgPracFaqOldA') },
  ];
}

// The mock page: its marking and the exam screen.
export function mockFaq(d, lang) {
  const t = makeT(lang);
  const s = d.stage;
  const m = d.mock;
  return [
    { q: t('stgMockFaqQ', { name: s.name, n: m.n }), a: t('stgMockFaqA', { q: m.count, min: m.minutes, m: s.marksPerQuestion, neg: s.neg, ref: s.ref }) },
    { q: t('stgMockFaqScreenQ'), a: t('stgMockFaqScreenA') },
  ];
}
