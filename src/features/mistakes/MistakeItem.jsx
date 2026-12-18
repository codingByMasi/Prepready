// One listed question (a mistake or a saved question): the question, its right answer and solution, where it came from, and a remove button.
const LETTERS = ['A', 'B', 'C', 'D'];

export function MistakeItem({ id, q, onRemove, t, prefix = 'mistake', removeKey = 'mistakesRemove', extra }) {
  return (
    <li className={`question ${prefix}`} id={`${prefix}-${id}`}>
      <p className="q-text">{q.q}</p>
      <p className="answer-line">{t('answerIs', { letter: LETTERS[q.answer], opt: q.options[q.answer] })}</p>
      <details className="solution">
        <summary>{t('showAnswer')}</summary>
        {q.explain.split('\n').map((line, i) => <p key={i}>{line}</p>)}
      </details>
      <p className="small">{t('mistakesFrom')}<a href={q.href}>{q.title}</a></p>
      {extra}
      <button type="button" className="button" onClick={() => onRemove(id)}>{t(removeKey)}</button>
    </li>
  );
}
