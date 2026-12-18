// The service worker logic with fake caches and a fake network: what is kept, what is served offline, updates and limits.
import { describe, expect, it } from 'vitest';
import { PAGE_LIMIT, activate, answer, cacheNames, cleanPaths, install, keepable, kindOf, offlinePath } from './swCore.js';
import { ORIGIN, PRE, get, page, settle, setup, waitUntil } from './swTestKit.js';

describe('service worker logic', () => {
  it('sorts requests: build files, data, pages, precached files, and leaves the rest to the network', () => {
    expect(kindOf(get('/assets/app-1.js'), ORIGIN, PRE)).toBe('asset');
    expect(kindOf(get('/data/in/en/questions.json'), ORIGIN, PRE)).toBe('data');
    expect(kindOf(page('/in/en/'), ORIGIN, PRE)).toBe('page');
    expect(kindOf(get('/favicon.svg'), ORIGIN, PRE)).toBe('static');
    expect(kindOf(get('/robots.txt'), ORIGIN, PRE)).toBeNull();
    expect(kindOf(get('/sw.js'), ORIGIN, PRE)).toBeNull();
    expect(kindOf({ ...page('/in/en/'), method: 'POST' }, ORIGIN, PRE)).toBeNull();
    expect(kindOf({ url: 'https://example.com/x', method: 'GET', mode: 'navigate' }, ORIGIN, PRE)).toBeNull();
  });

  it('picks the offline page in the page language', () => {
    expect(offlinePath('/in/hi/practice/x/')).toBe('/hi/offline/');
    expect(offlinePath('/hi/about/')).toBe('/hi/offline/');
    expect(offlinePath('/in/en/hindi-notes/')).toBe('/en/offline/');
    expect(offlinePath('/')).toBe('/en/offline/');
  });

  it('keeps only plain good answers, and only addresses on this site', () => {
    expect(keepable(new Response('x'))).toBe(true);
    expect(keepable(new Response('x', { status: 404 }))).toBe(false);
    expect(keepable(null)).toBe(false);
    expect(cleanPaths(['/in/en/x/?q=1', '//evil.com/a', 'https://evil.com/', 5, '/in/en/x/'], ORIGIN)).toEqual([`${ORIGIN}/in/en/x/`]);
    expect(cleanPaths('nope', ORIGIN)).toEqual([]);
  });

  it('installs the shell, and fails the install if one file is missing', async () => {
    const { caches, deps } = setup();
    await install(deps, 'v1', PRE);
    expect(caches.urls('rp-shell-v1')).toEqual(PRE);
    const bad = setup({ missing: ['/favicon.svg'] });
    await expect(install(bad.deps, 'v1', PRE)).rejects.toThrow();
  });

  it('serves a page from the network, keeps it, then serves the kept copy offline', async () => {
    const { caches, net, deps } = setup();
    await install(deps, 'v1', PRE);
    const first = await answer(deps, 'v1', 'page', page('/in/en/practice/a/?x=1'), waitUntil);
    expect(await first.text()).toBe('v1 /in/en/practice/a/');
    expect(caches.urls('rp-pages-v1')).toEqual(['/in/en/practice/a/']);
    net.online = false;
    const again = await answer(deps, 'v1', 'page', page('/in/en/practice/a/'), waitUntil);
    expect(await again.text()).toBe('v1 /in/en/practice/a/');
    await settle();
  });

  it('shows the kept copy at once and refreshes it in the background (stale while revalidate)', async () => {
    const { caches, net, deps } = setup();
    await answer(deps, 'v1', 'page', page('/in/en/'), waitUntil);
    net.version = 'v2';
    const res = await answer(deps, 'v1', 'page', page('/in/en/'), waitUntil);
    expect(await res.text()).toBe('v1 /in/en/');
    await settle();
    expect(await (await (await caches.open('rp-pages-v1')).match(`${ORIGIN}/in/en/`)).text()).toBe('v2 /in/en/');
  });

  it('answers with the offline page in the right language, or a 503 for data', async () => {
    const { net, deps } = setup();
    await install(deps, 'v1', PRE);
    net.online = false;
    expect(await (await answer(deps, 'v1', 'page', page('/in/hi/practice/b/'), waitUntil)).text()).toBe('v1 /hi/offline/');
    expect(await (await answer(deps, 'v1', 'page', page('/in/en/practice/b/'), waitUntil)).text()).toBe('v1 /en/offline/');
    expect((await answer(deps, 'v1', 'data', get('/data/in/en/questions.json'), waitUntil)).status).toBe(503);
    const bare = setup();
    bare.net.online = false;
    const res = await answer(bare.deps, 'v1', 'page', page('/in/en/'), waitUntil);
    expect(res.status).toBe(503);
    expect(await res.text()).toContain('offline');
  });

  it('does not keep error pages or redirects', async () => {
    const { caches, deps } = setup({ missing: ['/in/en/gone/'], redirected: ['/in/en'] });
    expect((await answer(deps, 'v1', 'page', page('/in/en/gone/'), waitUntil)).status).toBe(404);
    await answer(deps, 'v1', 'page', page('/in/en'), waitUntil);
    expect(caches.urls('rp-pages-v1')).toEqual([]);
  });

  it('serves build files from the kept copy without the network', async () => {
    const { net, deps } = setup();
    await install(deps, 'v1', PRE);
    net.calls = [];
    expect(await (await answer(deps, 'v1', 'asset', get('/assets/app-1.js'), waitUntil)).text()).toBe('v1 /assets/app-1.js');
    expect(net.calls).toEqual([]);
    await answer(deps, 'v1', 'asset', get('/assets/new-2.js'), waitUntil);
    net.online = false;
    expect(await (await answer(deps, 'v1', 'asset', get('/assets/new-2.js'), waitUntil)).text()).toBe('v1 /assets/new-2.js');
  });

  it(`keeps at most ${PAGE_LIMIT} visited pages, dropping the oldest`, async () => {
    const { caches, deps } = setup();
    for (let i = 0; i < PAGE_LIMIT + 3; i += 1) await answer(deps, 'v1', 'page', page(`/p${i}/`), waitUntil);
    const kept = caches.urls('rp-pages-v1');
    expect(kept).toHaveLength(PAGE_LIMIT);
    expect(kept[0]).toBe('/p3/');
  });

  it('after an update keeps the previous version until its pages move, and deletes anything older', async () => {
    const { caches, deps } = setup();
    for (const v of ['v1', 'v2', 'v3']) {
      await install(deps, v, PRE);
      await caches.open(cacheNames(v).pages);
    }
    await activate(deps, 'v3');
    expect(await caches.keys()).toEqual(['rp-shell-v2', 'rp-pages-v2', 'rp-shell-v3', 'rp-pages-v3']);
  });
});
