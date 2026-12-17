// The notes under the calculator: where the marking comes from, whether it is confirmed, and that boards may normalise marks.
import { showDate } from '../../shared/lib/dates.js';

export function MarksNotes({ exam, lang, t }) {
  const s = exam.source;
  const link = <a href={s.url} rel="noopener">{s.name}</a>;
  return (
    <>
      {exam.status === 'unconfirmed' && <p className="notice-box">{t('marksUnconfirmed', { exam: exam.name })} {link}</p>}
      {exam.status === 'secondary' && <p className="notice-box">{t('marksSecondary', { exam: exam.name })} {link}</p>}
      {exam.note && <p className="small">{exam.note}</p>}
      <p className="small">
        {t(s.para ? 'marksSource' : 'marksSourceNoPara', { para: s.para, date: showDate(s.checked, lang) })} {exam.status === 'confirmed' && link}
      </p>
      <p className="small">{exam.normalized ? t('marksNormNote', { board: exam.board }) : t('marksNormMaybe')}</p>
    </>
  );
}
