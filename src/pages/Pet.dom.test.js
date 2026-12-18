// @vitest-environment jsdom
// Wakes the RRB Group D PET guide and run checker in a fake browser: one H1, the standards table, the FAQ shown and in FAQPage data,
// canonical and hreflang, real links, no ads; the checker passes 4:15 (men) and 5:40 (women) exactly, fails a second over, explains
// bad input, saves only the fastest time and shows it again and in "Your progress" on the country home.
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
const at = (kind, lang) => ({ kind, country: 'in', lang, exam: 'rrb-group-d' });

function mount(route) {
  const page = renderPage(route);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route, data })); });
  return { errors, data, page, root };
}

function typeInto(el, value) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

// Picks men or women, types a time and presses Check; returns the result box text.
function check(std, min, sec) {
  const radio = document.querySelector(`input[name="pet-gender"][value="${std}"]`);
  if (!radio.checked) act(() => radio.click());
  act(() => { typeInto(document.getElementById('pet-min'), min); typeInto(document.getElementById('pet-sec'), sec); });
  act(() => document.querySelector('.pet-form button[type="submit"]').click());
  return document.querySelector('.pet-form .calc-result').textContent;
}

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

describe('RRB Group D PET guide in a browser', () => {
  it.each(['en', 'hi'])('%s: standards from the notice, dates not announced, training, links', (lang) => {
    const t = makeT(lang);
    const route = at('pet', lang);
    const m = mount(route);
    common(m, route);
    expect(document.querySelector('h1').textContent).toBe(t('petHeading', { exam: 'RRB Group D', year: ' 2026' }));
    const rows = [...document.querySelectorAll('.pet-table tbody tr')].map((tr) => [...tr.children].map((c) => c.textContent));
    expect(rows).toEqual([
      [t('petRowCarry'), t('petCarry', { kg: 35, metres: 100, time: t('petMin', { m: 2 }) }), t('petCarry', { kg: 20, metres: 100, time: t('petMin', { m: 2 }) })],
      [t('petRowRun', { metres: 1000 }), t('petMinSec', { m: 4, s: 15 }), t('petMinSec', { m: 5, s: 40 })],
    ]);
    const text = document.body.textContent;
    expect(text).toContain(t('petDatesNone'));
    expect(text).toContain('in one chance');
    expect(text).toContain(t('petSafeTitle'));
    expect(text).toContain(m.data.after.text);
    const hrefs = [...document.querySelectorAll('main a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(expect.arrayContaining([
      `/in/${lang}/rrb-group-d/pet/checker/`, `/in/${lang}/rrb-group-d/`, `/in/${lang}/physical-standards/#rrb-group-d-cen-09-2025`,
      `/in/${lang}/rrb-group-d/study-plan/`, `/in/${lang}/exam-dates/#rrb-group-d`, 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf',
    ]));
    expect(document.querySelector('nav.crumbs').textContent).toContain('PET');
    act(() => m.root.unmount());
  });
});

describe('RRB Group D 1000 m run checker in a browser', () => {
  it.each(['en', 'hi'])('%s: exact limits pass, one second over fails, inputs labelled', (lang) => {
    const t = makeT(lang);
    const route = at('petChecker', lang);
    const m = mount(route);
    common(m, route);
    for (const input of document.querySelectorAll('.pet-form input')) {
      const label = input.type === 'radio' ? input.closest('label') : document.querySelector(`label[for="${input.id}"]`);
      expect(label?.textContent.trim().length, input.id || input.value).toBeGreaterThan(0);
    }
    for (const id of ['pet-min', 'pet-sec']) expect(document.getElementById(id).getAttribute('inputmode')).toBe('numeric');
    expect(document.querySelector('input[name="pet-gender"][value="male"]').checked).toBe(true);

    const vars = (time, limit, n) => ({ time: t('petMinSec', time), limit: t('petMinSec', limit), n, unit: t(n === 1 ? 'petSecOne' : 'petSecMany') });
    expect(check('male', '4', '15')).toContain(t('petPassEqual', vars({ m: 4, s: 15 }, { m: 4, s: 15 }, 0)));
    expect(check('male', '4', '16')).toContain(t('petFailLine', vars({ m: 4, s: 16 }, { m: 4, s: 15 }, 1)));
    expect(check('male', '4', '05')).toContain(t('petPassLine', vars({ m: 4, s: 5 }, { m: 4, s: 15 }, 10)));
    expect(check('female', '5', '40')).toContain(t('petPassEqual', vars({ m: 5, s: 40 }, { m: 5, s: 40 }, 0)));
    expect(check('female', '5', '41')).toContain(t('petFailLine', vars({ m: 5, s: 41 }, { m: 5, s: 40 }, 1)));
    expect(m.errors).not.toHaveBeenCalled();
    act(() => m.root.unmount());
  });

  it('explains bad input and saves nothing for it', () => {
    const t = makeT('en');
    const m = mount(at('petChecker', 'en'));
    for (const [min, sec, err] of [['', '', 'blank'], ['abc', '', 'notNumber'], ['-4', '10', 'negative'], ['4', '60', 'secRange'], ['0', '0', 'zero'], ['4', '15.5', 'notWhole']]) {
      expect(check('male', min, sec)).toContain(t(`petErr_${err}`));
      expect(document.querySelector('.pet-form [role="alert"]')).not.toBeNull();
    }
    expect(localStorage.getItem('readyprep.pet.v1')).toBeNull();
    act(() => m.root.unmount());
  });

  it('keeps only the fastest time, shows it on the next visit and in "Your progress" on the country home', () => {
    const t = makeT('en');
    let m = mount(at('petChecker', 'en'));
    check('male', '4', '30');
    expect(document.body.textContent).toContain(t('petBestNew'));
    check('male', '4', '40');
    expect(document.body.textContent).not.toContain(t('petBestNew'));
    check('male', '4', '10');
    expect(JSON.parse(localStorage.getItem('readyprep.pet.v1'))['rrb-group-d'].male.best).toBe(250);
    act(() => m.root.unmount());

    m = mount(at('petChecker', 'en'));
    expect(m.errors).not.toHaveBeenCalled();
    expect(document.querySelector('.pet-best').textContent).toContain(t('petBest', { std: t('stdMen'), time: t('petMinSec', { m: 4, s: 10 }) }));
    expect(document.querySelector('.pet-best').textContent).toContain(t('petInside'));
    act(() => m.root.unmount());

    m = mount({ kind: 'country', country: 'in', lang: 'en' });
    expect(m.errors).not.toHaveBeenCalled();
    const box = document.querySelector('.progress-box');
    expect(box.textContent).toContain(t('petProgress', { exam: 'RRB Group D', std: t('stdMen') }));
    expect(box.textContent).toContain(t('petProgressBest', { time: t('petMinSec', { m: 4, s: 10 }) }));
    expect(box.querySelector('a[href="/in/en/rrb-group-d/pet/checker/"]')).not.toBeNull();
    act(() => m.root.unmount());
  });

  it.each(['en', 'hi'])('is linked from the Group D guide, study plan and exam dates pages (%s)', (lang) => {
    const t = makeT(lang);
    for (const route of [{ kind: 'exam', country: 'in', lang, exam: 'rrb-group-d' }, { kind: 'studyPlan', country: 'in', lang, exam: 'rrb-group-d' }, { kind: 'dates', country: 'in', lang }]) {
      const m = mount(route);
      expect(m.errors).not.toHaveBeenCalled();
      expect([...document.querySelectorAll('main a')].some((a) => a.getAttribute('href') === `/in/${lang}/rrb-group-d/pet/`), route.kind).toBe(true);
      if (route.kind !== 'exam') expect(document.body.textContent).toContain(t('petGuideLink', { exam: 'RRB Group D' }));
      act(() => m.root.unmount());
    }
  });
});
