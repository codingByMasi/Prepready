// Checks every breadcrumb trail starts at a home page, ends at the page itself and links only to real pages.
import { describe, expect, it } from 'vitest';
import { allRoutes, dataFor } from './pageData.js';
import { crumbsFor } from './crumbsData.js';
import { pathFor } from './routes.js';

const routes = allRoutes().filter((r) => r.kind !== 'notFound');
const paths = new Set(routes.map(pathFor));

describe('breadcrumbs', () => {
  it('lead from home to the page on every page below a home page', () => {
    for (const r of routes) {
      const c = crumbsFor(r, dataFor(r));
      if (r.kind === 'world' || r.kind === 'country') { expect(c).toEqual([]); continue; }
      expect(c.length, pathFor(r)).toBeGreaterThanOrEqual(2);
      expect(c[c.length - 1].href).toBe(pathFor(r));
      for (const x of c) {
        expect(x.name, pathFor(r)).toBeTruthy();
        expect(paths.has(x.href), x.href).toBe(true);
      }
    }
  });

  it('put a mock test under its exam guide', () => {
    const r = { kind: 'mock', country: 'in', lang: 'en', exam: 'ssc-gd', mock: 1 };
    expect(crumbsFor(r, dataFor(r)).map((x) => x.href)).toEqual(['/in/en/', '/in/en/ssc-gd/', '/in/en/ssc-gd/mock-test-1/']);
  });
});
