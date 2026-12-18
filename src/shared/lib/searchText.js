// Search words: makes English, Hindi and Hinglish text comparable (case, accents, simple Hindi spelling differences).

// Hindi letters that are often written two ways. Both sides of a search go through this, so either spelling matches.
const HINDI_SAME = [
  [/\u093c/g, ''], // nukta: ज़ = ज, फ़ = फ, ड़ = ड
  [/\u0901/g, '\u0902'], // chandrabindu ँ = anusvara ं
  [/\u0940/g, '\u093f'], // ी = ि
  [/\u0942/g, '\u0941'], // ू = ु
  [/\u0908/g, '\u0907'], // ई = इ
  [/\u090a/g, '\u0909'], // ऊ = उ
  [/\u0949/g, '\u093e'], // ॉ = ा (ऑफ़िस, आफिस)
  [/\u0911/g, '\u0906'], // ऑ = आ
  [/[\u0919\u091e\u0923\u0928\u092e]\u094d(?=[\u0915-\u092e])/g, '\u0902'], // हिन्दी = हिंदी, सम्बन्ध = संबंध
  [/[\u200c\u200d]/g, ''], // invisible joiners
];

// Lower case, no Latin accents, one spelling for the Hindi pairs above.
export function normalize(text) {
  let s = String(text ?? '').normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g, '');
  for (const [from, to] of HINDI_SAME) s = s.replace(from, to);
  return s;
}

// Words of a text: runs of Latin letters and digits, or of Hindi letters (the full stop । splits words).
export const tokens = (text) => normalize(text).match(/[a-z0-9]+|[\u0900-\u0963\u0966-\u097f]+/g) || [];

// One spelling for a romanised Hindi word, so "saamanya" = "samanya", "gyaan" = "gyan", "bhartee" = "bharti", "vigyan" = "wigyan".
export const romanKey = (word) => word
  .replace(/ee/g, 'i').replace(/oo/g, 'u').replace(/w/g, 'v').replace(/z/g, 'j')
  .replace(/([a-z])h/g, (m, c) => ('bcdgjkpt'.includes(c) ? c : m))
  .replace(/([a-z])\1+/g, '$1');

// Small joining words, and words that fit almost every page ("bharti", "exam"). They count only when the search has nothing else.
// Kept as romanKey forms; check a typed word with stopWords.has(romanKey(word)).
export const stopWords = new Set([
  'a', 'an', 'the', 'of', 'for', 'in', 'to', 'and', 'or', 'ka', 'ki', 'ke', 'ko', 'me', 'mein', 'se', 'aur', 'hai', 'kya', 'kaise',
  'का', 'की', 'के', 'को', 'में', 'से', 'और', 'है', 'क्या', 'कैसे', 'एवं', 'तथा',
  'exam', 'exams', 'pariksha', 'bharti', 'bharati', 'vacancy', 'naukri', 'naukari', 'sarkari', 'job', 'jobs', 'free', 'online',
  'परीक्षा', 'भर्ती', 'नौकरी', 'सरकारी',
].map((w) => romanKey(normalize(w))));
