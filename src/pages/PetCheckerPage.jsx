// An exam's 1000 m run time checker (RRB Group D PET): the checker, the official limits it uses and how it counts the exact limit, and the FAQ. No ads.
import { showDate } from '../shared/lib/dates.js';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { RunChecker } from '../features/pet/RunChecker.jsx';
import { timeText } from '../features/pet/petText.js';
import { ExamFaq } from './ExamFaq.jsx';

export function PetCheckerPage({ route, data, t }) {
  const { lang } = route;
  const { exam, std, source, links } = data;
  const limits = { male: std.male.run.seconds, female: std.female.run.seconds };
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('petCkTitle', { exam: exam.name })}</h1>
      <p className="lead">{t('petCkLead', { exam: exam.name })}</p>

      <RunChecker exam={exam.id} limits={limits} t={t} />

      <h2>{t('petLimitsTitle')}</h2>
      <ul className="facts">
        <li>{t('petLimitLine', { std: t('stdMen'), metres: std.male.run.metres, time: timeText(limits.male, t) })}</li>
        <li>{t('petLimitLine', { std: t('stdWomen'), metres: std.female.run.metres, time: timeText(limits.female, t) })}</li>
      </ul>
      <p>{t('petEqualRule')}</p>
      <p className="small">{t('petChecked', { date: showDate(data.lastChecked, lang), ref: source.ref })}<a href={source.url} rel="noopener">{t('petOpenNotice')}</a></p>
      <p><a href={links.guide}>{t('petCkBack', { exam: exam.name })}</a></p>

      <ExamFaq faq={data.faq} exam={t('petCkFaqName', { exam: exam.name })} t={t} />
      <RelatedLinks rows={data.related} t={t} />
    </>
  );
}
