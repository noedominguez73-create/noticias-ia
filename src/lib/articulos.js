import articulos from '../data/articulos.js';
import paises from '../data/america.json';
import { SECCIONES, T, HTML_LANG, LANGS } from './i18n.js';
import { rutaPais, rutaRegion, rutaCiudad, mexico } from './america.js';
import { rutaPais as rutaMexico } from './estado.js';

const BASE = 'https://noticias-ia.com';
export const seccionDe = (a) => SECCIONES.find((s) => s.id === a.seccion);
export const rutaArticulo = (lang, a) => `/${lang}/${seccionDe(a).slug[lang]}/${a.slug[lang]}/`;
export const rutaArticuloMd = (lang, a) => `/${lang}/${seccionDe(a).slug[lang]}/${a.slug[lang]}.md`;

// Más recientes primero.
export const todos = [...articulos].sort((x, y) => y.fecha.localeCompare(x.fecha));
export const deSeccion = (id) => todos.filter((a) => a.seccion === id);

export const fechaLarga = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(HTML_LANG[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Enlaces a páginas de ubicación del sitio.
export function relacionados(a, lang) {
  return a.relacionados.map((r) => {
    if (r.mx) return { nombre: mexico.nombre[lang], url: rutaMexico(lang) };
    const p = paises.find((x) => x.id === r.pais);
    if (!p) throw new Error(`País desconocido: ${r.pais}`);
    if (!r.region) return { nombre: p.nombre[lang], url: rutaPais(lang, p) };
    const reg = p.regiones.find((x) => x.slug === r.region);
    if (!reg) throw new Error(`Región desconocida: ${r.pais}/${r.region}`);
    if (!r.ciudad) return { nombre: `${reg.nombre}, ${p.nombre[lang]}`, url: rutaRegion(lang, p, reg) };
    const c = reg.ciudades.find((x) => x.slug === r.ciudad);
    if (!c) throw new Error(`Ciudad desconocida: ${r.ciudad}`);
    return { nombre: `${c.nombre}, ${reg.nombre}`, url: rutaCiudad(lang, p, reg, c) };
  });
}

// Markdown sencillo a HTML (sin JavaScript en la página).
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');

export function mdAHtml(md) {
  const out = [];
  const bloques = md.trim().split(/\n\s*\n/);
  for (const b of bloques) {
    const lineas = b.split('\n');
    if (b.startsWith('## ')) out.push(`<h2>${inline(b.slice(3))}</h2>`);
    else if (lineas.every((l) => l.startsWith('- '))) out.push(`<ul>${lineas.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`);
    else if (lineas.every((l) => /^\d+\. /.test(l))) out.push(`<ol>${lineas.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
    else if (lineas.every((l) => l.startsWith('|'))) {
      const celdas = (l) => l.slice(1, -1).split('|').map((c) => c.trim());
      const [cab, , ...filas] = lineas;
      out.push(`<table><thead><tr>${celdas(cab).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${celdas(f).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
    } else out.push(`<p>${inline(lineas.join(' '))}</p>`);
  }
  return out.join('\n');
}

export function jsonldArticulo(a, lang) {
  const url = `${BASE}${rutaArticulo(lang, a)}`;
  return {
    '@context': 'https://schema.org',
    '@type': a.tipo,
    headline: a.titulo[lang],
    description: a.resumen[lang],
    inLanguage: HTML_LANG[lang],
    datePublished: a.fecha,
    dateModified: a.fecha,
    url,
    mainEntityOfPage: url,
    articleSection: seccionDe(a).nombre[lang],
    author: { '@type': 'Organization', name: T.redaccion[lang], url: `${BASE}/` },
    publisher: { '@type': 'NewsMediaOrganization', name: 'Noticias IA', url: `${BASE}/` },
    citation: a.fuentes.map((f) => ({ '@type': 'CreativeWork', name: f.nombre, url: f.url })),
    translationOfWork: lang === 'es' ? undefined : { '@type': a.tipo, url: `${BASE}${rutaArticulo('es', a)}` },
  };
}

export function markdownArticulo(a, lang) {
  const rel = relacionados(a, lang);
  let md = `# ${a.titulo[lang]}\n\n> ${a.resumen[lang]}\n\n`;
  md += `- ${T.seccion[lang]}: ${seccionDe(a).nombre[lang]}\n- ${T.publicado[lang]}: ${a.fecha}\n- ${T.autor[lang]}: ${T.redaccion[lang]}\n- URL: ${BASE}${rutaArticulo(lang, a)}\n\n`;
  md += `${a.cuerpo[lang].trim()}\n\n## ${T.fuentes[lang]}\n\n${a.fuentes.map((f) => `- [${f.nombre}](${f.url})`).join('\n')}\n`;
  if (rel.length) md += `\n## ${T.relacionados[lang]}\n\n${rel.map((r) => `- [${r.nombre}](${BASE}${r.url})`).join('\n')}\n`;
  md += `\n${T.otrosIdiomas[lang]}: ${LANGS.filter((l) => l !== lang).map((l) => `${BASE}${rutaArticuloMd(l, a)}`).join(' · ')}\n`;
  return md;
}
