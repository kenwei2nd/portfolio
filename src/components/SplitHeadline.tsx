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
  /** Let characters break across lines when their container can't hold the word. */
  wrap?: boolean;
};

export function SplitHeadline({ text, className, delay = 0, play, wrap = false }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const playedRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const result = splitText(el, { chars: true, wrap });
    gsap.set(result.chars, { yPercent: 110 });
    return () => result.revert();
  }, [text, wrap]);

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
