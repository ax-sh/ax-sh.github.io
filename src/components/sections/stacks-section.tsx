import type { PropsWithChildren } from 'react';
import {
  _React,
  Aws,
  AwsAmplify,
  DockerIcon,
  GithubActions,
  Graphql,
  Hono,
  Msw,
  NextjsIcon,
  Playwright,
  PocketBase,
  Pwa,
  ReactQueryIcon,
  StorybookIcon,
  TailwindIcon,
  TypescriptIcon,
  Vitest,
} from '@dev.icons/react';
import { AstroIcon, DrizzleOrm, Prisma, ShadcnUi } from '@dev.icons/react/mono';

import clsx from 'clsx';
import React from 'react';
import { CssTooltip, DevIconWithToolTipChild } from '../ui/dev-icon.tsx';

export function StacksSection({
  children,
  label,
}: PropsWithChildren<{ readonly label: string }>) {
  return (
    <section
      data-before={label}
      className={clsx(
        'before:content-[attr(data-before)]',
        'flex items-center flex-wrap gap-2',
      )}
    >
      {/* eslint-disable-next-line react/no-children-map -- wraps each child in <li> by design */}
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;

        return (
          // @ts-expect-error fixme later the displayName is there but not typesafe
          <CssTooltip text={child.type.displayName?.replace(/icon/i, '')}>
            {/* eslint-disable-next-line react/no-clone-element -- wraps each child in <li> by design */}
            {React.cloneElement<any>(child, { size: 32 })}
          </CssTooltip>
        );
      })}
    </section>
  );
}

type StackWrapperProps<T extends { size: number }> = PropsWithChildren<
  Omit<Partial<T>, 'size' | 'children'>
>;

export function StackWrapper<T extends { size: number }>({
  children,
  ...extraProps
}: StackWrapperProps<T>) {
  return (
    <span className="bg-whi te flex gap-2 p-4">
      {/* eslint-disable-next-line react/no-children-map -- wraps each child in <li> by design */}
      {React.Children.map(children, (child) => {
        if (!React.isValidElement<T>(child)) return child;

        // NOTE `Omit<Partial<T>, …>` can't be reduced for unresolved T, so we
        // assert the shape we already know is correct.
        const injected = {
          ...extraProps,
          size: 32,
        } as Partial<T> & React.Attributes;

        return (
          <DevIconWithToolTipChild
            // @ts-expect-error fixme later the displayName is there but not typesafe
            title={child.type.displayName}
          >
            {/* eslint-disable-next-line react/no-clone-element -- wraps each child in <li> by design */}
            {React.cloneElement<T>(child, injected)}
          </DevIconWithToolTipChild>
        );
      })}
    </span>
  );
}

export function Stacks() {
  return (
    <article>
      <StacksSection label="Main Stack">
        <StackWrapper>
          <DrizzleOrm />

          <Hono />

          <Graphql />
          <DockerIcon />
          <GithubActions />

          <PocketBase />
          <AstroIcon />
          <Prisma />
          <Aws />
          <AwsAmplify />
        </StackWrapper>
      </StacksSection>
      <StacksSection label="Frontend Stack">
        <TypescriptIcon />
        <_React />
        <NextjsIcon />
        <ReactQueryIcon />
        <StorybookIcon />
        <Vitest />
        <Msw />
        <Playwright />
        <Pwa />
        <TailwindIcon />
        <ShadcnUi />
      </StacksSection>
    </article>
  );
}

export function StacksSectionContainer() {
  return (
    <section className="mx-auto container">
      <Stacks />
    </section>
  );
}
