// Build time: the short questions and answers of the PET guide and the run checker, built only from the notice's numbers and facts.
import { makeT } from '../shared/i18n/i18n.js';
import { carryText, runText, timeText } from '../features/pet/petText.js';
import { showDate } from '../shared/lib/dates.js';

const factText = (d, id) => d.facts.find((f) => f.id === id)?.text || '';

export function guideFaq(d, lang) {
  const t = makeT(lang);
  const { male, female } = d.std;
  const exam = d.exam.name;
  const ref = d.source.ref;
  return [
    { q: t('petFaqWhatQ', { exam }), a: t('petFaqWhatA', { mCarry: carryText(male.carry, t), mRun: runText(male.run, t), fCarry: carryText(female.carry, t), fRun: runText(female.run, t), ref }) },
    { q: t('petFaqMarksQ', { exam }), a: t('petFaqMarksA', { ref }) },
    { q: t('petFaqOrderQ'), a: factText(d, 'order') },
    { q: t('petFaqDatesQ', { exam }), a: t('petFaqDatesA', { value: [!d.dates.confirmed && t('petDatesNone'), d.dates.value].filter(Boolean).join(' '), date: showDate(d.dates.checked, lang) }) },
    { q: t('petFaqExemptQ', { exam }), a: `${factText(d, 'exempt')} ${factText(d, 'transgender')}` },
    { q: t('petFaqAfterQ', { exam }), a: d.after.text },
  ];
}

export function checkerFaq(d, lang) {
  const t = makeT(lang);
  const { male, female } = d.std;
  return [
    { q: t('petCkFaqEqualQ', { time: timeText(male.run.seconds, t) }), a: t('petCkFaqEqualA', { mRun: timeText(male.run.seconds, t), fRun: timeText(female.run.seconds, t), ref: d.source.ref }) },
    { q: t('petCkFaqSaveQ'), a: t('petCkFaqSaveA') },
  ];
}
