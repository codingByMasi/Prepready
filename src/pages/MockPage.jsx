// Mock test page: what is in this mock (sections, time, marking), then the test itself after Start.
import { MockTest } from '../features/mock/MockTest.jsx';

export function MockPage({ route, data, t }) {
  const { mock, mocks } = data;
  const { country, lang, exam } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href={`/${country}/${lang}/`}>{t('home')}</a> › <a href={`/${country}/${lang}/${exam}/`}>{mock.exam.name}</a>
      </nav>
      <h1>{t('mockSeoTitle', { exam: mock.exam.name, n: mock.n })}</h1>
      <p className="lead">{t('mockIntro', { q: mock.count, min: mock.minutes, neg: mock.exam.neg, m: mock.exam.marksPerQuestion })}</p>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('examSection')}</th><th scope="col">{t('examQuestions')}</th></tr></thead>
          <tbody>
            {mock.sections.map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.questions.length}</td></tr>)}
            <tr className="total-row"><th scope="row">{t('examTotal')}</th><td>{mock.count}</td></tr>
          </tbody>
        </table>
      </div>
      {mock.skipped.map((s) => <p key={s.name} className="notice">{t('mockSkipped', { name: s.name, q: s.questions })}</p>)}
      <ul className="facts">{t('mockRules').split('\n').map((p) => <li key={p}>{p}</li>)}</ul>
      <MockTest mock={mock} country={country} lang={lang} t={t} />
      <p className="small">{t('mockOther')}{mocks.filter((n) => n !== mock.n).map((n) => (
        <a key={n} href={`/${country}/${lang}/${exam}/mock-test-${n}/`}>{t('mockName', { n })}</a>
      ))}. <a href={`/${country}/${lang}/marks-calculator/#${exam}`}>{t('marksTitle')}</a></p>
    </>
  );
}
