import React from 'react';
import { HashRouter as Router, useRoutes } from 'react-router-dom';
import routes from '~react-pages';
import clsx from 'clsx';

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
