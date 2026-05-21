import { SplitHeadline } from './SplitHeadline';
import { site } from '../data/site';

type Props = { play: boolean };

export function Hero({ play }: Props) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full pl-6 pr-6 pt-[18vh] md:pl-10 md:pr-10"
    >
      <div className="relative">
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

      <div className="mt-12 max-w-[40rem]">
        <h1
          data-op
          className="text-[1.1rem] leading-snug md:text-[1.2rem]"
          style={{ transitionDelay: '0.5s' }}
        >
          {site.tagline}
          <br />
          <span className="mt-2 inline-block text-[0.85rem] uppercase tracking-[0.18em] opacity-70">
            {site.subline}
          </span>
        </h1>
      </div>
    </section>
  );
}
