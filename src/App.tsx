import { useRef, useState } from 'react';
import { useIsomorphicLayoutEffect } from './hooks/useIsomorphicLayoutEffect';
import { useLenis } from './hooks/useLenis';
import { useReveal } from './hooks/useReveal';
import { gsap, ScrollTrigger } from './lib/gsap';
import { Loader } from './components/Loader';
import { Nav } from './components/Nav';
import { MenuOverlay } from './components/MenuOverlay';
import { Hero } from './components/Hero';
import { WorkGallery } from './components/WorkGallery';
import { About } from './components/About';
import { Services } from './components/Services';
import { Footer } from './components/Footer';

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const [loaderDone, setLoaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useLenis();
  useReveal([loaderDone]);

  useIsomorphicLayoutEffect(() => {
    if (!loaderDone) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();
    }, appRef);
    return () => ctx.revert();
  }, [loaderDone]);

  return (
    <div ref={appRef} className="relative">
      <Loader onDone={() => setLoaderDone(true)} />
      <Nav onOpenMenu={() => setMenuOpen(true)} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero play={loaderDone} />
        <WorkGallery />
        <About />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
