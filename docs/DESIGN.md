# Design — Scrub Landing

## What this is

A neutral, reusable landing-page **starter template**, forked from a working production landing page and genericized. The standout feature — a scroll-driven frame-sequence canvas — is preserved verbatim; everything brand-specific was stripped and replaced with placeholder copy for a generic product ("Acme").

## Architecture

```
app/
  layout.tsx        fonts + metadata
  page.tsx          section order (the only place sections are wired)
  globals.css       design tokens incl. the Brand tokens block
components/landing/
  scroll-scrub-chapter.tsx   ← the reusable engine (unchanged)
  navigation / hero / about / showcase / agent-chapter / cta / faq / site-footer
components/ui/      shadcn/ui primitives
site.config.ts      single typed config: name, nav, cta, brand, social
scripts/
  video-to-frames.sh         MP4 → WebP frame sequence (ffmpeg)
  generate-demo-frames.py    Pillow generator for the bundled placeholder
public/frames/demo/          30 desktop + 30 mobile WebP frames + poster
```

**Page composition** (`app/page.tsx`): Navigation → HeroSection → AboutSection → ShowcaseSection → AgentChapter → CtaSection → FaqSection → SiteFooter.

## The engine

`ScrollScrubChapter` maps scroll position within a tall sticky wrapper to a frame index, decodes WebP frames to `ImageBitmap`s, and draws them cover-fit to a canvas with an rAF lerp for smoothness. It serves desktop/mobile frame sets responsively, falls back to the poster while frames stream in, and fully degrades to a static stacked layout under `prefers-reduced-motion`. The hero uses it with `intro`/`overlays`/`outro`; the AgentChapter uses it as a plain stepped overlay.

## Key decisions

- **Starter, not a product.** All source-project copy, data layer, and routes removed. Two knobs to make it yours: `site.config.ts` and the brand tokens.
- **Neutral indigo palette.** Brand accents are `--brand` / `--brand-2` / `--brand-3` (indigo-500/400/300), kept distinct from shadcn's neutral `--accent` surface token to avoid collision. Mirrored in `site.config.ts`.
- **Minimal sample frames.** A 30-frame Pillow-generated animated glow (≈370 KB total) ships so the template runs with zero downloads. Real footage goes through `video-to-frames.sh`.
- **Sections kept:** navigation, hero (scrub + rotating BlurWord headline), about (3-card Build/Ship/Iterate), showcase (4 feature cards w/ status badges), agent-chapter (4-step scrub), cta (gradient), faq (accordion), footer.
- **Dropped (brand-specific):** rankings, quest, beta-cta, models-marquee, step-stills-chapter, the `/games` `/quest` `/rankings` routes, and the `lib/api|types|sample-data` data layer + `rankings-table`.
- **Renamed:** `games-section` → `showcase-section` (`ShowcaseSection`); `<source>-footer` → `site-footer` (`SiteFooter`); `beta-cta-section` → `cta-section` (`CtaSection`).
