import { AppErrorBoundary } from '../../../app/app-error-boundary.tsx';
import { HeroSectionContent } from './hero-section.tsx';

import { BannerSection } from './side-info/banner-section.tsx';
import { ExternalLinksSection } from './side-info/external-links-section.tsx';
import { MainStacksSection } from './side-info/main-stacks-section.tsx';
import { CTALinks } from './side-info/past-projects-link.tsx';

export function HeroSection() {
  return (
    <HeroSectionContent>
      <AppErrorBoundary>
        <BannerSection />
      </AppErrorBoundary>
      <MainStacksSection />
      <ExternalLinksSection />
      <CTALinks />
    </HeroSectionContent>
  );
}
