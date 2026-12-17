// Checks the typing passages: 10 per language, unique ids, long enough, clean spacing, and Hindi written only in Devanagari.
import { describe, expect, it } from 'vitest';
import { typingPassages } from './passages.js';
import { examText, splitWords } from '../../features/typing/typingScore.js';

const words = (p) => splitWords(p.text).length;

describe('typing passages', () => {
  it('has 10 passages per language with unique ids and titles', () => {
    for (const lang of ['en', 'hi']) {
      const list = typingPassages[lang];
      expect(list).toHaveLength(10);
      expect(new Set(list.map((p) => p.id)).size).toBe(10);
      expect(new Set(list.map((p) => p.title)).size).toBe(10);
      list.forEach((p) => expect(p.id.startsWith(`${lang}-`), p.id).toBe(true));
    }
  });
  it('gives enough text for 10 fast minutes in practice and exam mode', () => {
    const need = { en: 450, hi: 350 };
    for (const lang of ['en', 'hi']) {
      const list = typingPassages[lang];
      list.forEach((p) => expect(words(p), p.id).toBeGreaterThanOrEqual(150));
      expect(list.reduce((n, p) => n + words(p), 0)).toBeGreaterThanOrEqual(need[lang]);
      list.forEach((p) => expect(splitWords(examText(p.text)).length, p.id).toBeGreaterThanOrEqual(need[lang]));
    }
  });
  it('has clean spacing and no copied odd characters', () => {
    for (const p of [...typingPassages.en, ...typingPassages.hi]) {
      expect(p.text, p.id).toBe(p.text.trim());
      expect(p.text, p.id).not.toMatch(/\s{2,}|[\u201c\u201d\u2018\u2019\u2014\t]/);
    }
  });
  it('writes Hindi only in Devanagari, with no Latin letters', () => {
    for (const p of typingPassages.hi) {
      expect(p.text, p.id).not.toMatch(/[A-Za-z]/);
      expect(p.text, p.id).toMatch(/^[\u0900-\u097F\s,।?]+$/);
      expect(p.text, p.id).toBe(p.text.normalize('NFC'));
      // No vowel sign at the start of a word, and no two vowel signs in a row (a sign of a broken matra).
      expect(p.text, p.id).not.toMatch(/(^|\s)[\u093E-\u094C\u0962\u0963]|[\u093E-\u094C][\u093E-\u094C]/);
    }
  });
});
