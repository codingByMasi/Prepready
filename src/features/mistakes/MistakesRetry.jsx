// "Retry my mistakes": up to 20 saved questions as a quiz. A right answer takes the question off the list. No ads here.
import { useState } from 'react';
import { QuestionCard } from '../practice/QuestionCard.jsx';
import { scoreSet } from '../practice/scoreSet.js';
import { addMistake, removeMistake } from './mistakesStore.js';

export const RETRY_SIZE = 20;

export function MistakesRetry({ questions, onDone, t }) {
  const [chosen, setChosen] = useState({});
  const score = scoreSet(questions, chosen);
  const choose = (id, i) => {
    if (chosen[id] !== undefined) return;
    const q = questions.find((x) => x.id === id);
    if (q && i === q.answer) removeMistake(id);
    else addMistake(id);
    setChosen((c) => (c[id] === undefined ? { ...c, [id]: i } : c));
  };
  return (
    <>
      <h2>{t('mistakesRetryTitle')}</h2>
      <p className="muted">{t('mistakesRetryNote')}</p>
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
      {score.done && <p className="notice" id="retry-result" role="status">{t('mistakesRetryDone', { c: score.correct, n: score.total })}</p>}
      <button type="button" className="button button-primary" onClick={onDone}>{t('mistakesBack')}</button>
    </>
  );
}
