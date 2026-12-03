import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  entry: ['src/index.ts', 'scripts/{build,create}.js'],
  project: ['src/**/*.ts', 'scripts/**/*.js'],
  storybook: true,
  'react-router': true,
  tailwind: true,
  astro: true,
  // ignoreDependencies: [
  //   "git-cliff",
  //   "@faker-js/faker",
  //   "husky",
  //   "is-ci",
  //   "tsx",
  //   "oxlint",
  //   "@tanstack/react-query-devtool"
  // ],
  ignoreBinaries: ['gh', 'jq', 'nr', 'act'],
};

export default config;
