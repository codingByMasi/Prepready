// @vitest-environment jsdom
// Wakes the marks calculator page in a fake browser: tabs, the three counts, the sum check and the category lines.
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
  return { errors, root };
}

const setValue = (id, value) => act(() => {
  const el = document.getElementById(id);
  const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value);
  el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
});
const click = (id) => act(() => document.getElementById(id).dispatchEvent(new MouseEvent('click', { bubbles: true })));
const result = () => document.querySelector('.calc-result').textContent;
const panel = () => document.getElementById('calc-panel').textContent;

afterEach(() => vi.restoreAllMocks());

describe('marks calculator in a browser', () => {
  it('RRB Group D: fractional marks, sum check and qualifying marks', () => {
    const { errors, root } = mount({ kind: 'marks', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    expect(document.querySelectorAll('[role="tab"]').length).toBe(3);
    setValue('calc-right', '70');
    setValue('calc-wrong', '20');
    expect(result()).toContain('63.33');
    expect(result()).toContain('77.8%');
    setValue('calc-blank', '5');
    expect(result()).toContain('add up to 95');
    setValue('calc-blank', '10');
    setValue('calc-cat', 'OBC');
    expect(result()).toContain('30%, that is 30 out of 100');
    expect(result()).toContain('33.33 above');
    expect(panel()).toContain('not yet confirmed last cycle');
    act(() => root.unmount());
  });

  it('SSC GD tab: last cut-off from the result notice, in Hindi too', () => {
    const { errors, root } = mount({ kind: 'marks', country: 'in', lang: 'hi' });
    expect(errors).not.toHaveBeenCalled();
    click('tab-ssc-gd');
    expect(document.getElementById('tab-ssc-gd').getAttribute('aria-selected')).toBe('true');
    setValue('calc-right', '80');
    setValue('calc-wrong', '0');
    expect(result()).toContain('160');
    setValue('calc-cat', 'UR');
    expect(result()).toContain('146.17817');
    expect(result()).toContain('13.82');
    act(() => root.unmount());
  });

  it('RRB NTPC tab says its marking is not confirmed and has no category box', () => {
    const { root } = mount({ kind: 'marks', country: 'in', lang: 'en' });
    click('tab-rrb-ntpc');
    expect(panel()).toContain('could not yet read the marking rules');
    expect(document.getElementById('calc-cat')).toBeNull();
    setValue('calc-right', '0');
    setValue('calc-wrong', '0');
    setValue('calc-blank', '100');
    expect(result()).toContain('not answered any question');
    act(() => root.unmount());
  });
});
