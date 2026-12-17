// Checks that the English or Hindi pick swaps in the right block of questions.
import { describe, expect, it } from 'vitest';
import { applyChoice, choiceKeys } from './applyChoice.js';

const mock = {
  n: 1,
  sections: [
    { name: 'Maths', questions: [{ id: 'm1' }] },
    { name: 'English or Hindi', questions: [{ id: 'e1' }], choices: [
      { key: 'english', name: 'English language', questions: [{ id: 'e1' }] },
      { key: 'hindi', name: 'Hindi language', questions: [{ id: 'h1' }] },
    ] },
  ],
};

describe('applyChoice', () => {
  it('lists the choices', () => expect(choiceKeys(mock)).toEqual(['english', 'hindi']));
  it('uses the picked block and names it', () => {
    const m = applyChoice(mock, 'hindi');
    expect(m.sections[1]).toEqual({ name: 'English or Hindi: Hindi language', questions: [{ id: 'h1' }] });
    expect(m.sections[0]).toBe(mock.sections[0]);
  });
  it('keeps a section\'s own marks on the picked block', () => {
    const own = { ...mock, sections: [{ ...mock.sections[1], sectionMarks: 30, sectionQuestions: 35 }] };
    expect(applyChoice(own, 'hindi').sections[0]).toEqual({ name: 'English or Hindi: Hindi language', questions: [{ id: 'h1' }], sectionMarks: 30, sectionQuestions: 35 });
  });
  it('falls back to the first choice', () => expect(applyChoice(mock, 'x').sections[1].questions[0].id).toBe('e1'));
  it('returns a mock without choices as it is', () => expect(choiceKeys({ sections: [] })).toEqual([]));
});
