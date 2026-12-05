import type { ComponentProps, CSSProperties, PropsWithChildren } from 'react';
import type { SimpleIcon } from 'simple-icons';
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
