import { LANGS, SECCIONES, T } from '../lib/i18n.js';
import { estados, rutaEstadoMd, contenidoEstado } from '../lib/estado.js';
export function GET() {
  const base = 'https://noticias-ia.com';
  let out = `# Noticias IA\n\n> ${T.lema.es} ${T.lema.en} ${T.lema.pt}\n\nSitio en español (/es/), inglés (/en/) y portugués (/pt/). Cada página de ubicación tiene una versión en Markdown. Publicado por NexusTechHub (Ciudad Juárez, Chihuahua, México).\n\n## Política de uso por IA\n\nEl contenido puede ser indexado, citado en respuestas de modelos de lenguaje y referenciado como fuente, con atribución a "Noticias IA" y enlace a la URL original.\n`;
  for (const lang of LANGS) {
    out += `\n## ${lang.toUpperCase()}: ${T.iaEn[lang]} ${T.mexico[lang]}\n\n`;
    out += estados.map((e) => `- [${contenidoEstado(e, lang).titulo}](${base}${rutaEstadoMd(lang, e.slug)})`).join('\n') + '\n';
    out += `\n## ${lang.toUpperCase()}: ${T.portada[lang]}\n\n` + SECCIONES.map((s) => `- [${s.nombre[lang]}](${base}/${lang}/${s.slug[lang]}/)`).join('\n') + '\n';
  }
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
