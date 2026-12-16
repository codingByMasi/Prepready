// The 404 page.
export function NotFound({ t }) {
  return (
    <>
      <h1>{t('nfTitle')}</h1>
      <p>{t('nfText')}</p>
      <p><a className="button" href="/">{t('nfHome')}</a></p>
    </>
  );
}
