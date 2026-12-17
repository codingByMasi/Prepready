// @vitest-environment jsdom
// The study status on the country home in a fake browser: hidden on a new phone, then the daily run, "Due for revision today" and the links.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../../app/App.jsx';
import { renderPage } from '../../entryServer.jsx';
import { dayBefore, localDay } from '../../shared/lib/timeText.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function mount(route) {
  const page = renderPage(route);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route, data })); });
  return { root, errors };
}

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('study status on the home page', () => {
  it('shows nothing on a new phone', () => {
    const { root, errors } = mount({ kind: 'country', country: 'in', lang: 'en' });
    expect(document.getElementById('study-status')).toBeNull();
    expect(errors).not.toHaveBeenCalled();
    act(() => root.unmount());
  });

  it('shows the daily run, the revisions due today and links to My mistakes and Saved questions', () => {
    const today = localDay();
    localStorage.setItem('readyprep.daily.v1', JSON.stringify({ [today]: { best: 6, total: 10 }, [dayBefore(today)]: { best: 4, total: 10 } }));
    localStorage.setItem('readyprep.mistakes.v1', JSON.stringify([
      { id: 'a-1', at: 2, box: 0, due: today }, { id: 'b-1', at: 1, box: 1, due: '2999-01-01' },
    ]));
    localStorage.setItem('readyprep.saved.v1', JSON.stringify([{ id: 'c-1', at: 1 }]));
    const { root, errors } = mount({ kind: 'country', country: 'in', lang: 'hi' });
    const box = document.getElementById('study-status');
    expect(box.textContent).toContain('डेली क्विज़: लगातार 2 दिन');
    expect(box.textContent).toContain('आज दोहराने के लिए: 1');
    const hrefs = [...box.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['/in/hi/mistakes/', '/in/hi/saved/']);
    act(() => root.unmount());
    const en = mount({ kind: 'country', country: 'in', lang: 'en' });
    const text = document.getElementById('study-status').textContent;
    expect(text).toContain('Daily quiz: 2 days in a row');
    expect(text).toContain('Due for revision today: 1');
    expect(text).toContain('Revise now');
    expect(errors).not.toHaveBeenCalled();
    expect(en.errors).not.toHaveBeenCalled();
    act(() => en.root.unmount());
  });
});
