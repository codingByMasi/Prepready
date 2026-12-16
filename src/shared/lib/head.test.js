// Checks head tags and that page data cannot break out of its script block.
import { describe, expect, it } from 'vitest';
import { dataBlock, headTags } from './head.js';

describe('head', () => {
  it('adds canonical and both language versions', () => {
    const h = headTags({ kind: 'exam', country: 'in', lang: 'hi', exam: 'ssc-gd' }, { title: 'T', description: 'D' });
    expect(h).toContain('rel="canonical" href="https://readyprep.org/in/hi/ssc-gd/"');
    expect(h).toContain('hreflang="en-IN"');
    expect(h).toContain('hreflang="x-default" href="https://readyprep.org/in/en/ssc-gd/"');
  });
  it('escapes text', () => {
    expect(headTags({ kind: 'world' }, { title: '<b>', description: '"x"' })).toContain('&lt;b&gt;');
    expect(dataBlock({ a: '</script><script>alert(1)</script>' })).not.toContain('</script><script>');
  });
});
