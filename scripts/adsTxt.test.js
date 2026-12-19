// Tests for building ads.txt from the AdSense publisher id.
import { describe, expect, it } from 'vitest';
import { buildAdsTxt } from './adsTxt.js';

describe('buildAdsTxt', () => {
  it('writes nothing while there is no publisher id', () => {
    expect(buildAdsTxt('')).toBeNull();
  });
  it("writes Google's line for a real id", () => {
    expect(buildAdsTxt('pub-1234567890123456')).toBe('google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n');
  });
  it('refuses an id in the wrong shape', () => {
    expect(() => buildAdsTxt('ca-pub-1234567890123456')).toThrow(/pub- and 16 digits/);
    expect(() => buildAdsTxt('pub-123')).toThrow();
  });
});
