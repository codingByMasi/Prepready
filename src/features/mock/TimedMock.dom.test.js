// @vitest-environment jsdom
// A mock timed section by section (IBPS PO) in a fake browser: the page shows each section's time, sections open one at a time, and time up moves on.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../../app/App.jsx';
import { renderPage } from '../../entryServer.jsx';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.scrollTo = () => {};
const route = { kind: 'mock', country: 'in', lang: 'en', exam: 'ibps-po', mock: 1 };
const MIN = 60 * 1000;

function mount(r) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { data, errors, root };
}

const tabs = () => [...document.querySelectorAll('.tabs .tab')].map((b) => b.disabled);
const label = () => document.querySelector('#mock-question .q-label').textContent;

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); localStorage.clear(); });

describe('mock timed section by section', () => {
  it('shows each section\'s time and the timing note; untimed mocks do not', () => {
    const timed = renderPage(route).html;
    expect(timed).toContain('id="mock-timed"');
    expect(timed.match(/20 minutes/g).length).toBeGreaterThanOrEqual(3);
    expect(renderPage({ ...route, exam: 'ssc-gd' }).html).not.toContain('id="mock-timed"');
  });

  it('opens one section at a time: End section, then time up moves on, and the last time up submits', () => {
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    const { data, errors, root } = mount(route);
    const names = data.mock.sections.map((s) => s.name);
    act(() => document.querySelector('.mock-start .button-primary').click());
    expect(tabs()).toEqual([false, true, true]);
    expect(document.querySelector('.mock-run').textContent).toContain('Section 1 of 3 is open now');
    expect(document.querySelector('.mock-bar button').textContent).toBe('End section');
    expect(document.querySelector('.mock-clock').textContent).toContain('20:00');

    // Answer one question, then end the section early.
    const first = data.mock.sections[0].questions[0];
    act(() => document.querySelectorAll('#mock-question .option')[first.answer].click());
    act(() => document.querySelector('.mock-bar button').click());
    expect(document.querySelector('.confirm').textContent).toContain('End this section?');
    act(() => document.querySelector('.confirm .button-primary').click());
    expect(tabs()).toEqual([true, false, true]);
    expect(label()).toContain(names[1]);
    expect(document.querySelector('.mock-clock').textContent).toContain('20:00');

    // Section 2 runs out of time: section 3 opens with its own 20 minutes, and its button now submits.
    act(() => { vi.advanceTimersByTime(20 * MIN + 1000); });
    expect(tabs()).toEqual([true, true, false]);
    expect(label()).toContain(names[2]);
    expect(document.querySelector('.mock-bar button').textContent).toBe('Submit');
    expect(document.querySelector('#result')).toBeNull();

    act(() => { vi.advanceTimersByTime(20 * MIN + 1000); });
    expect(document.querySelector('#result')).not.toBeNull();
    const saved = JSON.parse(localStorage.getItem('readyprep.mocks.v1'));
    expect(Object.keys(saved)).toEqual(['in/ibps-po/1']);
    expect(errors).not.toHaveBeenCalled();
    act(() => root.unmount());
  });
});
