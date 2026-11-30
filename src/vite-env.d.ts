/// <reference types="vite/client" />
declare module 'virtual:successor-geometry' {
  const loaders: Record<number, () => Promise<any[]>>;
  export default loaders;
}
