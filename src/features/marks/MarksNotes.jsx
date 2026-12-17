// The notes under each exam tab: whether the marking is confirmed, where it comes from, and that the board normalises.
import { showDate } from '../../shared/lib/dates.js';

export function MarksNotes({ exam, lang, t }) {
  const n = exam.notice;
  const link = <a href={n.url} rel="noopener">{t('marksNoticeLink', { no: n.no })}</a>;
  return (
    <>
      {exam.status !== 'confirmed' && <p className="notice-box">{t('marksUnconfirmed', { exam: exam.name })} {link}</p>}
      <p className="small">
        {t(n.para ? 'marksSource' : 'marksSourceNoPara', { para: n.para, date: showDate(n.checked, lang) })} {link}
      </p>
      {exam.normalized && <p className="small">{t('marksNormNote', { board: exam.board })}</p>}
      {exam.cutoff?.status === 'unconfirmed' && (
        <p className="small">{t('marksCutoffUnconfirmed', { exam: exam.name, cycle: exam.cutoff.cycle })} <a href={exam.cutoff.url} rel="noopener">{t('marksResultsLink')}</a></p>
      )}
    </>
  );
}
