// @vitest-environment jsdom
// Wakes the RRB Group D topic weightage page in a fake browser: one H1, the breadcrumb, every row says the count is not yet checked,
// rows without a page say "coming soon" with no link, every FAQ shown on the page, and the guide links to the page from its syllabus.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage } from '../entryServer.jsx';
import { makeT } from '../shared/i18n/i18n.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function mount(route) {
  const page = renderPage(route);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  act(() => { hydrateRoot(document.getElementById('root'), createElement(App, { route, data })); });
  return { errors, data, page };
}

afterEach(() => { vi.restoreAllMocks(); });

describe('topic weightage page in a browser', () => {
  it.each(['en', 'hi'])('RRB Group D (%s)', (lang) => {
    const t = makeT(lang);
    const { errors, data, page } = mount({ kind: 'weightage', country: 'in', lang, exam: 'rrb-group-d' });
    expect(errors).not.toHaveBeenCalled();
    expect(document.querySelectorAll('h1').length).toBe(1);
    expect(document.querySelector('nav.crumbs').textContent).toContain(t('wtCrumb'));
    const rows = document.querySelectorAll('.topic-table tbody tr');
    expect(rows.length).toBe(data.sections.reduce((n, s) => n + s.topics.length, 0));
    for (const row of rows) {
      const cells = row.querySelectorAll('td');
      expect(cells[0].textContent).toBe(t('wtNotChecked'));
      if (!cells[1].querySelector('a')) expect(cells[1].textContent).toBe(t('wtComingSoon'));
    }
    for (const f of data.faq) {
      expect(document.body.textContent).toContain(f.q);
      expect(document.body.textContent).toContain(f.a);
    }
    expect(page.head).toContain('"FAQPage"');
    expect(page.head).toContain('"BreadcrumbList"');
    expect(document.body.innerHTML).not.toContain('ad-slot');
  });

  it.each(['en', 'hi'])('the RRB Group D guide (%s) links to it twice, once from the syllabus', (lang) => {
    mount({ kind: 'exam', country: 'in', lang, exam: 'rrb-group-d' });
    const href = `/in/${lang}/rrb-group-d/topic-weightage/`;
    expect(document.querySelectorAll(`a[href="${href}"]`).length).toBe(2);
    expect(document.querySelector(`#syllabus a[href="${href}"]`)).toBeTruthy();
  });
});
