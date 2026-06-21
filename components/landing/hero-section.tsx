"use client";

import { useEffect, useState, useRef } from "react";
import { ScrollScrubChapter } from "./scroll-scrub-chapter";
import { siteConfig } from "@/site.config";

const words = ["builders", "teams", "creators", "you"];

function BlurWord({ word, trigger }: { word: string; trigger: number }) {
  const letters = word.split("");
  const STAGGER = 45;      // ms between each letter
  const DURATION = 500;    // blur+opacity fade duration per letter
  const GRADIENT_HOLD = STAGGER * letters.length + DURATION + 200;

  const [letterStates, setLetterStates] = useState<{ opacity: number; blur: number }[]>(
    letters.map(() => ({ opacity: 0, blur: 20 }))
  );
  const [showGradient, setShowGradient] = useState(true);
  const framesRef = useRef<number[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    // reset
    framesRef.current.forEach(cancelAnimationFrame);
    timersRef.current.forEach(clearTimeout);
    framesRef.current = [];
    timersRef.current = [];

    setLetterStates(letters.map(() => ({ opacity: 0, blur: 20 })));
    setShowGradient(true);

    // stagger each letter
    letters.forEach((_, i) => {
      const t = setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setLetterStates(prev => {
            const next = [...prev];
            next[i] = { opacity: eased, blur: 20 * (1 - eased) };
            return next;
          });
          if (progress < 1) {
            const id = requestAnimationFrame(tick);
            framesRef.current.push(id);
          }
        };
        const id = requestAnimationFrame(tick);
        framesRef.current.push(id);
      }, i * STAGGER);
      timersRef.current.push(t);
    });

    // remove gradient once all letters are settled
    const gt = setTimeout(() => setShowGradient(false), GRADIENT_HOLD);
    timersRef.current.push(gt);

    return () => {
      framesRef.current.forEach(cancelAnimationFrame);
      timersRef.current.forEach(clearTimeout);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  // gradient colours cycling across letter positions (brand indigo ramp)
  const gradientColors = ["#a5b4fc", "#818cf8", "#6366f1", "#818cf8", "#a5b4fc"];

  return (
    <>
      {letters.map((char, i) => {
        const colorIndex = (i / Math.max(letters.length - 1, 1)) * (gradientColors.length - 1);
        const lower = Math.floor(colorIndex);
        const upper = Math.min(lower + 1, gradientColors.length - 1);
        const t = colorIndex - lower;

        // lerp hex colours
        const hex2rgb = (hex: string) => {
          const r = parseInt(hex.slice(1, 3), 16);
          const g = parseInt(hex.slice(3, 5), 16);
          const b = parseInt(hex.slice(5, 7), 16);
          return [r, g, b];
        };
        const [r1, g1, b1] = hex2rgb(gradientColors[lower]);
        const [r2, g2, b2] = hex2rgb(gradientColors[upper]);
        const r = Math.round(r1 + (r2 - r1) * t);
        const g = Math.round(g1 + (g2 - g1) * t);
        const b = Math.round(b1 + (b2 - b1) * t);

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: letterStates[i]?.opacity ?? 0,
              filter: `blur(${letterStates[i]?.blur ?? 20}px)`,
              color: showGradient ? `rgb(${r},${g},${b})` : "white",
              transition: "color 0.4s ease",
            }}
          >
            {char === " " ? " " : char}
          </span>
        );
      })}
    </>
  );
}

function HeroIntro() {
  const [isVisible, setIsVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex h-full flex-col justify-center">
      <div className="mx-auto w-full max-w-[1600px] px-6 lg:px-12">
        <div className="lg:max-w-[55%]">
          {/* Eyebrow */}
          <div
            className={`mb-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-white/60">
              <span className="w-8 h-px bg-white/30" />
              a cinematic scroll-scrub starter
            </span>
          </div>

          {/* Main headline */}
          <div className="mb-12">
            <h1
              className={`text-left text-[clamp(2rem,6vw,7rem)] font-display leading-[0.92] tracking-tight text-white transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="block whitespace-nowrap">The platform for</span>
              <span className="block whitespace-nowrap">
                <span className="relative inline-block">
                  <BlurWord word={words[wordIndex]} trigger={wordIndex} />
                </span>
              </span>
            </h1>
          </div>

          {/* Subcopy + CTAs */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="mb-8 max-w-[40ch] font-mono text-[clamp(1rem,1.15vw,1.35rem)] text-white/70">
              Ship a beautiful, scroll-driven landing page in minutes. Bring your own story.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={siteConfig.cta.href}
                className="bg-white px-8 py-4 font-mono text-[clamp(0.85rem,0.95vw,1.1rem)] text-black transition-colors hover:bg-white/85"
              >
                {siteConfig.cta.label}
              </a>
              <a
                href={siteConfig.social.docs}
                target="_blank"
                rel="noreferrer"
                className="border border-white/30 px-8 py-4 font-mono text-[clamp(0.85rem,0.95vw,1.1rem)] text-white transition-colors hover:bg-white/10"
              >
                Read the docs ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats + scroll hint */}
      <div
        className={`absolute bottom-12 left-0 right-0 px-6 lg:px-12 transition-all duration-700 delay-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-end justify-between">
          <div className="flex items-start gap-10 lg:gap-20">
            {[
              { value: "60fps", label: "scroll-scrub canvas" },
              { value: "1", label: "config to rebrand" },
              { value: "∞", label: "stories to tell" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-2">
                <span className="text-[clamp(1.6rem,2.4vw,3rem)] font-display text-white">{stat.value}</span>
                <span className="text-[clamp(0.7rem,0.85vw,1rem)] text-white/50 leading-tight">{stat.label}</span>
              </div>
            ))}
          </div>
          <span className="hidden animate-bounce font-mono text-xs text-white/40 md:block">
            scroll ↓
          </span>
        </div>
      </div>
    </div>
  );
}

function AboutCopy() {
  return (
    <div>
      <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-white/50">
        <span className="h-px w-8 bg-white/30" />
        about
      </span>
      <h2 className="mb-6 text-[clamp(2.2rem,4vw,4.8rem)] font-display leading-tight text-white">
        Tell your story
      </h2>
      <p className="max-w-[44ch] text-[clamp(1rem,1.2vw,1.4rem)] text-white/60">
        This is a starter template. The hero you just scrolled through is a frame-sequence
        canvas — swap the frames for your own product footage and the whole experience
        becomes yours.
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="bg-black">
      {/* Cinematic scroll-scrub hero: the frame sequence scrubs as you scroll,
          then settles into the "about" copy. Swap /frames/demo for your own. */}
      <ScrollScrubChapter
        name="demo"
        frameCount={30}
        posterUrl="/frames/demo/poster.webp"
        heightVh={600}
        eager
        intro={<HeroIntro />}
        introFadeEnd={0.1}
        shrinkStart={0.78}
        shrinkEnd={0.9}
        outro={<AboutCopy />}
        overlays={[
          {
            from: 0.16,
            to: 0.34,
            eyebrow: "scroll to scrub",
            title: "Every frame is yours.",
            body: "The canvas advances one frame at a time, locked to your scroll position.",
          },
          {
            from: 0.4,
            to: 0.58,
            eyebrow: "drop in footage",
            title: "Bring your own film.",
            body: "Run one ffmpeg script to turn an MP4 into the WebP frame sequence this hero plays.",
          },
        ]}
      />
    </section>
  );
}
