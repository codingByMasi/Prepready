// One question: four option buttons, right/wrong message, the solution in a "Show answer" box (works without JavaScript too), and a Save button after answering.
import { config } from '../../config.js';
import { SaveQuestion } from '../saved/SaveQuestion.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionCard({ q, index, chosen, onChoose, t, setTitle, footer }) {
  const answered = chosen !== undefined;
  const right = q.options[q.answer];
  const report = config.contactEmail
    ? `mailto:${config.contactEmail}?subject=${encodeURIComponent(`Mistake: ${setTitle}, ${q.id}`)}`
    : null;
  return (
    <li className="question" id={q.id}>
      <p className="q-label">{t('questionLabel', { n: index + 1 })}</p>
      <p className="q-text">{q.q}</p>
      <div className="options" role="group" aria-label={t('questionLabel', { n: index + 1 })}>
        {q.options.map((opt, i) => {
          const state = !answered ? '' : i === q.answer ? ' is-right' : i === chosen ? ' is-wrong' : ' is-dim';
          return (
            <button key={i} type="button" className={`option${state}`} disabled={answered} aria-pressed={answered ? i === chosen : undefined} onClick={() => onChoose(q.id, i)}>
              <span className="option-letter" aria-hidden="true">{LETTERS[i]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      {answered && (
        <p className={`verdict ${chosen === q.answer ? 'verdict-right' : 'verdict-wrong'}`} role="status">
          {chosen === q.answer ? t('correct') : t('wrong', { opt: `(${LETTERS[q.answer]}) ${right}` })}
        </p>
      )}
      <details className="solution" open={answered || undefined}>
        <summary>{t('showAnswer')}</summary>
        <p className="answer-line">{t('answerIs', { letter: LETTERS[q.answer], opt: right })}</p>
        {q.explain.split('\n').map((line, i) => <p key={i}>{line}</p>)}
      </details>
      {answered && <SaveQuestion id={q.id} t={t} />}
      {report && <a className="report-link" href={report}>{t('reportMistake')}</a>}
      {footer}
    </li>
  );
}
