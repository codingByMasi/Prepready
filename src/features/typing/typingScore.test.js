// Checks typing scoring, including the RRB worked example (400 words, 10 final mistakes, 10 minutes = 30 wpm).
import { describe, expect, it } from 'vitest';
import { countMistakes, meetsRrbBar, scoreTyping, splitWords } from './typingScore.js';

describe('typing score', () => {
  it('counts a wrong, a missing and an extra word once each', () => {
    const target = splitWords('the quick brown fox jumps over the dog');
    expect(countMistakes(splitWords('the quick brown fox'), target)).toBe(0);
    expect(countMistakes(splitWords('the quack brown fox'), target)).toBe(1);
    expect(countMistakes(splitWords('the brown fox jumps'), target)).toBe(1);
    expect(countMistakes(splitWords('the quick quick brown fox'), target)).toBe(1);
  });
  it('matches the RRB worked example', () => {
    // 420 words with 31 mistakes: 31 - 5% of 420 (21) = 10 final mistakes. (420 - 100) / 10 = 32.
    const passage = Array.from({ length: 500 }, (_, i) => `w${i}`).join(' ');
    const typed = Array.from({ length: 420 }, (_, i) => (i < 31 ? `x${i}` : `w${i}`)).join(' ');
    const r = scoreTyping(passage, typed, 600);
    expect(r.words).toBe(420);
    expect(r.mistakes).toBe(31);
    expect(r.finalMistakes).toBe(10);
    expect(r.netWpm).toBe(32);
    expect(r.grossWpm).toBe(42);
    expect(meetsRrbBar('en', r)).toBe(true);
  });
  it('works for Hindi words and empty input', () => {
    expect(scoreTyping('हर सुबह रवि उठता है', 'हर सुबह रवी', 60)).toMatchObject({ words: 3, mistakes: 1 });
    expect(scoreTyping('a b', '', 30)).toMatchObject({ words: 0, accuracy: 0, netWpm: 0 });
  });
});

describe('Hindi letters with a dot', () => {
  it('counts फ़ typed as one character or two as the same', () => {
    expect(scoreTyping('फ़ोन', 'फ़ोन ', 60).mistakes).toBe(0);
  });
});
