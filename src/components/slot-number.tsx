import { useEffect, useState } from 'react';

interface SlotNumberProps {
  value: string;
  duration?: number; // total settle time in ms
  tickInterval?: number; // random shuffle speed in ms
}

export function SlotNumber({
  value,
  duration = 700,
  tickInterval = 45,
}: SlotNumberProps) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    let frameTimer: number | undefined;
    const startTime = performance.now();
    const chars = value.split('');

    const shuffle = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const next = chars
        .map((ch, idx) => {
          if (!/\d/.test(ch)) return ch;
          // Settle digits progressively from left to right
          const settleAt = (idx / chars.length) * 0.75 + 0.25;
          if (progress >= settleAt) return ch;
          return String(Math.floor(Math.random() * 10));
        })
        .join('');

      setDisplay(next);

      if (progress < 1) {
        frameTimer = window.setTimeout(() => shuffle(performance.now()), tickInterval);
      } else {
        setDisplay(value);
      }
    };

    frameTimer = window.setTimeout(() => shuffle(performance.now()), tickInterval);

    return () => {
      if (frameTimer !== undefined) window.clearTimeout(frameTimer);
    };
  }, [value, duration, tickInterval]);

  return <span className="tabular-nums">{display}</span>;
}