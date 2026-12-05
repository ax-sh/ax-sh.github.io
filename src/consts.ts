// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'AX-SH';
export const SITE_DESCRIPTION = 'Welcome to my website!';

export const IS_DEV_MODE = import.meta.env.MODE === 'development';

export const SOCIAL_LINKS = {
  Github: 'https://github.com/ax-sh',
  LinkedIn: 'https://www.linkedin.com/in/axmin/',
  CodeSandbox: 'https://codesandbox.io/u/ax-sh',
  Dev: 'https://dev.to/axsh/',
  Email: 'mailto:axmin.shrestha@pm.me',
  // Website: 'https://ax-sh.github.io/portfolio/',
  // CV: "",
};

export const data = {
  links: SOCIAL_LINKS,
} as const;
// export type PersonalIconType = keyof (typeof data)['links'];
export type PersonalIconType = keyof (typeof data)['links'];
