// The "My mistakes" store: add, dedupe, remove, the 200 cap, and no crash on broken or blocked storage.
import { describe, expect, it } from 'vitest';
import { MAX_MISTAKES, addMistake, addMistakes, noteAnswer, readMistakes, removeMistake, removeMistakes } from './mistakesStore.js';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), raw: m };
};

describe('mistakes store', () => {
  it('adds newest first and keeps only ids and a time', () => {
    const s = memory();
    addMistake('a1', s, 1);
    addMistake('b2', s, 2);
    expect(readMistakes(s)).toEqual([{ id: 'b2', at: 2 }, { id: 'a1', at: 1 }]);
    expect(s.raw.get('readyprep.mistakes.v1')).not.toMatch(/answer|options/);
  });

  it('keeps one entry per question and moves a repeat to the top', () => {
    const s = memory();
    addMistakes(['a1', 'b2', 'a1'], s, 1);
    addMistake('a1', s, 5);
    expect(readMistakes(s).map((e) => e.id)).toEqual(['a1', 'b2']);
    expect(readMistakes(s)[0].at).toBe(5);
  });

  it('removes one or many', () => {
    const s = memory();
    addMistakes(['a', 'b', 'c'], s, 1);
    removeMistake('b', s);
    expect(readMistakes(s).map((e) => e.id)).toEqual(['a', 'c']);
    removeMistakes(['a', 'c', 'zz'], s);
    expect(readMistakes(s)).toEqual([]);
  });

  it('keeps at most 200 and drops the oldest', () => {
    const s = memory();
    for (let i = 0; i < MAX_MISTAKES + 15; i += 1) addMistake(`q${i}`, s, i);
    const list = readMistakes(s);
    expect(MAX_MISTAKES).toBe(200);
    expect(list).toHaveLength(200);
    expect(list[0].id).toBe(`q${MAX_MISTAKES + 14}`);
    expect(list.some((e) => e.id === 'q0')).toBe(false);
  });

  it('saves only wrong answers', () => {
    const s = memory();
    noteAnswer({ id: 'r', answer: 2 }, 2, s);
    noteAnswer({ id: 'w', answer: 2 }, 0, s);
    noteAnswer({ id: 'u', answer: 2 }, undefined, s);
    expect(readMistakes(s).map((e) => e.id)).toEqual(['w']);
  });

  it('never throws on broken data or blocked storage', () => {
    const broken = memory();
    broken.setItem('readyprep.mistakes.v1', '{not json');
    expect(readMistakes(broken)).toEqual([]);
    broken.setItem('readyprep.mistakes.v1', JSON.stringify([{ id: 'ok', at: 1 }, { id: 5 }, null, 'x']));
    expect(readMistakes(broken)).toEqual([{ id: 'ok', at: 1 }]);
    const blocked = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('full'); } };
    expect(() => addMistake('a', blocked)).not.toThrow();
    expect(readMistakes(blocked)).toEqual([]);
    expect(readMistakes(null)).toEqual([]);
  });
});
