"use client";

import { siteConfig } from "@/site.config";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-black">
      {/* Gradient background — swap for a poster image if you have one. */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand/40 via-brand-2/10 to-black"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
      <div className="relative mx-auto flex min-h-[70vh] max-w-[1600px] flex-col items-start justify-center px-6 py-28 lg:px-12">
        <h2 className="mb-6 max-w-3xl text-[clamp(2.6rem,5vw,6rem)] font-display leading-tight text-white">
          Ready to start?
        </h2>
        <p className="mb-10 max-w-[40ch] font-mono text-[clamp(1rem,1.2vw,1.4rem)] text-white/70">
          Clone the template, edit one config file, and ship your landing page today.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={siteConfig.cta.href}
            className="bg-white px-8 py-4 font-mono text-sm text-black transition-colors hover:bg-white/85"
          >
            {siteConfig.cta.label}
          </a>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            className="border border-white/30 px-8 py-4 font-mono text-sm text-white transition-colors hover:bg-white/10"
          >
            View on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
