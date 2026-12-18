// Mock test page: what is in this mock (sections, time, marking), "Save for offline", then the test itself after Start.
import { MockTest } from '../features/mock/MockTest.jsx';
import { round2 } from '../shared/lib/timeText.js';
import { RelatedLinks } from '../shared/ui/RelatedLinks.jsx';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { isTimed } from '../features/mock/sectionTiming.js';
import { SaveOffline } from '../features/offline/SaveOffline.jsx';
import { ExamFaq } from './ExamFaq.jsx';

export function MockPage({ route, data, t }) {
  const { mock, mocks } = data;
  const { country, lang, exam } = route;
  // A later stage's mock (RRB NTPC CBT 2) gives its own address start and has no marks calculator; exam mocks use the usual ones.
  const base = data.mockBase || `/${country}/${lang}/${exam}/mock-test-`;
  const others = mocks.filter((n) => n !== mock.n);
  // Exams whose sections carry different marks (IBPS PO) show each section's marks instead of one mark per question.
  const own = mock.sections.some((s) => s.sectionMarks != null);
  const ownMarks = (s) => round2((s.questions.length * s.sectionMarks) / s.sectionQuestions);
  // Exams that time each section on its own (IBPS and SBI prelims) show each section's minutes.
  const timed = isTimed(mock);
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{data.heading || t('mockSeoTitle', { exam: mock.exam.name, n: mock.n })}</h1>
      <p className="lead">{t(own ? 'mockIntroOwn' : 'mockIntro', { q: mock.count, min: mock.minutes, neg: mock.exam.neg, m: mock.exam.marksPerQuestion })}</p>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('examSection')}</th><th scope="col">{t('examQuestions')}</th>{own && <th scope="col">{t('examMarks')}</th>}{timed && <th scope="col">{t('examTime')}</th>}</tr></thead>
          <tbody>
            {mock.sections.map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.questions.length}</td>{own && <td>{ownMarks(s)}</td>}{timed && <td>{t('examMinutes', { min: s.minutes })}</td>}</tr>)}
            <tr className="total-row"><th scope="row">{t('examTotal')}</th><td>{mock.count}</td>{own && <td>{round2(mock.sections.reduce((n, s) => n + ownMarks(s), 0))}</td>}{timed && <td>{t('examMinutes', { min: mock.minutes })}</td>}</tr>
          </tbody>
        </table>
      </div>
      {mock.skipped.map((s) => <p key={s.name} className="notice">{t('mockSkipped', { name: s.name, q: s.questions })}</p>)}
      <ul className="facts">{t('mockRules').split('\n').map((p) => <li key={p}>{p}</li>)}</ul>
      {timed && <p className="notice" id="mock-timed">{t('mockTimedNote')}</p>}
      {data.pwbd && <p className="notice">{t('stgPwbdNote', data.pwbd)}</p>}
      <SaveOffline path={`${base}${mock.n}/`} title={t('mockSeoTitle', { exam: mock.exam.name, n: mock.n })} lang={lang} t={t} />
      <MockTest mock={mock} country={country} lang={lang} t={t} />
      {(others.length > 0 || data.marks !== false) && <p className="small">{others.length > 0 && <>{t('mockOther')}{others.map((n) => (
        <a key={n} href={`${base}${n}/`}>{t('mockName', { n })}</a>
      ))}. </>}{data.marks !== false && <a href={`/${country}/${lang}/marks-calculator/#${exam}`}>{t('marksTitle')}</a>}</p>}
      {data.faq && <ExamFaq faq={data.faq} exam={mock.exam.name} t={t} />}
      <RelatedLinks rows={data.related} t={t} />
    </>
  );
}
