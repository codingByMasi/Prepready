// An exam's topic weightage page: official section counts, the syllabus topics of each section with links to our practice, and a suggested study order.
import { showDate } from '../shared/lib/dates.js';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { ExamFaq } from './ExamFaq.jsx';

// Per-topic counts appear only once they are counted from official papers; until then every row says so.
const perShift = (n, t) => (n == null ? t('wtNotChecked') : n);

function TopicTable({ s, t }) {
  return (
    <section id={`topics-${s.subject}`}>
      <h2>{s.name}</h2>
      <p>{t('wtSectionLine', { n: s.questions, marks: s.marks })}</p>
      <div className="table-wrap">
        <table className="pattern-table topic-table">
          <caption className="small">{t('wtCaption', { name: s.name })}</caption>
          <thead><tr><th scope="col">{t('wtTopic')}</th><th scope="col">{t('wtPerShift')}</th><th scope="col">{t('wtPractise')}</th></tr></thead>
          <tbody>
            {s.topics.map((x) => (
              <tr key={x.name}>
                <th scope="row">{x.name}</th>
                <td>{perShift(x.perShift, t)}</td>
                <td>
                  {x.links.length ? (
                    <ul className="topic-links">{x.links.map((l) => <li key={l.href}><a href={l.href}>{l.kind === 'notes' ? t('wtNotesLink', { name: l.name }) : l.name}</a></li>)}</ul>
                  ) : t('wtComingSoon')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function WeightagePage({ route, data, t }) {
  const { country, lang } = route;
  const e = data.exam;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('wtTitle', { exam: e.name })}</h1>
      <p className="lead">{t('wtIntro', { exam: e.name })}</p>
      <p>{t('wtNoCounts')}</p>
      <p className="small">{t('wtChecked', { date: showDate(data.lastChecked, lang) })}<a href={data.source.url} rel="noopener">{data.source.name}</a></p>

      <h2>{t('wtSplitTitle')}</h2>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('examSection')}</th><th scope="col">{t('examQuestions')}</th><th scope="col">{t('examMarks')}</th></tr></thead>
          <tbody>
            {data.sections.map((s) => <tr key={s.subject}><td><a href={`#topics-${s.subject}`}>{s.name}</a></td><td>{s.questions}</td><td>{s.marks}</td></tr>)}
            <tr className="total-row"><th scope="row">{t('examTotal')}</th><td>{data.total.questions}</td><td>{data.total.marks}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="small">{t('wtPatternLine', { min: e.minutes, neg: e.neg })}{data.indicative && ` ${t('wtIndicative')}`}</p>

      <h2>{t('wtOrderTitle')}</h2>
      <ol className="study-order">
        {data.order.map((o) => <li key={o.questions}>{o.text}</li>)}
      </ol>
      <p className="small">{t('wtOrderNote')}</p>

      {data.sections.map((s) => <TopicTable key={s.subject} s={s} t={t} />)}
      <p className="small">{t('wtIllustrative')}</p>
      {data.ca && <p><a href={`/${country}/${lang}/current-affairs/`}>{t('wtCaLink')}</a></p>}
      {data.studyPlan && <p><a href={`/${country}/${lang}/${e.id}/study-plan/`}>{t('wtSpLink', { exam: e.name })}</a></p>}

      <ExamFaq faq={data.faq} exam={e.name} t={t} />
      <RelatedLinks rows={data.related} t={t} />
    </>
  );
}
