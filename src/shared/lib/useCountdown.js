// Counts down to a clock time once a second; calls onEnd once when time is up. Uses the real clock, so a sleeping phone stays correct.
import { useEffect, useRef, useState } from 'react';

export function useCountdown(endAt, onEnd) {
  const [left, setLeft] = useState(() => (endAt ? Math.max(0, Math.ceil((endAt - Date.now()) / 1000)) : 0));
  const ended = useRef(false);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  useEffect(() => {
    if (!endAt) return undefined;
    ended.current = false;
    const tick = () => {
      const s = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setLeft(s);
      if (s === 0 && !ended.current) {
        ended.current = true;
        endRef.current?.();
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endAt]);
  return left;
}
