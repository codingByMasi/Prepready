// Today's 10-question quiz: picks the questions after the page loads (by the visitor's own date), then scores and saves.
import { useEffect, useMemo, useState } from 'react';
import { QuestionCard } from '../practice/QuestionCard.jsx';
import { scoreSet } from '../practice/scoreSet.js';
import { localDay } from '../../shared/lib/timeText.js';
import { pickDaily } from './pickDaily.js';
import { readDaily, saveDaily, streak } from './dailyStore.js';
import { DailyResult } from './DailyResult.jsx';
import { noteAnswer } from '../mistakes/mistakesStore.js';

export function DailyQuiz({ pool, country, lang, t }) {
  const [day, setDay] = useState(null);
  const [chosen, setChosen] = useState({});
  const [record, setRecord] = useState(null);
  useEffect(() => { setDay(localDay()); }, []);
  const questions = useMemo(() => (day ? pickDaily(pool, day) : []), [pool, day]);
  const score = scoreSet(questions, chosen);

  useEffect(() => {
    if (!day) return;
    const all = readDaily();
    if (all[day]) setRecord({ best: all[day].best, streak: streak(all, day), before: true });
  }, [day]);

  useEffect(() => {
    if (!day || !questions.length || !score.done) return;
    const all = saveDaily(day, score.correct, score.total);
    setRecord({ best: all[day].best, streak: streak(all, day), before: false });
    document.getElementById('result')?.focus({ preventScroll: true });
  }, [score.done]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!day) return <p className="muted" id="daily-loading">{t('dailyLoading')}</p>;
  const choose = (id, i) => {
    if (chosen[id] !== undefined) return;
    noteAnswer(questions.find((q) => q.id === id), i);
    setChosen((c) => (c[id] === undefined ? { ...c, [id]: i } : c));
  };
  return (
    <>
      {record?.before && !score.done && <p className="notice">{t('dailyAlreadyDone', { best: record.best, n: questions.length })}</p>}
      <div className="score-bar" aria-live="polite">
        <span>{t('scoreBar', { a: score.answered, n: score.total, c: score.correct })}</span>
        <progress className="score-track" value={score.answered} max={score.total} aria-hidden="true" />
      </div>
      <ol className="question-list" id="questions">
        {questions.map((q, i) => (
          <QuestionCard
            key={q.id} q={q} index={i} chosen={chosen[q.id]} onChoose={choose} t={t} setTitle={q.setTitle}
            footer={<p className="small">{t('dailyFromSet')}<a href={`/${country}/${lang}/practice/${q.set}/`}>{q.setTitle}</a></p>}
          />
        ))}
      </ol>
      {score.done
        ? <DailyResult score={score} record={record} day={day} country={country} lang={lang} t={t} />
        : <p className="muted">{t('resultFinishFirst', { n: score.total })}</p>}
    </>
  );
}
