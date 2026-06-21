"use client";

import { siteConfig } from "@/site.config";

const links = [
  { label: "github ↗", href: siteConfig.social.github },
  { label: "docs ↗", href: siteConfig.social.docs },
  { label: "x ↗", href: siteConfig.social.x },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-6 w-6 rounded-md bg-brand" />
          <span className="text-xl font-display text-foreground">
            {siteConfig.siteName}
          </span>
        </div>
        <div className="flex gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
        <p className="max-w-sm font-mono text-[11px] leading-relaxed text-muted-foreground/60">
          Built with the cinematic scroll-scrub starter. Replace this line with your own
          legal and copyright notice.
        </p>
      </div>
    </footer>
  );
}
