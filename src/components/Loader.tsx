import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { site } from '../data/site';

type Props = { onDone: () => void };

export function Loader({ onDone }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const mark = markRef.current;
    if (!root || !mark) return;

    const tl = gsap.timeline({
      onComplete: () => {
        onDone();
        gsap.set(root, { display: 'none' });
      },
    });

    tl.fromTo(mark, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'power3.out' })
      .to(mark, { opacity: 1, duration: 0.6 })
      .to(root, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.15');

    return () => {
      tl.kill();
    };
  }, [onDone]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink text-paper"
    >
      <span
        ref={markRef}
        className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-paper text-xl font-semibold"
      >
        {site.brand.slice(0, 1).toUpperCase()}
      </span>
    </div>
  );
}
