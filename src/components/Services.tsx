const services = [
  { id: '01', title: 'Brand Identity', body: 'Wordmarks, systems, guidelines.' },
  { id: '02', title: 'Web Design', body: 'Landing pages, marketing sites, portfolios.' },
  { id: '03', title: 'Motion', body: 'Logo loops, scroll choreography, micro-interactions.' },
  { id: '04', title: '3D & CGI', body: 'Product renders, hero loops, immersive scenes.' },
];

export function Services() {
  return (
    <section id="services" className="border-t border-ink/10 px-6 py-[14vh] md:px-10">
      <div data-op className="mb-12 text-[0.8rem] uppercase tracking-[0.2em] opacity-60">
        Services
      </div>
      <div className="grid gap-px bg-ink/10 md:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <div
            key={s.id}
            data-op-y
            className="flex flex-col justify-between gap-6 bg-paper p-6 md:p-8"
          >
            <span className="font-mono text-[0.75rem] opacity-50">{s.id}</span>
            <div>
              <h3 className="text-[1.4rem] font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] opacity-70">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
