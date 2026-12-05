import type { PropsWithChildren } from 'react';
import { MainRoute, PageRouteNav } from '../components/main-route.tsx';
import { HeroSection } from '../components/sections/hero';
import { AppProvider } from './app-provider.tsx';

export function App({ children }: PropsWithChildren) {
  return (
    <AppProvider>
      <HeroSection />
      {children}
      <main className="min-h-screen overflow-hidden">
        <hr />
        <article className="prose prose-xl prose-h1:text-5xl prose-h1:font-extrabold">
          <h1>Astro</h1>
        </article>
        <PageRouteNav className="grid place-items-center" />
        <MainRoute />
      </main>
    </AppProvider>
  );
}
