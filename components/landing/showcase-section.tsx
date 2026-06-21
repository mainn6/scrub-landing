"use client";

const features = [
  {
    name: "Scroll-scrub hero",
    tag: "canvas · frame sequence",
    status: "ready",
    body: "A cinematic frame-by-frame canvas locked to scroll position. Decodes WebP frames to ImageBitmaps and draws them cover-fit.",
  },
  {
    name: "Reduced-motion safe",
    tag: "accessibility",
    status: "ready",
    body: "Respects prefers-reduced-motion: the scrubbing is skipped and the poster plus all overlay copy render as a normal stacked section.",
  },
  {
    name: "One-file rebrand",
    tag: "site.config.ts",
    status: "ready",
    body: "Name, nav, CTA, and brand accents live in a single typed config. Change them once and the whole site follows.",
  },
  {
    name: "ffmpeg pipeline",
    tag: "scripts/video-to-frames.sh",
    status: "beta",
    body: "Turn any MP4 into desktop and mobile WebP frame sequences with one command, then point the chapter at the new folder.",
  },
];

export function ShowcaseSection() {
  return (
    <section id="showcase" className="relative bg-background py-28 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          showcase
        </span>
        <h2 className="mb-6 max-w-3xl text-[clamp(2.2rem,4vw,4.8rem)] font-display leading-tight text-foreground">
          What's in the box.
        </h2>
        <p className="mb-20 max-w-2xl text-[clamp(1rem,1.2vw,1.4rem)] text-muted-foreground">
          Everything here is production-tested and yours to customize. Replace the copy,
          keep the engine.
        </p>

        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.name} className="group relative block overflow-hidden bg-background">
              <div className="absolute inset-0 bg-gradient-to-br from-brand/20 via-transparent to-brand-3/10 opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="relative flex min-h-[340px] flex-col justify-end p-10 lg:min-h-[420px]">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs text-foreground/60">
                    {feature.tag}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm ${
                      feature.status === "ready"
                        ? "border-green-400/40 text-green-400"
                        : "border-yellow-400/40 text-yellow-400"
                    }`}
                  >
                    {feature.status}
                  </span>
                </div>
                <h3 className="mb-4 text-3xl font-display text-foreground lg:text-4xl">{feature.name}</h3>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
