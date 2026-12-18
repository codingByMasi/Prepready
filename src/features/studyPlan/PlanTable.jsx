// The day-by-day study plan table: one row per day, each with its list of things to do and links to our pages.
import { Fragment } from 'react';

// One study item: the section, a verb and the page link(s); "coming soon" topics have no link.
function StudyItem({ x, sections, t }) {
  const sec = sections[x.s];
  const item = x.item == null ? null : sec.items[x.item];
  const head = <span className="plan-sec">{sec.name}</span>;
  if (!item) return <li>{head} {t('spEmpty')}</li>;
  if (item.soon) return <li>{head} {t('spSoon', { name: item.soon })}</li>;
  const verb = x.again ? t('spAgain') : t(item.links[0].kind === 'notes' ? 'spRead' : 'spPractise');
  return (
    <li>
      {head} {verb}{' '}
      {item.links.map((l, i) => <Fragment key={l.href}>{i ? ` ${t('spOr')} ` : ''}<a href={l.href}>{l.name}</a></Fragment>)}
      {item.choice && item.links.length > 1 && <> {t('spChoiceNote')}</>}
    </li>
  );
}

function DayItem({ x, sections, t }) {
  switch (x.type) {
    case 'study': return <StudyItem x={x} sections={sections} t={t} />;
    case 'mock': return <li>{t(x.retake ? 'spMockAgainItem' : 'spMockItem')} <a href={x.href}>{t('mockName', { n: x.n })}</a></li>;
    case 'mockReview': return <li>{t('spMockReview')}</li>;
    case 'mistakes': return <li><a href={x.href}>{t('spMistakes')}</a></li>;
    case 'saved': return <li><a href={x.href}>{t('spSaved')}</a></li>;
    case 'daily': return <li><a href={x.href}>{t('spDaily')}</a></li>;
    default: return null;
  }
}

export function PlanTable({ plan, sections, exam, t }) {
  return (
    <div className="plan-wrap">
      <table className="plan-table">
        <caption className="small">{t('spCaption', { exam, days: plan.days, hours: plan.hours })}</caption>
        <thead><tr><th scope="col">{t('spDay')}</th><th scope="col">{t('spWhat')}</th></tr></thead>
        <tbody>
          {plan.rows.map((r) => (
            <tr key={r.day} className={`plan-row plan-${r.kind}`}>
              <th scope="row">{t('spDayN', { n: r.day })}</th>
              <td>
                <span className="plan-kind">{t(`spKind_${r.kind}`)}</span>
                <ul className="plan-items">
                  {r.items.map((x, i) => <DayItem key={i} x={x} sections={sections} t={t} />)}
                  {r.kind === 'final' && <li>{t('spFinalNote')}</li>}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
