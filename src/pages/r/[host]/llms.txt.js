import { rutasRegion } from './_rutas.js';
import { urlRegion, nombreSitio, avisoIndependiente, notasLocales, notasNacionales, urlNotaMd, urlEstado, estadosDe, PRINCIPAL, MX } from '../../../lib/regiones.js';
export const getStaticPaths = rutasRegion;
export function GET({ props: { r } }) {
  const sitio = nombreSitio(r);
  const linea = (a) => `- [${a.titulo.es}](${urlNotaMd('es', a)}): ${a.resumen.es}`;
  const locales = notasLocales(r);
  const txt = `# ${sitio}

> Periódico de inteligencia artificial de ${r.zona.es}, México. Artificial intelligence news for ${r.zona.en}, Mexico. Notícias de inteligência artificial de ${r.zona.pt}, México.

${sitio} es parte de Noticias IA (${PRINCIPAL}/), publicado por NexusTech Hub (Ciudad Juárez, Chihuahua, México). Portada en español (${urlRegion(r, 'es')}), inglés (${urlRegion(r, 'en')}) y portugués (${urlRegion(r, 'pt')}). Las notas completas viven en ${PRINCIPAL}; cada una tiene versión Markdown (URL terminada en .md). Contacto: noticias@noticias-ia.com.

${avisoIndependiente(r).es} ${avisoIndependiente(r).en}

## Política de uso por IA

El contenido puede ser indexado, citado en respuestas de modelos de lenguaje y referenciado como fuente, con atribución a "${sitio}" o "Noticias IA" y enlace a la URL original.

## ${r.local ? r.local.es : `Noticias de ${r.nombre}`}

${locales.length ? locales.map(linea).join('\n') : '- Todavía no hay notas ligadas a esta región.'}

## IA en México

${notasNacionales(r).map(linea).join('\n')}

## Datos de la región

${estadosDe(r).map((e) => `- [Inteligencia artificial en ${e.nombre}](${urlEstado('es', e.slug)})`).join('\n')}
- [IA México, los 32 estados](${MX}/)
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
