import { LANGS, SECCIONES, ACTUALIZADO } from '../lib/i18n.js';
import { estados, rutaEstado, rutaPais as rutaMexico } from '../lib/estado.js';
import { todos, rutaArticulo } from '../lib/articulos.js';
import { RUTA_QUIENES, RUTA_POLITICA } from '../lib/editorial.js';
import { paises, mexico, rutaAmerica, rutaPais, rutaRegion, rutaCiudad } from '../lib/america.js';
export function GET() {
  const base = 'https://noticias-ia.com';
  const urls = ['/acerca/', '/contacto/', ...LANGS.flatMap((l) => [
    `/${l}/`,
    RUTA_QUIENES[l],
    RUTA_POLITICA[l],
    ...SECCIONES.map((s) => `/${l}/${s.slug[l]}/`),
    ...todos.map((a) => rutaArticulo(l, a)),
    rutaAmerica(l),
    rutaMexico(l),
    ...estados.map((e) => rutaEstado(l, e.slug)),
    ...mexico.regiones.flatMap((r) => r.ciudades.map((c) => rutaCiudad(l, mexico, r, c))),
    ...paises.flatMap((p) => [rutaPais(l, p), ...p.regiones.flatMap((r) => [rutaRegion(l, p, r), ...r.ciudades.map((c) => rutaCiudad(l, p, r, c))])]),
  ])];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${base}${u}</loc><lastmod>${ACTUALIZADO}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
