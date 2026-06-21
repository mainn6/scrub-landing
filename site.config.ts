// site.config.ts — the obvious knobs for this template.
// Edit these to rebrand. Section body copy lives in the JSX of each component.

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  siteName: string;
  nav: NavLink[];
  cta: { label: string; href: string };
  brand: { accent: string; accent2: string; accent3: string };
  social: { github: string; docs: string; x: string };
}

export const siteConfig: SiteConfig = {
  siteName: "Acme",
  nav: [
    { label: "about", href: "/#about" },
    { label: "features", href: "/#features" },
    { label: "showcase", href: "/#showcase" },
    { label: "faq", href: "/#faq" },
  ],
  cta: { label: "Get started →", href: "/#features" },
  // Brand accents mirror the tokens in app/globals.css.
  // Change both here and there to fully rebrand.
  brand: {
    accent: "#6366f1", // indigo-500
    accent2: "#818cf8", // indigo-400
    accent3: "#a5b4fc", // indigo-300
  },
  social: {
    github: "https://github.com/your-org/your-repo",
    docs: "https://docs.example.com",
    x: "https://x.com/your_handle",
  },
};
