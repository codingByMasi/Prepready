// Country home part: exam cards in groups (railway, SSC, banking and so on), then one folding list per state.
const ExamCard = ({ e, country, lang, t }) => (
  <li>
    <a className="card card-link" href={`/${country}/${lang}/${e.id}/`}>
      <span className="card-title">{e.name}</span>
      <span className="card-meta">{e.questions && e.minutes ? t('examCardMeta', { q: e.questions, min: e.minutes, neg: e.neg }) : t('examCardGuide')}</span>
    </a>
  </li>
);

export function ExamGroups({ groups, exams, country, lang, t }) {
  const byId = Object.fromEntries(exams.map((e) => [e.id, e]));
  const cards = (g) => (
    <ul className="card-list">{g.exams.map((id) => <ExamCard key={id} e={byId[id]} country={country} lang={lang} t={t} />)}</ul>
  );
  const central = groups.filter((g) => !g.state);
  const states = groups.filter((g) => g.state);
  return (
    <>
      {central.map((g) => (
        <section key={g.id} id={g.id}><h3>{g.name}</h3>{cards(g)}</section>
      ))}
      {states.length > 0 && (
        <section id="state-exams">
          <h3>{t('countryStateExams')}</h3>
          {states.map((g) => (
            <details key={g.id} id={g.id} className="state-group">
              <summary>{t('countryStateSummary', { state: g.name, n: g.exams.length })}</summary>
              {cards(g)}
            </details>
          ))}
        </section>
      )}
    </>
  );
}
