/// <reference types="vite-plugin-pages/client-react" />
import type { RouteObject } from 'react-router';
import clsx from 'clsx';
import React, { useSyncExternalStore } from 'react';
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

const toHash = (p?: string) => `#/${p === '/' || p === '' ? '' : p}`;

// Defined outside the component so React doesn't resubscribe on every render
function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

const getHash = () => window.location.hash || '#/';
const getServerHash = () => ''; // used for SSR and hydration

export function PageRouteNavImp({ pages }: { pages: RouteObject[] }) {
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  // // Start empty so SSR output matches the first client render (no hydration mismatch)
  // const [hash, setHash] = useState('');
  //
  // useEffect(() => {
  //   const read = () => setHash(window.location.hash || '#/');
  //   read(); // read the current hash on mount
  //   window.addEventListener('hashchange', read);
  //   return () => window.removeEventListener('hashchange', read);
  // }, []);
  return (
    <ul className="flex gap-2">
      {pages.map((i) => {
        const href = toHash(i.path);
        const isActive = hash === href;
        return (
          <li key={i.path}>
            <a
              href={`#/${i.path === '/' ? '' : i.path}`}
              aria-current={isActive ? 'page' : undefined}
              className={clsx(
                'link uppercase inline-block bolder',
                isActive ? 'text-red-500' : '',
              )}
            >
              {i.path === '/' ? 'HOME' : i.path?.toUpperCase()}
            </a>
          </li>
        );
      })}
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
