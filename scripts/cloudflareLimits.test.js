// Tests for the Cloudflare Pages limit check.
import { describe, expect, it } from 'vitest';
import { cloudflareProblems, LIMITS } from './cloudflareLimits.js';

describe('cloudflareProblems', () => {
  it('passes a small build', () => {
    expect(cloudflareProblems([{ path: 'index.html', size: 2000 }], '/*\n  X-Frame-Options: DENY\n')).toEqual([]);
  });
  it('flags too many files', () => {
    const files = Array.from({ length: LIMITS.files + 1 }, (_, i) => ({ path: `f${i}`, size: 1 }));
    expect(cloudflareProblems(files)[0]).toMatch(/20001 files/);
  });
  it('flags a file over 25 MiB but not one at exactly 25 MiB', () => {
    expect(cloudflareProblems([{ path: 'a.json', size: LIMITS.fileBytes }])).toEqual([]);
    expect(cloudflareProblems([{ path: 'a.json', size: LIMITS.fileBytes + 1 }])[0]).toMatch(/a\.json is 25\.0 MiB/);
  });
  it('counts path and full-address header rules', () => {
    const text = Array.from({ length: 101 }, (_, i) => (i % 2 ? `/p${i}` : `https://x.pages.dev/p${i}`)).join('\n');
    expect(cloudflareProblems([], text)[0]).toMatch(/101 rules/);
  });
  it('flags a header line over 2,000 characters', () => {
    expect(cloudflareProblems([], `/*\n  X: ${'a'.repeat(2000)}`)[0]).toMatch(/line 2/);
  });
});
