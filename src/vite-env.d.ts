/// <reference types="vite-plugin-pages/client-react" />

declare module 'react-obfuscate';
declare module '*.astro' {
  const component: any;
  export default component;
}
