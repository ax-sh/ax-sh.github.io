import type { Decorator } from '@storybook/react-vite';
import type { PropsWithChildren, ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

/**
 * Storybook decorators for the component library's workshop.
 *
 * Kept free of Storybook runtime imports beyond types so Vitest can exercise
 * them without booting Storybook.
 *
 * `withQueryClient` is the important one for data-fetching components: React
 * Query's cache is a module-level singleton by default, so without a fresh
 * client per story one story's data leaks into the next. A story that expects
 * a loading state then renders the previous story's cached result, which looks
 * exactly like a broken component.
 */

/** A client tuned for previews rather than production. */
export function createStoryQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // A story that mocks a 500 should show the error state immediately, not
        // after three silent retries.
        retry: false,
        // Stop a second render from refetching mid-story.
        staleTime: Number.POSITIVE_INFINITY,
        refetchOnWindowFocus: false,
        // Nothing outlives the story, so let the cache be collected as soon
        // as it unmounts.
        gcTime: 0,
      },
    },
  });
}

export interface QueryDecoratorOptions {
  /** Supply a client to control it from a story, instead of a fresh one. */
  client?: QueryClient;
}

/**
 * Holds the per-story client.
 *
 * A separate component because a Storybook decorator is a *plain function*,
 * not a component: calling `useState` in the decorator body throws "Invalid
 * hook call". Returning an element and letting the hook live here is the only
 * correct shape.
 */
// eslint-disable-next-line react-refresh/only-export-components
function QueryClientBoundary({
  client,
  children,
}: PropsWithChildren<{ client?: QueryClient }>) {
  const [value] = useState(() => client ?? createStoryQueryClient());
  return <QueryClientProvider client={value}>{children}</QueryClientProvider>;
}

export function withQueryClient<Props>(
  Story: (args: Props) => ReactNode,
  options: QueryDecoratorOptions = {},
) {
  return (
    <QueryClientBoundary client={options.client}>
      {/* <Story /> */}
      {Story({} as Props)}
    </QueryClientBoundary>
  );
}
//
// /** Centres the stage and gives a story room to be seen. */
// export function withViewport<Props>(Story: (args: Props) => ReactNode) {
//   return (
//     <div>
//       <Story {...props} />
//       {/*{Story({} as Props)}*/}
//     </div>
//   );
// }

interface FullscreenOptions extends Pick<HTMLDivElement, 'className'> {
  backgroundColor?: string;
}
export function withViewport(options: FullscreenOptions): Decorator {
  return (Story) => (
    <main
      className={`FullscreenDecorator min-h-dvh w-full flex flex-col items-stretch ${options.className || ''}`}
      style={
        options.backgroundColor
          ? { backgroundColor: options.backgroundColor }
          : undefined
      }
    >
      <Story />
    </main>
  );
}
