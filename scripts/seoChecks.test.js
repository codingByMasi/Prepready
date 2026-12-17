// Checks the SEO audit helpers and the audit rules on small hand-made pages.
import { describe, expect, it } from 'vitest';
import { auditPages, breadcrumbNames, countByKind, descriptionOf, h1sOf, hreflangsOf, imagesWithoutAlt, jsonLdOf, mainLinks, titleOf, visibleLength } from './seoChecks.js';

const site = 'https://x.org';
const desc = 'A'.repeat(130);
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
const crumbsLd = (names) => ld({ '@type': 'BreadcrumbList', itemListElement: names.map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })) });
const nav = (names) => `<nav class="crumbs" aria-label="Breadcrumb">${names.slice(0, -1).map((n) => `<a href="/">${n}</a> › `).join('')}<span aria-current="page">${names[names.length - 1]}</span></nav>`;

// A page that passes every rule unless a part is changed.
function page(path, o = {}) {
  const head = [
    o.title === null ? '' : `<title>${o.title ?? `Title of ${path}`}</title>`,
    o.desc === null ? '' : `<meta name="description" content="${o.desc ?? `${desc} ${path}`}">`,
    o.canonical === false ? '' : `<link rel="canonical" href="${site}${path}">`,
    o.noindex ? '<meta name="robots" content="noindex">' : '',
    o.head || '',
    path === '/' ? '' : crumbsLd(o.crumbs || ['Home', path]),
  ].join('');
  const body = `${path === '/' ? '' : nav(o.shownCrumbs || o.crumbs || ['Home', path])}<h1>Heading</h1>${o.body || ''}<a href="${o.link || '/'}">link</a>`;
  return { path, html: `<html><head>${head}</head><body><main>${body}</main><footer><a href="/a/">a</a><a href="/b/">b</a></footer></body></html>` };
}
const audit = (pages, inSitemap = pages.filter((p) => !p.html.includes('noindex')).map((p) => p.path)) => auditPages(pages, new Set(inSitemap), site);
const kinds = (list) => Object.keys(countByKind(list));

describe('seo helpers', () => {
  it('read head tags and decode entities', () => {
    const html = '<head><title>A &amp; B</title><meta name="description" content="x &quot;y&quot;"><link rel="alternate" hreflang="hi-IN" href="https://x.org/in/hi/"></head><body><h1>One</h1><h1>Two <b>2</b></h1></body>';
    expect(titleOf(html)).toBe('A & B');
    expect(descriptionOf(html)).toBe('x "y"');
    expect(hreflangsOf(html)).toEqual({ 'hi-IN': 'https://x.org/in/hi/' });
    expect(h1sOf(html)).toEqual(['One', 'Two 2']);
  });

  it('counts Hindi letters with their vowel signs once', () => {
    expect(visibleLength('हिंदी')).toBe(2);
    expect(visibleLength('abc')).toBe(3);
  });

  it('finds pictures without alt and links in the main area only', () => {
    expect(imagesWithoutAlt('<img src="a"><img src="b" alt="">')).toBe(1);
    expect(mainLinks('<a href="/x/">x</a><main><a href="/y/">y</a></main>')).toEqual(['/y/']);
  });

  it('reads JSON-LD and the visible breadcrumb', () => {
    expect(jsonLdOf(`${ld({ '@type': 'X' })}<script type="application/ld+json">{bad</script>`)).toEqual([{ '@type': 'X' }, { error: 'not valid JSON' }]);
    expect(breadcrumbNames(nav(['Home', 'SSC GD', 'Mock test 1']))).toEqual(['Home', 'SSC GD', 'Mock test 1']);
  });
});

describe('seo audit', () => {
  it('passes good pages', () => {
    const r = audit([page('/', { link: '/a/' }), page('/a/'), page('/b/')]);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([]);
  });

  it('fails missing and duplicate titles, missing description and canonical, two H1s', () => {
    const r = audit([page('/', { link: '/a/' }), page('/a/', { title: 'Same' }), page('/b/', { title: 'Same', body: '<h1>Again</h1>' }), page('/c/', { title: null, desc: null, canonical: false })]);
    expect(kinds(r.errors).sort()).toEqual(['duplicate title', 'missing canonical', 'missing description', 'missing title', 'more than one H1']);
  });

  it('warns on long titles and short or long descriptions', () => {
    const r = audit([page('/', { link: '/a/', title: 'T'.repeat(61) }), page('/a/', { desc: 'short' }), page('/b/', { desc: 'L'.repeat(161) })]);
    expect(kinds(r.warnings).sort()).toEqual(['description over 160 characters', 'description under 120 characters', 'title over 60 characters']);
  });

  it('keeps noindex pages out of the sitemap and indexable pages in it', () => {
    const pages = [page('/', { link: '/a/' }), page('/a/', { noindex: true }), page('/b/')];
    expect(kinds(audit(pages, ['/', '/a/', '/b/']).errors)).toEqual(['noindex page in sitemap']);
    expect(kinds(audit(pages, ['/', '/a/']).errors).sort()).toEqual(['indexable page not in sitemap', 'noindex page in sitemap']);
  });

  it('checks hreflang pairs both ways', () => {
    const alt = (to) => `<link rel="alternate" hreflang="en-IN" href="${site}${to}">`;
    const r = audit([page('/', { link: '/a/' }), page('/a/', { head: alt('/a/') + alt('/b/').replace('en-IN', 'hi-IN') }), page('/b/', { head: alt('/b/') })]);
    expect(kinds(r.errors)).toEqual(['hreflang not returned']);
  });

  it('fails a breadcrumb list that differs from the visible trail', () => {
    const r = audit([page('/', { link: '/a/' }), page('/a/', { crumbs: ['Home', 'A'], shownCrumbs: ['Home', 'Other'] }), page('/b/')]);
    expect(kinds(r.errors)).toEqual(['BreadcrumbList does not match the visible breadcrumb']);
  });

  it('fails FAQ structured data whose answer is not on the page', () => {
    const faq = (a) => ld({ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Is there negative marking?', acceptedAnswer: { '@type': 'Answer', text: a } }] });
    const shown = '<h3>Is there negative marking?</h3><p>Yes, 0.25 marks.</p>';
    expect(audit([page('/', { link: '/a/' }), page('/a/', { head: faq('Yes, 0.25 marks.'), body: shown }), page('/b/')]).errors).toEqual([]);
    expect(kinds(audit([page('/', { link: '/a/' }), page('/a/', { head: faq('No.'), body: shown }), page('/b/')]).errors)).toEqual(['FAQPage text not shown on the page']);
  });

  it('warns on pages nothing links to', () => {
    const r = audit([page('/', { link: '/a/' }), page('/a/'), page('/lonely/')]);
    expect(r.warnings).toContainEqual({ kind: 'no internal links in', path: '/lonely/' });
  });
});
