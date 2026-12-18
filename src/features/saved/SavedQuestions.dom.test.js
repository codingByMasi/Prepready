// @vitest-environment jsdom
// "Saved questions" in a fake browser: the Save button after an answer, the saved page list, remove, practise again and clear.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../../app/App.jsx';
import { renderPage } from '../../entryServer.jsx';
import { questionBank } from '../../app/questionBank.js';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const setRoute = { kind: 'set', country: 'in', lang: 'en', set: 'percentage-set-1' };
const pageRoute = { kind: 'saved', country: 'in', lang: 'en' };
const savedIds = () => JSON.parse(localStorage.getItem('readyprep.saved.v1') || '[]').map((e) => e.id);
const mistakeIds = () => JSON.parse(localStorage.getItem('readyprep.mistakes.v1') || '[]').map((e) => e.id);
const flush = async () => { for (let i = 0; i < 5; i += 1) await act(async () => { await Promise.resolve(); }); };

function mount(r) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { data, root, page };
}

function serveBank() {
  const bank = questionBank('in', 'en');
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => ({ ok: true, json: async () => (url === '/data/in/en/questions.json' ? bank : null) }));
}

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });
beforeEach(() => { vi.spyOn(window, 'scrollTo').mockImplementation(() => {}); });

describe('saved questions', () => {
  it.each(['en', 'hi'])('%s: the page is kept out of search, has one H1 and a canonical address', (lang) => {
    const { head, html } = renderPage({ ...pageRoute, lang });
    expect(head).toContain('<meta name="robots" content="noindex">');
    expect(head).toContain(`rel="canonical" href="https://examtestify.com/in/${lang}/saved/"`);
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it('shows Save only after an answer, and the button saves and unsaves', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const set = mount(setRoute);
    const [q1] = set.data.set.questions;
    expect(document.querySelector(`#${q1.id} .save-q`)).toBeNull();
    act(() => document.querySelectorAll(`#${q1.id} .option`)[q1.answer].click());
    const button = document.querySelector(`#${q1.id} .save-q`);
    expect(button.getAttribute('aria-pressed')).toBe('false');
    act(() => button.click());
    expect(savedIds()).toEqual([q1.id]);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    act(() => button.click());
    expect(savedIds()).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
    act(() => set.root.unmount());
  });

  it('lists saved questions, practises them (a wrong answer also goes to My mistakes) and removes one', async () => {
    const bank = questionBank('in', 'en');
    const ids = Object.keys(bank).slice(0, 2);
    localStorage.setItem('readyprep.saved.v1', JSON.stringify([{ id: ids[0], at: 2 }, { id: ids[1], at: 1 }]));
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    serveBank();
    const { root } = mount(pageRoute);
    await flush();
    expect(errors).not.toHaveBeenCalled();
    expect(document.querySelectorAll('.saved')).toHaveLength(2);
    expect(document.getElementById(`saved-${ids[0]}`).textContent).toContain(bank[ids[0]].options[bank[ids[0]].answer]);

    act(() => document.getElementById('saved-practise').click());
    act(() => document.querySelectorAll(`#${ids[0]} .option`)[(bank[ids[0]].answer + 1) % 4].click());
    act(() => document.querySelectorAll(`#${ids[1]} .option`)[bank[ids[1]].answer].click());
    expect(mistakeIds()).toEqual([ids[0]]);
    expect(savedIds()).toEqual(ids);
    expect(document.getElementById('retry-result')).not.toBeNull();
    act(() => document.querySelector('#main .button-primary:last-of-type').click());

    act(() => document.querySelector(`#saved-${ids[1]} > button`).click());
    expect(savedIds()).toEqual([ids[0]]);
    expect(document.getElementById(`saved-${ids[1]}`)).toBeNull();
    act(() => root.unmount());
  });

  it('clears all saved questions only after a second tap, and then shows the empty state', async () => {
    const id = Object.keys(questionBank('in', 'en'))[0];
    localStorage.setItem('readyprep.saved.v1', JSON.stringify([{ id, at: 1 }]));
    localStorage.setItem('readyprep.mistakes.v1', JSON.stringify([{ id, at: 1 }]));
    serveBank();
    const { root } = mount(pageRoute);
    await flush();
    act(() => document.getElementById('clear-saved').click());
    expect(savedIds()).toEqual([id]);
    act(() => document.querySelector('#clear-saved .button-danger').click());
    expect(savedIds()).toEqual([]);
    expect(mistakeIds()).toEqual([id]);
    expect(document.getElementById('saved-empty')).not.toBeNull();
    act(() => root.unmount());
  });
});
