export function About() {
  return (
    <section id="about" className="px-6 py-[18vh] md:px-10">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <div data-op className="text-[0.8rem] uppercase tracking-[0.2em] opacity-60">About</div>
        </div>
        <div className="md:col-span-9">
          <p
            data-op-y
            className="text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-[1.05] tracking-tight"
          >
            An independent practice working at the intersection of brand, motion, and the web —
            a small studio of one, building considered work for clients who care about craft.
          </p>
        </div>
      </div>
    </section>
  );
}
