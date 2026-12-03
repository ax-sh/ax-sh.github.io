import { MainRoute, PageRouteNav } from '../components/main-route.tsx';
import { HeroSection } from '../components/sections/hero';
import { AppProvider } from './app-provider.tsx';

export function App() {
  return (
    <AppProvider>
      <HeroSection />
      <main className="min-h-screen overflow-hidden box-border">
        <hr />
        <h1 className="prose table-header-group">Astro</h1>
        <PageRouteNav className="grid place-items-center" />
        <MainRoute />
      </main>
    </AppProvider>
  );
}
