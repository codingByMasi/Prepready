// An exam's study plan page: a short guide in our own words, how the plan works, the plan maker with its day-by-day table, and the FAQ.
import { showDate } from '../shared/lib/dates.js';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { PlanMaker } from '../features/studyPlan/PlanMaker.jsx';
import { ExamFaq } from './ExamFaq.jsx';

export function StudyPlanPage({ route, data, t }) {
  const { country, lang } = route;
  const e = data.exam;
  const soon = data.plan.sections.some((s) => s.items.some((x) => x.soon));
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('spTitle', { exam: e.name })}</h1>
      <p className="lead">{t('spIntro', { exam: e.name })}</p>
      <p>{t('spPatternLine', { q: e.questions, min: e.minutes, neg: e.neg })}</p>
      <p className="small">{t('spChecked', { date: showDate(data.lastChecked, lang) })}<a href={data.source.url} rel="noopener">{data.source.name}</a></p>

      <section className="no-print" aria-labelledby="guide-title">
        <h2 id="guide-title">{t('spGuideTitle', { exam: e.name })}</h2>
        {data.guide.map((p) => <p key={p}>{p}</p>)}
        {data.physical && <p><a href={`/${country}/${lang}/ssc-gd-physical/`}>{t('examPhysLink')}</a></p>}
        {data.pet && <p>{t('spPetNote')}<a href={data.pet}>{t('petGuideLink', { exam: e.name })}</a></p>}
        {(data.stages || []).map((x) => <p key={x.href}>{t('spStageNote')}<a href={x.href}>{t('examStageLink', { name: x.name })}</a></p>)}
      </section>

      <h2>{t('spHowTitle')}</h2>
      <ul>
        {['spHow1', 'spHow2', 'spHow3', 'spHow4', 'spHow5'].map((k) => <li key={k}>{t(k)}</li>)}
        {soon && <li>{t('spHowSoon')}</li>}
      </ul>
      <p className="small">
        {data.topicMap ? <a href={`/${country}/${lang}/${e.id}/topic-weightage/`}>{t('spMapLink', { exam: e.name })}</a> : t('spOwnOrder')}
      </p>

      <PlanMaker data={data} t={t} />

      <div className="no-print">
        <ExamFaq faq={data.faq} exam={e.name} t={t} />
        <RelatedLinks rows={data.related} t={t} />
      </div>
    </>
  );
}
