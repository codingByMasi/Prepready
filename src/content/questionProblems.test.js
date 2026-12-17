// Checks that the question checker catches wrong answers, missing Hindi and numbers that differ between languages.
import { describe, expect, it } from 'vitest';
import { questionProblems } from './questionProblems.js';

const good = {
  q: { en: 'What is 6 × 2?', hi: '6 × 2 कितना है?' },
  options: { en: ['10', '12', '14', '8'], hi: ['10', '12', '14', '8'] },
  answer: 1,
  explain: { en: '6 × 2 = 12.', hi: '6 × 2 = 12।' },
  check: '6*2',
};

describe('questionProblems', () => {
  it('passes a correct question', () => expect(questionProblems(good)).toEqual([]));
  it('catches a wrong answer', () => expect(questionProblems({ ...good, answer: 0 })).toContain('answer should be 12'));
  it('catches a second right option', () => {
    expect(questionProblems({ ...good, options: { en: ['10', '12', '12.0', '8'], hi: ['10', '12', '12.0', '8'] } })).toContain('option 2 is also right');
  });
  it('catches missing Hindi', () => expect(questionProblems({ ...good, explain: { en: 'x', hi: '' } })).toContain('explain needs English and Hindi'));
  it('catches numbers that differ between languages', () => {
    expect(questionProblems({ ...good, q: { en: 'What is 6 × 2?', hi: '6 × 3 कितना है?' } })).toContain('question numbers differ between languages');
  });
  it('needs a note for a hand check', () => {
    expect(questionProblems({ ...good, check: undefined, checkedBy: 'hand' })).toContain('hand-checked questions need a note');
  });
});
