// A later exam stage's practice page (RRB NTPC CBT 2): its sets under each section of the official pattern, then the full mock and the FAQ.
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { SetList } from '../shared/ui/SetList.jsx';
import { ExamFaq } from './ExamFaq.jsx';

export function StagePracticePage({ route, data, t }) {
  const s = data.stage;
  const { country, lang } = route;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{data.heading || t('stgRelPractice', { name: s.name })}</h1>
      <p className="lead">{t('stgPracIntro', { name: s.name })}</p>
      {data.groups.map((g) => (
        <section key={g.name} aria-label={g.name}>
          <h2>{t('stgPracSection', { name: g.name, q: g.questions })}</h2>
          <p className="small">{t('stgPracHave', { n: g.count })}</p>
          <SetList sets={g.sets} country={country} lang={lang} t={t} />
          {g.sets.some((x) => x.subject === 'awareness') && <p className="small">{t('stgPracCa')}</p>}
        </section>
      ))}
      <p>
        {t('stgPracMock')}
        {s.links.mocks.map((m, i) => <span key={m.n}>{i ? ', ' : ''}<a href={m.href}>{t('stgRelMock', { name: s.name, n: m.n })}</a></span>)}
      </p>
      <ExamFaq faq={data.faq} exam={s.name} t={t} />
      <RelatedLinks rows={data.related} t={t} />
    </>
  );
}
