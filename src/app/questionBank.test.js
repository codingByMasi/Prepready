// The "My mistakes" question bank: every question once, in the page language, with a link back to where it lives.
import { describe, expect, it } from 'vitest';
import { bankUrl, questionBank } from './questionBank.js';
import { setsIn } from '../content/catalog.js';
import { scienceIn } from '../content/science.js';
import { awarenessIn } from '../content/awareness.js';
import { languageIn } from '../content/language.js';
import { pedagogyIn } from '../content/pedagogy.js';
import { caItems } from '../content/currentAffairs.js';

describe('question bank', () => {
  it('holds every set and quiz question with a unique id', () => {
    const bank = questionBank('in', 'en');
    const all = [...setsIn('in'), ...scienceIn('in'), ...awarenessIn('in'), ...languageIn('in'), ...pedagogyIn('in'), ...caItems].flatMap((s) => s.questions);
    expect(Object.keys(bank)).toHaveLength(all.length);
    for (const q of all) expect(bank[q.id]).toBeDefined();
  });

  it('links current affairs questions to their monthly quiz, in the page language', () => {
    const item = caItems[0];
    const q = questionBank('in', 'hi')[item.questions[0].id];
    expect(q.q).toBe(item.questions[0].question.hi);
    expect(q.href).toBe(`/in/hi/current-affairs/${item.date.slice(0, 7)}/quiz/`);
  });

  it('gives text in the page language and a link to the page the question lives on', () => {
    const s = setsIn('in')[0];
    const q = s.questions[0];
    const hi = questionBank('in', 'hi')[q.id];
    expect(hi.q).toBe(q.q.hi ?? q.q);
    expect(hi.options).toHaveLength(4);
    expect(hi.answer).toBe(q.answer);
    expect(hi.href).toBe(`/in/hi/practice/${s.slug}/`);
    const sci = scienceIn('in')[0];
    expect(questionBank('in', 'en')[sci.questions[0].id].href).toBe(`/in/en/science/${sci.slug}/`);
    const ga = awarenessIn('in')[0];
    expect(questionBank('in', 'en')[ga.questions[0].id].href).toBe(`/in/en/notes/${ga.slug}/`);
    const ped = pedagogyIn('in')[0];
    expect(questionBank('in', 'hi')[ped.questions[0].id].href).toBe(`/in/hi/notes/${ped.slug}/`);
  });

  it('is fetched from a fixed address per country and language', () => {
    expect(bankUrl('in', 'hi')).toBe('/data/in/hi/questions.json');
  });
});
