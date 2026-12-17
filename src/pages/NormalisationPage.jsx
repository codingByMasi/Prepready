// Normalisation explainer for SSC and RRB: the official formulas with their notice points, a made-up worked example and a calculator that shows the method.
import { NormaliseCalculator, exampleShifts } from '../features/normalise/NormaliseCalculator.jsx';
import { normalise, readMarks } from '../features/normalise/rrbMethod.js';
import { showDate } from '../shared/lib/dates.js';
import { Crumbs } from '../shared/ui/Crumbs.jsx';

function Example({ t }) {
  const shifts = exampleShifts.map(readMarks);
  const r = normalise(shifts, 0, 52);
  return (
    <>
      <p className="notice-box">{t('normExampleBadge')}</p>
      <ul>{shifts.map((s, i) => <li key={i}>{t('normExampleShift', { n: i + 1, list: s.join(', '), count: s.length, mean: r.means[i] })}</li>)}</ul>
      <ol className="norm-steps">
        <li>{t('normEx1', { avg: r.avgCount, min: Math.round(r.avgCount * 0.7 * 100) / 100 })}</li>
        <li>{t('normEx2', { mean: r.means[r.base] })}</li>
        <li>{t('normEx3', { x: r.x })}</li>
        <li>{t('normStepA', { x: r.x, x1: r.x1, y1: r.y1, x2: r.x2, y2: r.y2, n: r.n })}</li>
      </ol>
      <p>{t('normEx4', { n: r.n })}</p>
    </>
  );
}

export function NormalisationPage({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}`;
  const s = data.sources;
  return (
    <>
      <Crumbs items={[{ href: `${base}/`, name: t('home') }]} />
      <h1>{t('normTitle')}</h1>
      <p className="lead">{t('normIntro')}</p>
      <p className="small">{t('normChecked', { date: showDate(s.lastChecked, lang) })}</p>

      <h2>{t('normWhyTitle')}</h2>
      <p>{t('normWhyText')}</p>

      <h2>{t('normRrbTitle')}</h2>
      <p>{t('normRrbSource', { date: showDate(s.rrb.date, lang) })} <a href={s.rrb.url} rel="noopener">{t('normOpenNotice')}</a></p>
      <ol>
        <li>{t('normRrbP4')}</li>
        <li>{t('normRrbP6')}</li>
        <li>{t('normRrbBase')}</li>
        <li>{t('normRrbSame')}</li>
        <li>{t('normRrbA')}<p className="formula">N = ((Y2 − Y1) / (X2 − X1)) × (X − X1) + Y1</p></li>
        <li>{t('normRrbB')}<p className="formula">N = Y1 − ((Y2 − Y1) / (X2 − X1)) × (X1 − X)</p></li>
        <li>{t('normRrbP7')}</li>
      </ol>
      <p className="small">{t('normRrbRound')}</p>
      <p className="small">{t('normRrbNewer', { date: showDate(s.rrbNew.date, lang) })} <a href={s.rrbNew.url} rel="noopener">{t('normOpenNewer')}</a></p>

      <h2>{t('normExampleTitle')}</h2>
      <Example t={t} />

      <h2>{t('normCalcTitle')}</h2>
      <p>{t('normCalcIntro')}</p>
      <NormaliseCalculator t={t} />

      <h2>{t('normSscTitle')}</h2>
      <p>{t('normSsc2025')} <a href={s.ssc2025.url} rel="noopener">{t('normOpenSsc2025')}</a></p>
      <p>{t('normSsc2019', { date: showDate(s.ssc2019.date, lang), no: s.ssc2019.no })} <a href={s.ssc2019.url} rel="noopener">{t('normOpenSsc2019')}</a></p>
      <p className="formula">M̂ij = [(M̄t^g − Mq^g) / (M̄ti − Miq)] × (Mij − Miq) + Mq^gm</p>
      <ul>
        <li>{t('normSscMij')}</li>
        <li>{t('normSscTop')}</li>
        <li>{t('normSscMq')}</li>
        <li>{t('normSscMqgm')}</li>
        <li>{t('normSscRound')}</li>
      </ul>

      <h2>{t('normMeansTitle')}</h2>
      <ul>
        <li>{t('normMeans1')}</li>
        <li>{t('normMeans2')}</li>
        <li>{t('normMeans3')}</li>
      </ul>
      <ul>
        <li><a href={`${base}/marks-calculator/`}>{t('normMarksLink')}</a></li>
        <li><a href={`${base}/cut-off/`}>{t('cutLinkText')}</a></li>
      </ul>
    </>
  );
}
