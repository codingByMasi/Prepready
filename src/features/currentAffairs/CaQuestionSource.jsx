// The line under a current affairs quiz question: which news item it comes from (on our month page) and the PIB release.
export function CaQuestionSource({ q, country, lang, t }) {
  return (
    <p className="small ca-q-source">
      {t('caQuizFrom')}<a href={`/${country}/${lang}/current-affairs/${q.month}/#${q.item}`}>{q.itemTitle}</a>
      {' · '}<a href={q.src} rel="noopener">{t('caPibShort')}</a>
    </p>
  );
}
