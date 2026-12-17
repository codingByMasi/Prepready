// @vitest-environment jsdom
// Wakes a real built page in a fake browser: no hydration errors, answering works, the score is saved.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { createElement } from 'react';
import { App } from '../../app/App.jsx';
import { renderPage, allRoutes } from '../../entryServer.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const route = { kind: 'set', country: 'in', lang: 'hi', set: 'percentage-set-1' };

function mount(r = route) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { data, errors, root };
}

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('practice page in a browser', () => {
  it('hydrates cleanly and scores answers', () => {
    const { data, errors, root } = mount();
    expect(errors).not.toHaveBeenCalled();
    const qs = data.set.questions;
    const firstButtons = document.querySelectorAll(`#${qs[0].id} .option`);
    act(() => firstButtons[qs[0].answer].click());
    expect(document.querySelector(`#${qs[0].id} .verdict-right`)).not.toBeNull();
    const second = document.querySelectorAll(`#${qs[1].id} .option`);
    act(() => second[(qs[1].answer + 1) % 4].click());
    expect(document.querySelector(`#${qs[1].id} .verdict-wrong`)).not.toBeNull();
    for (const q of qs.slice(2)) act(() => document.querySelectorAll(`#${q.id} .option`)[q.answer].click());
    const saved = JSON.parse(localStorage.getItem('readyprep.progress.v1'));
    expect(saved['in/percentage-set-1'].best).toBe(qs.length - 1);
    expect(document.querySelector('.result-card')).not.toBeNull();
    act(() => root.unmount());
  });

  it('every page wakes up without errors', () => {
    for (const r of allRoutes()) {
      const { errors, root } = mount(r);
      expect(errors, JSON.stringify(r)).not.toHaveBeenCalled();
      act(() => root.unmount());
      vi.restoreAllMocks();
    }
  }, 30000); // walks every page (185 and growing), so it needs more than the 5 s default
});
