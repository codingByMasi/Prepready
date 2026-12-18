// Checks the helpers behind "npm run check:deploy" read sitemaps, canonicals, links and inline code correctly.
import { describe, expect, it } from 'vitest';
import { candidateFiles, canonicalOf, fileToPath, inlineCodeProblems, linksIn, looksLikeEmail, sitemapLocs, toSitePath } from './deployChecks.js';

const site = 'https://x.org';

describe('deploy checks', () => {
  it('reads sitemap addresses', () => {
    const xml = '<urlset><url><loc>https://x.org/</loc></url><url><loc>https://x.org/a/?p=1&amp;q=2</loc></url></urlset>';
    expect(sitemapLocs(xml)).toEqual(['https://x.org/', 'https://x.org/a/?p=1&q=2']);
  });

  it('finds the canonical address, or null', () => {
    expect(canonicalOf('<head><link rel="canonical" href="https://x.org/in/hi/"></head>')).toBe('https://x.org/in/hi/');
    expect(canonicalOf('<head><meta name="robots" content="noindex"></head>')).toBeNull();
  });

  it('turns site addresses into paths and ignores other sites', () => {
    expect(toSitePath('https://x.org', site)).toBe('/');
    expect(toSitePath('https://x.org/in/en/#top', site)).toBe('/in/en/');
    expect(toSitePath('/assets/a.js?v=1', site)).toBe('/assets/a.js');
    expect(toSitePath('https://ssc.gov.in/', site)).toBeNull();
    expect(toSitePath('//cdn.example.com/a.js', site)).toBeNull();
    expect(toSitePath('#main', site)).toBeNull();
    expect(toSitePath('mailto:a@b.org', site)).toBeNull();
  });

  it('maps paths to the files Cloudflare Pages would serve, and back', () => {
    expect(candidateFiles('/')).toEqual(['index.html']);
    expect(candidateFiles('/in/hi/')).toEqual(['in/hi/index.html']);
    expect(candidateFiles('/favicon.svg')).toEqual(['favicon.svg']);
    expect(candidateFiles('/en/about')).toEqual(['en/about.html', 'en/about/index.html']);
    expect(fileToPath('index.html')).toBe('/');
    expect(fileToPath('in/hi/index.html')).toBe('/in/hi/');
    expect(fileToPath('404.html')).toBe('/404');
  });

  it('collects href and src values but not text inside the JSON data block', () => {
    const html = '<a href="/a/">A</a> <script type="module" src="/assets/x.js"></script>'
      + '<script type="application/json" id="page-data">{"html":"<a href=\\"/missing/\\">"}</script>';
    expect(linksIn(html)).toEqual(['/a/', '/assets/x.js']);
  });

  it('flags inline code the security policy blocks, and allows JSON data blocks', () => {
    expect(inlineCodeProblems('<script type="application/json" id="page-data">{"a":1}</script><script type="application/ld+json">{}</script>')).toEqual([]);
    expect(inlineCodeProblems('<script type="module" src="/x.js"></script>')).toEqual([]);
    expect(inlineCodeProblems('<script>alert(1)</script>')).toEqual(['inline script']);
    expect(inlineCodeProblems('<div style="color:red" onclick="go()">x</div><style>p{}</style>'))
      .toEqual(['inline <style> block', 'style="" attribute', 'inline event handler']);
  });

  it('accepts only email-shaped contact addresses', () => {
    expect(looksLikeEmail('help@examtestify.com')).toBe(true);
    expect(looksLikeEmail('')).toBe(false);
    expect(looksLikeEmail('help at examtestify')).toBe(false);
  });
});
