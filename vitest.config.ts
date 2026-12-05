/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';
import checker from 'vite-plugin-checker';

export default getViteConfig({
  plugins: [!process.env.VITEST && checker({ typescript: true })],
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 10_000, // default timeout for each test: 10 seconds
    // Vitest configuration options
  },
});
