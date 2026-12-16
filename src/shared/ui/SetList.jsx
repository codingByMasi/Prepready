// A list of practice set links with question count, used on several pages.
export function SetList({ sets, country, lang, t }) {
  return (
    <ul className="set-list">
      {sets.map((s) => (
        <li key={s.slug}>
          <a className="set-link" href={`/${country}/${lang}/practice/${s.slug}/`}>
            <span className="set-link-title">{s.title}</span>
            <span className="set-link-meta">{t('setCount', { n: s.count })} · {t(`level_${s.level}`)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// Groups sets by subject, keeping the catalog order.
export function bySubject(sets) {
  const groups = [];
  for (const s of sets) {
    let g = groups.find((x) => x.subject === s.subject);
    if (!g) groups.push((g = { subject: s.subject, sets: [] }));
    g.sets.push(s);
  }
  return groups;
}
