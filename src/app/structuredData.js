// Build time: the JSON-LD blocks of a page. BreadcrumbList from the visible trail, FAQPage only from the FAQ shown on the page,
// Organization and WebSite (with the site search) on the world home. Only schema.org types that Google documents.
import { config } from '../config.js';
import { isNoindex } from './routes.js';

const ctx = 'https://schema.org';
const abs = (href) => config.siteUrl + href;

export function breadcrumbList(crumbs) {
  return {
    '@context': ctx, '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
  };
}

export function faqPage(faq) {
  return {
    '@context': ctx, '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

// No person's name: the site itself is the organization.
export const organization = () => ({ '@context': ctx, '@type': 'Organization', name: config.siteName, url: `${config.siteUrl}/`, logo: abs('/favicon.svg') });

// The search box points to the India search page in English, the site's first country and its default language.
export const webSite = () => ({
  '@context': ctx, '@type': 'WebSite', name: config.siteName, url: `${config.siteUrl}/`,
  potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: abs('/in/en/search/?q={search_term_string}') }, 'query-input': 'required name=search_term_string' },
});

export function jsonLdFor(r, data) {
  if (r.kind === 'notFound' || isNoindex(r)) return [];
  const out = [];
  if (r.kind === 'world') out.push(organization(), webSite());
  if (data.crumbs?.length) out.push(breadcrumbList(data.crumbs));
  if (data.faq?.length) out.push(faqPage(data.faq));
  return out;
}
