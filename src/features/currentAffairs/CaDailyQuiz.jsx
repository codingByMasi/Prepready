// Today's 10 current affairs questions: picked after the page loads by the visitor's own date from the newest PIB items, then run by the practice engine.
import { useEffect, useMemo, useState } from 'react';
import { PracticeSet } from '../practice/PracticeSet.jsx';
import { localDay } from '../../shared/lib/timeText.js';
import { seededShuffle } from '../../shared/lib/seeded.js';
import { CaQuestionSource } from './CaQuestionSource.jsx';

export const CA_DAILY_SIZE = 10;

// Same date, same 10 questions, in the same order.
export const pickCaDaily = (pool, day) => seededShuffle(pool, `${day}/current-affairs`).slice(0, CA_DAILY_SIZE);

export function CaDailyQuiz({ data, country, lang, t }) {
  const [day, setDay] = useState(null);
  useEffect(() => { setDay(localDay()); }, []);
  const set = useMemo(() => (day ? { slug: data.slug, title: data.title, next: null, questions: pickCaDaily(data.pool, day) } : null), [day, data]);
  if (!set) return <p className="muted" id="ca-daily-loading">{t('dailyLoading')}</p>;
  return <PracticeSet key={day} set={set} country={country} lang={lang} t={t} footerFor={(q) => <CaQuestionSource q={q} country={country} lang={lang} t={t} />} />;
}
