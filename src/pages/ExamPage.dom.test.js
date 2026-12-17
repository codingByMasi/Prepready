// @vitest-environment jsdom
// Wakes the UP Police Constable guide in a fake browser: unconfirmed counts say so, no mock or tool links, sources shown, UP GK sets listed.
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

describe('UP Police Constable guide', () => {
  it.each(['en', 'hi'])('%s: shows only what is confirmed', (lang) => {
    const { errors, root } = mount({ kind: 'exam', country: 'in', lang, exam: 'up-police-constable' });
    expect(errors).not.toHaveBeenCalled();
    const text = document.body.textContent;
    expect(text).toContain('150');
    expect(text).toContain('300');
    expect(text).toContain(lang === 'en' ? 'Not confirmed' : 'पुष्टि नहीं');
    const hrefs = links();
    expect(hrefs.some((h) => h.includes('mock-test'))).toBe(false);
    expect(hrefs.some((h) => h.includes('exam-dates') || h.includes('eligibility') || h.includes('marks-calculator'))).toBe(false);
    expect(hrefs.some((h) => h.startsWith('https://uppbpb.gov.in/'))).toBe(true);
    expect(hrefs).toContain(`/in/${lang}/practice/up-gk-set-1/`);
    expect(hrefs).toContain(`/in/${lang}/practice/hindi-vilom-set-1/`);
    act(() => root.unmount());
  });

  it('keeps the other guides linking their mocks and tools', () => {
    const { root } = mount({ kind: 'exam', country: 'in', lang: 'en', exam: 'ssc-gd' });
    const hrefs = links();
    expect(hrefs).toContain('/in/en/ssc-gd/mock-test-1/');
    expect(hrefs.some((h) => h.startsWith('/in/en/marks-calculator/'))).toBe(true);
    act(() => root.unmount());
  });

  it('lists the guide and both UP GK sets in the sitemap routes, with no UP Police mock', () => {
    const r = allRoutes();
    for (const lang of ['en', 'hi']) {
      expect(r.some((x) => x.kind === 'exam' && x.lang === lang && x.exam === 'up-police-constable')).toBe(true);
      for (const set of ['up-gk-set-1', 'up-gk-set-2']) expect(r.some((x) => x.kind === 'set' && x.lang === lang && x.set === set)).toBe(true);
    }
    expect(r.some((x) => x.kind === 'mock' && x.exam === 'up-police-constable')).toBe(false);
  });
});
