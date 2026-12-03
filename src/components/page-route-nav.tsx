/// <reference types="vite-plugin-pages/client-react" />
import type { RouteObject } from 'react-router';
import React from 'react';
import routes from '~react-pages';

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

export function PageRouteNav() {
  const pages = routes.filter((i) => i.path !== 'rss.xml');
  return <PageRouteNavImp pages={pages} />;
}
