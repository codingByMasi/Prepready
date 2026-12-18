// Checks the topic weightage pages: every topic link points to a real page, English and Hindi tables have the same rows,
// the topics match the exam pack's official syllabus, the section counts come from the pack, and no topic count is guessed.
import { describe, expect, it } from 'vitest';
import { weightageFor } from '../content/weightage.js';
import { awarenessTopic } from '../content/awareness.js';
import { examById } from '../content/catalog.js';
import { pick } from '../shared/i18n/i18n.js';
import { allRoutes } from './pageData.js';
import { isNoindex, pathFor } from './routes.js';
import { linkTarget, studyOrder, weightageData } from './weightageData.js';

const file = weightageFor('in');
const pages = new Set(allRoutes().filter((r) => !isNoindex(r)).map(pathFor));
const both = (exam) => ({ en: weightageData('in', exam, 'en'), hi: weightageData('in', exam, 'hi') });

describe('topic weightage pages', () => {
  it('has a dated file and at least the RRB Group D page, in both languages', () => {
    expect(file.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(file.exams.map((e) => e.exam)).toContain('rrb-group-d');
    for (const lang of ['en', 'hi']) expect(pages.has(`/in/${lang}/rrb-group-d/topic-weightage/`)).toBe(true);
  });

  for (const w of file.exams) {
    const e = examById('in', w.exam);
    const d = both(w.exam);

    it(`${w.exam}: every topic link points to a page that exists and is in the sitemap`, () => {
      for (const lang of ['en', 'hi']) {
        for (const s of w.sections) {
          for (const x of s.topics) {
            for (const l of x.links) {
              const target = linkTarget('in', l, lang);
              expect(target, JSON.stringify(l)).toBeTruthy();
              expect(pages.has(target.href), target.href).toBe(true);
            }
          }
        }
      }
    });

    it(`${w.exam}: English and Hindi tables have the same sections, rows, counts and links`, () => {
      const shape = (x, lang) => x.sections.map((s) => ({
        subject: s.subject, questions: s.questions, marks: s.marks,
        rows: s.topics.map((t) => ({ perShift: t.perShift, links: t.links.map((l) => l.href.replace(`/${lang}/`, '/')) })),
      }));
      expect(shape(d.hi, 'hi')).toEqual(shape(d.en, 'en'));
      for (const s of w.sections) for (const t of s.topics) expect(t.name.hi?.trim(), t.name.en).toBeTruthy();
    });

    it(`${w.exam}: section counts and marks come from the exam pack, and every pack section is shown once`, () => {
      expect(w.sections.map((s) => s.subject).sort()).toEqual(e.sections.map((s) => s.subject).sort());
      for (const s of d.en.sections) {
        const p = e.sections.find((x) => x.subject === s.subject);
        expect(s.questions).toBe(p.questions);
        expect(s.marks).toBe(p.marks ?? p.questions * e.marksPerQuestion);
      }
      expect(d.en.total.questions).toBe(e.sections.reduce((n, s) => n + s.questions, 0));
    });

    it(`${w.exam}: maths and reasoning topics are the pack's official syllabus lists, word for word`, () => {
      for (const subject of ['maths', 'reasoning']) {
        const sec = w.sections.find((s) => s.subject === subject);
        if (!sec) continue;
        const name = pick(e.sections.find((s) => s.subject === subject).name, 'en');
        const syl = e.syllabus.find((s) => s.name.en === name);
        expect(syl, name).toBeTruthy();
        for (const lang of ['en', 'hi']) expect(sec.topics.map((t) => t.name[lang])).toEqual(syl.topics[lang]);
      }
      expect(e.syllabusSource.url).toBe(w.source.url);
    });

    it(`${w.exam}: no topic count is guessed; a number needs an official paper behind it`, () => {
      for (const s of w.sections) for (const t of s.topics) expect(t.perShift, t.name.en).toBeNull();
    });

    it(`${w.exam}: general awareness rows link only to notes whose own syllabus line names that area`, () => {
      const ga = w.sections.find((s) => s.subject === 'awareness');
      for (const t of ga?.topics || []) {
        for (const l of t.links) {
          const item = pick(awarenessTopic('in', l.topic).syllabusItem, 'en').toLowerCase();
          expect(item, `${t.name.en} -> ${l.topic}`).toContain(t.name.en.toLowerCase().split(' (')[0]);
        }
      }
    });

    it(`${w.exam}: the study order puts sections with more questions first and lists each section once`, () => {
      const order = d.en.order;
      expect(order.map((o) => o.questions)).toEqual([...order.map((o) => o.questions)].sort((a, b) => b - a));
      expect(order.flatMap((o) => o.names).sort()).toEqual(d.en.sections.map((s) => s.name).sort());
      for (const lang of ['en', 'hi']) for (const o of d[lang].order) expect(o.text).toContain(String(o.questions));
    });

    it(`${w.exam}: the FAQ is built from the page's own numbers`, () => {
      for (const lang of ['en', 'hi']) {
        const [split, , order] = d[lang].faq;
        for (const s of d[lang].sections) expect(split.a).toContain(`${s.name} ${s.questions}`);
        for (const o of d[lang].order) expect(order.a).toContain(o.text);
      }
    });
  }

  it('groups sections with the same number of questions', () => {
    expect(studyOrder([{ name: 'A', questions: 25 }, { name: 'B', questions: 30 }, { name: 'C', questions: 25 }]))
      .toEqual([{ questions: 30, names: ['B'] }, { questions: 25, names: ['A', 'C'] }]);
  });
});
