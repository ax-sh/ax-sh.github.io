import { delay, http, HttpResponse } from 'msw';
import { bypass } from 'msw/utils/bypass';
import preview from '../../../../.storybook/preview.tsx';
import { HeroSection } from './index.tsx';

const meta = preview.meta({
  title: 'Hero section',
  parameters: {
    layout: 'fullscreen',
  },
  component: HeroSection,
});

export const Default = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/data.json', async ({ request }) => {
        const response = await fetch(bypass(request));
        const realInfo = await response.json();
        return HttpResponse.json(realInfo);
      }),
    );
  },
});

export const Loading = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/data.json', async ({ request }) => {
        await delay('infinite');
        const response = await fetch(bypass(request));
        const realInfo = await response.json();
        return HttpResponse.json(realInfo);
      }),
    );
  },
});
export const Error = meta.story({
  parameters: { api: { fail: true } },
  beforeEach({ msw }) {
    msw.use(
      http.get('/data.json', async () => {
        return new HttpResponse(null, { status: 500 });
      }),
    );
  },
});
