// @vitest-environment jsdom
// Wakes the built notes pages in a fake browser: maths notes, GA and language pages with their quiz, set links both ways, no ad slot, links from the guides.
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
    for (const f of ['NotesPage.jsx', 'NotesIndex.jsx', 'AwarenessPage.jsx']) expect(readFileSync(new URL(f, import.meta.url), 'utf8')).not.toMatch(/AdSlot/);
  });

  it('each related set page links back to its notes page', () => {
    for (const [set, topic] of [['percentage-set-2', 'percentage'], ['direction-sense-set-1', 'direction-sense'], ['simplification-set-1', 'simplification-bodmas']]) {
      const { errors, root } = mount({ kind: 'set', country: 'in', lang: 'hi', set });
      expect(errors).not.toHaveBeenCalled();
      expect(document.querySelector(`a[href="/in/hi/notes/${topic}/"]`), set).not.toBeNull();
      act(() => root.unmount());
    }
    const ga = mount({ kind: 'set', country: 'in', lang: 'en', set: 'indian-polity-set-2' });
    expect(ga.errors).not.toHaveBeenCalled();
    expect(document.querySelector('a[href="/in/en/notes/indian-constitution/"]').textContent).toContain('general awareness notes');
    act(() => ga.root.unmount());
    const { root } = mount({ kind: 'set', country: 'in', lang: 'en', set: 'average-set-1' });
    expect(document.querySelector('a[href^="/in/en/notes/"]')).toBeNull();
    act(() => root.unmount());
  });

  it('the index lists all thirty-seven topics and every page is in the sitemap list', () => {
    const { root } = mount({ kind: 'notesIndex', country: 'in', lang: 'en' });
    expect(document.querySelectorAll('a.card-link[href^="/in/en/notes/"]')).toHaveLength(37);
    expect(document.querySelectorAll('#awareness-notes a.card-link')).toHaveLength(9);
    expect(document.querySelectorAll('#english-notes a.card-link')).toHaveLength(6);
    expect(document.querySelectorAll('#hindi-notes a.card-link')).toHaveLength(6);
    expect(document.querySelectorAll('#pedagogy-notes a.card-link')).toHaveLength(8);
    act(() => root.unmount());
    expect(allRoutes().filter((x) => x.kind === 'notesTopic')).toHaveLength(74);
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
      if (r.kind !== 'exam') expect(document.querySelector('a[href="/in/en/notes/#awareness-notes"]'), r.kind).not.toBeNull();
      if (r.kind !== 'exam') for (const a of ['english', 'hindi']) expect(document.querySelector(`a[href="/in/en/notes/#${a}-notes"]`), `${r.kind} ${a}`).not.toBeNull();
      const lang = document.querySelector('a[href="/in/en/notes/#english-notes"]');
      if (r.kind === 'exam') expect(Boolean(lang), r.exam).toBe(r.exam === 'ssc-gd');
      act(() => root.unmount());
    }
  });
});

describe('general awareness notes pages', () => {
  for (const [lang, word] of [['en', 'Indian Constitution'], ['hi', 'भारतीय संविधान']]) {
    it(`the Constitution page in ${lang} has notes, quick facts, a working 15-question quiz and set links, with no ad slot`, () => {
      const r = { kind: 'notesTopic', country: 'in', lang, topic: 'indian-constitution' };
      const { data, errors, root, page } = mount(r);
      expect(errors).not.toHaveBeenCalled();
      expect(page.head).toContain(word);
      expect(document.querySelector('h1').textContent).toContain(word);
      expect(document.querySelectorAll('.notes-text').length).toBeGreaterThanOrEqual(5);
      expect(document.querySelectorAll('.key-facts li').length).toBeGreaterThanOrEqual(5);
      expect(document.querySelector('[data-ad-slot]')).toBeNull();
      expect(document.querySelector('a.button[href="#practice"]')).not.toBeNull();
      for (const s of ['indian-polity-set-1', 'indian-polity-set-2']) {
        expect(document.querySelector(`.notes-practice a[href="/in/${lang}/practice/${s}/"]`), s).not.toBeNull();
      }
      expect(document.querySelectorAll('.source-list a[href*="rrbcdg.gov.in"]')).toHaveLength(1);
      expect(document.querySelectorAll('.source-list a[href*="ssc.gov.in"]')).toHaveLength(1);
      const qs = data.quiz.questions;
      expect(data.quiz.slug).toBe('notes-indian-constitution');
      expect(qs).toHaveLength(15);
      for (const q of qs) act(() => document.querySelectorAll(`#${q.id} .option`)[q.answer].click());
      expect(document.querySelector('.result-card')).not.toBeNull();
      const saved = JSON.parse(localStorage.getItem('readyprep.progress.v1'));
      expect(saved['in/notes-indian-constitution'].best).toBe(15);
      expect(document.querySelector('.result-card a.button-primary').getAttribute('href')).toBe(`/in/${lang}/practice/indian-polity-set-1/`);
      act(() => root.unmount());
    });
  }
});

describe('language notes pages', () => {
  const cases = [
    ['en', 'english-grammar-errors', 'English grammar errors', ['english-error-spotting-set-1', 'english-error-spotting-set-2'], 'notes-english-grammar-errors'],
    ['hi', 'english-grammar-errors', 'अंग्रेज़ी व्याकरण की गलतियाँ', ['english-error-spotting-set-1', 'english-error-spotting-set-2'], 'notes-english-grammar-errors'],
    ['en', 'hindi-paryayvachi-vilom', 'Hindi synonyms and antonyms', ['hindi-paryayvachi-set-1', 'hindi-vilom-set-2'], 'notes-hindi-paryayvachi-vilom'],
    ['hi', 'hindi-paryayvachi-vilom', 'पर्यायवाची और विलोम', ['hindi-paryayvachi-set-2', 'hindi-vilom-set-1'], 'notes-hindi-paryayvachi-vilom'],
  ];
  for (const [lang, topic, word, related, quiz] of cases) {
    it(`${topic} in ${lang} has notes, quick facts, a working 15-question quiz, set links and the SSC GD guide, with no ad slot`, () => {
      const { data, errors, root, page } = mount({ kind: 'notesTopic', country: 'in', lang, topic });
      expect(errors).not.toHaveBeenCalled();
      expect(page.head).toContain(word);
      expect(page.head).toContain('SSC GD');
      expect(document.querySelector('h1').textContent).toContain(word);
      expect(document.querySelectorAll('.notes-text').length).toBeGreaterThanOrEqual(5);
      expect(document.querySelectorAll('.key-facts li').length).toBeGreaterThanOrEqual(5);
      expect(document.querySelector('[data-ad-slot]')).toBeNull();
      for (const s of related) expect(document.querySelector(`.notes-practice a[href="/in/${lang}/practice/${s}/"]`), s).not.toBeNull();
      expect(document.querySelector(`a[href="/in/${lang}/ssc-gd/"]`)).not.toBeNull();
      expect(document.querySelector(`a[href="/in/${lang}/notes/#${topic.split('-')[0]}-notes"]`)).not.toBeNull();
      expect(document.querySelectorAll('.source-list a[href*="ssc.gov.in"]')).toHaveLength(1);
      expect(document.body.textContent).not.toMatch(/para|पैरा|RRB NTPC/);
      const qs = data.quiz.questions;
      expect(data.quiz.slug).toBe(quiz);
      expect(qs).toHaveLength(15);
      for (const q of qs) act(() => document.querySelectorAll(`#${q.id} .option`)[q.answer].click());
      const saved = JSON.parse(localStorage.getItem('readyprep.progress.v1'));
      expect(saved[`in/${quiz}`].best).toBe(15);
      act(() => root.unmount());
    });
  }

  it('each related set page links back to its language notes page', () => {
    for (const [set, topic] of [['english-error-spotting-set-2', 'english-grammar-errors'], ['english-grammar-set-1', 'english-fill-in-the-blanks'],
      ['english-vocabulary-set-2', 'english-synonyms-antonyms'], ['hindi-vilom-set-1', 'hindi-paryayvachi-vilom'], ['hindi-ling-vachan-set-2', 'hindi-vakya-shuddhi']]) {
      const { errors, root } = mount({ kind: 'set', country: 'in', lang: 'en', set });
      expect(errors).not.toHaveBeenCalled();
      expect(document.querySelector(`a[href="/in/en/notes/${topic}/"]`)?.textContent, set).toContain('notes and practice questions');
      act(() => root.unmount());
    }
  });
});
