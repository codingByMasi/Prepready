// Exam screen question palette: what each colour means (with counts), then one numbered button per question of the section, coloured by its state.
import { STATES, countStates, stateOf } from './examState.js';

export function ExamPalette({ flat, si, cur, st, onGo, t }) {
  const items = flat.map((q, i) => ({ q, i })).filter(({ q }) => q.si === si);
  const counts = countStates(items.map(({ q }) => q), st);
  return (
    <nav className="xs-palette" aria-label={t('xsPaletteTitle')}>
      <h2 className="xs-palette-title">{t('xsPaletteTitle')}</h2>
      <ul className="xs-legend">
        {STATES.map((s) => (
          <li key={s}><span className={`xs-swatch is-${s}`} aria-hidden="true">{counts[s]}</span>{t(`xsState_${s}`)}</li>
        ))}
      </ul>
      <ol className="xs-grid">
        {items.map(({ q, i }) => {
          const state = stateOf(q.id, st);
          return (
            <li key={q.id}>
              <button
                type="button" className={`xs-pal is-${state}${i === cur ? ' is-current' : ''}`}
                aria-label={t('xsPalLabel', { n: i + 1, state: t(`xsState_${state}`) })} aria-current={i === cur ? 'step' : undefined} onClick={() => onGo(i)}
              >{i + 1}</button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
