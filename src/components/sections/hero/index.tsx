import { AppErrorBoundary } from '../../../app/app-error-boundary.tsx';
import { BannerSection } from './banner-section.tsx';
import { CTALinks } from './cta-links.tsx';
import { ExternalLinksSection } from './external-links-section.tsx';
import { HeroSectionContent } from './hero-section.tsx';

export function HeroSection() {
  return (
    <section className="min-h-screen overflow-hidden box-border">
      <HeroSectionContent>
        <AppErrorBoundary>
          <BannerSection />
        </AppErrorBoundary>
        {/* <MainStacksSection /> */}
        <ExternalLinksSection />
        <CTALinks />
      </HeroSectionContent>
    </section>
  );
}
