// One saved mistake: the question, its right answer and solution, where it came from, and a "Got it, remove" button.
const LETTERS = ['A', 'B', 'C', 'D'];

export function MistakeItem({ id, q, onRemove, t }) {
  return (
    <li className="question mistake" id={`mistake-${id}`}>
      <p className="q-text">{q.q}</p>
      <p className="answer-line">{t('answerIs', { letter: LETTERS[q.answer], opt: q.options[q.answer] })}</p>
      <details className="solution">
        <summary>{t('showAnswer')}</summary>
        {q.explain.split('\n').map((line, i) => <p key={i}>{line}</p>)}
      </details>
      <p className="small">{t('mistakesFrom')}<a href={q.href}>{q.title}</a></p>
      <button type="button" className="button" onClick={() => onRemove(id)}>{t('mistakesRemove')}</button>
    </li>
  );
}
