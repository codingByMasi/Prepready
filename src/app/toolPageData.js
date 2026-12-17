// Page data and SEO for the cut-off, normalisation and physical standards pages (the tools that cover every exam).
import { cutoffData, cutoffIndexData } from './cutoffData.js';
import { standardsData } from './standardsData.js';
import { normalisationSources } from '../content/normalisationSources.js';

// Breadcrumb parents for the head's BreadcrumbList.
export const homeCrumb = (r, t) => ({ name: t('home'), path: `/${r.country}/${r.lang}/` });

// Returns { seo, ...data } for one of these pages, null when it does not exist, or undefined for any other kind.
export function toolPageData(r, t) {
  const lang = r.lang;
  switch (r.kind) {
    case 'standards': {
      const d = standardsData(r.country, lang);
      return d ? { seo: { title: t('stdSeoTitle'), description: t('stdSeoDesc'), crumbs: [homeCrumb(r, t)] }, ...d } : null;
    }
    case 'normalisation':
      return r.country === 'in' ? { seo: { title: t('normSeoTitle'), description: t('normSeoDesc'), crumbs: [homeCrumb(r, t)] }, sources: normalisationSources } : null;
    case 'cutoffIndex': {
      const d = cutoffIndexData(r.country, lang);
      return d ? { seo: { title: t('cutIndexSeoTitle'), description: t('cutIndexSeoDesc'), crumbs: [homeCrumb(r, t)] }, ...d } : null;
    }
    case 'cutoff': {
      const d = cutoffData(r.country, r.exam, lang);
      if (!d) return null;
      const vars = { exam: d.exam.name, cycles: d.tables.map((c) => c.cycle).join(', ') };
      const parent = { name: t('cutIndexShort'), path: `/${r.country}/${r.lang}/cut-off/` };
      return { seo: { title: t('cutSeoTitle', vars), description: t('cutSeoDesc', vars), crumbs: [homeCrumb(r, t), parent] }, ...d };
    }
    default:
      return undefined;
  }
}
