// @vitest-environment jsdom
// Wakes exam guides in a fake browser: UP Police Constable shows only what is confirmed, IBPS PO shows section marks, and the no-mock note fits each case.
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
    // The pattern is not confirmed, so no marks calculator; dates, eligibility and physical standards come from the 2026 notice.
    expect(hrefs.some((h) => h.includes('marks-calculator'))).toBe(false);
    expect(hrefs).toContain(`/in/${lang}/exam-dates/#up-police-constable`);
    expect(hrefs).toContain(`/in/${lang}/eligibility/#up-police-constable`);
    expect(hrefs).toContain(`/in/${lang}/physical-standards/#up-police-constable`);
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

describe('exam guides with section marks and without mocks', () => {
  const rows = () => [...document.querySelectorAll('.pattern-table tr')].map((tr) => [...tr.children].map((c) => c.textContent));
  it.each(['en', 'hi'])('%s: IBPS PO shows each section\'s marks, the total and its mocks', (lang) => {
    const { errors, root } = mount({ kind: 'exam', country: 'in', lang, exam: 'ibps-po' });
    expect(errors).not.toHaveBeenCalled();
    expect(rows().slice(1).map((r) => r.slice(1))).toEqual([['30', '30'], ['35', '30'], ['35', '40'], ['100', '100']]);
    expect(links()).toContain(`/in/${lang}/ibps-po/mock-test-1/`);
    act(() => root.unmount());
  });
  it('says a confirmed pattern is confirmed when there is no mock, and an unconfirmed one is not', () => {
    let { root } = mount({ kind: 'exam', country: 'in', lang: 'en', exam: 'ctet' });
    expect(document.body.textContent).toContain('The pattern above is confirmed, but there is no full mock test');
    act(() => root.unmount());
    ({ root } = mount({ kind: 'exam', country: 'in', lang: 'en', exam: 'up-police-constable' }));
    expect(document.body.textContent).toContain('is not confirmed from an official notice');
    expect(document.body.textContent).not.toContain('The pattern above is confirmed');
    act(() => root.unmount());
  });
});
