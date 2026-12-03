import preview from '../../../../.storybook/preview.tsx';

import HeroSection from './hero-section.tsx';
import clsx from 'clsx';
import { BannerSection } from './banner-section.tsx';

const meta = preview.meta({
  component: HeroSection,
});

export const PrimaryInAlert = meta.story({
  args: {
    children: 'HeroSection',
  },
  render: (args) => (
    <main className="min-h-screen w-full ove rflow-hidden">
      <HeroSection>
        <section
          className={clsx(
            'h-full w-full',
            'box-border p-4 md:p-4',
            'grid place-content-center prose',
          )}
        >
          <BannerSection />
          {/*<MainStacksSection />*/}
          {/*<ExternalLinksSection />*/}
          {/*<CTALinks />*/}
        </section>
      </HeroSection>
    </main>
  ),
});
