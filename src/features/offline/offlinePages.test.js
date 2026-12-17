// The list of pages saved for offline: newest first, once per page, a cap of 60, and only safe site addresses are kept.
import { describe, expect, it } from 'vitest';
import { MAX_OFFLINE, addOfflinePage, clearOfflinePages, readOfflinePages } from './offlinePages.js';

const memory = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
};

describe('offline pages list', () => {
  it('keeps the newest first, once per page, and clears', () => {
    const s = memory();
    addOfflinePage('/in/en/practice/a/', 'A', s, 1);
    addOfflinePage('/in/en/practice/b/', 'B', s, 2);
    addOfflinePage('/in/en/practice/a/', 'A again', s, 3);
    expect(readOfflinePages(s)).toEqual([{ path: '/in/en/practice/a/', title: 'A again', at: 3 }, { path: '/in/en/practice/b/', title: 'B', at: 2 }]);
    clearOfflinePages(s);
    expect(readOfflinePages(s)).toEqual([]);
  });

  it('keeps at most 60 pages', () => {
    const s = memory();
    for (let i = 0; i < MAX_OFFLINE + 5; i += 1) addOfflinePage(`/in/en/practice/p${i}/`, `P${i}`, s, i);
    const list = readOfflinePages(s);
    expect(list).toHaveLength(MAX_OFFLINE);
    expect(list[0].path).toBe(`/in/en/practice/p${MAX_OFFLINE + 4}/`);
  });

  it('drops addresses that could lead to another site, and broken storage', () => {
    const s = memory();
    s.setItem('readyprep.offline.v1', JSON.stringify([
      { path: '//evil.example/', title: 'x', at: 1 }, { path: '/\\evil.example/', title: 'x', at: 1 },
      { path: 'https://evil.example/', title: 'x', at: 1 }, { path: '/in/en/mock/?a=<b>', title: 'x', at: 1 },
      { path: '/in/en/ssc-gd/mock-test-1/', title: 'ok', at: 2 }, null, 5,
    ]));
    expect(readOfflinePages(s).map((e) => e.path)).toEqual(['/in/en/ssc-gd/mock-test-1/']);
    s.setItem('readyprep.offline.v1', '{not json');
    expect(readOfflinePages(s)).toEqual([]);
  });
});
