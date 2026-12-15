import { LANGS, SECCIONES, ACTUALIZADO } from '../lib/i18n.js';
import { estados, rutaEstado, rutaPais } from '../lib/estado.js';
export function GET() {
  const base = 'https://noticias-ia.com';
  const urls = ['/acerca/', '/contacto/', ...LANGS.flatMap((l) => [`/${l}/`, ...SECCIONES.map((s) => `/${l}/${s.slug[l]}/`), rutaPais(l), ...estados.map((e) => rutaEstado(l, e.slug))])];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${base}${u}</loc><lastmod>${ACTUALIZADO}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
