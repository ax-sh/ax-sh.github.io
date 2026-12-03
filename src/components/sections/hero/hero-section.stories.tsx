import clsx from 'clsx';

import preview from '../../../../.storybook/preview.tsx';
import { BannerSection } from './banner-section.tsx';
import HeroSection from './hero-section.tsx';

const meta = preview.meta({
  // component: HeroSection,
});

export const PrimaryInAlert = meta.story({
  args: {
    children: 'HeroSection',
  },
  render: (args) => (
    <main className="min-h-screen w-screen overflow-hidden">
      <HeroSection>
        <BannerSection />

        {/* <MainStacksSection /> */}
        {/* <ExternalLinksSection /> */}
        {/* <CTALinks /> */}
      </HeroSection>
      {/* <section */}
      {/*  className={ */}
      {/*    'HeroSection flex min-h-screen flex-col-reverse md:flex-row duration-150 max-w-screen overflow-hidden' */}
      {/*  } */}
      {/* > */}
      {/*  <div className={'relative grow shrink-0 basis-1/2'}> */}
      {/*    <HeroImage /> */}
      {/*  </div> */}
      {/*  <div */}
      {/*    className={ */}
      {/*      'flex flex-col w-full self-stretch basis-1/2 md:grow duration-150 relative z-20' */}
      {/*    } */}
      {/*  ></div> */}
      {/* </section> */}
      {/* <HeroSection> */}
      {/*  <section */}
      {/*    className={clsx( */}
      {/*      'h-full w-full', */}
      {/*      'box-border p-4 md:p-4', */}
      {/*      'grid place-content-center prose', */}
      {/*    )} */}
      {/*  > */}
      {/*    <BannerSection /> */}
      {/*    /!*<MainStacksSection />*!/ */}
      {/*    /!*<ExternalLinksSection />*!/ */}
      {/*    /!*<CTALinks />*!/ */}
      {/*  </section> */}
      {/* </HeroSection> */}
      {/* hello */}
    </main>
  ),
});
