// @vitest-environment jsdom
// Wakes the SSC GD physical standards page in a fake browser and fills the form at the limits.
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
const answer = () => document.querySelector('.calc-result').textContent;

afterEach(() => vi.restoreAllMocks());

describe('SSC GD physical checker in a browser', () => {
  it('male, hill group: 165 cm and 78/83 meets, 164.9 cm does not', () => {
    const { errors, root } = mount({ kind: 'gdPhysical', country: 'in', lang: 'en' });
    expect(errors).not.toHaveBeenCalled();
    expect(answer()).toContain('Enter your measurements');
    expect(answer()).toContain('5 km in 24 minutes');
    setValue('phys-group', 'hill');
    setValue('phys-height', '165');
    setValue('phys-chest-u', '78');
    setValue('phys-chest-e', '83');
    expect(answer()).toContain('You meet the height and chest standards');
    expect(answer()).toContain('12.5.1.3 (d)');
    setValue('phys-height', '164.9');
    expect(answer()).toContain('You do not meet one of the standards');
    setValue('phys-weight', '62');
    expect(answer()).toContain('BMI 22.8.');
    expect(answer()).toContain('In range:');
    setValue('phys-region', 'ladakh');
    expect(answer()).toContain('1.6 km in 7 minutes');
    act(() => root.unmount());
  });

  it('female in Hindi: no chest boxes, race 1.6 km in 8 minutes 30 seconds', () => {
    const { errors, root } = mount({ kind: 'gdPhysical', country: 'in', lang: 'hi' });
    expect(errors).not.toHaveBeenCalled();
    setValue('phys-gender', 'female');
    expect(document.getElementById('phys-chest-u')).toBeNull();
    setValue('phys-height', '157');
    expect(answer()).toContain('आप इस समूह के लिए लंबाई का मानक पूरा करती हैं');
    expect(answer()).toContain('8 मिनट 30 सेकंड में 1.6 किमी');
    act(() => document.querySelector('.check-row input').click());
    expect(answer()).toContain('पूर्व सैनिकों की दौड़');
    act(() => root.unmount());
  });
});
