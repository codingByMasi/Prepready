// Typing test scoring by the RRB rules: words typed, mistakes, 5% of words typed forgiven, each final mistake costs 10 words.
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

// RRB CBTST special instructions, CEN 06/2024 (06.02.2026) point 4 and CEN 05/2024 (22.12.2025) point 5:
// a half mistake counts as half of a full one, and "Number of mistakes – 5% of total number of words typed = Final count of mistakes".
// The notices do not say which errors are half mistakes, so this page passes every mistake in as a full one (half = 0).
export function rrbFinalMistakes(full, half, words) {
  return Math.max(0, full + half / 2 - 0.05 * words);
}

// Same notices, CEN 06/2024 point 5 and CEN 05/2024 point 6: speed = (total words typed − final count of mistakes × 10) ÷ minutes.
export function rrbNetWpm(words, finalMistakes, minutes) {
  return Math.max(0, (words - finalMistakes * 10) / minutes);
}

export function scoreTyping(passage, typedText, seconds) {
  const typed = splitWords(typedText);
  const words = typed.length;
  const minutes = Math.max(seconds, 1) / 60;
  const mistakes = countMistakes(typed, splitWords(passage));
  const finalMistakes = rrbFinalMistakes(mistakes, 0, words);
  return {
    words, mistakes,
    finalMistakes: Math.round(finalMistakes * 10) / 10,
    grossWpm: Math.round(words / minutes),
    netWpm: Math.round(rrbNetWpm(words, finalMistakes, minutes)),
    accuracy: words ? Math.max(0, Math.round(((words - mistakes) / words) * 100)) : 0,
  };
}

// The RRB NTPC skill test bar (both CBTST notices above): 10 minutes, 30 wpm and 300 words in English, 25 wpm and 250 words in Hindi.
// A transcript under the word count is not evaluated (CEN 06/2024 point 3), so both must be met.
export const rrbBar = { en: { wpm: 30, words: 300 }, hi: { wpm: 25, words: 250 } };

export const meetsRrbBar = (lang, r) => r.netWpm >= rrbBar[lang].wpm && r.words >= rrbBar[lang].words;

// The real test lets a typist who finishes the passage type it again from the beginning (CEN 06/2024 point 3),
// so exam mode repeats the one chosen passage enough times that 10 fast minutes never run out.
export const examText = (text, times = 6) => Array.from({ length: times }, () => text).join(' ');
