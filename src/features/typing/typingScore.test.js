// Checks typing scoring against the RRB formula: 5% of words typed forgiven, half mistakes worth half, 10 words lost per final mistake.
import { describe, expect, it } from 'vitest';
import { countMistakes, examText, meetsRrbBar, rrbFinalMistakes, rrbNetWpm, scoreTyping, splitWords } from './typingScore.js';

describe('typing score', () => {
  it('counts a wrong, a missing and an extra word once each', () => {
    const target = splitWords('the quick brown fox jumps over the dog');
    expect(countMistakes(splitWords('the quick brown fox'), target)).toBe(0);
    expect(countMistakes(splitWords('the quack brown fox'), target)).toBe(1);
    expect(countMistakes(splitWords('the brown fox jumps'), target)).toBe(1);
    expect(countMistakes(splitWords('the quick quick brown fox'), target)).toBe(1);
  });
  it('scores a typed text with the RRB formula', () => {
    // 420 words with 31 mistakes: 31 - 5% of 420 (21) = 10 final mistakes. (420 - 100) / 10 = 32.
    const passage = Array.from({ length: 500 }, (_, i) => `w${i}`).join(' ');
    const typed = Array.from({ length: 420 }, (_, i) => (i < 31 ? `x${i}` : `w${i}`)).join(' ');
    const r = scoreTyping(passage, typed, 600);
    expect(r).toMatchObject({ words: 420, mistakes: 31, finalMistakes: 10, netWpm: 32, grossWpm: 42 });
    expect(meetsRrbBar('en', r)).toBe(true);
  });
  it('works for Hindi words and empty input', () => {
    expect(scoreTyping('हर सुबह रवि उठता है', 'हर सुबह रवी', 60)).toMatchObject({ words: 3, mistakes: 1 });
    expect(scoreTyping('a b', '', 30)).toMatchObject({ words: 0, accuracy: 0, netWpm: 0 });
  });
});

describe('RRB formula parts', () => {
  it('forgives 5% of the words typed, never going below zero', () => {
    expect(rrbFinalMistakes(30, 0, 400)).toBe(10);
    expect(rrbFinalMistakes(10, 0, 400)).toBe(0);
    expect(rrbFinalMistakes(0, 0, 0)).toBe(0);
  });
  it('counts a half mistake as half of a full one', () => {
    expect(rrbFinalMistakes(20, 4, 300)).toBe(7);
    expect(rrbFinalMistakes(0, 2, 0)).toBe(1);
  });
  it('takes 10 words off for each final mistake, then divides by minutes', () => {
    expect(rrbNetWpm(400, 10, 10)).toBe(30);
    expect(rrbNetWpm(250, 0, 10)).toBe(25);
    expect(rrbNetWpm(50, 10, 10)).toBe(0);
  });
  it('needs both the speed and the word count for the bar', () => {
    expect(meetsRrbBar('hi', { netWpm: 25, words: 250 })).toBe(true);
    expect(meetsRrbBar('hi', { netWpm: 25, words: 249 })).toBe(false);
    expect(meetsRrbBar('en', { netWpm: 29, words: 400 })).toBe(false);
  });
  it('repeats the passage for exam mode', () => {
    expect(splitWords(examText('a b c', 3))).toEqual(['a', 'b', 'c', 'a', 'b', 'c', 'a', 'b', 'c']);
  });
});

describe('Hindi letters with a dot', () => {
  it('counts फ़ typed as one character or two as the same', () => {
    expect(scoreTyping('फ़ोन', 'फ़ोन ', 60).mistakes).toBe(0);
  });
});
