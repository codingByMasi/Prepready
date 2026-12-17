// @vitest-environment jsdom
// Wakes the built notes pages in a fake browser: notes, formula box, 3 examples, set links both ways, no ad slot, links from the guides.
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

afterEach(() => { vi.restoreAllMocks(); });

describe('notes pages', () => {
  for (const [lang, word] of [['en', 'Simple and compound interest'], ['hi', 'साधारण और चक्रवृद्धि ब्याज']]) {
    it(`a topic page in ${lang} has notes, a formula box, 3 examples and links to its sets, with no ad slot`, () => {
      const r = { kind: 'notesTopic', country: 'in', lang, topic: 'simple-and-compound-interest' };
      const { errors, root, page } = mount(r);
      expect(errors).not.toHaveBeenCalled();
      expect(page.head).toContain(word);
      expect(document.querySelector('h1').textContent).toContain(word);
      expect(document.querySelectorAll('.notes-text').length).toBeGreaterThanOrEqual(5);
      expect(document.querySelectorAll('.formula-list dt').length).toBeGreaterThanOrEqual(2);
      expect(document.querySelector('.formula-list dd').textContent).toContain('SI = P × R × T ÷ 100');
      expect(document.querySelectorAll('.worked-example')).toHaveLength(3);
      expect(document.querySelectorAll('.worked-example .example-steps li').length).toBeGreaterThanOrEqual(9);
      expect(document.querySelector('#int-ex-1 .example-answer').textContent).toContain('1,200');
      for (const s of ['simple-interest-set-1', 'simple-interest-set-2']) {
        expect(document.querySelector(`.notes-practice a[href="/in/${lang}/practice/${s}/"]`), s).not.toBeNull();
      }
      expect(document.querySelector('a.button[href="#practice"]')).not.toBeNull();
      expect(document.querySelector('[data-ad-slot]')).toBeNull();
      act(() => root.unmount());
    });
  }

  it('never places an ad slot in the notes page code', () => {
    for (const f of ['NotesPage.jsx', 'NotesIndex.jsx']) expect(readFileSync(new URL(f, import.meta.url), 'utf8')).not.toMatch(/AdSlot/);
  });

  it('each related set page links back to its notes page', () => {
    for (const [set, topic] of [['percentage-set-2', 'percentage'], ['direction-sense-set-1', 'direction-sense'], ['simplification-set-1', 'simplification-bodmas']]) {
      const { errors, root } = mount({ kind: 'set', country: 'in', lang: 'hi', set });
      expect(errors).not.toHaveBeenCalled();
      expect(document.querySelector(`a[href="/in/hi/notes/${topic}/"]`), set).not.toBeNull();
      act(() => root.unmount());
    }
    const { root } = mount({ kind: 'set', country: 'in', lang: 'en', set: 'average-set-1' });
    expect(document.querySelector('a[href^="/in/en/notes/"]')).toBeNull();
    act(() => root.unmount());
  });

  it('the index lists all eight topics and every page is in the sitemap list', () => {
    const { root } = mount({ kind: 'notesIndex', country: 'in', lang: 'en' });
    expect(document.querySelectorAll('a.card-link[href^="/in/en/notes/"]')).toHaveLength(8);
    act(() => root.unmount());
    expect(allRoutes().filter((x) => x.kind === 'notesTopic')).toHaveLength(16);
    expect(allRoutes().filter((x) => x.kind === 'notesIndex')).toHaveLength(2);
  });

  it('the home page, practice list and all three guides link to the notes', () => {
    const routes = [
      { kind: 'country', country: 'in', lang: 'en' }, { kind: 'practiceIndex', country: 'in', lang: 'en' },
      ...['rrb-group-d', 'rrb-ntpc', 'ssc-gd'].map((exam) => ({ kind: 'exam', country: 'in', lang: 'en', exam })),
    ];
    for (const r of routes) {
      const { root } = mount(r);
      expect(document.querySelector('a[href="/in/en/notes/"]'), JSON.stringify(r)).not.toBeNull();
      act(() => root.unmount());
    }
  });
});
