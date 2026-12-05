import { http, HttpResponse, delay } from 'msw';
import { bypass } from 'msw/utils/bypass';

/**
 * The userscript app's real endpoints, stubbed here so a component copied out
 * of the app can be developed without the app around it. Exported but unused by
 * default; import it from a story when that day comes.
 */
export const profileHandlers = [
  http.get('/data.json', async ({ params, request }) => {
    // const proxyUrl = new URL(request.url);
    //
    // // Modify the original URL to point to a different server.
    // proxyUrl.hostname = 'api.example.com';
    //
    // // Construct a proxy request.
    // const proxyRequest = new Request(proxyUrl, {
    //   headers: {
    //     'content-type': request.headers.get('content-type'),
    //     'x-proxy-header': 'abc-123',
    //   },

    // });
    // const originalResponse = await fetch(bypass(proxyRequest));
    await delay('infinite');
    const response = await fetch(bypass(request));
    const realInfo = await response.json();
    return HttpResponse.json(realInfo);
  }),
  http.get('https://api.example.test/users/:login', async ({ params }) => {
    await delay(400);
    return HttpResponse.json({
      login: String(params.login),
      name: 'Mona Lisa',
      followers: 8123,
    });
  }),
];

/**
 * Handlers for the component workshop.
 *
 * Intentionally empty. Every component in this package is presentational, so
 * stories pass props rather than fetch, and a handler nobody exercises is
 * documentation that rots: it claims an API shape that nothing tests.
 *
 * When a component here starts fetching, add its handler here alongside the
 * component, and its story will pick it up automatically -- the preview
 * registers this list and the MSW panel can add more without a rebuild.
 *
 * (This differs from `apps/storybook`, which previews the assembled userscript
 * and therefore does fetch. There the handlers live in `src/mocks/handlers.ts`.)
 */
export const handlers = [...profileHandlers];
// export const handlers: Parameters<typeof http.get>[] = [];
