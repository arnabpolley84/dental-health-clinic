import {useEffect, useRef, useState} from 'react';

interface TypedTextProps {
  text: string;
  delay?: number;
  speed?: number;
  immediate?: boolean;
  inline?: boolean;
  showCursor?: boolean;
  className?: string;
}

export function TypedText({
  text,
  delay = 0,
  speed,
  immediate = false,
  inline = false,
  showCursor = false,
  className = '',
}: TypedTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [started, setStarted] = useState<boolean>(() => immediate || prefersReducedMotion);
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    prefersReducedMotion ? text.length : 0,
  );
  const hasCompletedRef = useRef<boolean>(prefersReducedMotion);

  // Compute an adaptive typing interval & step so long paragraphs finish quickly
  // while short headings & buttons reveal crisply character by character.
  const effectiveInterval = speed ?? (text.length > 110 ? 12 : text.length > 45 ? 16 : 24);
  const stepSize = text.length > 140 ? 3 : text.length > 70 ? 2 : 1;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) {
        hasCompletedRef.current = true;
        setStarted(true);
        setVisibleCount(text.length);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [text.length]);

  // Reset only if the text string itself changes (e.g. dynamic status/confirmation message)
  const prevTextRef = useRef<string>(text);
  useEffect(() => {
    if (prevTextRef.current !== text) {
      prevTextRef.current = text;
      if (prefersReducedMotion) {
        hasCompletedRef.current = true;
        setVisibleCount(text.length);
      } else {
        hasCompletedRef.current = false;
        setVisibleCount(0);
        setStarted(immediate);
      }
    }
  }, [text, immediate, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || hasCompletedRef.current || immediate) {
      if (immediate && !started) {
        setStarted(true);
      }
      return;
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px',
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, prefersReducedMotion, started]);

  useEffect(() => {
    if (!started || prefersReducedMotion || hasCompletedRef.current) return;

    let timerId: number | undefined;
    let delayId: number | undefined;

    const runTyping = () => {
      timerId = window.setInterval(() => {
        setVisibleCount((prev) => {
          const next = Math.min(text.length, prev + stepSize);
          if (next >= text.length) {
            hasCompletedRef.current = true;
            if (timerId !== undefined) {
              window.clearInterval(timerId);
            }
          }
          return next;
        });
      }, effectiveInterval);
    };

    if (delay > 0) {
      delayId = window.setTimeout(runTyping, delay);
    } else {
      runTyping();
    }

    return () => {
      if (delayId !== undefined) window.clearTimeout(delayId);
      if (timerId !== undefined) window.clearInterval(timerId);
    };
  }, [started, prefersReducedMotion, text, delay, effectiveInterval, stepSize]);

  const isTyping = started && !prefersReducedMotion && visibleCount < text.length;
  const displayed = prefersReducedMotion ? text : text.slice(0, visibleCount);

  return (
    <span
      ref={containerRef}
      className={`${inline ? 'inline-grid' : 'grid'} align-baseline ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span className="col-start-1 row-start-1 invisible select-none" aria-hidden="true">
        {text}
      </span>
      <span className="col-start-1 row-start-1" aria-hidden="true">
        {displayed}
        {showCursor && isTyping ? (
          <span className="inline-block w-[2px] h-[0.9em] ml-0.5 align-middle bg-current opacity-70" />
        ) : null}
      </span>
    </span>
  );
}
