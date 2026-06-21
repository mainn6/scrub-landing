"use client";

const loop = [
  {
    step: "01",
    title: "Build",
    body: "Start from this template, edit one config file, and drop in your own copy. Components are plain React — nothing exotic to learn.",
  },
  {
    step: "02",
    title: "Ship",
    body: "Deploy to Vercel with zero configuration. The scroll-scrub hero, sections, and FAQ all work out of the box.",
  },
  {
    step: "03",
    title: "Iterate",
    body: "Swap the frame sequence for your own footage, tune the overlay copy, and rebrand by editing the brand tokens. Then ship again.",
  },
];

export function AboutSection() {
  return (
    <section id="features" className="relative bg-background py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {loop.map((item) => (
            <div key={item.step} className="group bg-background">
              <div className="aspect-video w-full bg-gradient-to-br from-brand/30 via-brand-2/10 to-transparent" aria-hidden="true" />
              <div className="p-10">
                <span className="font-mono text-sm text-brand-2">{item.step}</span>
                <h3 className="mb-4 mt-3 text-2xl font-display text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
