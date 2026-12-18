// @vitest-environment jsdom
// Wakes the study plan pages in a fake browser: the HTML from the build already holds the default 60 day, 4 hour table; picking other
// days and hours redraws it and saves the choice; a saved choice comes back on the next visit; Print calls the browser's print; every
// table link points to a real page; the FAQ is on the page and in FAQPage data; the three guides link to their plan.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage } from '../entryServer.jsx';
import { allRoutes } from '../app/pageData.js';
import { pathFor } from '../app/routes.js';
import { makeT } from '../shared/i18n/i18n.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const pages = new Set(allRoutes().map(pathFor));
const exams = ['rrb-group-d', 'rrb-ntpc', 'ssc-gd'];
const rows = () => document.querySelectorAll('.plan-table tbody tr');

function mount(route) {
  const page = renderPage(route);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const prerendered = document.querySelectorAll('.plan-table tbody tr').length;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route, data })); });
  return { errors, data, page, prerendered, root };
}
const radio = (name, value) => document.querySelector(`input[name="${name}"][value="${value}"]`);

afterEach(() => { vi.restoreAllMocks(); window.localStorage.clear(); });

describe('study plan page in a browser', () => {
  for (const exam of exams) {
    it.each(['en', 'hi'])(`${exam} (%s): default plan in the HTML, real links, FAQ and breadcrumb`, (lang) => {
      const t = makeT(lang);
      const { errors, data, page, prerendered, root } = mount({ kind: 'studyPlan', country: 'in', lang, exam });
      expect(errors).not.toHaveBeenCalled();
      expect(prerendered).toBe(60);
      expect(page.html).toContain(t('spPlanTitle', { days: 60, hours: 4 }));
      expect(document.querySelectorAll('h1').length).toBe(1);
      expect(document.querySelector('nav.crumbs').textContent).toContain(t('spCrumb'));
      expect(radio('plan-days', 60).checked).toBe(true);
      expect(radio('plan-hours', 4).checked).toBe(true);
      const links = [...document.querySelectorAll('.plan-table a')].map((a) => a.getAttribute('href'));
      expect(links.length).toBeGreaterThan(100);
      for (const href of links) expect(pages.has(href), href).toBe(true);
      // A topic with no page of ours shows text only, never a link.
      const soon = data.plan.sections.flatMap((s) => s.items.filter((x) => x.soon).map((x) => t('spSoon', { name: x.soon })));
      const soonRows = [...document.querySelectorAll('.plan-items li')].filter((li) => soon.some((x) => li.textContent.includes(x)));
      for (const li of soonRows) expect(li.querySelector('a')).toBeNull();
      if (exam === 'rrb-group-d') expect(soonRows.length).toBeGreaterThan(0);
      for (const f of data.faq) {
        expect(document.body.textContent).toContain(f.q);
        expect(document.body.textContent).toContain(f.a);
      }
      expect(page.head).toContain('"FAQPage"');
      expect(page.head).toContain('"BreadcrumbList"');
      expect(document.body.innerHTML).not.toContain('ad-slot');
      act(() => root.unmount());
    });
  }

  it('redraws the plan for other days and hours, saves the choice, and brings it back on the next visit', () => {
    const route = { kind: 'studyPlan', country: 'in', lang: 'en', exam: 'rrb-ntpc' };
    const first = mount(route);
    act(() => radio('plan-days', 90).click());
    act(() => radio('plan-hours', 6).click());
    expect(rows().length).toBe(90);
    expect(document.getElementById('plan-heading').textContent).toBe(makeT('en')('spPlanTitle', { days: 90, hours: 6 }));
    expect(JSON.parse(window.localStorage.getItem('readyprep.studyplan.v1'))['rrb-ntpc']).toEqual({ days: 90, hours: 6 });
    const study = [...rows()].find((r) => r.classList.contains('plan-study'));
    expect(study.querySelectorAll('.plan-items li').length).toBe(6);
    act(() => first.root.unmount());
    const again = mount(route);
    expect(again.prerendered).toBe(60);
    expect(rows().length).toBe(90);
    expect(again.errors).not.toHaveBeenCalled();
    act(() => again.root.unmount());
  });

  it('Print calls the browser print and the table has mock days in the last 30 days only', () => {
    const print = vi.fn();
    window.print = print;
    const { root } = mount({ kind: 'studyPlan', country: 'in', lang: 'hi', exam: 'ssc-gd' });
    act(() => document.querySelector('.plan-controls .button').click());
    expect(print).toHaveBeenCalledTimes(1);
    const mockRows = [...rows()].filter((r) => r.classList.contains('plan-mock'));
    expect(mockRows.length).toBe(4);
    for (const r of mockRows) expect(r.querySelector('a').getAttribute('href')).toMatch(/^\/in\/hi\/ssc-gd\/mock-test-[123]\/$/);
    act(() => root.unmount());
  });

  for (const exam of exams) {
    it.each(['en', 'hi'])(`the ${exam} guide (%s) links to its study plan`, (lang) => {
      const { root } = mount({ kind: 'exam', country: 'in', lang, exam });
      const href = `/in/${lang}/${exam}/study-plan/`;
      expect(document.querySelectorAll(`a[href="${href}"]`).length).toBeGreaterThanOrEqual(1);
      if (exam === 'rrb-group-d') expect(document.querySelector(`#syllabus a[href="${href}"]`)).toBeTruthy();
      act(() => root.unmount());
    });
  }

  it('the RRB Group D topic weightage page links to the study plan, and the plan page links back', () => {
    const { root } = mount({ kind: 'weightage', country: 'in', lang: 'en', exam: 'rrb-group-d' });
    expect(document.querySelector('a[href="/in/en/rrb-group-d/study-plan/"]')).toBeTruthy();
    act(() => root.unmount());
    const plan = mount({ kind: 'studyPlan', country: 'in', lang: 'en', exam: 'rrb-group-d' });
    expect(document.querySelector('a[href="/in/en/rrb-group-d/topic-weightage/"]')).toBeTruthy();
    act(() => plan.root.unmount());
  });
});
