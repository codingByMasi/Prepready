// Turns a key press into Hindi text for the Inscript and Remington GAIL practice layouts, with Remington's joining rules.
import { inscriptKeys } from './layouts/inscript.js';
import { remingtonGailKeys } from './layouts/remingtonGail.js';

export const LAYOUTS = ['own', 'inscript', 'remington'];

// Remington: a key typed after certain characters changes them (from the same Keyman keyboard as the key map).
const PAIRS = [
  ['अ', 'KeyK', 'आ'], ['अ', 'S+KeyA', 'आ'], ['आ', 'S+KeyW', 'ऑ'], ['आ', 'KeyS', 'ओ'], ['आ', 'S+KeyS', 'औ'],
  ['इ', 'S+KeyZ', 'ई'], ['उ', 'KeyQ', 'ऊ'], ['ए', 'S+KeyW', 'ऍ'], ['ए', 'KeyS', 'ऐ'],
  ['ा', 'S+KeyW', 'ॉ'], ['ा', 'KeyS', 'ो'], ['ा', 'S+KeyS', 'ौ'], ['ॅ', 'KeyA', 'ँ'], ['।', 'S+Digit1', '॥'],
  ['ृ', 'Equal', 'ॄ'], ['ॉ', 'KeyA', 'ाँ'], ['ं', 'S+KeyW', 'ँ'], ['ॅ', 'S+KeyA', 'ँ'],
  ['‘', 'S+Digit6', '“'], ['’', 'S+Digit7', '”'],
];
const COLON_AFTER = '1234567890;,()/*-‘’“”÷×!* ';

function remingtonRule(before, id) {
  const last = before.slice(-1);
  // A half letter followed by the ा key becomes the full letter, as on the typewriter.
  if (id === 'KeyK' || id === 'S+KeyA') {
    const m = before.match(/([ऄ-ह])्‍?$/);
    if (m) return before.slice(0, before.length - m[0].length) + m[1];
  }
  const pair = PAIRS.find(([ch, key]) => ch === last && key === id);
  if (pair) return before.slice(0, -1) + pair[2];
  if (id === 'S+Digit3' && last && COLON_AFTER.includes(last)) return `${before}:`;
  return null;
}

const MAPS = { inscript: inscriptKeys, remington: remingtonGailKeys };

// The key's name in the maps: S+ for Shift, G+ for AltGr. Ctrl or Cmd shortcuts and phone keyboards return null.
export function keyId(e) {
  if (!e.code || e.code === 'Unidentified' || e.isComposing || e.metaKey) return null;
  const altGr = (e.getModifierState && e.getModifierState('AltGraph')) || (e.ctrlKey && e.altKey);
  if (!altGr && (e.ctrlKey || e.altKey)) return null;
  const mods = (e.shiftKey ? 'S' : '') + (altGr ? 'G' : '');
  return mods ? `${mods}+${e.code}` : e.code;
}

// Returns the new text before the cursor, or null when the layout leaves this key alone.
export function applyKey(layout, before, id) {
  const map = MAPS[layout];
  if (!map || !id) return null;
  if (layout === 'remington') {
    const changed = remingtonRule(before, id);
    if (changed !== null) return changed;
  }
  return id in map ? before + map[id] : null;
}
