// Checks every page's search title and description: all titles different, none over 60 letters, descriptions present and fitting.
import { describe, expect, it } from 'vitest';
import { allRoutes, dataFor } from './pageData.js';
import { pageSeo } from './pageSeo.js';
import { isNoindex, pathFor } from './routes.js';
import { textLength } from './seoFit.js';

const pages = allRoutes().filter((r) => r.kind !== 'notFound').map((r) => {
  const { seo: base, ...data } = dataFor(r);
  return { r, path: pathFor(r), seo: pageSeo(r, data, base) };
});

describe('page titles and descriptions', () => {
  it('give every page a short title and a description', () => {
    for (const { path, seo } of pages) {
      expect(seo.title, path).toBeTruthy();
      expect(textLength(seo.full || seo.title), path).toBeLessThanOrEqual(60);
      expect(textLength(seo.description), path).toBeGreaterThan(50);
      expect(textLength(seo.description), path).toBeLessThanOrEqual(160);
    }
  });

  it('never repeat a title', () => {
    const seen = new Map();
    for (const { path, seo } of pages) {
      const full = seo.full || seo.title;
      expect(seen.get(full), `${path} has the same title as ${seen.get(full)}`).toBeUndefined();
      seen.set(full, path);
    }
  });

  it('repeat a description only on pages kept out of search', () => {
    const seen = new Map();
    for (const { r, path, seo } of pages.filter((p) => !isNoindex(p.r))) {
      expect(seen.get(seo.description), `${path} (${r.kind})`).toBeUndefined();
      seen.set(seo.description, path);
    }
  });

  it('name mocks by exam and number', () => {
    const mock = pages.find((p) => p.r.kind === 'mock' && p.r.lang === 'en');
    expect(mock.seo.title).toMatch(/mock test \d/i);
    expect(mock.seo.title).toMatch(/free/i);
  });
});
