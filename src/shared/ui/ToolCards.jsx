// Cards for the free tools on the country home: daily quiz, marks calculator, typing test, exam dates, eligibility, science notes and maths and reasoning notes.
const TOOLS = [['daily-quiz', 'dailyTitle', 'dailyCard'], ['marks-calculator', 'marksTitle', 'marksCard'], ['typing-test', 'typingTitle', 'typingCard'], ['exam-dates', 'datesTitle', 'datesCard'], ['eligibility', 'eligTitle', 'eligCard'], ['science', 'sciIndexShort', 'sciCard'], ['notes', 'notesIndexShort', 'notesCard']];

export function ToolCards({ country, lang, t }) {
  return (
    <ul className="card-list">
      {TOOLS.map(([path, title, meta]) => (
        <li key={path}>
          <a className="card card-link" href={`/${country}/${lang}/${path}/`}>
            <span className="card-title">{t(title)}</span>
            <span className="card-meta">{t(meta)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
