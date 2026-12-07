// import { defineMain } from '@storybook-astro/framework/node';
import { defineMain } from '@storybook/react-vite/node';
import tailwindcss from '@tailwindcss/vite';
import appRootPath from 'app-root-path';
import { msw } from 'msw/vite';
import checker from 'vite-plugin-checker';

export default defineMain({
  staticDirs: [
    appRootPath.resolve('public'),
    // '../static'
  ],
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    'msw-storybook-addon',
  ],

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
  async viteFinal(config) {
    return {
      ...config,
      // Serves the Service Worker the preview's runtime registers. Appended,
      // never assigned: replacing `plugins` would drop UnoCSS too.
      plugins: [
        ...(config.plugins ?? []),
        tailwindcss(),
        msw(),
        checker({
          typescript: true,
          eslint: {
            lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
          },
        }),
      ],
    };
    // const { mergeConfig } = await import('vite');
    //
    //
    // if (configType === 'DEVELOPMENT') {
    //   // Your development configuration goes here
    // }
    // if (configType === 'PRODUCTION') {
    //   // Your production configuration goes here.
    // }
    // return mergeConfig(config, {
    //   // Your environment configuration here
    // });
  },
});
