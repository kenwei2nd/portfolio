import { SplitHeadline } from './SplitHeadline';
import { site } from '../data/site';

type Props = { play: boolean };

export function Hero({ play }: Props) {
  return (
    <section
      id="top"
      className="relative flex w-full flex-col overflow-hidden min-h-[100svh] px-6 pb-[8vh] pt-[16vh] md:pb-0 md:pl-10 md:pr-10 md:pt-[18vh]"
    >
      {/* Mobile: words sized to fill the viewport — letters wrap to multiple lines */}
      <div className="relative md:hidden">
        <SplitHeadline
          text={site.headline[0]}
          play={play}
          className="fat block"
          delay={0.1}
          wrap
        />
        <SplitHeadline
          text={site.headline[1]}
          play={play}
          className="fat mt-[0.08em] block"
          delay={0.25}
          wrap
        />
      </div>

      {/* Desktop: original two-line layout, untouched */}
      <div className="relative hidden md:block">
        <SplitHeadline
          text={site.headline[0]}
          play={play}
          className="fat block"
          delay={0.1}
        />
        <SplitHeadline
          text={site.headline[1]}
          play={play}
          className="fat block translate-x-[6vw]"
          delay={0.25}
        />
      </div>

      <div className="mt-auto max-w-[40rem] pt-12 md:mt-12 md:pt-0">
        <h1
          data-op
          className="text-[1rem] leading-snug md:text-[1.2rem]"
          style={{ transitionDelay: '0.5s' }}
        >
          {site.tagline}
          <br />
          <span className="mt-2 inline-block text-[0.72rem] uppercase tracking-[0.18em] opacity-70 md:text-[0.85rem]">
            {site.subline}
          </span>
        </h1>
      </div>
    </section>
  );
}
