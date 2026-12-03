import { BannerSection } from './banner-section.tsx';
import { CTALinks } from './cta-links.tsx';
import { ExternalLinksSection } from './external-links-section.tsx';
import { HeroSectionContent } from './hero-section.tsx';

export function HeroSection() {
  return (
    <section className="min-h-screen overflow-hidden box-border">
      <HeroSectionContent>
        <BannerSection />
        {/* <MainStacksSection /> */}
        <ExternalLinksSection />
        <CTALinks />
      </HeroSectionContent>
    </section>
  );
}
