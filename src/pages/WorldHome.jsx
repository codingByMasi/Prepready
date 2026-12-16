// World home: what the site is and a country picker.
export function WorldHome({ data, t }) {
  return (
    <>
      <section className="hero">
        <h1>{t('worldTitle')}</h1>
        <p className="lead">{t('worldIntro')}</p>
      </section>
      <h2>{t('worldChoose')}</h2>
      <ul className="card-list">
        {data.countries.map((c) => (
          <li key={c.id} className="card">
            <p className="card-title"><span aria-hidden="true">{c.flag} </span>{c.name.en} · {c.name.hi}</p>
            <div className="button-row">
              {c.langs.map((l) => (
                <a key={l} className="button" href={`/${c.id}/${l}/`} hrefLang={l}>{l === 'hi' ? 'हिंदी' : 'English'}</a>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <p className="muted">{t('worldMore')}</p>
    </>
  );
}
