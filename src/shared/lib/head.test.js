// Checks head tags and that page data cannot break out of its script block.
import { describe, expect, it } from 'vitest';
import { dataBlock, headTags, ldBlock } from './head.js';

describe('head', () => {
  it('adds canonical and both language versions', () => {
    const h = headTags({ kind: 'exam', country: 'in', lang: 'hi', exam: 'ssc-gd' }, { title: 'T', description: 'D' });
    expect(h).toContain('rel="canonical" href="https://examtestify.com/in/hi/ssc-gd/"');
    expect(h).toContain('hreflang="en-IN"');
    expect(h).toContain('hreflang="x-default" href="https://examtestify.com/in/en/ssc-gd/"');
  });
  it('keeps private and missing pages out of search', () => {
    const m = headTags({ kind: 'mistakes', country: 'in', lang: 'en' }, { title: 'T', description: 'D' });
    expect(m).toContain('<meta name="robots" content="noindex">');
    expect(m).toContain('rel="canonical" href="https://examtestify.com/in/en/mistakes/"');
    const nf = headTags({ kind: 'notFound' }, { title: 'T', description: 'D' });
    expect(nf).toContain('noindex');
    expect(nf).not.toContain('canonical');
    expect(headTags({ kind: 'country', country: 'in', lang: 'en' }, { title: 'T', description: 'D' })).not.toContain('noindex');
  });
  it('escapes text', () => {
    expect(headTags({ kind: 'world' }, { title: '<b>', description: '"x"' })).toContain('&lt;b&gt;');
    expect(dataBlock({ a: '</script><script>alert(1)</script>' })).not.toContain('</script><script>');
  });
  it('adds structured data that cannot break out of its block', () => {
    const b = ldBlock({ name: '</script><script>alert(1)</script>' });
    expect(b.startsWith('<script type="application/ld+json">')).toBe(true);
    expect(b).not.toContain('</script><script>');
    expect(JSON.parse(b.replace(/^<script[^>]*>|<\/script>$/g, ''))).toEqual({ name: '</script><script>alert(1)</script>' });
    expect(headTags({ kind: 'world' }, { title: 'T', full: 'Site: T', description: 'D' }, [{ a: 1 }])).toContain('<title>Site: T</title>');
  });
});
