// @vitest-environment jsdom
// Wakes the eligibility page in a fake browser and fills the form at the cut-off edges.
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
const dob = (d, m, y) => { setValue('elig-d', d); setValue('elig-m', m); setValue('elig-y', y); };
const answer = () => document.querySelector('.calc-result').textContent;

afterEach(() => vi.restoreAllMocks());

describe('eligibility checker in a browser', () => {
  it('RRB Group D: born 02.01.1993 is in, 01.01.1993 is out', () => {
    const { errors, root } = mount({ kind: 'eligibility', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    expect(answer()).toContain('Enter your full date of birth');
    setValue('elig-exam', 'rrb-group-d-cen-09-2025');
    dob('2', '1', '1993');
    expect(answer()).toContain('You meet the age and qualification rules');
    expect(answer()).toContain('32 years, 11 months, 30 days');
    expect(answer()).toContain('02.01.1993 to 01.01.2008');
    dob('1', '1', '1993');
    expect(answer()).toContain('You do not meet these rules');
    setValue('elig-cat', 'SC');
    expect(answer()).toContain('Your upper age limit: 38 years');
    dob('31', '2', '2000');
    expect(answer()).toContain('That date does not exist');
    act(() => root.unmount());
  });

  it('SSC GD in Hindi: PwBD is refused, NTPC shows not confirmed', () => {
    const { errors, root } = mount({ kind: 'eligibility', country: 'in', lang: 'hi' });
    expect(errors).not.toHaveBeenCalled();
    setValue('elig-exam', 'ssc-gd-2026');
    dob('15', '6', '2004');
    expect(answer()).toContain('आप उम्र और योग्यता के नियम पूरे करते हैं');
    act(() => document.querySelector('.check-row input').click());
    expect(answer()).toContain('दिव्यांग उम्मीदवार नहीं लिए जाते');
    setValue('elig-exam', 'rrb-ntpc-cen-07-2025');
    expect(answer()).toContain('अभी पक्का नहीं');
    expect(answer()).toContain('21 साल, 6 महीने, 17 दिन');
    act(() => root.unmount());
  });
});
