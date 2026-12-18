// @vitest-environment jsdom
// Wakes the RRB NTPC CBT 2 pages in a fake browser: one H1, the official pattern and CBT 1 comparison, the FAQ shown and in FAQPage data,
// canonical and hreflang tags, every link to a real page, the practice sets by section, and the timed mock on the normal and exam screens.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage } from '../entryServer.jsx';
import { allRoutes } from '../app/pageData.js';
import { pathFor } from '../app/routes.js';
import { makeT } from '../shared/i18n/i18n.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.scrollTo = () => {};
const pages = new Set(allRoutes().map(pathFor));
const at = (kind, lang, extra = {}) => ({ kind, country: 'in', lang, exam: 'rrb-ntpc', stage: 'cbt-2', ...extra });

function mount(route) {
  const page = renderPage(route);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route, data })); });
  return { errors, data, page, root };
}

// The checks every CBT 2 page shares: no hydration error, one H1, FAQ on the page and in the head, canonical, hreflang, real links, no ads.
function common({ errors, data, page }, route) {
  expect(errors).not.toHaveBeenCalled();
  expect(document.querySelectorAll('h1').length).toBe(1);
  for (const f of data.faq) {
    expect(document.body.textContent).toContain(f.q);
    expect(document.body.textContent).toContain(f.a);
  }
  expect(page.head).toContain('"FAQPage"');
  expect(page.head).toContain('"BreadcrumbList"');
  expect(page.head).toContain(`<link rel="canonical" href="https://examtestify.com${pathFor(route)}">`);
  expect(page.head).toContain(`hreflang="hi-IN" href="https://examtestify.com${pathFor({ ...route, lang: 'hi' })}"`);
  expect(page.head).toContain(`hreflang="en-IN" href="https://examtestify.com${pathFor({ ...route, lang: 'en' })}"`);
  expect(page.head).not.toContain('noindex');
  for (const a of document.querySelectorAll('main a[href^="/"]')) expect(pages.has(a.getAttribute('href').split('#')[0]), a.getAttribute('href')).toBe(true);
  expect(document.body.innerHTML).not.toContain('ad-slot');
}

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('RRB NTPC CBT 2 pages in a browser', () => {
  it.each(['en', 'hi'])('guide (%s): official pattern, CBT 1 comparison, PwBD note, source and links', (lang) => {
    const t = makeT(lang);
    const route = at('stage', lang);
    const m = mount(route);
    common(m, route);
    const rows = [...document.querySelectorAll('.pattern-table')].map((tb) => [...tb.querySelectorAll('tr')].map((tr) => [...tr.children].map((c) => c.textContent)));
    expect(rows[0].slice(1).map((r) => r.slice(1))).toEqual([['50', '50'], ['35', '35'], ['35', '35'], ['120', '120']]);
    expect(rows[1].slice(1, 5).map((r) => r.slice(1))).toEqual([['40', '50'], ['30', '35'], ['30', '35'], ['100', '120']]);
    expect(rows[1][6].slice(1)).toEqual([t('stgSecs', { n: 54 }), t('stgSecs', { n: 45 })]);
    expect(document.body.textContent).toContain(t('stgPwbdNote', { min: 120, std: 90 }));
    const source = [...document.querySelectorAll('a')].find((a) => a.textContent.includes('CEN No. 05/2024'));
    expect(source.getAttribute('href')).toBe('https://rrbahmedabad.gov.in/wp-content/uploads/2024/09/CEN-05-2024-NTPC-Graduate_a11y.pdf');
    const hrefs = [...document.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(expect.arrayContaining([`/in/${lang}/rrb-ntpc/cbt-2/practice/`, `/in/${lang}/rrb-ntpc/cbt-2/mock-1/`, `/in/${lang}/rrb-ntpc/`]));
    expect(document.querySelector('nav.crumbs').textContent).toContain('CBT 2');
    act(() => m.root.unmount());
  });

  it.each(['en', 'hi'])('practice (%s): the sets under each section, with the mock link', (lang) => {
    const route = at('stagePractice', lang);
    const m = mount(route);
    common(m, route);
    expect([...document.querySelectorAll('main h2')].slice(0, 3).map((h) => h.textContent)).toEqual(m.data.groups.map((g) => makeT(lang)('stgPracSection', { name: g.name, q: g.questions })));
    expect(document.querySelectorAll('.set-list .set-link').length).toBe(7);
    expect([...document.querySelectorAll('a')].some((a) => a.getAttribute('href') === `/in/${lang}/rrb-ntpc/cbt-2/mock-1/`)).toBe(true);
    act(() => m.root.unmount());
  });

  it('mock 1: 120 questions in three sections, 90 minutes, then the exam screen when chosen', () => {
    const route = at('stageMock', 'en', { mock: 1 });
    let m = mount(route);
    common(m, route);
    expect(document.querySelector('h1').textContent).toBe('RRB NTPC CBT 2 Mock Test 1 (Free, Hindi & English)');
    const rows = [...document.querySelectorAll('.pattern-table tr')].map((tr) => [...tr.children].map((c) => c.textContent));
    expect(rows.slice(1).map((r) => r[1])).toEqual(['50', '35', '35', '120']);
    expect(document.body.textContent).toContain('This mock has 120 questions in 90 minutes');
    expect(document.body.textContent).toContain('each wrong answer costs −1/3 mark');
    // No marks calculator link (it covers first stages) and no empty "Also try".
    expect(document.querySelector('a[href*="marks-calculator"]')).toBeNull();
    expect(document.body.textContent).not.toContain('Also try');
    act(() => document.querySelector('.mock-start .button-primary').click());
    expect(document.querySelector('.mock-clock').textContent).toContain('1:30:00');
    act(() => m.root.unmount());

    localStorage.setItem('readyprep.examscreen.v1', 'true');
    m = mount(route);
    act(() => document.querySelector('.mock-start .button-primary').click());
    expect(document.getElementById('exam-screen')).not.toBeNull();
    expect(document.querySelectorAll('.xs-pal').length).toBeGreaterThanOrEqual(35);
    expect(m.errors).not.toHaveBeenCalled();
    act(() => m.root.unmount());
  });

  it.each(['en', 'hi'])('links CBT 2 from the RRB NTPC guide and study plan (%s)', (lang) => {
    const t = makeT(lang);
    for (const route of [{ kind: 'exam', country: 'in', lang, exam: 'rrb-ntpc' }, { kind: 'studyPlan', country: 'in', lang, exam: 'rrb-ntpc' }]) {
      const m = mount(route);
      expect(m.errors).not.toHaveBeenCalled();
      // The guide also links CBT 2 from "Where the latest cycle stands", so look for this link among all of them.
      const texts = [...document.querySelectorAll('a')].filter((a) => a.getAttribute('href') === `/in/${lang}/rrb-ntpc/cbt-2/`).map((a) => a.textContent);
      expect(texts, route.kind).toContain(t('examStageLink', { name: 'RRB NTPC CBT 2' }));
      act(() => m.root.unmount());
    }
  });
});
