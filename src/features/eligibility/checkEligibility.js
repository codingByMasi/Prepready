// Works out whether one person meets the age and qualification rules of one exam notice.
import { addMonths, addYears, ageOn } from './dateMath.js';

// Every relaxation this person can claim, each checked on its own. UR never gets a category relaxation.
function grounds(rule, input) {
  const { category, pwbd, esm, serviceMonths = 0 } = input;
  const list = [{ kind: 'category', relax: category === 'UR' ? 0 : rule.relax[category] ?? 0 }];
  if (pwbd && rule.pwbd?.allowed) list.push({ kind: 'pwbd', relax: rule.pwbd.relax[category] });
  if (esm && rule.esm && serviceMonths >= (rule.esm.minServiceMonths || 0)) list.push({ kind: 'esm', relax: rule.esm.relax[category], deduct: serviceMonths });
  return list.map((g) => {
    const earliest = addYears(rule.dobFrom, -g.relax);
    const counted = g.deduct ? addMonths(input.dob, g.deduct) : input.dob;
    return { ...g, earliest, ok: counted >= earliest };
  });
}

// The relaxation to show: the biggest that works, or else the biggest there is.
const bestOf = (list) => {
  const ok = list.filter((g) => g.ok);
  return (ok.length ? ok : list).reduce((a, b) => (b.relax > a.relax ? b : a));
};

export function checkEligibility(rule, input) {
  const age = ageOn(input.dob, rule.ageDate);
  if (rule.status !== 'confirmed') return { state: 'unconfirmed', age };

  const reasons = [];
  if (input.pwbd && rule.pwbd?.allowed === false) reasons.push('pwbd');
  if (!rule.qualification.accept.includes(input.qual)) reasons.push('qual');
  if (input.dob > rule.dobTo) reasons.push('young');

  const list = grounds(rule, input);
  const best = bestOf(list);
  let unclear = false;
  let unknownRelax = false;
  if (!list.some((g) => g.ok)) {
    // SSC GD does not say whether the ex-serviceman relaxation adds to the category one.
    const esmGround = list.find((g) => g.kind === 'esm');
    const catRelax = rule.relax[input.category] || 0;
    const both = esmGround && catRelax && rule.combine === 'unclear'
      && addMonths(input.dob, esmGround.deduct) >= addYears(rule.dobFrom, -(esmGround.relax + catRelax));
    // A relaxation this site has not read from the notice (null in the rules) may still apply, so the answer is "check", not "no".
    const unknown = (input.category !== 'UR' && rule.relax[input.category] === undefined)
      || (input.pwbd && rule.pwbd === null) || (input.esm && rule.esm === null);
    if (both) unclear = true; else if (unknown) { unclear = true; unknownRelax = true; } else reasons.push('old');
  }

  let state = 'yes';
  if (reasons.length) state = 'no'; else if (unclear) state = 'check';
  return {
    state, age, reasons, unknownRelax,
    esmShort: Boolean(input.esm && rule.esm && (input.serviceMonths || 0) < (rule.esm.minServiceMonths || 0)),
    ground: best.kind, deducted: Boolean(best.deduct),
    upperAge: rule.maxAge + best.relax,
    earliestDob: best.earliest, latestDob: rule.dobTo,
  };
}
