// After a mock: every question with the visitor's answer, the right answer, the worked solution and a Save button.
import { SaveQuestion } from '../saved/SaveQuestion.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export function MockReview({ mock, flat, answers, t }) {
  return (
    <ol className="question-list review-list">
      {flat.map((q, i) => {
        const a = answers[q.id];
        const verdict = a === undefined ? 'mockNotAnswered' : a === q.answer ? 'correct' : 'mockYouChose';
        return (
          <li key={q.id} className="question">
            <p className="q-label">{t('questionLabel', { n: i + 1 })} · {mock.sections[q.si].name}</p>
            <p className="q-text">{q.q}</p>
            <p className={a === q.answer ? 'verdict verdict-right' : 'verdict verdict-wrong'}>
              {t(verdict, { opt: a === undefined ? '' : `(${LETTERS[a]}) ${q.options[a]}` })}
            </p>
            <p className="answer-line">{t('answerIs', { letter: LETTERS[q.answer], opt: q.options[q.answer] })}</p>
            {q.explain.split('\n').map((line, k) => <p key={k}>{line}</p>)}
            <SaveQuestion id={q.id} t={t} />
          </li>
        );
      })}
    </ol>
  );
}
