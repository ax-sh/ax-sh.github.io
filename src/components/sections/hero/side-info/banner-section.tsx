'use client';

import { useDataQuery } from '../../../../hooks/use-data-query.ts';
import { PlaceholderSkeleton } from './placeholder-skeleton.tsx';
import clsx from 'clsx';

interface BannerSectionProps {
  className?: string;
}
export function BannerSection({
  className = 'prose prose-xl prose-stone text-white prose-headings:text-green-500',
}: BannerSectionProps) {
  const { data, isPending, isError, error } = useDataQuery();

  if (isPending)
    return (
      <div className={className}>
        <h1>
          <PlaceholderSkeleton length="Axmin Shrestha | Portfolio" />
        </h1>
        <p>
          <PlaceholderSkeleton length="I Develop Creative Websites. Specialize In Aesthetics, Responsive Design, Simplicity, And Utility." />
        </p>
      </div>
    );
  if (isError) {
    return (
      <p className={clsx('text-rose-500')}>
        Error Fetching info: {error.message}
      </p>
    );
  }

  return (
    <div className={className}>
      <h1>{data?.title}</h1>
      <p>{data?.description}</p>
    </div>
  );
}
