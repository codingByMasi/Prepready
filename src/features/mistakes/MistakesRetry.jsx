// A revision quiz of up to 20 listed questions (mistakes or saved ones). For mistakes, a right answer moves the question to a later revision day. No ads here.
import { useState } from 'react';
import { QuestionCard } from '../practice/QuestionCard.jsx';
import { scoreSet } from '../practice/scoreSet.js';
import { addMistake, reviseRight } from './mistakesStore.js';

export const RETRY_SIZE = 20;

// The default, for "My mistakes": right moves the question forward in its revision plan, wrong starts it again.
const reviseMistake = (q, i) => (i === q.answer ? reviseRight(q.id) : addMistake(q.id));

export function MistakesRetry({ questions, onDone, t, onAnswer = reviseMistake, keys = {} }) {
  const k = { title: 'mistakesRetryTitle', note: 'mistakesRetryNote', done: 'mistakesRetryDone', ...keys };
  const [chosen, setChosen] = useState({});
  const score = scoreSet(questions, chosen);
  const choose = (id, i) => {
    if (chosen[id] !== undefined) return;
    const q = questions.find((x) => x.id === id);
    if (q) onAnswer(q, i);
    setChosen((c) => (c[id] === undefined ? { ...c, [id]: i } : c));
  };
  return (
    <>
      <h2>{t(k.title)}</h2>
      <p className="muted">{t(k.note)}</p>
      <div className="score-bar" aria-live="polite">
        <span>{t('scoreBar', { a: score.answered, n: score.total, c: score.correct })}</span>
        <progress className="score-track" value={score.answered} max={score.total} aria-hidden="true" />
      </div>
      <ol className="question-list" id="questions">
        {questions.map((q, i) => (
          <QuestionCard
            key={q.id} q={q} index={i} chosen={chosen[q.id]} onChoose={choose} t={t} setTitle={q.title}
            footer={<p className="small">{t('mistakesFrom')}<a href={q.href}>{q.title}</a></p>}
          />
        ))}
      </ol>
      {score.done && <p className="notice" id="retry-result" role="status">{t(k.done, { c: score.correct, n: score.total })}</p>}
      <button type="button" className="button button-primary" onClick={onDone}>{t('mistakesBack')}</button>
    </>
  );
}
