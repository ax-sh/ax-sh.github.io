import { HeroSectionContent } from './hero-section.tsx';
import { BannerSection } from './banner-section.tsx';
import { ExternalLinksSection } from './external-links-section.tsx';
import { CTALinks } from './cta-links.tsx';

export function HeroSection() {
  return (
    <HeroSectionContent>
      <BannerSection />
      {/* <MainStacksSection /> */}
      <ExternalLinksSection />
      <CTALinks />
    </HeroSectionContent>
  );
}
