// "Save question" button, shown once a question is answered: keeps the question on this phone for the Saved questions page.
import { useState } from 'react';
import { isSaved, toggleSaved } from './savedStore.js';

// Only rendered in the browser after an answer, so reading storage on the first render cannot mismatch the server HTML.
export function SaveQuestion({ id, t }) {
  const [on, setOn] = useState(() => isSaved(id));
  return (
    <button type="button" className="button button-small save-q" aria-pressed={on} onClick={() => setOn(toggleSaved(id))}>
      {on ? t('saveQOn') : t('saveQOff')}
    </button>
  );
}
