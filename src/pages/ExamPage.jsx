// Exam guide: what the exam is, its pattern table, sources, how to prepare and matching practice sets.
import { SetList } from '../shared/ui/SetList.jsx';
import { AdSlot } from '../shared/ui/AdSlot.jsx';
import { showDate } from '../shared/lib/dates.js';

export function ExamPage({ route, data, t }) {
  const { exam, sets } = data;
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('examSeoTitle', { exam: exam.name })}</h1>
      <p className="muted">{exam.fullName}</p>
      {exam.intro.map((p) => <p key={p}>{p}</p>)}

      <h2>{t('examPattern')}</h2>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('examSection')}</th><th scope="col">{t('examQuestions')}</th><th scope="col">{t('examMarks')}</th></tr></thead>
          <tbody>
            {exam.sections.map((s) => (
              <tr key={s.name}><td>{s.name}</td><td>{s.questions}</td><td>{s.questions * exam.marksPerQuestion}</td></tr>
            ))}
            <tr className="total-row"><th scope="row">{t('examTotal')}</th><td>{exam.questions}</td><td>{exam.questions * exam.marksPerQuestion}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="facts">
        <li><strong>{t('examTime')}:</strong> {t('examMinutes', { min: exam.minutes })}</li>
        <li><strong>{t('examNegative')}:</strong> {exam.neg}</li>
      </ul>
      <p className="small">{t('examLastChecked', { date: showDate(exam.lastChecked, lang) })}<a href={exam.source.url} rel="noopener">{exam.source.name}</a></p>
      <p><a href={`/${country}/${lang}/exam-dates/#${exam.id}`}>{t('examDatesLink', { exam: exam.name })}</a></p>
      <p><a href={`/${country}/${lang}/eligibility/#${exam.id}`}>{t('examEligLink', { exam: exam.name })}</a></p>
      {exam.id === 'ssc-gd' && <p><a href={`/${country}/${lang}/ssc-gd-physical/`}>{t('examPhysLink')}</a></p>}
      {data.science && <p><a href={`/${country}/${lang}/science/`}>{t('examSciLink', { exam: exam.name })}</a></p>}
      {(data.notes || data.gaNotes) && <p><a href={`/${country}/${lang}/notes/`}>{t('examNotesLink', { exam: exam.name })}</a></p>}
      {data.langNotes && <p><a href={`/${country}/${lang}/notes/#english-notes`}>{t('examLangNotesLink', { exam: exam.name })}</a></p>}
      <p className="small">{t('examOfficial')}<a href={exam.official.url} rel="noopener">{exam.official.name}</a>. {t('examOfficialNote')}</p>

      <h2>{t('examMocksTitle')}</h2>
      <ul className="set-list">
        {data.mocks.map((n) => (
          <li key={n}>
            <a className="set-link" href={`/${country}/${lang}/${exam.id}/mock-test-${n}/`}>
              <span className="set-link-title">{t('mockName', { n })}</span>
              <span className="set-link-meta">{t('mockCardMeta')}</span>
            </a>
          </li>
        ))}
      </ul>
      <p><a href={`/${country}/${lang}/marks-calculator/#${exam.id}`}>{t('examMarksLink', { exam: exam.name })}</a></p>

      <h2>{t('examPrepTitle')}</h2>
      <ul>{exam.prepTips.map((p) => <li key={p}>{p}</li>)}</ul>

      <h2>{t('examSetsTitle')}</h2>
      <SetList sets={sets} country={country} lang={lang} t={t} />
      <AdSlot name="exam-bottom" />
    </>
  );
}
