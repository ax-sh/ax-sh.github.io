import clsx from 'clsx';

import preview from '../../../../.storybook/preview.tsx';
import { BannerSection } from './banner-section.tsx';
import HeroSection from './hero-section.tsx';
import { ExternalLinksSection } from './external-links-section.tsx';
import { CTALinks } from './cta-links.tsx';

const meta = preview.meta({});

export const PrimaryInAlert = meta.story({
  args: {
    children: 'HeroSection',
  },
  render: (args) => (
    <main className="min-h-screen w-screen overflow-hidden">
      <HeroSection>
        <BannerSection />

        {/* <MainStacksSection /> */}
        <ExternalLinksSection />
        <CTALinks />
      </HeroSection>
    </main>
  ),
});
