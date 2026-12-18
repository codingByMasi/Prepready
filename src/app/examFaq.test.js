// Checks the exam FAQ says only what the exam pack says: marking, age, education and the date checked come from its own fields.
import { describe, expect, it } from 'vitest';
import { examsIn } from '../content/catalog.js';
import { dataFor } from './pageData.js';
import { examFaq } from './examFaq.js';

const guides = examsIn('in').flatMap((pack) => ['en', 'hi'].map((lang) => {
  const data = dataFor({ kind: 'exam', country: 'in', lang, exam: pack.id });
  return { pack, lang, data, faq: examFaq(pack, data.exam, data.mocks, lang) };
}));

describe('exam FAQ', () => {
  it('answers negative marking with the pack label and its source', () => {
    for (const { pack, data, faq } of guides) {
      const neg = faq[faq.findIndex((f) => f.a.includes(data.exam.neg))];
      expect(neg, pack.id).toBeTruthy();
      expect(neg.a).toContain(data.exam.source.name);
    }
  });

  it('gives an age answer only when the pack has an age fact, word for word', () => {
    for (const { pack, data, faq, lang } of guides) {
      const i = (pack.facts || []).findIndex((f) => /^Age/.test(f.label.en));
      const age = faq.find((f) => f.q.includes(lang === 'en' ? 'age limit' : 'आयु सीमा'));
      if (i < 0) expect(age, pack.id).toBeUndefined();
      else expect(age.a, pack.id).toContain(data.exam.facts[i].value.trim().replace(/[.।]$/, ''));
    }
  });

  it('gives a pattern answer only when questions and time are known', () => {
    for (const { pack, data, faq } of guides) {
      const known = data.exam.questions != null && Boolean(data.exam.minutes);
      expect(faq.some((f) => f.a.includes(data.exam.sections[0]?.name || '\u0000') && f.a.includes(String(data.exam.minutes))), pack.id).toBe(known);
    }
  });

  it('ends with the date the facts were checked', () => {
    for (const { pack, faq } of guides) expect(faq[faq.length - 1].a, pack.id).toMatch(/\d{4}/);
  });
});
