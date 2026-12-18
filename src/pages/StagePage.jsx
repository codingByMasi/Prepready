// A later exam stage's guide (RRB NTPC CBT 2): the official pattern, how it differs from the first stage, facts, syllabus, links to practice and the mock, and the FAQ.
import { showDate } from '../shared/lib/dates.js';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { ExamFacts } from './ExamFacts.jsx';
import { ExamSyllabus } from './ExamSyllabus.jsx';
import { ExamFaq } from './ExamFaq.jsx';
import { StageCompare } from './StageCompare.jsx';

export function StagePage({ route, data, t }) {
  const s = data.stage;
  const { lang } = route;
  // ExamSyllabus and ExamFacts read the same fields as an exam guide; the syllabus is in the same notice paragraph as the pattern.
  const asExam = { name: s.name, syllabus: data.syllabus, syllabusSource: s.source, pay: [], facts: data.facts, notConfirmed: data.notConfirmed };
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{data.heading || s.name}</h1>
      <p className="muted">{s.fullName}</p>
      {data.intro.map((p) => <p key={p}>{p}</p>)}

      <h2>{t('stgPatternTitle', { name: s.name })}</h2>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('examSection')}</th><th scope="col">{t('examQuestions')}</th><th scope="col">{t('examMarks')}</th></tr></thead>
          <tbody>
            {data.sections.map((x) => <tr key={x.name}><td>{x.name}</td><td>{x.questions}</td><td>{x.questions * s.marksPerQuestion}</td></tr>)}
            <tr className="total-row"><th scope="row">{t('examTotal')}</th><td>{s.questions}</td><td>{s.questions * s.marksPerQuestion}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="facts">
        <li><strong>{t('examTime')}:</strong> {t('examMinutes', { min: s.minutes })}</li>
        <li><strong>{t('examNegative')}:</strong> {s.neg}</li>
      </ul>
      <p className="notice">{t('stgPwbdNote', { min: s.pwbdMinutes, std: s.minutes })}</p>
      <p className="small">{t('stgChecked', { pub: showDate(s.noticeDate, lang), date: showDate(s.lastChecked, lang) })}<a href={s.source.url} rel="noopener">{s.source.name}</a></p>

      <StageCompare data={data} t={t} />

      <h2 id="mocks">{t('stgPracMockTitle')}</h2>
      <ul className="set-list">
        <li>
          <a className="set-link" href={s.links.practice}>
            <span className="set-link-title">{t('stgRelPractice', { name: s.name })}</span>
            <span className="set-link-meta">{t('stgPracticeLink', { name: s.name, n: data.practiceCount })}</span>
          </a>
        </li>
        {s.links.mocks.map((m) => (
          <li key={m.n}>
            <a className="set-link" href={m.href}>
              <span className="set-link-title">{t('stgRelMock', { name: s.name, n: m.n })}</span>
              <span className="set-link-meta">{t('stgMockLink', { name: s.name, n: m.n, q: s.questions })}</span>
            </a>
          </li>
        ))}
      </ul>

      <ExamFacts exam={asExam} t={t} />
      <ExamSyllabus exam={asExam} t={t} wtHref={null} spHref={null} />

      <h2>{t('examPrepTitle')}</h2>
      <ul>{data.prepTips.map((p) => <li key={p}>{p}</li>)}</ul>
      <ExamFaq faq={data.faq} exam={s.name} t={t} />
      <RelatedLinks rows={data.related} t={t} />
    </>
  );
}
