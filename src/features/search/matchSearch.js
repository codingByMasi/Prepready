// Browser: ranks the pages of the site search index for what the visitor typed (English, Hindi or Hinglish).
import { romanKey, stopWords, tokens } from '../../shared/lib/searchText.js';

// At most this many results are shown; more words narrow the list.
export const MAX_RESULTS = 30;
// Words of more than 8 are ignored, so a pasted paragraph cannot slow the page.
const MAX_WORDS = 8;

const kinds = ['exam', 'mock', 'set', 'notes', 'tool', 'page'];
// When two pages match equally well, guides and tools come before single sets and mocks.
const kindWeight = { exam: 3, tool: 3, notes: 2, page: 2, mock: 1, set: 0 };

// Checks the fetched index and splits every title and keyword list into words once. Bad entries are dropped.
export function prepareIndex(index) {
  const list = Array.isArray(index?.items) ? index.items : [];
  const items = list
    .filter((i) => i && typeof i.t === 'string' && typeof i.u === 'string' && i.u.startsWith('/') && !i.u.startsWith('//'))
    .map((i) => ({
      t: i.t, d: typeof i.d === 'string' ? i.d : '', u: i.u, k: kinds.includes(i.k) ? i.k : 'page',
      title: tokens(i.t), more: [...tokens(i.d), ...tokens(i.w)],
    }));
  const aliases = index?.aliases && typeof index.aliases === 'object' && !Array.isArray(index.aliases) ? index.aliases : {};
  return { items, aliases };
}

// A typed word matches the start of a page word ("rail" finds "railway"). One or two letters, and numbers, must match a whole word ("d" in "Group D", "1" in "set 1").
const hits = (word, typed) => (typed.length <= 2 || /^\d+$/.test(typed) ? word === typed : word.startsWith(typed));

// The typed word and, for a Hinglish word on the list, the English and Hindi words it means.
function meanings(word, aliases) {
  const own = Object.prototype.hasOwnProperty.call(aliases, word) ? aliases[word] : aliases[romanKey(word)];
  return Array.isArray(own) ? [word, ...own.filter((w) => typeof w === 'string' && w)] : [word];
}

// 4: a whole word of the title, 3: the start of a title word, 1: a keyword or the description, 0: no match.
function wordScore(item, options) {
  let best = 0;
  for (const o of options) {
    if (item.title.includes(o)) return 4;
    if (item.title.some((w) => hits(w, o))) best = 3;
    else if (!best && item.more.some((w) => hits(w, o))) best = 1;
  }
  return best;
}

// The pages that match, best first: pages matching more of the typed words first, then title matches, then guides and tools.
export function searchSite(prepared, query) {
  const typed = tokens(query).slice(0, MAX_WORDS);
  const strong = typed.filter((w) => !stopWords.has(romanKey(w)));
  const used = strong.length ? strong : typed;
  if (!used.length) return [];
  const options = used.map((w) => meanings(w, prepared.aliases));
  const found = [];
  prepared.items.forEach((item, order) => {
    let sum = 0;
    let matched = 0;
    for (const o of options) {
      const s = wordScore(item, o);
      sum += s;
      if (s) matched += 1;
    }
    if (matched) found.push({ item, score: matched * 10 + sum + kindWeight[item.k], order });
  });
  found.sort((a, b) => b.score - a.score || a.order - b.order);
  return found.map((f) => f.item);
}
