// Build time: renders a page to HTML and lists every page. Used by scripts/prerender.js and scripts/sitemap.js.
import { renderToString } from 'react-dom/server';
import { App } from './app/App.jsx';
import { allRoutes, dataFor } from './app/pageData.js';
import { pathFor, langsFor, hreflang } from './app/routes.js';
import { dataBlock, headTags } from './shared/lib/head.js';
import { config } from './config.js';

export { allRoutes, pathFor, langsFor, hreflang, config };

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
