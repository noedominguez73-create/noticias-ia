import { rutasRegion } from './_rutas.js';
import { urlRegion, LANGS, HTML_LANG } from '../../../lib/regiones.js';
import { todos } from '../../../lib/articulos.js';
export const getStaticPaths = rutasRegion;
export function GET({ props: { r } }) {
  const alt = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${urlRegion(r, l)}"/>`).join('');
  const urls = LANGS.map((l) => `  <url><loc>${urlRegion(r, l)}</loc><lastmod>${todos[0].fecha}</lastmod>${alt}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
