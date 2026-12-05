import type { ImgHTMLAttributes, PropsWithChildren } from 'react';
import clsx from 'clsx';
import { Children, cloneElement, isValidElement } from 'react';

type ImgProps = ImgHTMLAttributes<HTMLImageElement>;

export function RobustMarqueeContainer<T extends ImgProps = ImgProps>({
  children,
  itemProps,
}: PropsWithChildren<{ itemProps?: Partial<T> }>) {
  return (
    <ul
      className={clsx(
        'list-none m-0 p-0 [&_li]:m-0 [&_li]:p-0',
        'flex',
        '[&_img]:max-w-none [&_img]:w-8 [&_img]:mx-1 animate-infinite-scroll',
      )}
    >
      {/* eslint-disable-next-line react/no-children-map -- wraps each child in <li> by design */}
      {Children.map(children, (child, i) => (
        <li key={`marquee-item-${i.toString()}`}>
          {isValidElement<T>(child)
            ? // eslint-disable-next-line react/no-clone-element -- injects shared props
              cloneElement(child, itemProps)
            : child}
        </li>
      ))}
    </ul>
  );
}
