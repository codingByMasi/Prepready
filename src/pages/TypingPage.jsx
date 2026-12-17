// Typing test page: the test (practice or RRB exam mode), then a plain guide to the RRB NTPC typing test with its official sources.
import { TypingTest } from '../features/typing/TypingTest.jsx';

const NOTICE_05 = 'https://www.rrbchennai.gov.in/downloads/Notice-CBTST.pdf';
const NOTICE_06 = 'https://rrbahmedabad.gov.in/wp-content/uploads/2024/09/Special-Instructions-to-CBTST-CEN-06-2024-6.2.2026.pdf';
const paras = (text) => text.split('\n').map((p) => <p key={p}>{p}</p>);

export function TypingPage({ route, data, t }) {
  const { country, lang } = route;
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('typingTitle')}</h1>
      <p className="lead">{t('typingIntro')}</p>
      <TypingTest passages={data.passages} pageLang={lang} t={t} />
      <h2>{t('typingGuideTitle')}</h2>
      {paras(t('typingGuide'))}
      <h2>{t('typingScoringTitle')}</h2>
      {paras(t('typingScoring'))}
      <h2>{t('typingTipsTitle')}</h2>
      <ul>{t('typingTips').split('\n').map((p) => <li key={p}>{p}</li>)}</ul>
      <p className="small">
        {t('typingSource')}
        <a href={NOTICE_05} rel="noopener">{t('typingSourceName05')}</a>
        {t('typingSourceAnd')}
        <a href={NOTICE_06} rel="noopener">{t('typingSourceName06')}</a>
      </p>
    </>
  );
}
