// Typing test scoring in the RRB style: words typed, mistakes, 5% of mistakes forgiven, each final mistake costs 10 words.
export const splitWords = (text) => text.normalize('NFC').trim().split(/\s+/).filter(Boolean);

// Fewest word changes (wrong, missing or extra word) to turn what was typed into the start of the passage.
export function countMistakes(typed, target) {
  const n = typed.length;
  const m = Math.min(target.length, n + 30);
  let prev = Array.from({ length: m + 1 }, (_, k) => k);
  for (let i = 1; i <= n; i += 1) {
    const row = [i];
    for (let k = 1; k <= m; k += 1) {
      row[k] = Math.min(prev[k] + 1, row[k - 1] + 1, prev[k - 1] + (typed[i - 1] === target[k - 1] ? 0 : 1));
    }
    prev = row;
  }
  // The typist may stop anywhere in the passage, so the untyped rest is not a mistake.
  return Math.min(...prev);
}

export function scoreTyping(passage, typedText, seconds) {
  const typed = splitWords(typedText);
  const words = typed.length;
  const minutes = Math.max(seconds, 1) / 60;
  const mistakes = countMistakes(typed, splitWords(passage));
  const finalMistakes = Math.max(0, mistakes - 0.05 * words);
  return {
    words, mistakes,
    finalMistakes: Math.round(finalMistakes * 10) / 10,
    grossWpm: Math.round(words / minutes),
    netWpm: Math.max(0, Math.round((words - finalMistakes * 10) / minutes)),
    accuracy: words ? Math.max(0, Math.round(((words - mistakes) / words) * 100)) : 0,
  };
}

// The RRB NTPC (graduate and undergraduate) skill test bar: 10 minutes, 30 wpm and 300 words in English, 25 wpm and 250 words in Hindi.
export const rrbBar = { en: { wpm: 30, words: 300 }, hi: { wpm: 25, words: 250 } };

export const meetsRrbBar = (lang, r) => r.netWpm >= rrbBar[lang].wpm && r.words >= rrbBar[lang].words;
