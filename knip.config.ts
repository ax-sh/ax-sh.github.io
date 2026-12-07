import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  $schema: 'https://unpkg.com/knip@6/schema.json',
  // entry: ['src/index.ts', 'scripts/{build,create}.js'],
  project: ['src/**/*.{ts,tsx,astro,mdx,css}', 'tools/**/*.{ts,tsx}'],
  storybook: {
    config: [
      '.{storybook,rnstorybook}/main.{js,jsx,ts,tsx,mjs,mts,cjs,cts}',

      '.{storybook,rnstorybook}/test-runner.{js,ts,mts}',
    ],
    entry: [
      '.{storybook,rnstorybook}/{manager,preview}.{js,jsx,ts,tsx,mjs,mts,cjs,cts}',
      '.{storybook,rnstorybook}/{index,vitest.setup}.{js,jsx,ts,tsx}',
      '.{storybook,rnstorybook}/mocks.{js,jsx,ts,tsx,mjs,mts,cjs,cts}',
      '.{storybook,rnstorybook}/decorators.{js,jsx,ts,tsx,mjs,mts,cjs,cts}',
      '**/*.@(mdx|stories.@(mdx|js|jsx|mjs|ts|tsx))',
    ],
    project: ['.{storybook,rnstorybook}/**/*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}'],
  },
  'react-router': {
    config: [
      'react-router.config.{js,jsx,ts,tsx,mjs,mts}',
      'vite.config.{js,mjs,ts,cjs,mts,cts}',
    ],
    entry: ['src/{app,components}/**/*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}'],
  },
  tailwind: true,
  msw: true,
  astro: {
    config: ['astro.config.{js,cjs,mjs,ts,mts}'],
    entry: [
      'src/content/config.{js,mjs,mts,ts}',
      'src/content.config.{js,mjs,mts,ts}',
      'src/pages/**/*.{astro,mdx,js,ts}',
      '!src/pages/**/_*',
      '!src/pages/**/_*/**',
      'src/content/**/*.mdx',
      'src/middleware.{js,ts}',
      'src/middleware/index.{js,ts}',
      'src/actions/index.{js,ts}',
      'src/live.config.{js,mjs,mts,ts}',
    ],
  },
  ignoreExportsUsedInFile: true,
  ignoreFiles: [
    // 'src/index.ts',
    'tools/**/*.{js,mjs,mts,ts}',
  ],
  ignoreDependencies: [
    // 'git-cliff',
    'katex',
    // '@faker-js/faker',
    'execa',
    // '@faker-js/faker',
    // 'tailwindcss',
    // 'clsx',
    // 'astrojs/ts-plugin',
    '@storybook/*',
    '@testing-library/react',
    // '@storybook-astro/framework',
    // '@tailwindcss/*',
    // 'husky',
    // 'tailwind-merge',
    'tailwindcss-radix',
    'tinypool',
    //   "is-ci",
    //   "tsx",
    '@astrojs/ts-plugin',
    //   "oxlint",
    '@tanstack/react-query-devtools',
    // '@tanstack/react-query-devtool',
  ],
  ignoreBinaries: [
    // 'gh', 'jq',
    'nr',
    'act',
  ],
};

export default config;
