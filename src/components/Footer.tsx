import { site } from '../data/site';

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="px-6 py-[14vh] md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <div data-op className="text-[0.8rem] uppercase tracking-[0.2em] opacity-60">
              Get in touch
            </div>
            <a
              data-op-y
              href={`mailto:${site.email}`}
              className="mt-6 block text-[clamp(2.4rem,8vw,7rem)] font-semibold uppercase leading-[0.95] tracking-tightest hover:underline"
            >
              Say hello
            </a>
          </div>
          <div className="flex flex-col gap-3 text-[0.85rem] uppercase tracking-wider md:col-span-5 md:items-end">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-w hover:underline"
              >
                <span className="dot-link" />
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 px-6 py-6 text-[0.75rem] uppercase tracking-wider opacity-60 md:px-10">
        <span>© {new Date().getFullYear()} {site.legalName}</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}
