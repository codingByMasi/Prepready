// Exam guide: what the exam is, its pattern table, sources, how to prepare and matching practice sets.
import { SetList } from '../shared/ui/SetList.jsx';
import { AdSlot } from '../shared/ui/AdSlot.jsx';
import { showDate } from '../shared/lib/dates.js';
import { ExamFacts } from './ExamFacts.jsx';
import { ExamSyllabus } from './ExamSyllabus.jsx';
import { ExamFaq } from './ExamFaq.jsx';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';

export function ExamPage({ route, data, t }) {
  const { exam, sets } = data;
  const { country, lang } = route;
  const planHref = `/${country}/${lang}/${exam.id}/study-plan/`;
  // A number the notice does not give shows as "not confirmed", never as 0.
  const known = (v) => (v == null ? t('examNotConfirmed') : v);
  const marks = (q) => (q == null || exam.marksPerQuestion == null ? t('examNotConfirmed') : q * exam.marksPerQuestion);
  // A section with its own marks (IBPS PO: maths 35 questions for 30 marks) shows them; the total adds them up when the notice gives no total.
  const sectionMarks = (s) => s.marks ?? marks(s.questions);
  const ownSum = exam.sections.every((s) => s.marks != null) ? exam.sections.reduce((n, s) => n + s.marks, 0) : null;
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{data.heading || t('examSeoTitle', { exam: exam.name })}</h1>
      <p className="muted">{exam.fullName}</p>
      {exam.intro.map((p) => <p key={p}>{p}</p>)}
      {exam.cycleNow.length > 0 && (
        <>
          <h2>{t('examNowTitle')}</h2>
          <ul className="facts">
            {exam.cycleNow.map((f) => (
              <li key={f.label}>
                <strong>{f.label}:</strong> {f.value}{' '}
                <span className="small">({t('examFactRef')}<a href={f.url} rel="noopener">{f.ref}</a>)</span>
              </li>
            ))}
          </ul>
          {exam.nextSteps.map((x) => <p key={x.path}><a href={`/${country}/${lang}/${x.path}`}>{x.label}</a></p>)}
          <p>{t('examNowLater')}</p>
        </>
      )}

      <h2>{t('examPattern')}</h2>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('examSection')}</th><th scope="col">{t('examQuestions')}</th><th scope="col">{t('examMarks')}</th></tr></thead>
          <tbody>
            {exam.sections.map((s) => (
              <tr key={s.name}><td>{s.name}</td><td>{s.questions ?? t('examNotConfirmed')}</td><td>{sectionMarks(s)}</td></tr>
            ))}
            <tr className="total-row"><th scope="row">{t('examTotal')}</th><td>{known(exam.questions)}</td><td>{exam.totalMarks ?? ownSum ?? marks(exam.questions)}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="facts">
        <li><strong>{t('examTime')}:</strong> {exam.minutes ? t('examMinutes', { min: exam.minutes }) : t('examNotConfirmed')}</li>
        <li><strong>{t('examNegative')}:</strong> {exam.neg}</li>
      </ul>
      <p className="small">{t('examLastChecked', { date: showDate(exam.lastChecked, lang) })}<a href={exam.source.url} rel="noopener">{exam.source.name}</a></p>
      <ExamFacts exam={exam} t={t} />
      <ExamSyllabus exam={exam} t={t} wtHref={data.tools.weightage ? `/${country}/${lang}/${exam.id}/topic-weightage/` : null} spHref={data.tools.studyPlan ? planHref : null} />
      {data.tools.dates && <p><a href={`/${country}/${lang}/exam-dates/#${exam.id}`}>{t('examDatesLink', { exam: exam.name })}</a></p>}
      {data.tools.eligibility && <p><a href={`/${country}/${lang}/eligibility/#${exam.id}`}>{t('examEligLink', { exam: exam.name })}</a></p>}
      {exam.id === 'ssc-gd' && <p><a href={`/${country}/${lang}/ssc-gd-physical/`}>{t('examPhysLink')}</a></p>}
      {data.science && <p><a href={`/${country}/${lang}/science/`}>{t('examSciLink', { exam: exam.name })}</a></p>}
      {(data.notes || data.gaNotes) && <p><a href={`/${country}/${lang}/notes/`}>{t('examNotesLink', { exam: exam.name })}</a></p>}
      {data.ca && <p><a href={`/${country}/${lang}/current-affairs/`}>{t('examCaLink', { exam: exam.name })}</a></p>}
      {(data.gaOwn || []).map((g) => <p key={g.slug}><a href={`/${country}/${lang}/notes/${g.slug}/`}>{t('examGaOwnLink', { topic: g.name, exam: exam.name })}</a></p>)}
      {data.pedNotes && <p><a href={`/${country}/${lang}/notes/#pedagogy-notes`}>{t(data.pedNotes === 'section' ? 'examPedLink' : 'examPedKvsLink', { exam: exam.name })}</a></p>}
      {data.langNotes && <p><a href={`/${country}/${lang}/notes/#english-notes`}>{t('examLangNotesLink', { exam: exam.name })}</a></p>}
      <p className="small">{t('examOfficial')}<a href={exam.official.url} rel="noopener">{exam.official.name}</a>. {t('examOfficialNote')}</p>

      <h2 id="mocks">{t('examMocksTitle')}</h2>
      {!data.mocks.length && <p>{t(exam.mockLater ? 'examNoMockYet' : 'examNoMockUnconfirmed')}</p>}
      {data.mocks.length > 0 && <ul className="set-list">
        {data.mocks.map((n) => (
          <li key={n}>
            <a className="set-link" href={`/${country}/${lang}/${exam.id}/mock-test-${n}/`}>
              <span className="set-link-title">{t('mockName', { n })}</span>
              <span className="set-link-meta">{t('mockCardMeta')}</span>
            </a>
          </li>
        ))}
      </ul>}
      {(data.stages || []).map((x) => <p key={x.href}><a href={x.href}>{t('examStageLink', { name: x.name })}</a></p>)}
      {data.tools.marks && <p><a href={`/${country}/${lang}/marks-calculator/#${exam.id}`}>{t('examMarksLink', { exam: exam.name })}</a></p>}
      {data.tools.cutoff && <p><a href={`/${country}/${lang}/${exam.id}/cut-off/`}>{t('examCutoffLink', { exam: exam.name })}</a></p>}
      {data.tools.weightage && <p><a href={`/${country}/${lang}/${exam.id}/topic-weightage/`}>{t('examWtLink', { exam: exam.name })}</a></p>}
      {data.tools.standards && <p><a href={`/${country}/${lang}/physical-standards/#${data.tools.standards}`}>{t('examStdLink', { exam: exam.name })}</a></p>}

      <h2>{t('examPrepTitle')}</h2>
      <ul>{exam.prepTips.map((p) => <li key={p}>{p}</li>)}</ul>
      {data.tools.studyPlan && <p><a href={planHref}>{t('examSpLink', { exam: exam.name })}</a></p>}
      <ExamFaq faq={data.faq} exam={exam.name} t={t} />

      <h2>{t('examSetsTitle')}</h2>
      <SetList sets={sets} country={country} lang={lang} t={t} />
      <RelatedLinks rows={data.related} t={t} />
      <AdSlot name="exam-bottom" />
    </>
  );
}
