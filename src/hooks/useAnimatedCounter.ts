import { useState, useEffect, useRef } from 'react';

/**
 * Animates a number from 0 (or start) to target value over duration.
 */
export function useAnimatedCounter(
  target: number,
  duration = 1200,
  start = 0,
  enabled = true
): number {
  const [value, setValue] = useState(enabled ? start : target);
  const startRef = useRef(start);
  const targetRef = useRef(target);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      setValue(target);
      return;
    }

    startRef.current = value;
    targetRef.current = target;
    startTimeRef.current = null;

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for smoother deceleration at end
      const eased = 1 - Math.pow(1 - progress, 3);
      const current =
        Math.round(startRef.current + (targetRef.current - startRef.current) * eased);
      setValue(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, enabled]);

  return value;
}
