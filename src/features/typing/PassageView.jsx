// Shows the passage word by word: typed words green or red, the next word underlined. Whole words keep Hindi letters joined.
export function PassageView({ words, typed, lang }) {
  const cur = Math.max(0, typed.length - 1);
  // Show a window of text around the current word so long passages stay short on a phone.
  const from = Math.max(0, cur - 20);
  const to = Math.min(words.length, cur + 60);
  return (
    <p className="passage" lang={lang} aria-hidden="true">
      {words.slice(from, to).map((w, k) => {
        const i = from + k;
        let cls = '';
        if (i < typed.length - 1) cls = typed[i] === w ? 'w-right' : 'w-wrong';
        else if (i === cur) cls = 'w-current';
        return <span key={i} className={cls}>{w} </span>;
      })}
    </p>
  );
}
