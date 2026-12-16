import { rutasRegion } from './_rutas.js';
export const getStaticPaths = rutasRegion;
export function GET({ props: { r } }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${r.tema.banda}"/><text x="32" y="43" font-family="Arial,Helvetica,sans-serif" font-size="30" font-weight="900" text-anchor="middle" fill="#fff">IA</text><rect x="12" y="50" width="40" height="5" fill="${r.tema.acento}"/></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
