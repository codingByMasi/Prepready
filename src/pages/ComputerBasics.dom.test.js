// @vitest-environment jsdom
// Wakes the computer basics pages in a fake browser: the NTPC guide links the notes, the notes link the set, and both are in the sitemap routes.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage } from '../entryServer.jsx';
import { allRoutes } from '../app/pageData.js';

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

afterEach(() => vi.restoreAllMocks());

describe('computer basics for RRB NTPC', () => {
  it.each(['en', 'hi'])('%s: the NTPC guide links the computer basics notes, the Group D guide does not', (lang) => {
    let { errors, root } = mount({ kind: 'exam', country: 'in', lang, exam: 'rrb-ntpc' });
    expect(errors).not.toHaveBeenCalled();
    expect(links()).toContain(`/in/${lang}/notes/computer-basics/`);
    expect(links()).toContain(`/in/${lang}/practice/computer-basics-set-1/`);
    act(() => root.unmount());
    ({ root } = mount({ kind: 'exam', country: 'in', lang, exam: 'rrb-group-d' }));
    expect(links()).not.toContain(`/in/${lang}/notes/computer-basics/`);
    act(() => root.unmount());
  });

  it.each(['en', 'hi'])('%s: the notes page says the syllabus is not confirmed and links the practice set', (lang) => {
    const { errors, root } = mount({ kind: 'notesTopic', country: 'in', lang, topic: 'computer-basics' });
    expect(errors).not.toHaveBeenCalled();
    expect(document.body.textContent).toContain(lang === 'en' ? 'not confirmed' : 'पक्का नहीं');
    expect(links()).toContain(`/in/${lang}/practice/computer-basics-set-1/`);
    expect(links().some((h) => h.includes('092025-CEN'))).toBe(false);
    act(() => root.unmount());
  });

  it('keeps the Group D notice on the shared notes pages', () => {
    const { root } = mount({ kind: 'notesTopic', country: 'in', lang: 'en', topic: 'indian-railways' });
    expect(links().some((h) => h.includes('092025-CEN'))).toBe(true);
    act(() => root.unmount());
  });

  it('puts the notes page and the set in the sitemap routes, in both languages', () => {
    const r = allRoutes();
    for (const lang of ['en', 'hi']) {
      expect(r.some((x) => x.kind === 'notesTopic' && x.lang === lang && x.topic === 'computer-basics')).toBe(true);
      expect(r.some((x) => x.kind === 'set' && x.lang === lang && x.set === 'computer-basics-set-1')).toBe(true);
    }
  });
});
