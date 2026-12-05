import type { ImgHTMLAttributes, PropsWithChildren } from 'react';
import clsx from 'clsx';

type ImageContainProps = ImgHTMLAttributes<HTMLImageElement>;
// & { src: string };

export function ImageContain({ alt, className, ...props }: ImageContainProps) {
  return (
    <img
      alt={alt}
      className={clsx(
        'absolute inset-0 w-full h-full object-contain object-bottom',
        className,
      )}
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

function HeroImageContainer({ children }: PropsWithChildren) {
  return (
    <section
      className={clsx(
        'HeroSection min-h-screen',
        'flex flex-col-reverse md:flex-row duration-150 box-border overflow-hidden',
      )}
    >
      <div className={clsx('relative grow shrink-0 basis-1/2')}>
        <HeroImage />
      </div>
      <div
        className={clsx(
          'flex flex-col w-full self-stretch basis-1/2',
          'md:grow duration-150 relative z-20 box-border',
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function HeroSectionContent({ children }: PropsWithChildren) {
  return (
    <section className="min-h-screen overflow-hidden box-border">
      <HeroImageContainer>
        <article
          className={clsx(
            'h-full w-full',
            'box-border p-4 md:p-4',
            'grid place-content-center prose',
          )}
        >
          {children}
        </article>
      </HeroImageContainer>
    </section>
  );
}
