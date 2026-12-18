// One month of current affairs: a jump list by kind of news, the items grouped by date, an index by kind, and links to the quizzes.
import { Breadcrumbs } from '../shared/ui/Breadcrumbs.jsx';
import { CaItem } from '../features/currentAffairs/CaItem.jsx';
import { CaCredit } from '../features/currentAffairs/CaCredit.jsx';
import { caCategories } from '../content/caCategories.js';

const byCategory = (a, b) => caCategories.indexOf(a.category) - caCategories.indexOf(b.category);

// [{ date, dateText, items }] newest day first; inside a day, items follow the category order.
function byDay(list) {
  const days = [];
  for (const item of list) {
    const last = days[days.length - 1];
    if (last && last.date === item.date) last.items.push(item);
    else days.push({ date: item.date, dateText: item.dateText, items: [item] });
  }
  return days.map((d) => ({ ...d, items: d.items.slice().sort(byCategory) }));
}

export function CaMonthPage({ route, data, t }) {
  const { country, lang } = route;
  const base = `/${country}/${lang}/current-affairs`;
  const cats = caCategories.map((c) => ({ c, items: data.list.filter((i) => i.category === c) })).filter((g) => g.items.length);
  return (
    <>
      <Breadcrumbs items={data.crumbs} />
      <h1>{t('caMonthTitle', { month: data.name })}</h1>
      <p className="lead">{t('caMonthIntro', { n: data.items, q: data.questions })}</p>
      <div className="button-row">
        <a className="button button-primary" href={`${base}/${data.month}/quiz/`}>{t('caQuizTitle', { month: data.name })}</a>
        <a className="button" href={`${base}/daily-quiz/`}>{t('caDailyButton')}</a>
      </div>

      <nav aria-labelledby="ca-jump">
        <h2 id="ca-jump">{t('caJumpTitle')}</h2>
        <ul className="chip-list">
          {cats.map((g) => <li key={g.c}><a className="chip" href={`#cat-${g.c}`}>{t(`caCat_${g.c}`)} ({g.items.length})</a></li>)}
        </ul>
      </nav>

      {byDay(data.list).map((d) => (
        <section key={d.date} className="ca-day" aria-labelledby={`day-${d.date}`}>
          <h2 id={`day-${d.date}`}>{d.dateText}</h2>
          {d.items.map((item) => <CaItem key={item.id} item={item} t={t} />)}
        </section>
      ))}

      <section aria-labelledby="ca-index">
        <h2 id="ca-index">{t('caIndexTitle')}</h2>
        {cats.map((g) => (
          <section key={g.c} id={`cat-${g.c}`} className="ca-index">
            <h3>{t(`caCat_${g.c}`)}</h3>
            <ul>{g.items.map((i) => <li key={i.id}><a href={`#${i.id}`}>{i.title}</a> <span className="small">({i.dateText})</span></li>)}</ul>
          </section>
        ))}
      </section>

      <nav className="button-row" aria-label={t('caMonthNav')}>
        {data.newer && <a className="button" href={`${base}/${data.newer.month}/`}>{t('caMonthTitle', { month: data.newer.name })}</a>}
        {data.older && <a className="button" href={`${base}/${data.older.month}/`}>{t('caMonthTitle', { month: data.older.name })}</a>}
        <a className="button" href={`${base}/`}>{t('caAllMonths')}</a>
      </nav>
      <CaCredit t={t} />
    </>
  );
}
