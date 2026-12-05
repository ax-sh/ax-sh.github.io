'use client';

import type { PersonalIconType } from '../../../../consts.ts';

import React from 'react';
import Obfuscate from 'react-obfuscate';
import { data } from '../../../../consts.ts';
import LinkedinIcon from '../../../../assets/icons/LinkedinIcon.tsx';
import CodesandboxIcon from '../../../../assets/icons/CodesandboxIcon.tsx';
import GithubIcon from '../../../../assets/icons/GithubIcon.tsx';
import DevDotToIcon from '../../../../assets/icons/DevDotToIcon.tsx';
import EmailIcon from '../../../../assets/icons/EmailIcon.tsx';
import TwitterIcon from '../../../../assets/icons/TwitterIcon.tsx';
import { DevIconWithToolTipChild } from '../../../dev-icon.tsx';
import { Tooltip } from 'react-tooltip';
//
// // temp hotfix for warning on console because of
//
// const { error } = console;
//
// console.error = (...args: unknown[]) => {
//   if (/defaultProps/.test(args[0] as string)) return;
//   error(...args);
// };

export function GetIcon({ name }: { name: PersonalIconType | string }) {
  const [hovered, setHovered] = React.useState(false);
  const props = {
    onMouseOver: () => setHovered(true),
    onMouseOut: () => setHovered(false),
    color: hovered ? 'gray' : 'white',
  };

  switch (name) {
    case 'LinkedIn':
      return <LinkedinIcon {...props} />;
    case 'CodeSandbox':
      return <CodesandboxIcon {...props} />;
    case 'Twitter':
      return <TwitterIcon {...props} />;
    case 'Github':
      return <GithubIcon {...props} />;
    case 'Email':
      return <EmailIcon title="Email" {...props} />;
    case 'Dev':
      return <DevDotToIcon {...props} />;
    default:
      return <h6>{name}</h6>;
  }
}

export function ExternalLinksSection() {
  return (
    <nav className="links">
      <ul className="flex w-60 justify-between pointer-events-auto list-none">
        {Object.entries(data.links).map(([label, value]) => (
          <li key={label}>
            <Obfuscate target="_blank" href={value}>
              <DevIconWithToolTipChild
                title={label}
                // tooltipStyle={{ background: 'white' }}
              >
                <GetIcon name={label} />
              </DevIconWithToolTipChild>
            </Obfuscate>
          </li>
        ))}
      </ul>
    </nav>
  );
}
