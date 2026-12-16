// Lets a text box type Hindi with the Inscript or Remington GAIL layout on a computer keyboard, keeping the cursor in place.
import { useLayoutEffect, useRef } from 'react';
import { applyKey, keyId } from './keyLayout.js';

export function useLayoutKeys(box, layout, onValue) {
  const caret = useRef(null);
  useLayoutEffect(() => {
    if (caret.current === null || !box.current) return;
    box.current.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  });
  return (e) => {
    if (layout === 'own') return;
    const el = e.currentTarget;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    const next = applyKey(layout, el.value.slice(0, start), keyId(e));
    if (next === null) return;
    e.preventDefault();
    caret.current = next.length;
    onValue(next + el.value.slice(end));
  };
}
