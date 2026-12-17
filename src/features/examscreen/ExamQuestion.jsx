// Exam screen question panel: question number, the text, options as radio buttons, and the action buttons along the bottom.
const LETTERS = ['A', 'B', 'C', 'D'];

export function ExamQuestion({ q, n, section, draft, onPick, onSaveNext, onMarkNext, onClear, onPrev, canPrev, t }) {
  return (
    <section className="xs-question" aria-labelledby="xs-qno">
      <p className="xs-qhead"><strong id="xs-qno">{t('xsQuestionNo', { n })}</strong><span className="small">{section}</span></p>
      <p className="q-text">{q.q}</p>
      <fieldset className="xs-options">
        <legend className="sr-only">{t('xsOptions', { n })}</legend>
        {q.options.map((opt, i) => (
          <label key={`${q.id}-${i}`} className={`xs-option${draft === i ? ' is-picked' : ''}`}>
            <input type="radio" name={`xs-${q.id}`} value={i} checked={draft === i} onChange={() => onPick(i)} />
            <span className="xs-letter" aria-hidden="true">{LETTERS[i]}</span>
            <span>{opt}</span>
          </label>
        ))}
      </fieldset>
      <p className="small">{t('xsHelp')}</p>
      <div className="xs-actions">
        <button type="button" className="button xs-mark" onClick={onMarkNext}>{t('xsMarkNext')}</button>
        <button type="button" className="button" onClick={onClear}>{t('xsClear')}</button>
        <button type="button" className="button" onClick={onPrev} disabled={!canPrev}>{t('xsPrev')}</button>
        <button type="button" className="button button-primary xs-save" onClick={onSaveNext}>{t('xsSaveNext')}</button>
      </div>
    </section>
  );
}
