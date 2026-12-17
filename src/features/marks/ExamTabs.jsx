// One tab per exam; arrow keys move between tabs, and the chosen tab's panel follows.
export function ExamTabs({ exams, examId, onPick, label }) {
  const move = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = exams[(i + step + exams.length) % exams.length];
    onPick(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {exams.map((e, i) => {
        const on = e.id === examId;
        return (
          <button key={e.id} id={`tab-${e.id}`} type="button" role="tab" aria-selected={on} aria-controls="calc-panel"
            tabIndex={on ? 0 : -1} className={on ? 'tab is-on' : 'tab'} onClick={() => onPick(e.id)} onKeyDown={(ev) => move(ev, i)}>
            {e.name}
          </button>
        );
      })}
    </div>
  );
}
