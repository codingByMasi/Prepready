// Build time: renders a page to HTML and lists every page. Used by scripts/prerender.js and scripts/sitemap.js.
import { renderToString } from 'react-dom/server';
import { App } from './app/App.jsx';
import { allRoutes, dataFor } from './app/pageData.js';
import { pathFor, langsFor, hreflang, isNoindex, searchIndexUrl } from './app/routes.js';
import { searchIndex } from './app/searchIndex.js';
import { countries } from './content/countries.js';
import { bankUrl, questionBank } from './app/questionBank.js';
import { dataBlock, headTags } from './shared/lib/head.js';
import { config } from './config.js';

export { allRoutes, pathFor, langsFor, hreflang, isNoindex, config };

// The question bank files the "My mistakes" page fetches: one per country and language.
export const questionFiles = () => countries.flatMap((c) => c.langs.map((lang) => ({ path: bankUrl(c.id, lang), json: JSON.stringify(questionBank(c.id, lang)) })));

// The site search index files the search page fetches: one per country and language, made from the same page list as the sitemap.
export const searchFiles = () => countries.flatMap((c) => c.langs.map((lang) => ({ path: searchIndexUrl(c.id, lang), json: JSON.stringify(searchIndex(c.id, lang)) })));

export function renderPage(route) {
  const data = dataFor(route);
  if (!data) throw new Error(`No data for ${pathFor(route)}`);
  const { seo, ...pageData } = data;
  return {
    lang: route.lang || 'en',
    head: headTags(route, seo),
    html: renderToString(<App route={route} data={pageData} />),
    data: dataBlock({ route, data: pageData }),
  };
}
