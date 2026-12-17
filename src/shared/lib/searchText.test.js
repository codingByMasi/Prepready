// Checks the search word rules: case, Hindi spelling pairs, word splitting and the romanised Hindi key.
import { describe, expect, it } from 'vitest';
import { normalize, romanKey, stopWords, tokens } from './searchText.js';

describe('search words', () => {
  it('ignores case and Latin accents', () => {
    expect(tokens('RRB Group-D, Café!')).toEqual(['rrb', 'group', 'd', 'cafe']);
  });
  it('treats simple Hindi spelling differences as the same word', () => {
    for (const [a, b] of [['हिन्दी', 'हिंदी'], ['अंग्रेज़ी', 'अंग्रेजी'], ['परीक्षा', 'परिक्षा'], ['पूर्ण', 'पुर्ण'], ['गलतियाँ', 'गलतियां'], ['ऑफ़िस', 'आफिस'], ['सम्बन्ध', 'संबंध'], ['क़ानून', 'कानून']]) {
      expect(normalize(a), `${a} ${b}`).toBe(normalize(b));
    }
  });
  it('splits Hindi words on spaces and the full stop, and keeps mixed text apart', () => {
    expect(tokens('गणित। रीज़निंग')).toEqual(['गणित', 'रिजनिंग']);
    expect(tokens('UP पुलिस SI')).toEqual(['up', 'पुलिस', 'si']);
    expect(tokens('')).toEqual([]);
    expect(tokens(undefined)).toEqual([]);
  });
  it('gives romanised Hindi spellings one key', () => {
    for (const [a, b] of [['saamanya', 'samanya'], ['gyaan', 'gyan'], ['bhartee', 'bharti'], ['bharthi', 'bharti'], ['wigyan', 'vigyan'], ['ganith', 'ganit'], ['angrezi', 'angreji']]) {
      expect(romanKey(a), `${a} ${b}`).toBe(romanKey(b));
    }
  });
  it('knows the small joining words and very common words in both languages', () => {
    for (const w of ['ki', 'की', 'and', 'bharti', 'bhartee', 'परीक्षा', 'परिक्षा']) expect(stopWords.has(romanKey(normalize(w))), w).toBe(true);
    for (const w of ['police', 'test', 'ganit']) expect(stopWords.has(romanKey(normalize(w))), w).toBe(false);
  });
});
