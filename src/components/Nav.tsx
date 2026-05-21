import { Logo } from './Logo';
import { navLeft, navRight } from '../data/nav';
import { getLenis } from '../hooks/useLenis';

type Props = { onOpenMenu: () => void };

function handleAnchor(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith('#')) return;
  e.preventDefault();
  const target = document.querySelector(href) as HTMLElement | null;
  if (!target) return;
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.4 });
  else target.scrollIntoView({ behavior: 'smooth' });
}

export function Nav({ onOpenMenu }: Props) {
  return (
    <header data-op className="fixed inset-x-0 top-0 z-40">
      <nav className="flex items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-center gap-8">
          <a href="#top" onClick={(e) => handleAnchor(e, '#top')} className="block">
            <Logo />
          </a>
          <div className="hidden items-center gap-6 md:flex">
            {navLeft.map((item) => (
              <span className="link-w text-[0.85rem] uppercase tracking-wider" key={item.href}>
                <span className="dot-link" />
                <a href={item.href} onClick={(e) => handleAnchor(e, item.href)}>
                  {item.label}
                </a>
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden items-center gap-6 md:flex">
            {navRight.map((item) => (
              <span className="link-w text-[0.85rem] uppercase tracking-wider" key={item.href}>
                <span className="dot-link" />
                <a href={item.href} onClick={(e) => handleAnchor(e, item.href)}>
                  {item.label}
                </a>
              </span>
            ))}
          </div>
          <button
            onClick={onOpenMenu}
            className="text-[0.85rem] uppercase tracking-wider underline-offset-4 hover:underline"
          >
            Menu
          </button>
        </div>
      </nav>
    </header>
  );
}
