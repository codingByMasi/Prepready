// Exam dates and notices: each exam's current and last cycle, stage by stage, with the official notice behind each line.
import { showDate } from '../shared/lib/dates.js';

const statusKey = { confirmed: null, notAnnounced: 'datesNotAnnounced', unconfirmed: 'datesUnconfirmed' };

export function DatesPage({ route, data, t }) {
  const { country, lang } = route;
  const checked = showDate(data.lastChecked, lang);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb"><a href={`/${country}/${lang}/`}>{t('home')}</a></nav>
      <h1>{t('datesTitle')}</h1>
      <p className="lead">{t('datesIntro')}</p>
      <p className="notice-box">{t('datesWarning', { date: checked })}</p>
      <nav aria-label={t('datesJump')}>
        <ul className="chip-list">{data.exams.map((e) => <li key={e.id}><a className="chip" href={`#${e.id}`}>{e.name}</a></li>)}</ul>
      </nav>

      {data.exams.map((e) => (
        <section key={e.id} id={e.id} className="dates-exam">
          <h2>{e.name}</h2>
          {e.cycles.map((c) => (
            <section key={c.id} className="dates-cycle">
              <h3>{c.name} <span className="muted small">{t(c.current ? 'datesCurrent' : 'datesPast')}</span></h3>
              <dl className="dates-list">
                {c.rows.map((r) => (
                  <div key={r.stage} className={`dates-row dates-${r.status}`}>
                    <dt>{t(`datesStage_${r.stage}`)}</dt>
                    <dd>
                      {r.value && <span>{r.value}</span>}
                      {statusKey[r.status] && <span className="dates-flag">{t(statusKey[r.status])}</span>}
                      <a className="small" href={r.source} rel="noopener">{t(r.status === 'confirmed' ? 'datesSource' : 'datesCheckHere')}</a>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          <p className="small">{t('datesOfficialSite')}<a href={e.site.url} rel="noopener">{e.site.name}</a>. <a href={`/${country}/${lang}/${e.id}/`}>{t('datesGuide', { exam: e.name })}</a></p>
        </section>
      ))}

      <p><a href={`/${country}/${lang}/eligibility/`}>{t('datesEligLink')}</a></p>
      <p><a href={`/${country}/${lang}/ssc-gd-physical/`}>{t('examPhysLink')}</a></p>
      <p><a href={`/${country}/${lang}/marks-calculator/`}>{t('datesMarksLink')}</a></p>

      <h2>{t('datesHowTitle')}</h2>
      <p>{t('datesHowText')}</p>
    </>
  );
}
