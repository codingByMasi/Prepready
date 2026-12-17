// The service worker's answers to the site's pages, with fake caches and a fake network: save for offline, moving old pages after an update, clear.
import { describe, expect, it } from 'vitest';
import { SAVED_LIMIT, activate, answer, install } from './swCore.js';
import { migrate, onMessage, savePages } from './swMessages.js';
import { ORIGIN, PRE, page, settle, setup, waitUntil } from './swTestKit.js';

describe('service worker messages', () => {
  it(`saves pages for offline (at most ${SAVED_LIMIT}) and says what failed`, async () => {
    const { caches, deps } = setup({ missing: ['/in/en/nope/'] });
    expect(await savePages(deps, 'v1', ['/in/en/practice/a/', '/in/en/nope/', 'https://evil.com/'])).toEqual({ ok: 1, failed: 1 });
    expect(caches.urls('rp-saved-v1')).toEqual(['/in/en/practice/a/']);
    for (let i = 0; i < SAVED_LIMIT + 2; i += 1) await savePages(deps, 'v1', [`/s${i}/`]);
    expect(caches.urls('rp-saved-v1')).toHaveLength(SAVED_LIMIT);
    const off = setup();
    off.net.online = false;
    expect(await savePages(off.deps, 'v1', ['/x/'])).toEqual({ ok: 0, failed: 1 });
  });

  it('moves old pages to the new version with fresh copies, stops when offline, and drops pages that are gone', async () => {
    const { caches, net, deps } = setup({ missing: ['/old/gone/'] });
    await install(deps, 'v1', PRE);
    await answer(deps, 'v1', 'page', page('/old/a/'), waitUntil);
    await answer(deps, 'v1', 'page', page('/old/b/'), waitUntil);
    await savePages(deps, 'v1', ['/old/saved/']);
    await (await caches.open('rp-pages-v1')).put(`${ORIGIN}/old/gone/`, new Response('x'));
    net.version = 'v2';
    await install(deps, 'v2', PRE);
    await activate(deps, 'v2');
    // Offline: an old copy is still served (with its own build files), and nothing is lost.
    net.online = false;
    expect(await migrate(deps, 'v2')).toBe(false);
    expect(await (await answer(deps, 'v2', 'page', page('/old/b/'), waitUntil)).text()).toBe('v1 /old/b/');
    expect(caches.urls('rp-pages-v1')).toContain('/old/b/');
    net.online = true;
    expect(await migrate(deps, 'v2')).toBe(true);
    expect(caches.urls('rp-pages-v2')).toEqual(expect.arrayContaining(['/old/a/', '/old/b/', '/old/saved/']));
    expect(caches.urls('rp-pages-v2')).not.toContain('/old/gone/');
    expect(caches.urls('rp-saved-v2')).toEqual(['/old/saved/']);
    expect(await caches.keys()).toEqual(['rp-shell-v2', 'rp-pages-v2', 'rp-saved-v2']);
    expect(await (await answer(deps, 'v2', 'page', page('/old/saved/'), waitUntil)).text()).toBe('v2 /old/saved/');
    await settle();
  });

  it('answers page messages: save, refresh, clear, and ignores others', async () => {
    const { caches, deps } = setup();
    await install(deps, 'v1', PRE);
    expect(await onMessage(deps, 'v1', { type: 'save', urls: ['/a/'] })).toEqual({ ok: 1, failed: 0 });
    expect(await onMessage(deps, 'v1', { type: 'refresh' })).toEqual({ done: true });
    expect(await onMessage(deps, 'v1', { type: 'clear' })).toEqual({ cleared: true });
    expect(await caches.keys()).toEqual(['rp-shell-v1']);
    expect(await onMessage(deps, 'v1', null)).toEqual({ ignored: true });
    expect(await onMessage(deps, 'v1', { type: 'other' })).toEqual({ ignored: true });
  });
});
