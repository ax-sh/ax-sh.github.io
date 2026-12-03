// import { defineMain } from '@storybook-astro/framework/node';
import { defineMain } from '@storybook/react-vite/node';
import tailwindcss from '@tailwindcss/vite';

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
  async viteFinal(config, { configType }) {
    return {
      ...config,
      // Serves the Service Worker the preview's runtime registers. Appended,
      // never assigned: replacing `plugins` would drop UnoCSS too.
      plugins: [...(config.plugins ?? []), tailwindcss()],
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
