// The practice engine: tracks chosen answers, shows the running score, saves the result when the set is finished.
import { useEffect, useState } from 'react';
import { QuestionCard } from './QuestionCard.jsx';
import { ResultCard } from './ResultCard.jsx';
import { scoreSet } from './scoreSet.js';
import { saveAttempt } from './progressStore.js';
import { noteAnswer } from '../mistakes/mistakesStore.js';

// footerFor (optional) gives a line to show under each question, such as where a current affairs question came from.
export function PracticeSet({ set, country, lang, t, footerFor }) {
  const [chosen, setChosen] = useState({});
  const [best, setBest] = useState(null);
  const [round, setRound] = useState(0);
  const score = scoreSet(set.questions, chosen);

  useEffect(() => {
    if (!score.done) return;
    setBest(saveAttempt(`${country}/${set.slug}`, score.correct, score.total).best);
    document.getElementById('result')?.focus({ preventScroll: true });
  }, [score.done]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (id, i) => {
    if (chosen[id] !== undefined) return;
    noteAnswer(set.questions.find((q) => q.id === id), i);
    setChosen((c) => (c[id] === undefined ? { ...c, [id]: i } : c));
  };
  const retry = () => {
    setChosen({});
    setBest(null);
    setRound((r) => r + 1);
    document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="score-bar" aria-live="polite">
        <span>{t('scoreBar', { a: score.answered, n: score.total, c: score.correct })}</span>
        <progress className="score-track" value={score.answered} max={score.total} aria-hidden="true" />
      </div>
      <ol className="question-list" id="questions" key={round}>
        {set.questions.map((q, i) => (
          <QuestionCard key={q.id} q={q} index={i} chosen={chosen[q.id]} onChoose={choose} t={t} setTitle={set.title} footer={footerFor ? footerFor(q) : null} />
        ))}
      </ol>
      {score.done
        ? <ResultCard score={score} best={best} next={set.next} country={country} lang={lang} t={t} onRetry={retry} />
        : <p className="muted">{t('resultFinishFirst', { n: score.total })}</p>}
    </>
  );
}
