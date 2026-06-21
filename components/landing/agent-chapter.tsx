"use client";

import { ScrollScrubChapter } from "./scroll-scrub-chapter";
import { siteConfig } from "@/site.config";

export function AgentChapter() {
  return (
    <section id="agent">
      <ScrollScrubChapter
        name="demo"
        frameCount={30}
        posterUrl="/frames/demo/poster.webp"
        heightVh={420}
        overlays={[
          {
            from: 0,
            to: 0.3,
            eyebrow: "01 / step one",
            title: "Start here.",
            body: "Clone the template and run it locally. The dev server is live in seconds.",
          },
          {
            from: 0.3,
            to: 0.58,
            eyebrow: "02 / step two",
            title: "Make it yours.",
            body: "Edit site.config.ts, rewrite the section copy, and drop in your own frames.",
          },
          {
            from: 0.58,
            to: 0.82,
            eyebrow: "03 / step three",
            title: "Ship it.",
            body: "Push to GitHub, import into Vercel, and you have a deployed landing page.",
          },
          {
            from: 0.82,
            to: 1.01,
            eyebrow: "ready",
            title: "You're live.",
            cta: { label: siteConfig.cta.label, href: siteConfig.cta.href },
          },
        ]}
      />
    </section>
  );
}
