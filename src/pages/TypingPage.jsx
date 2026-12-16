// Typing test page: the test, how speed is counted, and the RRB NTPC typing rules with their source.
import { TypingTest } from '../features/typing/TypingTest.jsx';

export function TypingPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('typingTitle')}</h1>
      <p className="lead">{t('typingIntro')}</p>
      <TypingTest passages={data.passages} pageLang={lang} t={t} />
      <h2>{t('typingRulesTitle')}</h2>
      {t('typingRules').split('\n').map((p) => <p key={p}>{p}</p>)}
      <p className="small">{t('typingSource')}<a href="https://rrbahmedabad.gov.in/wp-content/uploads/2024/09/Special-Instructions-to-CBTST-CEN-06-2024-6.2.2026.pdf" rel="noopener">{t('typingSourceName')}</a></p>
    </>
  );
}
