import { site } from '../data/site';

type Props = { className?: string };

/** Simple typographic monogram. Replace with your own SVG when ready. */
export function Logo({ className }: Props) {
  const initial = site.brand.slice(0, 1).toUpperCase();
  return (
    <span
      aria-label={site.brand}
      className={`inline-flex items-center justify-center rounded-full border border-ink/80 font-semibold leading-none ${className ?? ''}`}
      style={{ width: '2.4rem', height: '2.4rem', fontSize: '1rem' }}
    >
      {initial}
    </span>
  );
}
