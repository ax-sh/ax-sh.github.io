/// <reference types="vite-plugin-pages/client-react" />
/// <reference types="msw/vite/client" />
declare module 'react-obfuscate';
declare module '*.astro' {
  const component: any;
  export default component;
}
