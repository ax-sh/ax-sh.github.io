import type { ComponentProps, CSSProperties, PropsWithChildren } from 'react';
import type { SimpleIcon } from 'simple-icons';
import { clsx } from 'clsx';
import React from 'react';
import SVG from 'react-inlinesvg';
import { Tooltip } from 'react-tooltip';

interface DevIconProps {
  readonly icon: SimpleIcon;
  readonly size: number;
}
export function DevIcon({ icon, size }: DevIconProps) {
  return (
    <SVG
      src={icon.svg}
      fill={`#${icon.hex}`}
      height="auto"
      width={size}
      title={icon.title}
    />
  );
}

type DevIconWithToolTipProps = ComponentProps<typeof DevIcon> & {
  readonly tooltipStyle?: CSSProperties;
};

export function DevIconWithToolTip({
  tooltipStyle,
  ...props
}: DevIconWithToolTipProps) {
  const icon = props.icon;
  const id = icon.slug;
  return (
    <>
      <span className="cursor-pointer" data-tooltip-id={id}>
        {React.isValidElement(props.icon) ? props.icon : <DevIcon {...props} />}
      </span>
      <Tooltip style={tooltipStyle} id={id}>
        {icon.title}
      </Tooltip>
    </>
  );
}

export function DevIconWithToolTipChild({
  tooltipStyle,
  children,
  title,
}: PropsWithChildren<{
  readonly tooltipStyle?: CSSProperties;
  title: string;
}>) {
  const id = title;
  return (
    <>
      <span className="cursor-pointer " data-tooltip-id={id}>
        {children}
      </span>
      <Tooltip
        style={tooltipStyle}
        id={id}
        className="bg-green-400! text-black! opacity-100"
      >
        {title}
      </Tooltip>
    </>
  );
}

// full class names, so Tailwind can detect them
const positions = {
  top: 'after:bottom-full after:mb-1',
  bottom: 'after:top-full after:mt-1',
};
export type TooltipPosition = keyof typeof positions;

export function CssTooltip({
  text,
  children,
  position = 'top',
}: PropsWithChildren<{ text?: string; position?: TooltipPosition }>) {
  if (!text) return children; // avoids an empty tooltip box

  return (
    <span
      data-tooltip={text}
      className={clsx(
        'relative inline-flex',
        'after:content-[attr(data-tooltip)] after:pointer-events-none',
        'after:absolute after:left-1/2 after:-translate-x-1/2',
        positions[position],
        'after:whitespace-nowrap after:rounded after:bg-gray-900 after:px-2 after:py-1 after:text-xs after:text-white',
        'after:invisible after:opacity-0 after:transition-[opacity,visibility]',
        'hover:after:visible hover:after:opacity-100',
        'focus-within:after:visible focus-within:after:opacity-100',
      )}
    >
      {children}
    </span>
  );
}
