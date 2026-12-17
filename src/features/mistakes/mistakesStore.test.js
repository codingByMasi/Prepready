// The "My mistakes" store: add, dedupe, remove, the 200 cap, and no crash on broken or blocked storage.
import { describe, expect, it } from 'vitest';
import { MAX_MISTAKES, addMistake, addMistakes, clearMistakes, dueMistakes, noteAnswer, readMistakes, removeMistake, removeMistakes, reviseRight } from './mistakesStore.js';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), raw: m };
};

describe('mistakes store', () => {
  it('adds newest first and keeps only ids and a time', () => {
    const s = memory();
    addMistake('a1', s, 1);
    addMistake('b2', s, 2);
    expect(readMistakes(s).map(({ id, at }) => ({ id, at }))).toEqual([{ id: 'b2', at: 2 }, { id: 'a1', at: 1 }]);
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
    expect(readMistakes(broken).map((e) => e.id)).toEqual(['ok']);
    const blocked = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('full'); } };
    expect(() => addMistake('a', blocked)).not.toThrow();
    expect(readMistakes(blocked)).toEqual([]);
    expect(readMistakes(null)).toEqual([]);
  });

  it('plans revision: wrong comes back after 1 day, right moves it to 3 then 7 days, then it leaves', () => {
    const s = memory();
    const day = (d) => new Date(2026, 11, d, 10).getTime();
    addMistake('q', s, day(10));
    expect(readMistakes(s)[0]).toMatchObject({ box: 0, due: '2026-12-11' });
    expect(dueMistakes(readMistakes(s), '2026-12-10')).toEqual([]);
    expect(dueMistakes(readMistakes(s), '2026-12-11').map((e) => e.id)).toEqual(['q']);
    reviseRight('q', s, day(11));
    expect(readMistakes(s)[0]).toMatchObject({ box: 1, due: '2026-12-14' });
    reviseRight('q', s, day(14));
    expect(readMistakes(s)[0]).toMatchObject({ box: 2, due: '2026-12-21' });
    // Wrong again: back to the start, due the next day.
    addMistake('q', s, day(21));
    expect(readMistakes(s)[0]).toMatchObject({ box: 0, due: '2026-12-22' });
    reviseRight('q', s, day(22));
    reviseRight('q', s, day(25));
    reviseRight('q', s, day(30));
    expect(readMistakes(s)).toEqual([]);
    expect(reviseRight('nope', s)).toEqual([]);
  });

  it('gives old entries without a plan a due day after they were saved, and tidies bad plans', () => {
    const s = memory();
    const at = new Date(2026, 0, 31, 9).getTime();
    s.setItem('readyprep.mistakes.v1', JSON.stringify([{ id: 'old', at }, { id: 'bad', at, box: 9, due: 'soon' }]));
    expect(readMistakes(s)).toEqual([{ id: 'old', at, box: 0, due: '2026-02-01' }, { id: 'bad', at, box: 0, due: '2026-02-01' }]);
  });

  it('clears the whole list', () => {
    const s = memory();
    addMistakes(['a', 'b'], s, 1);
    expect(clearMistakes(s)).toEqual([]);
    expect(readMistakes(s)).toEqual([]);
  });
});
