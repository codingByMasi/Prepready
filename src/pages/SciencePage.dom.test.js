// @vitest-environment jsdom
// Wakes a built science topic page in a fake browser: notes, key facts, the quiz works, no ad slot, and links from the guides.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { App } from '../app/App.jsx';
import { renderPage, allRoutes } from '../entryServer.jsx';
import { readFileSync } from 'node:fs';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function mount(r) {
  const page = renderPage(r);
  document.body.innerHTML = `<div id="root">${page.html}</div>`;
  const { data } = JSON.parse(page.data.replace(/^<script[^>]*>|<\/script>$/g, ''));
  const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
  let root;
  act(() => { root = hydrateRoot(document.getElementById('root'), createElement(App, { route: r, data })); });
  return { data, errors, root, page };
}

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe('science pages', () => {
  it('a topic page has notes, key facts and a working quiz with no ad slot', () => {
    const r = { kind: 'scienceTopic', country: 'in', lang: 'hi', topic: 'electricity' };
    const { data, errors, root, page } = mount(r);
    expect(errors).not.toHaveBeenCalled();
    expect(page.head).toContain('विद्युत');
    expect(document.querySelectorAll('.key-facts li').length).toBeGreaterThanOrEqual(5);
    expect(document.querySelector('[data-ad-slot]')).toBeNull();
    // Ads are switched off site-wide today, so also make sure the page never places a slot once they are on.
    for (const f of ['SciencePage.jsx', 'ScienceIndex.jsx']) expect(readFileSync(new URL(f, import.meta.url), 'utf8')).not.toMatch(/AdSlot/);
    const qs = data.quiz.questions;
    expect(qs).toHaveLength(10);
    for (const q of qs) act(() => document.querySelectorAll(`#${q.id} .option`)[q.answer].click());
    expect(document.querySelector('.result-card')).not.toBeNull();
    const saved = JSON.parse(localStorage.getItem('readyprep.progress.v1'));
    expect(saved['in/science-electricity'].best).toBe(10);
    expect(document.querySelector('.result-card a.button-primary').getAttribute('href')).toBe('/in/hi/practice/physics-basics-set-1/');
    act(() => root.unmount());
  });

  it('the index lists all six topics and every page is in the sitemap list', () => {
    const { root } = mount({ kind: 'scienceIndex', country: 'in', lang: 'en' });
    expect(document.querySelectorAll('a.card-link[href^="/in/en/science/"]')).toHaveLength(6);
    act(() => root.unmount());
    const routes = allRoutes().filter((x) => x.kind === 'scienceTopic');
    expect(routes).toHaveLength(12);
  });

  it('the RRB guides link to the notes and the SSC GD guide does not', () => {
    for (const [exam, has] of [['rrb-group-d', true], ['rrb-ntpc', true], ['ssc-gd', false]]) {
      const { root } = mount({ kind: 'exam', country: 'in', lang: 'en', exam });
      expect(Boolean(document.querySelector('a[href="/in/en/science/"]')), exam).toBe(has);
      act(() => root.unmount());
    }
  });
});
