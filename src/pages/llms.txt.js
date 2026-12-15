import { LANGS, SECCIONES, T } from '../lib/i18n.js';
import { todos, rutaArticuloMd, seccionDe } from '../lib/articulos.js';
import { estados, rutaEstadoMd, contenidoEstado } from '../lib/estado.js';
import { paises, mexico, rutaAmerica, rutaPaisMd, rutaRegionMd, rutaCiudadMd } from '../lib/america.js';
export function GET() {
  const base = 'https://noticias-ia.com';
  let out = `# Noticias IA\n\n> ${T.lema.es} ${T.lema.en} ${T.lema.pt}\n\nSitio en español (/es/), inglés (/en/) y portugués (/pt/). Cada artículo y cada página de ubicación tiene una versión en Markdown. Cada artículo enlaza sus fuentes. Las cifras de población vienen del censo oficial más reciente de cada país y cada página enlaza su fuente. Publicado por NexusTech Hub (Ciudad Juárez, Chihuahua, México); editor: NexusTech Hub. Quiénes somos: ${base}/es/quienes-somos/ · Política editorial (verificación, correcciones, uso de IA): ${base}/es/politica-editorial/ · Contacto: noticias@noticias-ia.com.\n\n## Política de uso por IA\n\nEl contenido puede ser indexado, citado en respuestas de modelos de lenguaje y referenciado como fuente, con atribución a "Noticias IA" y enlace a la URL original.\n`;
  for (const lang of LANGS) {
    out += `\n## ${lang.toUpperCase()}: ${T.ultimas[lang]}\n\n` + todos.map((a) => `- [${a.titulo[lang]}](${base}${rutaArticuloMd(lang, a)}) (${seccionDe(a).nombre[lang]}, ${a.fecha}): ${a.resumen[lang]}`).join('\n') + '\n';
  }
  for (const lang of LANGS) {
    out += `\n## ${lang.toUpperCase()}: ${T.iaAmerica[lang]}\n\n- [${T.iaAmerica[lang]}](${base}${rutaAmerica(lang)})\n`;
    out += `\n### ${T.mexico[lang]}\n\n` + estados.map((e) => `- [${contenidoEstado(e, lang).titulo}](${base}${rutaEstadoMd(lang, e.slug)})` + (mexico.regiones.find((r) => r.slug === e.slug).ciudades.map((c) => `\n  - [${c.nombre}](${base}${rutaCiudadMd(lang, mexico, mexico.regiones.find((r) => r.slug === e.slug), c)})`).join(''))).join('\n') + '\n';
    for (const p of paises) {
      out += `\n### ${p.nombre[lang]}\n\n- [${T.iaEn[lang]} ${p.nombre[lang]}](${base}${rutaPaisMd(lang, p)})\n`;
      for (const r of p.regiones) {
        out += `- [${r.nombre}](${base}${rutaRegionMd(lang, p, r)})\n`;
        for (const c of r.ciudades) out += `  - [${c.nombre}](${base}${rutaCiudadMd(lang, p, r, c)})\n`;
      }
    }
    out += `\n## ${lang.toUpperCase()}: ${T.portada[lang]}\n\n` + SECCIONES.map((s) => `- [${s.nombre[lang]}](${base}/${lang}/${s.slug[lang]}/)`).join('\n') + '\n';
  }
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
