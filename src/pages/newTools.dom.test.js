// @vitest-environment jsdom
// Wakes the new tool pages in a fake browser: normalisation calculator, cut-off tables, physical standards and add to calendar.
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
  return { errors, root, page };
}

const setValue = (id, value) => act(() => {
  const el = document.getElementById(id);
  const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
  el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
});
const text = () => document.body.textContent;

afterEach(() => { vi.restoreAllMocks(); window.location.hash = ''; });

describe('new tool pages in a browser', () => {
  it.each(['en', 'hi'])('normalisation (%s): one H1, the example marked as made up, the calculator walks the method', (lang) => {
    const { errors, root } = mount({ kind: 'normalisation', country: 'in', lang });
    expect(errors).not.toHaveBeenCalled();
    expect(document.querySelectorAll('h1').length).toBe(1);
    expect(document.querySelector('.calc').textContent).toContain('61.5');
    // A mark from the base shift keeps its own value.
    setValue('norm-mine', '1');
    setValue('norm-marks', '63');
    expect(document.querySelector('.calc').textContent).toContain('63');
    setValue('norm-marks', '64');
    expect(document.querySelector('.calc [role="alert"]')).not.toBeNull();
    act(() => root.unmount());
  });

  it('SSC GD cut-off page shows the official table with its source', () => {
    const { errors, root } = mount({ kind: 'cutoff', country: 'in', lang: 'en', exam: 'ssc-gd' });
    expect(errors).not.toHaveBeenCalled();
    expect(text()).toContain('146.17817');
    expect(text()).toContain('135.03155');
    expect([...document.querySelectorAll('a')].some((a) => a.href.includes('writeup_12102026.pdf'))).toBe(true);
    act(() => root.unmount());
  });

  it('physical standards: UP Police Constable men, meets and falls short', () => {
    window.location.hash = '#up-police-constable';
    const { errors, root } = mount({ kind: 'standards', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    setValue('std-height', '170');
    setValue('std-chestU', '80');
    setValue('std-chestE', '85');
    expect(document.querySelector('.calc-result').textContent).toContain('You meet these standards');
    setValue('std-height', '165');
    expect(document.querySelector('.calc-result').textContent).toContain('do not meet');
    act(() => root.unmount());
  });

  it('exam dates offer add to calendar and list other exams with their official site', () => {
    const { errors, root } = mount({ kind: 'dates', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    expect(document.querySelectorAll('.cal-button').length).toBeGreaterThan(0);
    expect(document.querySelector('.dates-others')).not.toBeNull();
    expect(text()).toContain('No official dates on our site yet');
    act(() => root.unmount());
  });
});
