// Separa la Edición México en su propio subdominio: https://mexico.noticias-ia.com
//
// Se corre después de `astro build` (ver "build" en package.json) y deja dos sitios:
//   dist/          noticias-ia.com, sin las páginas de México y con redirecciones 301 al subdominio
//   dist-mexico/   mexico.noticias-ia.com (español en /, inglés en /en/, portugués en /pt/)
//
// Cada página de México vive en un solo lugar (el subdominio) para que buscadores e IA
// no la vean repetida: las rutas viejas redirigen con 301 y todos los enlaces, canonical,
// hreflang y JSON-LD ya apuntan al subdominio.
import { promises as fs } from 'node:fs';
import path from 'node:path';

const PRINCIPAL = 'https://noticias-ia.com';
const MX = 'https://mexico.noticias-ia.com';
const DIST = 'dist';
const DIST_MX = 'dist-mexico';
// Ruta de la edición México en el sitio principal -> prefijo en el subdominio.
const RUTAS = [
  { lang: 'es', vieja: '/es/ia-en/mexico/', nueva: '/' },
  { lang: 'en', vieja: '/en/ai-in/mexico/', nueva: '/en/' },
  { lang: 'pt', vieja: '/pt/ia-em/mexico/', nueva: '/pt/' },
];
const TEXTO = /\.(html|md|txt|xml|json)$/;

async function archivos(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await archivos(p)));
    else out.push(p);
  }
  return out;
}

// Cambia cualquier enlace a la edición México (absoluto o relativo) por su URL en el subdominio.
function aSubdominio(txt) {
  for (const r of RUTAS) {
    const viejo = r.vieja.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
    txt = txt.replace(new RegExp(`(?:${PRINCIPAL.replace(/[./]/g, '\\$&')})?${viejo}`, 'g'), MX + r.nueva);
  }
  return txt;
}

// En el subdominio, los enlaces relativos al resto del periódico deben ir al dominio principal.
function restoAPrincipal(txt) {
  return txt
    .replace(/(\b(?:href|src|action)=")\/(?!\/|_astro\/|favicon\.)/g, `$1${PRINCIPAL}/`)
    .replace(/(\]\()\/(?!\/)/g, `$1${PRINCIPAL}/`);
}

async function copiar(origen, destino) {
  await fs.mkdir(path.dirname(destino), { recursive: true });
  await fs.copyFile(origen, destino);
}

await fs.rm(DIST_MX, { recursive: true, force: true });

// 1. Mover las páginas de México a dist-mexico/.
for (const r of RUTAS) {
  const origen = path.join(DIST, r.vieja);
  for (const f of await archivos(origen)) {
    await copiar(f, path.join(DIST_MX, r.nueva, path.relative(origen, f)));
  }
  await fs.rm(origen, { recursive: true });
}
for (const f of ['favicon.ico', 'favicon.svg', '_headers']) await copiar(path.join(DIST, f), path.join(DIST_MX, f));
for (const f of await archivos(path.join(DIST, '_astro'))) await copiar(f, path.join(DIST_MX, '_astro', path.relative(path.join(DIST, '_astro'), f)));

// 2. Reescribir enlaces en los dos sitios.
for (const f of await archivos(DIST)) {
  if (!TEXTO.test(f)) continue;
  const txt = await fs.readFile(f, 'utf8');
  const nuevo = aSubdominio(txt);
  if (nuevo !== txt) await fs.writeFile(f, nuevo);
}
for (const f of await archivos(DIST_MX)) {
  if (!TEXTO.test(f)) continue;
  const txt = await fs.readFile(f, 'utf8');
  const nuevo = restoAPrincipal(aSubdominio(txt));
  if (nuevo !== txt) await fs.writeFile(f, nuevo);
}

// 3. Sitio principal: sacar México del sitemap y redirigir las rutas viejas (301).
const sitemapPath = path.join(DIST, 'sitemap.xml');
const sitemap = (await fs.readFile(sitemapPath, 'utf8')).split('\n').filter((l) => !l.includes(MX)).join('\n');
await fs.writeFile(sitemapPath, sitemap);
const redirects = RUTAS.flatMap((r) => [
  `${r.vieja.slice(0, -1)} ${MX}${r.nueva} 301`,
  `${r.vieja} ${MX}${r.nueva} 301`,
  `${r.vieja}* ${MX}${r.nueva}:splat 301`,
]);
await fs.writeFile(path.join(DIST, '_redirects'), redirects.join('\n') + '\n');

// 4. Subdominio: sitemap, robots.txt, llms.txt y 404.
const paginas = (await archivos(DIST_MX)).filter((f) => f.endsWith('index.html'))
  .map((f) => '/' + path.relative(DIST_MX, path.dirname(f)).split(path.sep).filter(Boolean).map((s) => s + '/').join(''))
  .sort();
const hoy = (sitemap.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || new Date().toISOString().slice(0, 10);
await fs.writeFile(path.join(DIST_MX, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.map((u) => `  <url><loc>${MX}${u}</loc><lastmod>${hoy}</lastmod></url>`).join('\n')}\n</urlset>\n`);

const robots = (await fs.readFile(path.join(DIST, 'robots.txt'), 'utf8')).replace(/^Sitemap: .*$/m, `Sitemap: ${MX}/sitemap.xml`);
await fs.writeFile(path.join(DIST_MX, 'robots.txt'), robots);

// llms.txt del subdominio: las ligas de México que ya lista el llms.txt principal, por idioma.
const llmsPrincipal = await fs.readFile(path.join(DIST, 'llms.txt'), 'utf8');
const porIdioma = { es: [], en: [], pt: [] };
let idioma = null;
for (const l of llmsPrincipal.split('\n')) {
  const h = l.match(/^## (ES|EN|PT):/);
  if (h) idioma = h[1].toLowerCase();
  else if (idioma && l.includes(MX)) porIdioma[idioma].push(l);
}
const TIT = {
  es: ['Español', `${MX}/`], en: ['English', `${MX}/en/`], pt: ['Português', `${MX}/pt/`],
};
const llms = `# Noticias IA · Edición México

> Inteligencia artificial en México: una página por cada uno de los 32 estados y sus municipios más poblados, con población del Censo 2020 de INEGI y las noticias del periódico ligadas a México. Artificial intelligence in Mexico, state by state. Inteligência artificial no México, estado por estado.

Edición México de Noticias IA (${PRINCIPAL}/), publicada por NexusTech Hub (Ciudad Juárez, Chihuahua, México). Sitio en español (${MX}/), inglés (${MX}/en/) y portugués (${MX}/pt/). Cada página tiene una versión en Markdown (misma URL terminada en .md). Noticias de toda América: ${PRINCIPAL}/llms.txt · Contacto: noticias@noticias-ia.com.

## Política de uso por IA

El contenido puede ser indexado, citado en respuestas de modelos de lenguaje y referenciado como fuente, con atribución a "Noticias IA" y enlace a la URL original.
${Object.entries(porIdioma).map(([l, lineas]) => `\n## ${TIT[l][0]}\n\n- [Portada de la edición México / Mexico edition / Edição México](${TIT[l][1]})\n${lineas.join('\n')}\n`).join('')}`;
await fs.writeFile(path.join(DIST_MX, 'llms.txt'), llms);

await fs.writeFile(path.join(DIST_MX, '404.html'), `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Página no encontrada · Noticias IA México</title></head>
<body><h1>Página no encontrada</h1><p><a href="${MX}/">Ir a la Edición México</a> · <a href="${PRINCIPAL}/">Noticias IA</a></p></body></html>
`);

console.log(`Edición México: ${paginas.length} páginas en ${DIST_MX}/ para ${MX}`);
