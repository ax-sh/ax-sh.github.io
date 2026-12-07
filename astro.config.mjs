import mdx from '@astrojs/mdx';

import partytown from '@astrojs/partytown';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { msw } from 'msw/vite';
import checker from 'vite-plugin-checker';
import Pages from 'vite-plugin-pages';

const BASE_ROUTE = '/';
// https://astro.build/config
export default defineConfig({
  site: 'https://ax-sh.github.io',
  integrations: [react(), partytown(), mdx()],
  vite: {
    // test: { globals: true },
    plugins: [
      checker({
        typescript: true,
        eslint: {
          lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
        },
      }),
      Pages({
        dirs: [
          {
            dir: 'src/pages',
            baseRoute: BASE_ROUTE,
          },
        ],
      }),
      tailwindcss(),
      msw(),
    ],
    resolve: {
      tsconfigPaths: true,
    },
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Josefin Sans',
      cssVariable: '--font-josefin',
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
    },
    {
      provider: fontProviders.google(),
      name: 'Lato',
      cssVariable: '--font-lato',
    },
  ],
});
