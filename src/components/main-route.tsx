/// <reference types="vite-plugin-pages/client-react" />
import type { RouteObject } from 'react-router';
import clsx from 'clsx';
import React from 'react';
import { HashRouter as Router, useRoutes } from 'react-router-dom';
import routes from '~react-pages';

export function Loader() {
  return <h5 className="animate-ping prose text-6xl">LOADING...</h5>;
}

export function ScreenLoader() {
  return (
    <section
      className={clsx(
        'w-dvw h-dvh overflow-hidden',
        'grid place-content-center',
      )}
    >
      <Loader />
    </section>
  );
}

function Routes() {
  const pageRoutes = useRoutes(routes);

  return (
    <main>
      <React.Suspense fallback={<ScreenLoader />}>{pageRoutes}</React.Suspense>
    </main>
  );
}
export function MainRoute() {
  return (
    <React.StrictMode>
      <Router>
        <Routes />
      </Router>
    </React.StrictMode>
  );
}

export function PageRouteNavImp({ pages }: { pages: RouteObject[] }) {
  return (
    <ul className="flex gap-2">
      {pages.map((i) => (
        <li key={i.path}>
          <a
            href={`#/${i.path === '/' ? '' : i.path}`}
            className="link uppercase inline-block bolder"
          >
            {i.path === '/' ? 'HOME' : i.path?.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PageRouteNav({ className }: { className?: string }) {
  const pages = routes.filter((i) => i.path !== 'rss.xml');
  return (
    <nav className={className}>
      <PageRouteNavImp pages={pages} />
    </nav>
  );
}
