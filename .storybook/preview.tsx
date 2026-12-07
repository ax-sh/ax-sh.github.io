import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
// import { definePreview } from '@storybook-astro/framework';
import { definePreview } from '@storybook/react-vite';
import { delay, http, HttpResponse } from 'msw';
import addonMsw from 'msw-storybook-addon';
import { setupWorker } from 'msw/browser';
import { withQueryClient } from './decorators.tsx';

import '../src/styles/global.css';

export default definePreview({
  addons: [
    addonA11y(),
    addonDocs(),
    addonMsw(async () => {
      // StorybookDefault.handlers
      const worker = setupWorker();
      await worker.start({ onUnhandledFrame: 'error' });
      return worker;
    }),
  ],

  beforeEach({ msw, parameters }) {
    const { role, fail, wait } = parameters.api;
    console.debug('Root beforeEach', role, fail, wait);
    // msw.use(...handlers);
    msw.use(
      http.get('/api/user', async () => {
        await delay(wait);
        if (fail) return new HttpResponse(null, { status: 500 });
        return HttpResponse.json({ role });
      }),
    );
  },

  parameters: {
    api: { role: 'guest', fail: false, wait: 0 }, // defaults
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  decorators: [
    // A fresh QueryClient per story. Stories of presentational components do not
    // need one, but a component that fetches would otherwise inherit whatever
    // the previous story cached.
    (Story) => withQueryClient(Story),
    // withViewport({ className: 'bg-green/2' }),
  ],
});
