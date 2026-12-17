// Answer key marks calculator page: the calculator, each exam's official marking rules with sources, worked examples and the normalisation note.
import { MarksCalculator } from '../features/marks/MarksCalculator.jsx';
import { marksFor } from '../features/marks/marksFor.js';
import { showDate } from '../shared/lib/dates.js';

export function MarksPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('marksTitle')}</h1>
      <p className="lead">{t('marksIntro')}</p>
      <MarksCalculator exams={data.exams} categories={data.categories} lang={lang} t={t} />

      <h2>{t('marksRulesTitle')}</h2>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('marksExam')}</th><th scope="col">{t('examQuestions')}</th><th scope="col">{t('marksPerRight')}</th><th scope="col">{t('examNegative')}</th><th scope="col">{t('marksNoticeCol')}</th></tr></thead>
          <tbody>
            {data.exams.map((e) => (
              <tr key={e.id}>
                <td><a href={`/${country}/${lang}/${e.id}/`}>{e.name}</a></td><td>{e.questions}</td><td>{e.marksPerQuestion}</td><td>{e.neg}</td>
                <td><a href={e.notice.url} rel="noopener">{e.notice.no}</a>{e.status !== 'confirmed' && <> ({t('marksNotConfirmed')})</>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>{t('marksExamplesTitle')}</h2>
      {data.exams.map((e) => {
        const right = Math.round(e.questions * 0.6);
        const wrong = Math.round(e.questions * 0.2);
        const r = marksFor(e, right, wrong);
        return (
          <section key={e.id}>
            <h3>{e.name}</h3>
            <p>{t('marksExample', { q: e.questions, right, wrong, left: r.left, m: e.marksPerQuestion, neg: e.neg, plus: r.plus, minus: r.minus, total: r.total, max: r.max })}</p>
          </section>
        );
      })}

      <h2>{t('marksNormTitle')}</h2>
      <p>{t('marksNormText')}</p>
      <p><a href={`/${country}/${lang}/exam-dates/`}>{t('marksDatesLink')}</a></p>
    </>
  );
}
