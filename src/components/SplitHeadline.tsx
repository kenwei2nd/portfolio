import { useRef } from 'react';
import { useIsomorphicLayoutEffect } from '../hooks/useIsomorphicLayoutEffect';
import { gsap } from '../lib/gsap';
import { splitText } from '../lib/splitText';

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** Trigger when this flips true the first time. */
  play: boolean;
};

export function SplitHeadline({ text, className, delay = 0, play }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const playedRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const result = splitText(el, { chars: true });
    gsap.set(result.chars, { yPercent: 110 });
    return () => result.revert();
  }, [text]);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || !play || playedRef.current) return;
    playedRef.current = true;
    const chars = el.querySelectorAll('.char-child');
    gsap.to(chars, {
      yPercent: 0,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.025,
      delay,
    });
  }, [play, delay]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
