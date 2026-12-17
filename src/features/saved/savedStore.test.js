// The saved questions store: save, toggle, remove, clear, the 300 cap, and no crash on broken or blocked storage.
import { describe, expect, it } from 'vitest';
import { MAX_SAVED, clearSaved, isSaved, readSaved, removeSaved, saveQuestion, toggleSaved } from './savedStore.js';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
};

describe('saved questions store', () => {
  it('saves newest first, once per question', () => {
    const s = memory();
    saveQuestion('a', s, 1);
    saveQuestion('b', s, 2);
    saveQuestion('a', s, 3);
    expect(readSaved(s)).toEqual([{ id: 'a', at: 3 }, { id: 'b', at: 2 }]);
    expect(isSaved('b', s)).toBe(true);
  });

  it('toggles, removes and clears', () => {
    const s = memory();
    expect(toggleSaved('x', s, 1)).toBe(true);
    expect(toggleSaved('x', s, 2)).toBe(false);
    saveQuestion('y', s, 3);
    saveQuestion('z', s, 4);
    removeSaved('y', s);
    expect(readSaved(s).map((e) => e.id)).toEqual(['z']);
    expect(clearSaved(s)).toEqual([]);
    expect(readSaved(s)).toEqual([]);
  });

  it('keeps at most 300', () => {
    const s = memory();
    for (let i = 0; i < MAX_SAVED + 5; i += 1) saveQuestion(`q${i}`, s, i);
    expect(readSaved(s)).toHaveLength(MAX_SAVED);
    expect(isSaved('q0', s)).toBe(false);
  });

  it('never throws on broken data or blocked storage', () => {
    const s = memory();
    s.setItem('readyprep.saved.v1', '[{"id":"ok","at":1},{"id":7},null');
    expect(readSaved(s)).toEqual([]);
    s.setItem('readyprep.saved.v1', JSON.stringify([{ id: 'ok', at: 1 }, { id: 7 }, null]));
    expect(readSaved(s)).toEqual([{ id: 'ok', at: 1 }]);
    const blocked = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('full'); } };
    expect(toggleSaved('a', blocked)).toBe(false);
    expect(readSaved(null)).toEqual([]);
  });
});
