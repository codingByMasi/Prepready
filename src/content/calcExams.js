// Build time: the exams the marks calculator can score, each with its sections, marks, negative marking, pass marks and official cut-offs.
import { examsIn } from './catalog.js';
import { markingFor } from './marking.js';
import { scoringFor } from './scoring.js';
import { cutoffTables } from './cutoffs.js';
import { officialSource } from './officialSource.js';

const num = (v) => typeof v === 'number' && Number.isFinite(v);

// An exam can be scored only when its pattern is confirmed and every section has a question count, marks and a known negative mark.
export function scorable(e) {
  if (e.patternConfirmed === false || !e.sections?.length || !num(e.negative?.value)) return false;
  return e.sections.every((s) => num(s.questions) && s.questions > 0 && (num(s.marks) || num(e.marksPerQuestion)));
}

// Each section's full marks and the marks cut for one wrong answer, after any exam-specific rule.
export function sectionsOf(e, rule = {}) {
  return e.sections.map((s, i) => {
    const max = num(s.marks) ? s.marks : s.questions * e.marksPerQuestion;
    const cut = rule.sectionCut ? rule.sectionCut[i] : e.negative.ofQuestion ? (e.negative.value * max) / s.questions : e.negative.value;
    return { key: `s${i}`, name: s.name, questions: s.questions, max, cut, counted: !(rule.notCounted || []).includes(i) };
  });
}

// Pass marks as one shape: { percent: { UR: 40, ... } or { ALL: 60 }, ref: { en, hi }, url }.
function passOf(m, rule) {
  if (m?.qualifying) return { percent: m.qualifying.percent, ref: { en: `${m.notice.no}, para ${m.qualifying.para}`, hi: `${m.notice.no}, पैरा ${m.qualifying.para}` }, url: m.notice.url };
  if (rule.pass) return { percent: rule.pass.percent || { ALL: rule.pass.all }, ref: rule.pass.ref, url: rule.pass.url };
  return null;
}

export function calcExams(country) {
  const marking = Object.fromEntries((markingFor(country)?.exams || []).map((m) => [m.exam, m]));
  const rules = scoringFor(country);
  return examsIn(country).filter(scorable).map((e) => {
    const m = marking[e.id];
    const rule = rules[e.id] || {};
    const source = m
      ? { name: { en: m.notice.no, hi: m.notice.no }, url: m.notice.url, para: m.notice.para || null, checked: m.notice.checked }
      : { name: { en: e.source.name, hi: e.source.name }, url: e.source.url, para: null, checked: e.lastChecked };
    // A marking entry says itself whether it is confirmed; otherwise the pack's own source decides.
    const status = m ? m.status : officialSource(e.source.url) ? 'confirmed' : 'secondary';
    return {
      id: e.id, group: e.group, name: e.name, negLabel: e.negative.label, sections: sectionsOf(e, rule), status, source,
      board: m?.board || null, normalized: Boolean(m?.normalized), pass: passOf(m, rule), note: rule.note || null,
      cutoffs: cutoffTables(country, e.id), official: e.official,
    };
  });
}
