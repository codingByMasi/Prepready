// @vitest-environment jsdom
// The search page in a fake browser: noindex, a labelled box, ideas before typing, the index fetched only when wanted, results, no-results and error states, and the header and home links to it.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { allRoutes, renderPage, searchFiles } from '../entryServer.jsx';
import { buildSitemap } from '../../scripts/sitemap.js';
import * as ssr from '../entryServer.jsx';
import { searchIndex } from '../app/searchIndex.js';
import { MAX_RESULTS } from '../features/search/matchSearch.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const route = (lang) => ({ kind: 'search', country: 'in', lang });
const flush = async () => { for (let i = 0; i < 5; i += 1) await act(async () => { await Promise.resolve(); }); };

function mount(r) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { page, data, errors, root };
}

function serveIndex(ok = true) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
    const m = String(url).match(/^\/data\/in\/(en|hi)\/search\.json$/);
    return { ok: ok && Boolean(m), json: async () => (m ? JSON.parse(JSON.stringify(searchIndex('in', m[1]))) : null) };
  });
}

// Types into the React-controlled box the way a browser does.
function type(value) {
  const box = document.getElementById('site-search');
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  act(() => { setter.call(box, value); box.dispatchEvent(new Event('input', { bubbles: true })); });
}

const status = () => document.querySelector('.search-status').textContent;
const hits = () => [...document.querySelectorAll('.search-hit')].map((a) => a.getAttribute('href'));

afterEach(() => { vi.restoreAllMocks(); window.history.replaceState(null, '', '/'); });

describe('search page', () => {
  it('is noindex, has a canonical address and stays out of the sitemap', () => {
    for (const lang of ['en', 'hi']) {
      const { head } = renderPage(route(lang));
      expect(head).toContain('<meta name="robots" content="noindex">');
      expect(head).toContain(`rel="canonical" href="https://examtestify.com/in/${lang}/search/"`);
    }
    expect(allRoutes().filter((r) => r.kind === 'search')).toHaveLength(2);
    expect(buildSitemap(ssr, '2026-12-18')).not.toContain('/search/');
  });

  it('writes one index file per language', () => {
    expect(searchFiles().map((f) => f.path).sort()).toEqual(['/data/in/en/search.json', '/data/in/hi/search.json']);
    for (const f of searchFiles()) expect(JSON.parse(f.json).items.length).toBeGreaterThan(200);
  });

  it('shows a labelled box and search ideas, and loads nothing until the box is used', async () => {
    const fetchSpy = serveIndex();
    const { errors, root } = mount(route('en'));
    expect(errors).not.toHaveBeenCalled();
    const box = document.getElementById('site-search');
    expect(document.querySelector('label[for="site-search"]').textContent).toBe('What are you looking for?');
    expect(box.getAttribute('type')).toBe('search');
    expect(document.querySelector('form[role="search"]')).not.toBeNull();
    expect([...document.querySelectorAll('.search-idea')].map((b) => b.textContent)).toContain('railway bharti');
    expect(document.querySelector('.search-browse a[href="/in/en/practice/"]')).not.toBeNull();
    expect(document.querySelector('.header-search')).toBeNull(); // no header link to the page you are on
    await flush();
    expect(fetchSpy).not.toHaveBeenCalled();
    act(() => box.focus());
    await flush();
    expect(fetchSpy).toHaveBeenCalledWith('/data/in/en/search.json');
    act(() => root.unmount());
  });

  it('finds pages for a Hinglish search and links them, with the words kept in the address', async () => {
    serveIndex();
    const { errors, root } = mount(route('hi'));
    type('police sipahi');
    expect(status()).toBe('खोज लोड हो रही है…');
    await flush();
    expect(errors).not.toHaveBeenCalled();
    expect(hits().slice(0, 8)).toContain('/in/hi/up-police-constable/');
    expect(status()).toMatch(/^"police sipahi" के लिए \d+ पेज मिले$/);
    expect(document.querySelector('.search-hit .search-kind').textContent).toBe('परीक्षा गाइड');
    expect(document.querySelector('.search-status').getAttribute('role')).toBe('status');
    expect(window.location.search).toBe('?q=police+sipahi');
    expect(document.querySelector('.search-ideas')).toBeNull();
    act(() => root.unmount());
  });

  it('shows at most the best results, and a note when there are more', async () => {
    serveIndex();
    const { root } = mount(route('en'));
    type('set');
    await flush();
    expect(hits()).toHaveLength(MAX_RESULTS);
    expect(document.body.textContent).toContain(`Showing the best ${MAX_RESULTS}.`);
    act(() => root.unmount());
  });

  it('shows the no-results state with ideas that search when tapped', async () => {
    serveIndex();
    const { root } = mount(route('en'));
    type('zzqqxx');
    await flush();
    expect(status()).toBe('No pages found for "zzqqxx".');
    expect(hits()).toHaveLength(0);
    const idea = [...document.querySelectorAll('.search-idea')].find((b) => b.textContent === 'ganit');
    act(() => idea.click());
    await flush();
    expect(document.getElementById('site-search').value).toBe('ganit');
    expect(hits()).toContain('/in/en/notes/percentage/');
    act(() => root.unmount());
  });

  it('starts from ?q= in the address, as the home page box sends it', async () => {
    serveIndex();
    window.history.replaceState(null, '', '/in/en/search/?q=bijli');
    const { errors, root } = mount(route('en'));
    await flush();
    expect(errors).not.toHaveBeenCalled();
    expect(document.getElementById('site-search').value).toBe('bijli');
    expect(hits()[0]).toBe('/in/en/science/electricity/');
    act(() => root.unmount());
  });

  it('says so when the index cannot load, and tries again', async () => {
    const fetchSpy = serveIndex(false);
    const { root } = mount(route('en'));
    type('ganit');
    await flush();
    expect(status()).toBe('Search could not load. Check your internet connection and try again.');
    fetchSpy.mockRestore();
    serveIndex();
    act(() => document.querySelector('.site-search .button').click());
    await flush();
    expect(hits().length).toBeGreaterThan(0);
    act(() => root.unmount());
  });

  it('is linked from the header of other country pages and from a search box on the home page', () => {
    const { root } = mount({ kind: 'set', country: 'in', lang: 'hi', set: 'percentage-set-1' });
    const link = document.querySelector('.header-search');
    expect(link.getAttribute('href')).toBe('/in/hi/search/');
    expect(link.textContent).toBe('खोजें');
    expect(link.querySelector('svg').getAttribute('aria-hidden')).toBe('true');
    act(() => root.unmount());
    const home = mount({ kind: 'country', country: 'in', lang: 'en' });
    const form = document.querySelector('form.home-search');
    expect(form.getAttribute('action')).toBe('/in/en/search/');
    expect(form.getAttribute('method')).toBe('get');
    expect(document.querySelector('label[for="home-search"]')).not.toBeNull();
    expect(form.querySelector('input').getAttribute('name')).toBe('q');
    expect(home.errors).not.toHaveBeenCalled();
    act(() => home.root.unmount());
  });
});
