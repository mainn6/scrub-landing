"use client";

import { useEffect, useRef, useState } from "react";

export interface ScrubOverlay {
  from: number; // progress 0..1
  to: number;
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href: string };
}

interface ScrollScrubChapterProps {
  name: string; // folder under /frames/
  frameCount: number;
  posterUrl: string;
  overlays: ScrubOverlay[];
  heightVh?: number;
  eager?: boolean;
  /** Full-screen layer (e.g. hero headline) that fades out as scrubbing begins. */
  intro?: React.ReactNode;
  /** Progress at which the intro is fully faded out (default 0.18). */
  introFadeEnd?: number;
  /** Progress at which the media starts shrinking into a right-side card. */
  shrinkStart?: number;
  /** Progress at which the shrink is complete; the rest of the chapter holds the
   *  settled layout so the outro copy stays readable (default 1). */
  shrinkEnd?: number;
  /** Layer (e.g. section copy) fading in on the left while the media shrinks. */
  outro?: React.ReactNode;
}

function frameUrl(name: string, mobile: boolean, i: number) {
  return `/frames/${name}/${mobile ? "mobile" : "desktop"}/${String(i).padStart(4, "0")}.webp`;
}

export function ScrollScrubChapter({
  name,
  frameCount,
  posterUrl,
  overlays,
  heightVh = 300,
  eager = false,
  intro,
  introFadeEnd = 0.18,
  shrinkStart,
  shrinkEnd = 1,
  outro,
}: ScrollScrubChapterProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(ImageBitmap | null)[]>([]);
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const drawnRef = useRef(-1);
  const loadStartedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Reduced motion: skip scrubbing entirely, show poster.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Preload frames when the chapter approaches the viewport.
  useEffect(() => {
    if (reducedMotion) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const startLoading = () => {
      if (loadStartedRef.current) return;
      loadStartedRef.current = true;
      const mobile = window.matchMedia("(max-width: 768px)").matches;
      framesRef.current = new Array(frameCount).fill(null);
      let loaded = 0;
      for (let i = 0; i < frameCount; i++) {
        fetch(frameUrl(name, mobile, i))
          .then((r) => {
            if (!r.ok) throw new Error(`frame ${i}: ${r.status}`);
            return r.blob();
          })
          .then((b) => createImageBitmap(b))
          .then((bmp) => {
            framesRef.current[i] = bmp;
            loaded++;
            // First frame ready -> we can start drawing; the rest stream in.
            if (i === 0 || loaded === frameCount) setReady(true);
          })
          .catch(() => {
            /* missing frame: nearest loaded neighbor is drawn instead */
          });
      }
    };

    if (eager) {
      startLoading();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startLoading();
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(wrapper);
    return () => io.disconnect();
  }, [name, frameCount, eager, reducedMotion]);

  // Scroll -> target frame, rAF lerp -> draw.
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      drawnRef.current = -1; // force redraw
    };
    resize();
    window.addEventListener("resize", resize);

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      targetRef.current = p * (frameCount - 1);
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const nearestFrame = (idx: number): ImageBitmap | null => {
      const frames = framesRef.current;
      if (frames[idx]) return frames[idx];
      for (let d = 1; d < frames.length; d++) {
        if (frames[idx - d]) return frames[idx - d];
        if (frames[idx + d]) return frames[idx + d];
      }
      return null;
    };

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const target = targetRef.current;
      currentRef.current += (target - currentRef.current) * 0.18;
      if (Math.abs(target - currentRef.current) < 0.01) currentRef.current = target;
      const idx = Math.round(currentRef.current);
      if (idx === drawnRef.current) return;
      const bmp = nearestFrame(idx);
      if (!bmp) return;
      // cover-fit draw
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / bmp.width, ch / bmp.height);
      const dw = bmp.width * scale;
      const dh = bmp.height * scale;
      ctx.drawImage(bmp, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      drawnRef.current = idx;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, [frameCount, reducedMotion]);

  if (reducedMotion) {
    return (
      <section className="relative bg-black">
        <img src={posterUrl} alt="" className="w-full object-cover" />
        <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-12 space-y-16">
          {intro}
          {overlays.map((o) => (
            <OverlayCopy key={o.title} overlay={o} visible />
          ))}
          {outro}
        </div>
      </section>
    );
  }

  // Shrink-to-card: 0 = fullscreen, 1 = settled into right-side card.
  const shrinkT =
    shrinkStart !== undefined
      ? Math.min(1, Math.max(0, (progress - shrinkStart) / (shrinkEnd - shrinkStart)))
      : 0;

  return (
    <div ref={wrapperRef} className="relative bg-black" style={{ height: `${heightVh}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Media layer (poster + canvas) — shrinks into a card when configured */}
        <div
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={
            shrinkT > 0
              ? isMobile
                ? {
                    // Mobile: settle into a bottom card below the copy.
                    transform: `scale(${1 - 0.25 * shrinkT})`,
                    transformOrigin: "center 85%",
                    borderRadius: `${shrinkT * 14}px`,
                  }
                : {
                    transform: `translateX(${-4 * shrinkT}vw) scale(${1 - 0.55 * shrinkT})`,
                    transformOrigin: "right center",
                    borderRadius: `${shrinkT * 14}px`,
                  }
              : undefined
          }
        >
          {/* Poster until first frame is decoded */}
          <img
            src={posterUrl}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              ready ? "opacity-0" : "opacity-100"
            }`}
          />
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
          {/* Readability gradient on the left where copy lives — fades during shrink */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent"
            style={{ opacity: 1 - shrinkT }}
          />
        </div>
        {/* Outro layer (section copy) — fades in on the left while media shrinks */}
        {outro && (
          <div
            className="absolute inset-0"
            style={{
              opacity: shrinkT,
              pointerEvents: shrinkT < 0.6 ? "none" : undefined,
              transform: `translateY(${(1 - shrinkT) * 24}px)`,
            }}
          >
            <div className="mx-auto flex h-full max-w-[1600px] items-start pt-24 md:items-center md:pt-0 px-6 lg:px-12">
              <div className="w-full max-w-xl lg:max-w-[40%]">{outro}</div>
            </div>
          </div>
        )}
        {/* Intro layer (hero headline) — fades out as scrubbing begins */}
        {intro && (
          <div
            className="absolute inset-0"
            style={{
              opacity: Math.max(0, 1 - progress / introFadeEnd),
              pointerEvents: progress > introFadeEnd ? "none" : undefined,
            }}
          >
            {intro}
          </div>
        )}
        {/* Overlay copy */}
        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-[1600px] items-center px-6 lg:px-12">
            <div className="relative h-[42vh] w-full max-w-xl lg:max-w-[36vw]">
              {overlays.map((o) => (
                <OverlayCopy
                  key={o.title}
                  overlay={o}
                  visible={progress >= o.from && progress < o.to}
                  absolute
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OverlayCopy({
  overlay,
  visible,
  absolute = false,
}: {
  overlay: ScrubOverlay;
  visible: boolean;
  absolute?: boolean;
}) {
  return (
    <div
      className={`${absolute ? "absolute inset-0" : ""} transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {overlay.eyebrow && (
        <span className="mb-3 block font-mono text-[clamp(0.8rem,0.95vw,1.1rem)] text-white/50">
          {overlay.eyebrow}
        </span>
      )}
      <h3 className="text-[clamp(1.9rem,3.6vw,4.5rem)] leading-tight font-display text-white">
        {overlay.title}
      </h3>
      {overlay.body && (
        <p className="mt-4 max-w-[38ch] text-[clamp(0.95rem,1.15vw,1.35rem)] text-white/60">
          {overlay.body}
        </p>
      )}
      {overlay.cta && (
        <a
          href={overlay.cta.href}
          className="mt-6 inline-block bg-white px-6 py-3 font-mono text-[clamp(0.85rem,0.95vw,1.1rem)] text-black transition-colors hover:bg-white/80"
        >
          {overlay.cta.label}
        </a>
      )}
    </div>
  );
}
