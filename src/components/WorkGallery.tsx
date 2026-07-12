import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { works } from '../data/works';

const SENSITIVITY = 0.4;    // degrees per pixel of drag
const ROT_LERP = 0.14;       // display rotation eases toward target each frame
const FLING_DECAY = 0.94;    // per-frame velocity decay after release
const DRAG_THRESHOLD = 5;    // px — distinguishes a click from a drag

export function WorkGallery() {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Rotation state (degrees)
  const displayRot = useRef(0);
  const targetRot = useRef(0);

  // Drag state
  const dragging = useRef(false);
  const didDrag = useRef(false);
  const pointerId = useRef<number | null>(null);
  const startX = useRef(0);
  const startTarget = useRef(0);
  const lastX = useRef(0);
  const lastT = useRef(0);
  const velocity = useRef(0); // deg per frame

  // Which card is closest to facing the viewer (drives the CTA below)
  const [frontIndex, setFrontIndex] = useState(0);
  const frontIndexRef = useRef(0);

  // rAF loop
  useEffect(() => {
    const N = works.length;
    let rafId = 0;

    const tick = () => {
      // inertia: when not dragging, keep nudging target by current velocity
      if (!dragging.current) {
        if (Math.abs(velocity.current) > 0.01) {
          targetRot.current += velocity.current;
          velocity.current *= FLING_DECAY;
        } else {
          velocity.current = 0;
        }
      }

      // ease display toward target
      displayRot.current += (targetRot.current - displayRot.current) * ROT_LERP;

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateY(${displayRot.current}deg)`;
      }

      // brightness + video gating per card; also track the front-facing card
      let bestIdx = 0;
      let bestFacing = -Infinity;
      for (let i = 0; i < N; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const cardAngle = (i / N) * 360;
        // World rotation of this card, normalized to [-180, 180]
        let worldAngle = (displayRot.current + cardAngle) % 360;
        if (worldAngle > 180) worldAngle -= 360;
        if (worldAngle < -180) worldAngle += 360;
        const facing = (1 + Math.cos((worldAngle * Math.PI) / 180)) / 2; // 0..1

        if (facing > bestFacing) {
          bestFacing = facing;
          bestIdx = i;
        }

        const brightness = 0.22 + 0.82 * facing;
        const saturation = 0.55 + 0.5 * facing;
        card.style.filter = `brightness(${brightness.toFixed(3)}) saturate(${saturation.toFixed(3)})`;

        // play videos only when the card is on the visible (front) hemisphere
        const video = videoRefs.current[i];
        if (video && video.readyState >= 2) {
          const inFront = Math.abs(worldAngle) < 90;
          if (inFront && video.paused) {
            video.play().catch(() => undefined);
          } else if (!inFront && !video.paused) {
            video.pause();
          }
        }
      }

      if (bestIdx !== frontIndexRef.current) {
        frontIndexRef.current = bestIdx;
        setFrontIndex(bestIdx);
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging.current = true;
    didDrag.current = false;
    pointerId.current = e.pointerId;
    startX.current = e.clientX;
    startTarget.current = targetRot.current;
    lastX.current = e.clientX;
    lastT.current = performance.now();
    velocity.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (stageRef.current) stageRef.current.style.cursor = 'grabbing';
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || e.pointerId !== pointerId.current) return;
    const delta = e.clientX - startX.current;
    if (Math.abs(delta) > DRAG_THRESHOLD) didDrag.current = true;
    targetRot.current = startTarget.current + delta * SENSITIVITY;

    const now = performance.now();
    const dt = now - lastT.current;
    if (dt > 0) {
      // Convert px-per-ms velocity to deg-per-frame (~16ms)
      const pxPerMs = (e.clientX - lastX.current) / dt;
      velocity.current = pxPerMs * SENSITIVITY * 16;
    }
    lastX.current = e.clientX;
    lastT.current = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || e.pointerId !== pointerId.current) return;
    dragging.current = false;
    pointerId.current = null;
    if (stageRef.current) stageRef.current.style.cursor = 'grab';
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  };

  // Pointer capture re-targets clicks to the stage; this preventDefault is a
  // safety net so an anchor never accidentally navigates on a stray click.
  const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a.carousel-card')) {
      e.preventDefault();
    }
  };

  const frontWork = works[frontIndex];
  const openFront = () =>
    window.open(frontWork.href, '_blank', 'noopener,noreferrer');

  return (
    <section id="work" className="relative w-full bg-paper py-[14vh]">
      <div className="mb-12 flex items-baseline justify-between gap-3 px-6 md:px-10">
        <div data-op className="flex items-baseline gap-3">
          <span className="text-[0.8rem] uppercase tracking-[0.2em] opacity-60">
            Selected Work
          </span>
          <span className="font-mono text-[0.8rem] opacity-50">
            / {String(works.length).padStart(2, '0')}
          </span>
        </div>
        <span data-op className="text-[0.75rem] uppercase tracking-[0.2em] opacity-50">
          <span className="hidden sm:inline">Drag</span>
          <span className="sm:hidden">Swipe</span>
          &nbsp;to rotate &nbsp;·&nbsp; Use the button below to open
        </span>
      </div>

      <div
        ref={stageRef}
        className="carousel-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={onStageClick}
        style={{ cursor: 'grab', '--n': works.length } as CSSProperties}
        role="region"
        aria-label="Selected work carousel"
      >
        <div ref={ringRef} className="carousel-3d">
          {works.map((work, i) => {
            const isMotion = work.kind === 'motion';
            return (
              <a
                key={work.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`carousel-card${isMotion ? ' is-motion' : ''}`}
                style={{ '--i': i } as CSSProperties}
                draggable={false}
                aria-label={`${work.title} — ${work.tag}. Double-click to open.`}
              >
                <div className="carousel-card-inner">
                  <div
                    className="carousel-card-poster"
                    style={{ background: work.poster }}
                  />
                  {work.video && (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      className="carousel-card-video"
                      src={work.video}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onError={(e) => {
                        // Silently hide if the file isn't there yet —
                        // gradient poster shows through.
                        (e.currentTarget as HTMLVideoElement).style.display = 'none';
                      }}
                    />
                  )}
                  <div className="carousel-card-overlay" />

                  <span className="carousel-card-tag">{work.tag}</span>

                  {isMotion && (
                    <span
                      className="carousel-card-live"
                      aria-label="Animated 3D site"
                    >
                      <span className="carousel-card-live-dot" />
                      <span>Live</span>
                    </span>
                  )}

                  <div className="carousel-card-meta">
                    <span className="carousel-card-title">{work.title}</span>
                    <span className="carousel-card-id">{work.id}</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
        <span className="carousel-floor" aria-hidden />
      </div>

      <div className="mt-6 flex flex-col items-center gap-5 px-6 md:px-10">
        <div key={frontIndex} className="front-info text-center">
          <div className="text-[1.3rem] font-semibold tracking-tight md:text-[1.5rem]">
            {frontWork.title}
          </div>
          <div className="mt-1 text-[0.7rem] uppercase tracking-[0.22em] opacity-60">
            {frontWork.tag}
          </div>
        </div>

        <button
          type="button"
          onClick={openFront}
          className="explore-btn"
          aria-label={`Open ${frontWork.title} in a new tab`}
        >
          <span>Explore</span>
          <span className="explore-btn-arrow" aria-hidden>
            <svg viewBox="0 0 24 24" width="12" height="12">
              <path
                d="M12 19V5M5 12l7-7 7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
