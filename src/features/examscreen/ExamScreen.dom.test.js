// @vitest-environment jsdom
// Exam screen mode in a fake browser: the toggle, Save & Next, Mark for review & Next, Clear, the palette colours, the summary and submit.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../../app/App.jsx';
import { renderPage } from '../../entryServer.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.scrollTo = () => {};

function mount(route) {
  const page = renderPage(route);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route, data })); });
  return { data, errors, root };
}

const pal = (i) => document.querySelectorAll('.xs-pal')[i];
const stateOfPal = (i) => [...pal(i).classList].find((c) => c.startsWith('is-') && c !== 'is-current');
const radio = (i) => document.querySelectorAll('.xs-options input')[i];
const click = (el) => act(() => el.click());

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('exam screen mode', () => {
  it('is off by default; the choice is remembered on this phone', () => {
    let m = mount({ kind: 'mock', country: 'in', lang: 'en', exam: 'ssc-gd', mock: 1 });
    const box = document.getElementById('xs-toggle');
    expect(box.checked).toBe(false);
    expect(box.getAttribute('aria-describedby')).toBe('xs-toggle-help');
    click(box);
    expect(localStorage.getItem('readyprep.examscreen.v1')).toBe('true');
    act(() => m.root.unmount());
    m = mount({ kind: 'mock', country: 'in', lang: 'en', exam: 'ssc-gd', mock: 1 });
    expect(document.getElementById('xs-toggle').checked).toBe(true);
    expect(m.errors).not.toHaveBeenCalled();
    act(() => m.root.unmount());
  });

  it('keeps a choice only on Save & Next, shows the five states, and submits from the summary', () => {
    localStorage.setItem('readyprep.examscreen.v1', 'true');
    const { data, errors, root } = mount({ kind: 'mock', country: 'in', lang: 'en', exam: 'ssc-gd', mock: 1 });
    click(document.querySelector('.mock-start .button-primary'));
    expect(document.getElementById('exam-screen')).not.toBeNull();
    expect(document.getElementById('mock-question')).toBeNull();
    const [q1, q2] = data.mock.sections[0].questions;
    expect(stateOfPal(0)).toBe('is-notAnswered');
    expect(stateOfPal(1)).toBe('is-notVisited');
    expect(pal(0).getAttribute('aria-current')).toBe('step');

    // A choice that is not saved is dropped when you move on.
    click(radio(q1.answer));
    click(pal(1));
    expect(stateOfPal(0)).toBe('is-notAnswered');
    click(pal(0));
    expect(radio(q1.answer).checked).toBe(false);
    click(radio(q1.answer));
    click(document.querySelector('.xs-save'));
    expect(stateOfPal(0)).toBe('is-answered');

    // Q2: answer and mark; Q3: mark without an answer.
    click(radio(0));
    click(document.querySelector('.xs-mark'));
    expect(stateOfPal(1)).toBe('is-answeredMarked');
    click(document.querySelector('.xs-mark'));
    expect(stateOfPal(2)).toBe('is-marked');
    expect(document.querySelector('.xs-palette').textContent).toContain('Marked for review');

    // Clear response removes a saved answer.
    click(pal(0));
    expect(radio(q1.answer).checked).toBe(true);
    click([...document.querySelectorAll('.xs-actions button')].find((b) => b.textContent === 'Clear response'));
    expect(stateOfPal(0)).toBe('is-notAnswered');
    click(radio(q1.answer));
    click(document.querySelector('.xs-save'));

    click(document.querySelector('.xs-submit'));
    const summary = document.getElementById('xs-summary').textContent;
    expect(summary).toContain('Answered: 1');
    expect(summary).toContain('Answered and marked for review: 1');
    expect(summary).toContain('Marked for review: 1');
    click(document.querySelector('#xs-summary .button-primary'));
    expect(document.querySelector('#result')).not.toBeNull();
    // Answered and marked still counts; only the wrong answers go to My mistakes.
    const mistakes = JSON.parse(localStorage.getItem('readyprep.mistakes.v1') || '[]').map((e) => e.id);
    expect(mistakes).toEqual(q2.answer === 0 ? [] : [q2.id]);
    expect(errors).not.toHaveBeenCalled();
    act(() => root.unmount());
  });

  it('in a mock timed by section, only the open section can be used and ending it opens the next', () => {
    localStorage.setItem('readyprep.examscreen.v1', 'true');
    const { data, errors, root } = mount({ kind: 'mock', country: 'in', lang: 'en', exam: 'ibps-po', mock: 1 });
    click(document.querySelector('.mock-start .button-primary'));
    const tabs = () => [...document.querySelectorAll('.xs-tab')].map((b) => b.disabled);
    expect(tabs()).toEqual([false, true, true]);
    expect(document.querySelector('.xs-submit').textContent).toBe('End section');
    expect(document.querySelectorAll('.xs-pal')).toHaveLength(data.mock.sections[0].questions.length);
    click(document.querySelector('.xs-submit'));
    expect(document.getElementById('xs-summary-title').textContent).toBe('Summary of this section before you end it');
    click(document.querySelector('#xs-summary .button-primary'));
    expect(tabs()).toEqual([true, false, true]);
    expect(document.querySelector('.xs-qhead').textContent).toContain(data.mock.sections[1].name);
    expect(errors).not.toHaveBeenCalled();
    act(() => root.unmount());
  });
});
