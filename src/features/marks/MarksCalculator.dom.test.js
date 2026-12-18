// @vitest-environment jsdom
// Wakes the marks calculator page in a fake browser: the exam picker, section counts, the sum check, pass marks and official cut-offs.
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
const result = () => document.querySelector('.calc-result').textContent;
const panel = () => document.getElementById('calc-panel').textContent;
// Types right and wrong counts into each section: counts is [[right, wrong], ...] in section order.
const fill = (counts) => counts.forEach(([r, w], i) => { setValue(`calc-r-s${i}`, String(r)); setValue(`calc-w-s${i}`, String(w)); });

afterEach(() => { vi.restoreAllMocks(); window.location.hash = ''; });

describe('marks calculator in a browser', () => {
  it('RRB Group D: marks by section, sum check and pass marks from the notice', () => {
    const { errors, root } = mount({ kind: 'marks', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    setValue('calc-exam', 'rrb-group-d');
    fill([[20, 3], [20, 3], [25, 3], [5, 2]]);
    // 70 right minus 11 wrong × 1/3 = 66.33; 70 of 81 answered right = 86.4%.
    expect(result()).toContain('66.33');
    expect(result()).toContain('86.4%');
    setValue('calc-r-s0', '20');
    setValue('calc-w-s0', '6');
    expect(result()).toContain('cannot be more than 25');
    setValue('calc-w-s0', '3');
    setValue('calc-cat', 'OBC');
    expect(result()).toContain('30%, that is 30 out of 100');
    expect(result()).toContain('36.33 above');
    expect(result()).toContain('No official past cut-off for RRB Group D');
    act(() => root.unmount());
  });

  it('SSC GD in Hindi: full marks and the last official cut-off', () => {
    const { errors, root } = mount({ kind: 'marks', country: 'in', lang: 'hi' });
    expect(errors).not.toHaveBeenCalled();
    setValue('calc-exam', 'ssc-gd');
    fill([[20, 0], [20, 0], [20, 0], [20, 0]]);
    expect(result()).toContain('160');
    setValue('calc-cat', 'UR');
    expect(result()).toContain('146.17817');
    expect(result()).toContain('13.82');
    act(() => root.unmount());
  });

  it('RRB NTPC says its marking is not confirmed', () => {
    const { root } = mount({ kind: 'marks', country: 'in', lang: 'en' });
    setValue('calc-exam', 'rrb-ntpc');
    expect(panel()).toContain('could not yet read the marking rules');
    fill([[0, 0], [0, 0], [0, 0]]);
    expect(result()).toContain('not answered any question');
    act(() => root.unmount());
  });

  it('a guide link with #exam opens that exam', () => {
    window.location.hash = '#ssc-cgl';
    const { root } = mount({ kind: 'marks', country: 'in', lang: 'en' });
    expect(document.getElementById('calc-exam').value).toBe('ssc-cgl');
    fill([[25, 0], [25, 0], [25, 0], [20, 5]]);
    // 95 right × 2 = 190, 5 wrong × 0.5 = 2.5 cut.
    expect(result()).toContain('187.5');
    act(() => root.unmount());
  });
});
