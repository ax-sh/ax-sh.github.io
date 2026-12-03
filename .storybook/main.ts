// import { defineMain } from '@storybook-astro/framework/node';
import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  // framework: {
  //   name: '@storybook-astro/framework',
  //   options: {},
  // },
  framework: {
    name: '@storybook/react-vite',
    // name: getAbsolutePath("@storybook/react-vite"),
    options: {},
  },
  core: {
    disableTelemetry: true,
    enableCrashReports: false,
  },
});
