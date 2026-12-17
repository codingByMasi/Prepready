// A small box with the visitor's daily quiz run of days and the questions due for revision today, with links. Data comes from this phone only.
export function StudyStatus({ status, country, lang, t, here }) {
  const base = `/${country}/${lang}`;
  return (
    <div className="study-status" id="study-status">
      <p className="study-line">{status.streak > 0 ? t('studyStreak', { n: status.streak }) : t('studyStreakNone')}</p>
      <p className="study-line"><strong>{t('studyDue', { n: status.due })}</strong></p>
      {(status.mistakes > 0 || status.saved > 0) && (
        <div className="button-row">
          {status.mistakes > 0 && here !== 'mistakes' && <a className="button" href={`${base}/mistakes/`}>{status.due > 0 ? t('studyDueLink') : t('mistakesLinkCount', { n: status.mistakes })}</a>}
          {status.saved > 0 && here !== 'saved' && <a className="button" href={`${base}/saved/`}>{t('studySavedLink', { n: status.saved })}</a>}
        </div>
      )}
    </div>
  );
}
