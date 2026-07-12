import { useEffect, useRef } from 'react';
import { menuLinks } from '../data/nav';
import { site } from '../data/site';
import { gsap } from '../lib/gsap';
import { getLenis } from '../hooks/useLenis';

type Props = { open: boolean; onClose: () => void };

function handleAnchor(e: React.MouseEvent<HTMLAnchorElement>, href: string, onClose: () => void) {
  if (!href.startsWith('#')) return;
  e.preventDefault();
  onClose();
  requestAnimationFrame(() => {
    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.4 });
    else target.scrollIntoView({ behavior: 'smooth' });
  });
}

export function MenuOverlay({ open, onClose }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const links = linksRef.current;
    if (!root || !links) return;

    if (open) {
      gsap.set(root, { display: 'flex', pointerEvents: 'auto' });
      gsap.fromTo(
        root,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power4.out' },
      );
      gsap.fromTo(
        links.querySelectorAll('.menu-row > *'),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, stagger: 0.06, ease: 'power4.out', delay: 0.15 },
      );
    } else {
      gsap.to(root, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.55,
        ease: 'power3.inOut',
        onComplete: () => gsap.set(root, { display: 'none', pointerEvents: 'none' }),
      });
    }
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex flex-col bg-ink text-paper"
      style={{ display: 'none', clipPath: 'inset(100% 0% 0% 0%)' }}
    >
      <div className="flex items-center justify-between px-6 py-4 md:px-10">
        <span className="text-[0.85rem] uppercase tracking-wider opacity-70">{site.brand}</span>
        <button
          onClick={onClose}
          className="text-[0.85rem] uppercase tracking-wider hover:underline"
        >
          Close
        </button>
      </div>
      <div
        ref={linksRef}
        className="flex flex-1 flex-col justify-center gap-3 px-6 md:px-10"
      >
        {menuLinks.map((item) => (
          <div key={item.href} className="menu-row overflow-hidden">
            <a
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href, onClose)}
              className="block text-[clamp(3rem,11vw,10rem)] font-semibold uppercase leading-none tracking-tightest"
            >
              {item.label}
            </a>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-10 md:py-8 text-[0.85rem] uppercase tracking-wider">
        <div className="flex gap-6">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {s.label}
            </a>
          ))}
        </div>
        <div className="opacity-60">© {new Date().getFullYear()} {site.legalName}</div>
      </div>
    </div>
  );
}
