// Our own PET training and safety advice (general, not medical advice and not from the notice), with a link to the run checker.
import { words } from '../../shared/i18n/i18n.js';

export function PetTraining({ t, lang, checker }) {
  const w = words(lang);
  return (
    <section aria-labelledby="pet-train">
      <h2 id="pet-train">{t('petTrainTitle')}</h2>
      <p className="small">{t('petAdviceNote')}</p>
      <ul>{w.petTrain.map((x) => <li key={x}>{x}</li>)}</ul>
      <p><a href={checker}>{t('petCheckerCta')}</a></p>
      <h3>{t('petSafeTitle')}</h3>
      <ul>{w.petSafe.map((x) => <li key={x}>{x}</li>)}</ul>
    </section>
  );
}
