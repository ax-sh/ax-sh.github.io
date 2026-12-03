import type { ComponentProps, PropsWithChildren } from 'react';

import clsx from 'clsx';

export function ImageContain({ alt, ...props }: ComponentProps<'img'>) {
  return (
    <img
      style={{ objectFit: 'contain', objectPosition: 'bottom' }}
      alt={alt}
      // fill
      {...props}
    />
  );
}

export function HeroImage() {
  return (
    <>
      <ImageContain src="/hero-image.svg" alt="hero" className="z-10" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
      <ImageContain src="/hero-image.svg" alt="shadow" className="card-fader" />
    </>
  );
}

export default function HeroSection({ children }: PropsWithChildren) {
  return (
    <section
      className={clsx(
        'flex min-h-screen',
        'flex-col-reverse md:flex-row duration-150 max-w-screen overflow-hidden',
      )}
    >
      <div className={clsx('relative grow shrink-0 basis-1/2')}>
        <HeroImage />
      </div>
      <div
        className={clsx(
          'flex flex-col w-full self-stretch basis-1/2',
          'md:grow duration-150 relative z-20',
        )}
      >
        {children}
      </div>
    </section>
  );
}
