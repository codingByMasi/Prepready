// Exam dates and notices: each exam's current and last cycle, stage by stage, with the official notice behind each line.
import { showDate } from '../shared/lib/dates.js';
import { AddToCalendar } from '../features/dates/AddToCalendar.jsx';
import { config } from '../config.js';
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';

const statusKey = { confirmed: null, notAnnounced: 'datesNotAnnounced', unconfirmed: 'datesUnconfirmed' };

export function DatesPage({ route, data, t }) {
  const { country, lang } = route;
  const checked = showDate(data.lastChecked, lang);
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('datesTitle')}</h1>
      <p className="lead">{t('datesIntro')}</p>
      <p className="notice-box">{t('datesWarning', { date: checked })}</p>
      <p className="small">{t('datesCalNote')}</p>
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
                      {r.events.map((ev) => (
                        <AddToCalendar key={ev.uid} label={ev.title} t={t} ev={{ ...ev, uid: `${ev.uid}@${new URL(config.siteUrl).hostname}`, stamp: data.lastChecked, description: `${ev.title}. ${r.value}. ${t('datesIcsCheck')}`, url: r.source }} />
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          <p className="small">{t('datesOfficialSite')}<a href={e.site.url} rel="noopener">{e.site.name}</a>. <a href={`/${country}/${lang}/${e.id}/`}>{t('datesGuide', { exam: e.name })}</a>
            {e.pet && <> · <a href={e.pet}>{t('petGuideLink', { exam: e.name })}</a></>}
          </p>
        </section>
      ))}

      {data.others.length > 0 && (
        <section className="dates-exam">
          <h2>{t('datesOthersTitle')}</h2>
          <p>{t('datesOthersText')}</p>
          <ul className="dates-others">
            {data.others.map((e) => (
              <li key={e.id}><a href={`/${country}/${lang}/${e.id}/`}>{e.name}</a>: {t('datesNoneYet')} <a href={e.site.url} rel="noopener">{e.site.name}</a></li>
            ))}
          </ul>
        </section>
      )}

      <p><a href={`/${country}/${lang}/eligibility/`}>{t('datesEligLink')}</a></p>
      <p><a href={`/${country}/${lang}/ssc-gd-physical/`}>{t('examPhysLink')}</a></p>
      <p><a href={`/${country}/${lang}/physical-standards/`}>{t('physAllLink')}</a></p>
      <p><a href={`/${country}/${lang}/marks-calculator/`}>{t('datesMarksLink')}</a></p>

      <h2>{t('datesHowTitle')}</h2>
      <p>{t('datesHowText')}</p>
    </>
  );
}
