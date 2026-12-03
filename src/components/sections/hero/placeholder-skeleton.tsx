'use client';

import { useMemo } from 'react';

// WARNING: This is not a drop in replacement solution, and
// it might not work for some edge cases. fixme Test and improve code later!
function pad(str: string, pad: number, custom = '_') {
  const prePad = Math.floor((pad - str.length) / 2) + str.length;
  return str.padStart(prePad, custom).padEnd(pad, custom);
}

export function PlaceholderSkeleton({ length }: { length: string | number }) {
  const placeholder = useMemo(
    () => pad('', typeof length === 'string' ? length.length : length),
    [length],
  );
  return (
    <span className="pointer-events-none text-transparent bg-gray-200 animate-pulse rounded break-all m-2">
      {placeholder}
    </span>
  );
}
