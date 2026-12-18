// @vitest-environment jsdom
// "My mistakes" in a fake browser: a wrong answer in a practice set is saved, shows on the page, and can be removed or retried.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from '../../app/App.jsx';
import { renderPage } from '../../entryServer.jsx';
import { questionBank } from '../../app/questionBank.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const setRoute = { kind: 'set', country: 'in', lang: 'en', set: 'percentage-set-1' };
const pageRoute = { kind: 'mistakes', country: 'in', lang: 'en' };
const saved = () => JSON.parse(localStorage.getItem('readyprep.mistakes.v1') || '[]').map((e) => e.id);
const flush = async () => { for (let i = 0; i < 5; i += 1) await act(async () => { await Promise.resolve(); }); };

function mount(r) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { data, root, html: page };
}

function serveBank(ok = true) {
  const bank = questionBank('in', 'en');
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => ({ ok, json: async () => (url === '/data/in/en/questions.json' ? bank : null) }));
}

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });
beforeEach(() => { vi.spyOn(window, 'scrollTo').mockImplementation(() => {}); });

describe('my mistakes', () => {
  it('is kept out of search and the sitemap but still has a canonical address', () => {
    const { head } = renderPage(pageRoute);
    expect(head).toContain('<meta name="robots" content="noindex">');
    expect(head).toContain('rel="canonical"');
  });

  it('saves a wrong answer, lists it, and removes it on "Got it, remove"', async () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const set = mount(setRoute);
    const [q1, q2] = set.data.set.questions;
    act(() => document.querySelectorAll(`#${q1.id} .option`)[q1.answer].click());
    act(() => document.querySelectorAll(`#${q2.id} .option`)[(q2.answer + 1) % 4].click());
    expect(saved()).toEqual([q2.id]);
    act(() => set.root.unmount());

    const fetchSpy = serveBank();
    const page = mount(pageRoute);
    await flush();
    expect(errors).not.toHaveBeenCalled();
    expect(fetchSpy).toHaveBeenCalledWith('/data/in/en/questions.json');
    const item = document.getElementById(`mistake-${q2.id}`);
    expect(item).not.toBeNull();
    expect(item.textContent).toContain(q2.options[q2.answer]);
    expect(item.querySelector('a').getAttribute('href')).toBe('/in/en/practice/percentage-set-1/');
    act(() => item.querySelector('button').click());
    expect(document.getElementById(`mistake-${q2.id}`)).toBeNull();
    expect(saved()).toEqual([]);
    expect(document.getElementById('mistakes-empty')).not.toBeNull();
    act(() => page.root.unmount());
  });

  it('revise due today: a right answer moves the question to a later day, a wrong one starts again, the last right one removes it', async () => {
    const bank = questionBank('in', 'en');
    const ids = Object.keys(bank).slice(0, 4);
    const stored = () => JSON.parse(localStorage.getItem('readyprep.mistakes.v1'));
    // Three are due (old dates), the fourth not until 2999; the third is on its last step.
    localStorage.setItem('readyprep.mistakes.v1', JSON.stringify([
      { id: ids[0], at: 10, box: 0, due: '2000-01-01' }, { id: ids[1], at: 9, box: 1, due: '2000-01-01' },
      { id: ids[2], at: 8, box: 2, due: '2000-01-02' }, { id: ids[3], at: 7, box: 0, due: '2999-01-01' },
    ]));
    serveBank();
    const page = mount(pageRoute);
    await flush();
    expect(document.getElementById('study-status').textContent).toContain('Due for revision today: 3');
    expect(document.querySelectorAll('.mistake-due')[3].textContent).toContain('Next revision: 1 Jan 2999');
    act(() => document.getElementById('revise-due').click());
    expect(document.querySelectorAll('.question-list .question')).toHaveLength(3);
    act(() => document.querySelectorAll(`#${ids[0]} .option`)[bank[ids[0]].answer].click());
    act(() => document.querySelectorAll(`#${ids[1]} .option`)[(bank[ids[1]].answer + 1) % 4].click());
    act(() => document.querySelectorAll(`#${ids[2]} .option`)[bank[ids[2]].answer].click());
    const after = stored();
    expect(after.map((e) => e.id)).toEqual([ids[1], ids[0], ids[3]]);
    expect(after[0].box).toBe(0);
    expect(after[1].box).toBe(1);
    expect(after[1].due > '2026-01-01').toBe(true);
    expect(document.getElementById('retry-result')).not.toBeNull();
    act(() => document.querySelector('#main .button-primary:last-of-type').click());
    expect(document.querySelectorAll('.mistake')).toHaveLength(3);
    expect(document.getElementById('revise-due')).toBeNull();
    act(() => page.root.unmount());
  });

  it('clears mistakes and the daily streak only after a second tap', async () => {
    const id = Object.keys(questionBank('in', 'en'))[0];
    localStorage.setItem('readyprep.mistakes.v1', JSON.stringify([{ id, at: 1 }]));
    localStorage.setItem('readyprep.daily.v1', JSON.stringify({ '2026-12-17': { best: 5, total: 10 } }));
    localStorage.setItem('readyprep.saved.v1', JSON.stringify([{ id, at: 1 }]));
    serveBank();
    const page = mount(pageRoute);
    await flush();
    act(() => document.getElementById('clear-revision').click());
    expect(saved()).toEqual([id]);
    act(() => document.querySelector('#clear-revision .button-danger').click());
    expect(saved()).toEqual([]);
    expect(localStorage.getItem('readyprep.daily.v1')).toBe('{}');
    expect(JSON.parse(localStorage.getItem('readyprep.saved.v1'))).toHaveLength(1);
    expect(document.getElementById('mistakes-empty')).not.toBeNull();
    act(() => page.root.unmount());
  });

  it('shows the empty state without fetching, and a clear message when loading fails', async () => {
    const fetchSpy = serveBank(false);
    let page = mount(pageRoute);
    await flush();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(document.getElementById('mistakes-empty')).not.toBeNull();
    act(() => page.root.unmount());
    localStorage.setItem('readyprep.mistakes.v1', JSON.stringify([{ id: 'nope-1', at: 1 }, { id: 'constructor', at: 2 }]));
    page = mount(pageRoute);
    await flush();
    expect(document.querySelector('[role="alert"]')).not.toBeNull();
    act(() => page.root.unmount());
  });

  it('drops saved questions that are no longer on the site', async () => {
    const id = Object.keys(questionBank('in', 'en'))[0];
    localStorage.setItem('readyprep.mistakes.v1', JSON.stringify([{ id: 'gone-1', at: 2 }, { id: 'constructor', at: 3 }, { id, at: 1 }]));
    serveBank();
    const div = document.createElement('div');
    document.body.innerHTML = '';
    document.body.append(div);
    const { data } = JSON.parse(renderPage(pageRoute).data.replace(/^<script[^>]*>|<\/script>$/g, ''));
    let root;
    act(() => { root = createRoot(div); root.render(createElement(App, { route: pageRoute, data })); });
    await flush();
    expect(document.querySelectorAll('.mistake')).toHaveLength(1);
    expect(saved()).toEqual([id]);
    act(() => root.unmount());
  });
});
