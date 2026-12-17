// Ayudas para los periódicos regionales (ver src/data/regiones-mx.js).
import regiones from '../data/regiones-mx.js';
import estadosData from '../data/estados.json';
import municipios from '../data/municipios-mx.json';
import { notasDe, rutaArticulo, rutaArticuloMd, seccionDe } from './articulos.js';
import { LANGS, HTML_LANG, fmt } from './i18n.js';

export const DOMINIO = 'noticias-ia.com';
export const PRINCIPAL = `https://${DOMINIO}`;
export const MX = `https://mexico.${DOMINIO}`;
export const hostDe = (r) => `${r.id}.${DOMINIO}`;
export const prefijo = (lang) => (lang === 'es' ? '/' : `/${lang}/`);
export const urlRegion = (r, lang) => `https://${hostDe(r)}${prefijo(lang)}`;
export const regionDeHost = (host) => regiones.find((r) => hostDe(r) === host);
export const nombreSitio = (r) => `${r.medio} IA del Centro`;
// Aclaración visible en cada página: el sitio no pertenece al periódico cuyo nombre lleva.
export const avisoIndependiente = (r) => ({
  es: `Sitio independiente de NexusTech Hub, sin relación con ${r.medio}.`,
  en: `An independent site by NexusTech Hub, not affiliated with ${r.medio}.`,
  pt: `Site independente da NexusTech Hub, sem relação com ${r.medio}.`,
});
export { regiones, LANGS, HTML_LANG };

// Enlaces absolutos: las notas viven en noticias-ia.com; estados y ciudades en mexico.noticias-ia.com.
export const urlNota = (lang, a) => `${PRINCIPAL}${rutaArticulo(lang, a)}`;
export const urlNotaMd = (lang, a) => `${PRINCIPAL}${rutaArticuloMd(lang, a)}`;
export const urlEstado = (lang, slug) => `${MX}${prefijo(lang)}${slug}/`;
export const urlCiudad = (lang, estado, slug) => `${MX}${prefijo(lang)}${estado}/${slug}/`;

const porFecha = (x, y) => y.fecha.localeCompare(x.fecha);

// Notas de la región: las que tienen alguno de sus estados en `relacionados`.
// Primero las más centrales (el estado aparece antes en `relacionados`), luego las más nuevas.
export function notasLocales(r) {
  const pos = (a) => Math.min(...a.relacionados.map((x, i) => (x.mx && r.estados.includes(x.estado) ? i : 99)));
  const todas = new Set(r.estados.flatMap((e) => notasDe({ pais: 'mx', region: e })));
  return [...todas].sort((x, y) => pos(x) - pos(y) || porFecha(x, y));
}
// Contexto nacional: notas ligadas a México que no son de la región.
export function notasNacionales(r, n = 8) {
  const locales = new Set(notasLocales(r));
  return notasDe({ pais: 'mx' }).filter((a) => !locales.has(a)).sort(porFecha).slice(0, n);
}
export const estadosDe = (r) => r.estados.map((s) => estadosData.find((e) => e.slug === s));
export const ciudadesDe = (r) => r.ciudades.map(([e, s]) => {
  const c = municipios.find((m) => m.estado === e && m.slug === s);
  if (!c) throw new Error(`Ciudad desconocida: ${e}/${s}`);
  return c;
});
export const poblacionRegion = (r) => estadosDe(r).reduce((t, e) => t + e.poblacion, 0);
export { seccionDe, fmt };
