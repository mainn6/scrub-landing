"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is this template?",
    a: "A reusable Next.js landing-page starter built around a cinematic scroll-scrub hero. Fork it, replace the copy and frames, and ship.",
  },
  {
    q: "How does the scroll-scrub work?",
    a: "A sequence of WebP frames is decoded to ImageBitmaps and drawn to a canvas. Your scroll position maps to a frame index, so scrolling scrubs through the footage like a video timeline.",
  },
  {
    q: "How do I use my own footage?",
    a: "Run scripts/video-to-frames.sh on an MP4 to produce desktop and mobile WebP frame sequences, then point a ScrollScrubChapter at the new folder name and frame count.",
  },
  {
    q: "How do I rebrand it?",
    a: "Edit site.config.ts for the name, nav, CTA, and social links, and edit the brand tokens in app/globals.css to change the accent colors. That is the whole rebrand.",
  },
  {
    q: "Where do I deploy?",
    a: "Anywhere that runs Next.js. Vercel is the easiest path: push to GitHub, import the repo, and deploy with zero configuration.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="relative bg-background py-28 lg:py-40">
      <div className="mx-auto max-w-[900px] px-6 lg:px-12">
        <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          faq
        </span>
        <h2 className="mb-16 text-[clamp(2.2rem,4vw,4.8rem)] font-display leading-tight text-foreground">
          Questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-mono text-base text-foreground">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
