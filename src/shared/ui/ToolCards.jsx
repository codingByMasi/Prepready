// Cards for the free tools on the country home: daily quiz, current affairs (India), marks calculator, typing test, exam dates, eligibility, science notes and maths and reasoning notes.
const TOOLS = [['daily-quiz', 'dailyTitle', 'dailyCard'], ['marks-calculator', 'marksTitle', 'marksCard'], ['typing-test', 'typingTitle', 'typingCard'], ['exam-dates', 'datesTitle', 'datesCard'], ['eligibility', 'eligTitle', 'eligCard'], ['science', 'sciIndexShort', 'sciCard'], ['notes', 'notesIndexShort', 'notesCard']];

// ca: true where the country has current affairs pages (India), which then get their own card after the daily quiz.
const CA_TOOL = ['current-affairs', 'caHubTitle', 'caCard'];

export function ToolCards({ country, lang, t, ca }) {
  const tools = ca ? [TOOLS[0], CA_TOOL, ...TOOLS.slice(1)] : TOOLS;
  return (
    <ul className="card-list">
      {tools.map(([path, title, meta]) => (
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
