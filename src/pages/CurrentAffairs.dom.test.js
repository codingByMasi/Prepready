// @vitest-environment jsdom
// Wakes the built current affairs pages in a fake browser: hub, month, monthly quiz and daily quiz, each with breadcrumbs, PIB links and no hydration errors.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage } from '../entryServer.jsx';
import { caMonths } from '../content/currentAffairs.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function mount(r) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  act(() => { hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { errors, page };
}

const month = caMonths[0].month;
const pibLinks = () => [...document.querySelectorAll('a[href*="pib.gov.in"]')];

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('current affairs pages', () => {
  for (const lang of ['en', 'hi']) {
    it(`the hub in ${lang} has one h1, breadcrumbs, months, the newest items and the PIB credit`, () => {
      const { errors, page } = mount({ kind: 'caHub', country: 'in', lang });
      expect(errors).not.toHaveBeenCalled();
      expect(document.querySelectorAll('h1')).toHaveLength(1);
      expect(page.head).toContain('"@type":"BreadcrumbList"');
      expect(document.querySelector(`a[href="/in/${lang}/current-affairs/${month}/"]`)).not.toBeNull();
      expect(document.querySelector(`a[href="/in/${lang}/current-affairs/daily-quiz/"]`)).not.toBeNull();
      expect(document.querySelector('a[href^="https://pib.gov.in/Content/102_2"]')).not.toBeNull();
    });

    it(`a month page in ${lang} shows every item with its PIB link, grouped by date, with a kind index`, () => {
      const { errors } = mount({ kind: 'caMonth', country: 'in', lang, month });
      expect(errors).not.toHaveBeenCalled();
      const items = document.querySelectorAll('.ca-item');
      expect(items).toHaveLength(caMonths[0].items.length);
      for (const el of items) expect(el.querySelector('a[href*="pib.gov.in/PressReleasePage.aspx?PRID="]'), el.id).not.toBeNull();
      expect(document.querySelectorAll('.ca-day h2').length).toBeGreaterThan(1);
      for (const a of document.querySelectorAll('.chip-list a')) expect(document.querySelector(a.getAttribute('href'))).not.toBeNull();
    });
  }

  it('the monthly quiz scores an answer and links each question to its news item and PIB release', () => {
    const { errors } = mount({ kind: 'caQuiz', country: 'in', lang: 'en', month });
    expect(errors).not.toHaveBeenCalled();
    const first = document.querySelector('.question');
    expect(first.querySelector('.ca-q-source a[href*="pib.gov.in"]')).not.toBeNull();
    act(() => { first.querySelector('.option').click(); });
    expect(first.querySelector('.verdict')).not.toBeNull();
    expect(pibLinks().length).toBeGreaterThan(10);
  });

  it('the daily quiz picks 10 questions after the page loads', () => {
    const { errors } = mount({ kind: 'caDaily', country: 'in', lang: 'hi' });
    expect(errors).not.toHaveBeenCalled();
    expect(document.querySelectorAll('.question')).toHaveLength(10);
    expect(document.getElementById('ca-daily-loading')).toBeNull();
  });

  it('is linked from the home page, the notes index and a general awareness exam guide', () => {
    mount({ kind: 'country', country: 'in', lang: 'en' });
    expect(document.querySelector('a[href="/in/en/current-affairs/"]')).not.toBeNull();
    mount({ kind: 'notesIndex', country: 'in', lang: 'hi' });
    expect(document.querySelector('a[href="/in/hi/current-affairs/"]')).not.toBeNull();
    mount({ kind: 'exam', country: 'in', lang: 'en', exam: 'ssc-cgl' });
    expect(document.querySelector('a[href="/in/en/current-affairs/"]')).not.toBeNull();
    mount({ kind: 'exam', country: 'in', lang: 'en', exam: 'ctet' });
    expect(document.querySelector('a[href="/in/en/current-affairs/"]')).toBeNull();
  });
});
