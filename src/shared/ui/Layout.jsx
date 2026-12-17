// Page frame: skip link, header with logo and language switch, main area, footer.
import { config } from '../../config.js';

export function Layout({ lang, t, homeHref, switchHref, mistakesHref, footerLang, children }) {
  const fl = footerLang || lang || 'en';
  return (
    <>
      <a className="skip-link" href="#main">{t('skipToContent')}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="logo" href={homeHref || '/'}>
            <span className="logo-mark" aria-hidden="true">R</span>
            {config.siteName}
          </a>
          {switchHref && (
            <a className="lang-switch" href={switchHref} hrefLang={lang === 'hi' ? 'en' : 'hi'}>{t('switchTo')}</a>
          )}
        </div>
      </header>
      <main id="main" className="wrap">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <nav className="footer-links" aria-label="Footer">
            {mistakesHref && <a href={mistakesHref}>{t('footerMistakes')}</a>}
            <a href={`/${fl}/about/`}>{t('footerAbout')}</a>
            <a href={`/${fl}/how-we-check/`}>{t('footerHow')}</a>
            <a href={`/${fl}/privacy/`}>{t('footerPrivacy')}</a>
            <a href={`/${fl}/contact/`}>{t('footerContact')}</a>
          </nav>
          <p className="footer-note">{t('footerNote')}</p>
          <p className="footer-note">© {new Date().getFullYear()} {config.siteName}</p>
        </div>
      </footer>
    </>
  );
}
