// The source note on every current affairs page: PIB as the source, our own words, and a link to PIB's copyright policy.
import { PIB_POLICY_URL } from '../../content/caSource.js';

export function CaCredit({ t }) {
  return (
    <section className="ca-credit" aria-labelledby="ca-credit-title">
      <h2 id="ca-credit-title">{t('caCreditTitle')}</h2>
      <p>{t('caCreditText')}</p>
      <p className="small">{t('caCreditPolicy')} <a href={PIB_POLICY_URL} rel="noopener">{t('caCreditPolicyLink')}</a></p>
    </section>
  );
}
