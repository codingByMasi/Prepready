// Number grid for the current section: shows which questions are answered or marked, and jumps to one.
export function MockPalette({ flat, si, cur, answers, marked, onGo, t }) {
  const items = flat.map((q, i) => ({ q, i })).filter(({ q }) => q.si === si);
  return (
    <nav className="palette-box" aria-label={t('mockPalette')}>
      <p className="small">{t('mockPaletteKey')}</p>
      <ol className="palette">
        {items.map(({ q, i }) => {
          const done = answers[q.id] !== undefined;
          const state = [done ? 'is-done' : '', marked[q.id] ? 'is-marked' : '', i === cur ? 'is-current' : ''].join(' ').trim();
          const label = t(done ? 'mockPaletteDone' : 'mockPaletteOpen', { n: i + 1 }) + (marked[q.id] ? `, ${t('mockPaletteMarked')}` : '');
          return (
            <li key={q.id}>
              <button type="button" className={`palette-btn ${state}`} aria-label={label} aria-current={i === cur ? 'step' : undefined} onClick={() => onGo(i)}>{i + 1}</button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
