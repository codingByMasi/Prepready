// Answer key marks calculator page: the calculator, each exam's marking with its source, worked examples, and links to cut-offs and normalisation.
import { MarksCalculator } from '../features/marks/MarksCalculator.jsx';
import { scorePaper } from '../features/marks/sectionMarks.js';
import { round2 } from '../shared/lib/timeText.js';
import { Crumbs } from '../shared/ui/Crumbs.jsx';

const examples = ['rrb-group-d', 'ssc-cgl', 'ibps-po'];
const questionsOf = (e) => e.sections.reduce((n, s) => n + s.questions, 0);

function Example({ e, t }) {
  // Made-up counts: 60% right and 20% wrong in every section.
  const inputs = Object.fromEntries(e.sections.map((s) => [s.key, { right: Math.round(s.questions * 0.6), wrong: Math.round(s.questions * 0.2) }]));
  const r = scorePaper(e, inputs);
  return (
    <section>
      <h3>{e.name}</h3>
      <ul>
        {e.sections.map((s, i) => (
          <li key={s.key}>{t('marksExampleSec', { sec: s.name, right: r.rows[i].right, wrong: r.rows[i].wrong, per: round2(s.max / s.questions), cut: round2(s.cut), plus: r.rows[i].plus, minus: r.rows[i].minus, total: r.rows[i].total })}</li>
        ))}
      </ul>
      <p>{t('marksExampleTotal', { total: r.total, max: r.max })}</p>
    </section>
  );
}

export function MarksPage({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  return (
    <>
      <Crumbs items={[{ href: `${base}/`, name: t('home') }]} />
      <h1>{t('marksTitle')}</h1>
      <p className="lead">{t('marksIntro')}</p>
      <MarksCalculator exams={data.exams} groups={data.groups} categories={data.categories} lang={lang} t={t} />

      <h2>{t('marksRulesTitle')}</h2>
      <div className="table-wrap">
        <table className="pattern-table">
          <thead><tr><th scope="col">{t('marksExam')}</th><th scope="col">{t('examQuestions')}</th><th scope="col">{t('marksMaxCol')}</th><th scope="col">{t('examNegative')}</th></tr></thead>
          <tbody>
            {data.exams.map((e) => (
              <tr key={e.id}>
                <th scope="row"><a href={`${base}/${e.id}/`}>{e.name}</a>{e.status !== 'confirmed' && <> ({t('marksNotConfirmed')})</>}</th>
                <td>{questionsOf(e)}</td><td>{round2(e.sections.filter((s) => s.counted).reduce((n, s) => n + s.max, 0))}</td><td>{e.neg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>{t('marksExamplesTitle')}</h2>
      <p>{t('marksExamplesNote')}</p>
      {examples.map((id) => data.exams.find((e) => e.id === id)).filter(Boolean).map((e) => <Example key={e.id} e={e} t={t} />)}

      <h2>{t('marksNormTitle')}</h2>
      <p>{t('marksNormText')}</p>
      <ul>
        <li><a href={`${base}/normalisation/`}>{t('normLinkText')}</a></li>
        <li><a href={`${base}/cut-off/`}>{t('cutLinkText')}</a></li>
        <li><a href={`${base}/exam-dates/`}>{t('marksDatesLink')}</a></li>
      </ul>
    </>
  );
}
