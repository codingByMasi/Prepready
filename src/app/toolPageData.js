// Page data and SEO for the cut-off, topic weightage, study plan, normalisation and physical standards pages, the later exam stage pages and the PET pages.
import { cutoffData, cutoffIndexData } from './cutoffData.js';
import { standardsData } from './standardsData.js';
import { normalisationSources } from '../content/normalisationSources.js';
import { weightageData } from './weightageData.js';
import { studyPlanData } from './studyPlanData.js';
import { examById } from '../content/catalog.js';
import { examYear } from './examYears.js';
import { stageLinks, stagePageData, stageRoutes } from './stageData.js';
import { petPageData } from './petData.js';

export { stageLinks, stageRoutes };

// Returns { seo, ...data } for one of these pages, null when it does not exist, or undefined for any other kind.
export function toolPageData(r, t) {
  const lang = r.lang;
  switch (r.kind) {
    case 'standards': {
      const d = standardsData(r.country, lang);
      return d ? { seo: { title: t('stdSeoTitle'), description: t('stdSeoDesc') }, ...d } : null;
    }
    case 'normalisation':
      return r.country === 'in' ? { seo: { title: t('normSeoTitle'), description: t('normSeoDesc') }, sources: normalisationSources } : null;
    case 'cutoffIndex': {
      const d = cutoffIndexData(r.country, lang);
      return d ? { seo: { title: t('cutIndexSeoTitle'), description: t('cutIndexSeoDesc') }, ...d } : null;
    }
    case 'cutoff': {
      const d = cutoffData(r.country, r.exam, lang);
      if (!d) return null;
      const vars = { exam: d.exam.name, cycles: d.tables.map((c) => c.cycle).join(', ') };
      return { seo: { title: t('cutSeoTitle', vars), description: t('cutSeoDesc', vars) }, ...d };
    }
    case 'weightage': {
      const d = weightageData(r.country, r.exam, lang);
      if (!d) return null;
      const vars = { exam: d.exam.name, n: d.total.questions, notice: d.source.name.split(',')[0] };
      return { seo: { title: t('wtSeoTitle', vars), description: t('wtSeoDesc', vars) }, ...d };
    }
    case 'studyPlan': {
      const d = studyPlanData(r.country, r.exam, lang);
      if (!d) return null;
      // A year only where the exam pack's source is that year's notice (the same rule as exam guide titles).
      const y = examYear(examById(r.country, r.exam));
      const vars = { exam: d.exam.name, year: y ? ` ${y.year}` : '', q: d.exam.questions, min: d.exam.minutes, mocks: d.exam.mocks };
      return { seo: { title: t('spSeoTitle', vars), description: t(d.exam.mocks ? 'spSeoDesc' : 'spSeoDescNoMock', vars) }, ...d, stages: stageLinks(r.country, r.exam, lang) };
    }
    case 'stage': case 'stagePractice': case 'stageMock': {
      return stagePageData(r, t);
    }
    case 'pet': case 'petChecker':
      return petPageData(r, t);
    default:
      return undefined;
  }
}
