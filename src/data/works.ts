export type WorkKind = 'motion' | 'web';

export type Work = {
  id: string;
  title: string;
  tag: string;
  kind: WorkKind;
  href: string;
  /** Slug — also drives the captured video filename under /public/works/. */
  slug: string;
  /** Gradient used as a poster while the video is loading or missing. */
  poster: string;
  /** Optional 5-second preview clip (run `npm run capture` to populate). */
  video?: string;
};

const gradient = (a: string, b: string) =>
  `linear-gradient(135deg, ${a} 0%, ${b} 100%)`;

const v = (slug: string) => `/works/${slug}.webm`;

/**
 * Mixed order — motion (3D) sites are interleaved with web sites. Motion cards
 * carry an edge glow + pulse indicator as a subtle "click me" hint.
 */
export const works: Work[] = [
  {
    id: '01',
    title: 'Aether',
    tag: 'Concept · 3D',
    kind: 'motion',
    href: 'https://aether-five-roan.vercel.app/',
    slug: 'aether',
    poster: gradient('#0a0a18', '#5e4b9e'),
    video: v('aether'),
  },
  {
    id: '02',
    title: 'Maxx',
    tag: 'Brand',
    kind: 'web',
    href: 'https://maxx-beryl.vercel.app/',
    slug: 'maxx',
    poster: gradient('#1c1c1c', '#c2a878'),
    video: v('maxx'),
  },
  {
    id: '03',
    title: "L'Extrait",
    tag: 'Fragrance · 3D',
    kind: 'motion',
    href: 'https://l-extrait.vercel.app/',
    slug: 'l-extrait',
    poster: gradient('#1a0d08', '#c97a3a'),
    video: v('l-extrait'),
  },
  {
    id: '04',
    title: 'Integra Global',
    tag: 'Corporate',
    kind: 'web',
    href: 'https://integra-global-resources.vercel.app/',
    slug: 'integra',
    poster: gradient('#0e2238', '#3a6fb0'),
    video: v('integra'),
  },
  {
    id: '05',
    title: 'Fake Jordan',
    tag: 'Product · 3D',
    kind: 'motion',
    href: 'https://fakejordan.vercel.app/',
    slug: 'fakejordan',
    poster: gradient('#1a0707', '#b03030'),
    video: v('fakejordan'),
  },
  {
    id: '06',
    title: 'Rivelle Plumbing',
    tag: 'Service',
    kind: 'web',
    href: 'https://3-js-demo-site-1.vercel.app/',
    slug: 'threejs-01',
    poster: gradient('#0d1620', '#5d7a8c'),
    video: v('threejs-01'),
  },
  {
    id: '07',
    title: 'Lumière',
    tag: 'Beauty',
    kind: 'web',
    href: 'https://3-js-demo-site-2.vercel.app/',
    slug: 'threejs-02',
    poster: gradient('#2a1e1e', '#c89796'),
    video: v('threejs-02'),
  },
  {
    id: '08',
    title: 'Maison Verte',
    tag: 'Hospitality',
    kind: 'web',
    href: 'https://3-js-demo-site-3.vercel.app/',
    slug: 'threejs-03',
    poster: gradient('#1c2616', '#94a577'),
    video: v('threejs-03'),
  },
  {
    id: '09',
    title: 'APEX/OS',
    tag: 'Performance · 3D',
    kind: 'motion',
    href: 'https://apex-os-pied-mu.vercel.app/',
    slug: 'apex-os',
    poster: gradient('#0b0c0e', '#59691d'),
    video: v('apex-os'),
  },
  {
    id: '10',
    title: 'Stillpoint',
    tag: 'Wellness · 3D',
    kind: 'motion',
    href: 'https://wellness-site-steel.vercel.app/',
    slug: 'stillpoint',
    poster: gradient('#e7dcc6', '#5f6f55'),
    video: v('stillpoint'),
  },
  {
    id: '11',
    title: 'Phantom',
    tag: 'Agency · 3D',
    kind: 'motion',
    href: 'https://phantom-gallery-ten.vercel.app/',
    slug: 'phantom',
    poster: gradient('#0a0a0c', '#3a3a42'),
    video: v('phantom'),
  },
];
