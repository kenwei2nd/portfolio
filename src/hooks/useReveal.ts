import { useEffect } from 'react';
import { ScrollTrigger } from '../lib/gsap';

const SELECTOR = '[data-lt], [data-op], [data-op-y], [data-line]';

/**
 * Batches all reveal-target elements in the DOM and toggles
 * the `.is-revealed` class via ScrollTrigger so CSS transitions
 * own the actual motion. Centralizes reveal logic in one place.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const triggers = ScrollTrigger.batch(SELECTOR, {
      start: 'top 92%',
      onEnter: (els) => els.forEach((el) => el.classList.add('is-revealed')),
      onEnterBack: (els) => els.forEach((el) => el.classList.add('is-revealed')),
    });

    ScrollTrigger.refresh();

    return () => {
      triggers.forEach((t) => t.kill());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
