// Cards for the free tools on the country home: daily quiz, marks calculator and typing test.
const TOOLS = [['daily-quiz', 'dailyTitle', 'dailyCard'], ['marks-calculator', 'marksTitle', 'marksCard'], ['typing-test', 'typingTitle', 'typingCard']];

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
