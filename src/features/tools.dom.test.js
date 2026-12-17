// @vitest-environment jsdom
// Wakes the tool pages in a fake browser and uses them: daily quiz, marks calculator, mock test, typing test.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage } from '../entryServer.jsx';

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

// React listens for input events; set the value the way a browser would.
function typeInto(el, value) {
  const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

const buttonWith = (text) => [...document.querySelectorAll('button')].find((b) => b.textContent.includes(text));

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('tool pages in a browser', () => {
  it('daily quiz shows 10 questions after load and saves the score', () => {
    const { errors, root } = mount({ kind: 'daily', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    const qs = document.querySelectorAll('.question');
    expect(qs).toHaveLength(10);
    qs.forEach((q) => act(() => q.querySelector('.option').click()));
    expect(document.querySelector('#result')).not.toBeNull();
    const saved = JSON.parse(localStorage.getItem('readyprep.daily.v1'));
    expect(Object.values(saved)[0].total).toBe(10);
    act(() => root.unmount());
  });

  it('marks calculator works out RRB Group D marks', () => {
    const { errors, root } = mount({ kind: 'marks', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    const pickExam = document.getElementById('calc-exam');
    act(() => { Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(pickExam, 'rrb-group-d'); pickExam.dispatchEvent(new Event('change', { bubbles: true })); });
    act(() => typeInto(document.getElementById('calc-r-s2'), '30'));
    act(() => typeInto(document.getElementById('calc-w-s0'), '3'));
    expect(document.querySelector('.calc-result').textContent).toContain('29');
    act(() => typeInto(document.getElementById('calc-w-s2'), '5'));
    expect(document.querySelector('.calc-result [role="alert"]')).not.toBeNull();
    act(() => root.unmount());
  });

  it('mock test starts, takes answers, submits and shows the result', () => {
    const { data, errors, root } = mount({ kind: 'mock', country: 'in', lang: 'hi', exam: 'ssc-gd', mock: 1 });
    expect(errors).not.toHaveBeenCalled();
    expect(document.querySelector('.option')).toBeNull();
    act(() => document.querySelector('.mock-start .button-primary').click());
    const first = data.mock.sections[0].questions[0];
    act(() => document.querySelectorAll('#mock-question .option')[first.answer].click());
    act(() => document.querySelector('.nav-row .button-primary').click());
    act(() => document.querySelectorAll('#mock-question .option')[0].click());
    act(() => document.querySelector('.mock-bar button').click());
    act(() => document.querySelector('.confirm .button-primary').click());
    expect(document.querySelector('#result')).not.toBeNull();
    const saved = JSON.parse(localStorage.getItem('readyprep.mocks.v1'))['in/ssc-gd/1/hindi'];
    expect(saved.max).toBe(160);
    expect(saved.last).toBeGreaterThanOrEqual(2 - 0.25);
    // Only the wrong answer goes to "My mistakes"; the right one and the blank ones do not.
    const second = data.mock.sections[0].questions[1];
    const mistakes = JSON.parse(localStorage.getItem('readyprep.mistakes.v1') || '[]').map((e) => e.id);
    expect(mistakes).toEqual(second.answer === 0 ? [] : [second.id]);
    act(() => root.unmount());
  });

  it('typing test scores what was typed', () => {
    const { data, errors, root } = mount({ kind: 'typing', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    act(() => buttonWith('Start').click());
    const words = data.passages.en[0].text.split(' ').slice(0, 12);
    words[3] = 'wrongword';
    act(() => typeInto(document.getElementById('ty-box'), words.join(' ')));
    act(() => document.querySelector('.mock-bar button').click());
    expect(document.querySelector('#result').textContent).toContain('Mistakes 1');
    act(() => root.unmount());
  });
  it('typing test RRB exam mode: warm-up not scored, then a 10 minute test', () => {
    const { data, errors, root } = mount({ kind: 'typing', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    const mode = document.getElementById('ty-mode');
    act(() => { mode.value = 'exam'; mode.dispatchEvent(new Event('change', { bubbles: true })); });
    expect(document.getElementById('ty-min')).toBeNull();
    act(() => document.querySelector('form.calc .button-primary').click());
    expect(document.querySelector('.typing-step').textContent).toContain('Warm-up');
    // Warm-up types the second passage; this text must not reach the score.
    act(() => typeInto(document.getElementById('ty-box'), 'warm up words that do not count'));
    act(() => buttonWith('Skip warm-up').click());
    act(() => buttonWith('Start the 10 minute test').click());
    expect(document.getElementById('ty-box').value).toBe('');
    const words = data.passages.en[0].text.split(' ').slice(0, 20);
    words[5] = 'wrongword';
    act(() => typeInto(document.getElementById('ty-box'), words.join(' ')));
    act(() => buttonWith('End test').click());
    const text = document.querySelector('#result').textContent;
    expect(text).toContain('Words typed 20');
    expect(text).toContain('Mistakes 1');
    expect(text).toContain('Not yet at the RRB NTPC bar');
    expect(text).toContain('warm-up was not marked');
    act(() => root.unmount());
  });
  it('typing test types Hindi with the Remington GAIL layout', () => {
    const { errors, root } = mount({ kind: 'typing', country: 'in', lang: 'hi' });
    expect(errors).not.toHaveBeenCalled();
    const select = document.getElementById('ty-layout');
    act(() => { select.value = 'remington'; select.dispatchEvent(new Event('change', { bubbles: true })); });
    act(() => document.querySelector('form.calc .button-primary').click());
    const box = document.getElementById('ty-box');
    const press = (code, shiftKey = false) => act(() => {
      box.dispatchEvent(new KeyboardEvent('keydown', { code, shiftKey, bubbles: true, cancelable: true }));
    });
    ['KeyD', 'KeyF', 'KeyR', 'KeyK', 'KeyC'].forEach((code) => press(code));
    expect(box.value).toBe('किताब');
    press('Slash');
    press('KeyK');
    expect(box.value).toBe('किताबध');
    act(() => root.unmount());
  });
});
