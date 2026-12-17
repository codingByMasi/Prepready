// One current affairs item: title, kind and date, our short summary, and the PIB credit line with a link to the release.
export function CaItem({ item, t }) {
  return (
    <article className="ca-item" id={item.id}>
      <h3>{item.title}</h3>
      <p className="ca-meta"><span className="ca-tag">{t(`caCat_${item.category}`)}</span> <span>{item.dateText}</span></p>
      <p>{item.summary}</p>
      <p className="ca-source">
        {t('caSourceLine')}{' '}
        <a href={item.source.url} rel="noopener">{t(item.source.hiMissing ? 'caReadPibEn' : 'caReadPib')}</a>
      </p>
    </article>
  );
}
