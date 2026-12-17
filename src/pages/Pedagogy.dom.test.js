// @vitest-environment jsdom
// Wakes the CTET pedagogy pages in a fake browser: the CTET and KVS guides link the notes, the notes link both guides and the sets, and all are in the sitemap routes.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage } from '../entryServer.jsx';
import { allRoutes } from '../app/pageData.js';
import { pedagogyIn } from '../content/pedagogy.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function mount(route) {
  const page = renderPage(route);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route, data })); });
  return { errors, root };
}

const links = () => [...document.querySelectorAll('a')].map((a) => a.getAttribute('href'));
const slugs = pedagogyIn('in').map((s) => s.slug);

afterEach(() => vi.restoreAllMocks());

describe('child development and pedagogy for CTET', () => {
  it.each(['en', 'hi'])('%s: the CTET and KVS guides link the notes; CTET also lists both sets', (lang) => {
    for (const exam of ['ctet', 'kvs']) {
      const { errors, root } = mount({ kind: 'exam', country: 'in', lang, exam });
      expect(errors, exam).not.toHaveBeenCalled();
      expect(links(), exam).toContain(`/in/${lang}/notes/#pedagogy-notes`);
      act(() => root.unmount());
    }
    const { root } = mount({ kind: 'exam', country: 'in', lang, exam: 'ctet' });
    expect(links()).toContain(`/in/${lang}/practice/cdp-practice-set-1/`);
    expect(links()).toContain(`/in/${lang}/practice/cdp-practice-set-2/`);
    act(() => root.unmount());
  });

  it('other guides do not link the pedagogy notes', () => {
    const { root } = mount({ kind: 'exam', country: 'in', lang: 'en', exam: 'ssc-gd' });
    expect(links()).not.toContain('/in/en/notes/#pedagogy-notes');
    act(() => root.unmount());
  });

  it.each(['en', 'hi'])('%s: every notes page builds, links the CTET bulletin, both guides and its set', (lang) => {
    for (const topic of slugs) {
      const { errors, root } = mount({ kind: 'notesTopic', country: 'in', lang, topic });
      expect(errors, topic).not.toHaveBeenCalled();
      expect(document.getElementById('practice'), topic).not.toBeNull();
      expect(links(), topic).toContain(`/in/${lang}/ctet/`);
      expect(links(), topic).toContain(`/in/${lang}/kvs/`);
      expect(links(), topic).toContain(`/in/${lang}/notes/#pedagogy-notes`);
      expect(links().some((h) => /\/practice\/cdp-practice-set-[12]\/$/.test(h)), topic).toBe(true);
      expect(links().some((h) => h.includes('202605111250310617')), topic).toBe(true);
      act(() => root.unmount());
    }
  });

  it.each(['en', 'hi'])('%s: both sets build and link back to a notes page', (lang) => {
    for (const set of ['cdp-practice-set-1', 'cdp-practice-set-2']) {
      const { errors, root } = mount({ kind: 'set', country: 'in', lang, set });
      expect(errors, set).not.toHaveBeenCalled();
      expect(links().some((h) => /\/notes\/cdp-[a-z-]+\/$/.test(h)), set).toBe(true);
      act(() => root.unmount());
    }
  });

  it('the home page and practice list link the pedagogy notes', () => {
    for (const kind of ['country', 'practiceIndex']) {
      const { root } = mount({ kind, country: 'in', lang: 'en' });
      expect(links(), kind).toContain('/in/en/notes/#pedagogy-notes');
      act(() => root.unmount());
    }
  });

  it('puts the 8 notes pages and 2 sets in the sitemap routes, in both languages', () => {
    const r = allRoutes();
    for (const lang of ['en', 'hi']) {
      for (const topic of slugs) expect(r.some((x) => x.kind === 'notesTopic' && x.lang === lang && x.topic === topic), topic).toBe(true);
      for (const set of ['cdp-practice-set-1', 'cdp-practice-set-2']) expect(r.some((x) => x.kind === 'set' && x.lang === lang && x.set === set), set).toBe(true);
    }
  });
});
