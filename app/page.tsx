import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { AboutSection } from "@/components/landing/about-section";
import { ShowcaseSection } from "@/components/landing/showcase-section";
import { AgentChapter } from "@/components/landing/agent-chapter";
import { CtaSection } from "@/components/landing/cta-section";
import { FaqSection } from "@/components/landing/faq-section";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ShowcaseSection />
      <AgentChapter />
      <CtaSection />
      <FaqSection />
      <SiteFooter />
    </main>
  );
}
