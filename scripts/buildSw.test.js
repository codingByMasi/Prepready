// Checks the service worker build: the version hash, the written file runs, and it wires every event.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SW_FILES, buildServiceWorker, swVersion } from './buildSw.js';

const core = SW_FILES.map((f) => readFileSync(new URL(`../src/sw/${f}`, import.meta.url), 'utf8'));

describe('service worker build', () => {
  it('makes a version that changes when any kept file changes', () => {
    const a = swVersion([{ path: '/a.js', content: 'one' }, { path: '/b.css', content: 'two' }]);
    expect(a).toMatch(/^[a-f0-9]{12}$/);
    expect(swVersion([{ path: '/b.css', content: 'two' }, { path: '/a.js', content: 'one' }])).toBe(a);
    expect(swVersion([{ path: '/a.js', content: 'one!' }, { path: '/b.css', content: 'two' }])).not.toBe(a);
  });

  it('writes a plain script that sets up install, activate, fetch and message', () => {
    const code = buildServiceWorker(core, 'abc123def456', ['/', '/en/offline/']);
    expect(code).not.toMatch(/^\s*(export|import)\s/m);
    expect(code).toContain('async function migrate(');
    expect(code).toContain('const VERSION = "abc123def456";');
    const events = [];
    const self = { addEventListener: (type) => events.push(type), location: { origin: 'https://examtestify.com' }, caches: {}, fetch: () => null };
    new Function('self', code)(self); // eslint-disable-line no-new-func
    expect(events.sort()).toEqual(['activate', 'fetch', 'install', 'message']);
  });

  it('refuses a bad version or an import from outside src/sw', () => {
    expect(() => buildServiceWorker(core, 'x"; alert(1); "', [])).toThrow();
    expect(() => buildServiceWorker([`import x from 'y';\n`, ...core], 'abc123', [])).toThrow();
  });
});
