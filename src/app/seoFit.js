// Build time: picks the page title and description that best fit a search result (titles up to 60 characters, descriptions 120 to 160).
import { config } from '../config.js';

// Length as a reader sees it: a Hindi letter with its vowel signs counts once.
const segmenter = new Intl.Segmenter('hi', { granularity: 'grapheme' });
export const textLength = (s) => [...segmenter.segment(String(s ?? ''))].length;

export const TITLE_MAX = 60;
export const DESC_MIN = 120;
export const DESC_MAX = 160;

// options: titles in order of preference. The first one that fits in 60 characters wins, because its search words matter more
// than the site name. Returns { title, full }: full is what goes in <title>, with " | ExamTestify" only when that still fits.
export function fitTitle(options) {
  const list = options.map((o) => String(o).trim()).filter(Boolean);
  const o = list.find((x) => textLength(x) <= TITLE_MAX) || list[list.length - 1];
  const branded = `${o} | ${config.siteName}`;
  return { title: o, full: textLength(branded) <= TITLE_MAX ? branded : o };
}

// Cuts text to at most max characters at a word break, with "…".
export function cut(text, max = DESC_MAX) {
  if (textLength(text) <= max) return text;
  const chars = [...segmenter.segment(text)].map((x) => x.segment);
  return `${chars.slice(0, max - 1).join('').replace(/[\s,;:]+\S*$/, '')}…`;
}

// options: descriptions in order of preference. The first one 120 to 160 characters long wins; then the longest one under 160; then a cut one.
export function fitDescription(options) {
  const list = options.map((o) => String(o).replace(/\s+/g, ' ').trim()).filter(Boolean);
  const inRange = list.find((o) => textLength(o) >= DESC_MIN && textLength(o) <= DESC_MAX);
  if (inRange) return inRange;
  const short = list.filter((o) => textLength(o) <= DESC_MAX).sort((a, b) => textLength(b) - textLength(a))[0];
  const long = list.find((o) => textLength(o) > DESC_MAX);
  // A cut long one reads worse than a whole short one, so cut only when the short one is far below the range.
  if (short && (!long || textLength(short) >= DESC_MIN - 20)) return short;
  return long ? cut(long) : short;
}

// "A, B and C" in the page language.
export const joinList = (items, and) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and} ${items[items.length - 1]}`);

// First letter in capitals (English titles); Hindi has no capitals, so it is unchanged.
export const capFirst = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
