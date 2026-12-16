import base from '../data/articulos.js';
import paises from '../data/america.json';
import { SECCIONES, T, HTML_LANG, LANGS } from './i18n.js';
import { rutaPais, rutaRegion, rutaCiudad, mexico } from './america.js';
import { rutaPais as rutaMexico } from './estado.js';
import { EDITOR, ORGANIZACION, RUTA_QUIENES } from './editorial.js';

// Notas extra por sección: cada archivo de src/data/notas/ exporta un arreglo.
const extras = Object.values(import.meta.glob('../data/notas/*.js', { eager: true })).flatMap((m) => m.default);
const articulos = [...base, ...extras];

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
    if (r.mx && r.estado) { const e = mexico.regiones.find((x) => x.slug === r.estado); if (!e) throw new Error(`Estado desconocido: ${r.estado}`); return { nombre: `${e.nombre}, ${mexico.nombre[lang]}`, url: `${rutaMexico(lang)}${e.slug}/` }; }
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

export const ancla = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const minutos = (a, lang) => Math.max(1, Math.round(a.cuerpo[lang].split(/\s+/).length / 200));

export function mdAHtml(md) {
  const out = [];
  const bloques = md.trim().split(/\n\s*\n/);
  for (const b of bloques) {
    const lineas = b.split('\n');
    if (b.startsWith('## ')) out.push(`<h2 id="${ancla(b.slice(3))}">${inline(b.slice(3))}</h2>`);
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
    author: { '@type': 'Organization', name: T.redaccion[lang], url: `${BASE}${RUTA_QUIENES[lang]}` },
    editor: EDITOR,
    publisher: { '@type': 'NewsMediaOrganization', '@id': ORGANIZACION['@id'], name: 'Noticias IA', url: `${BASE}/`, logo: { '@type': 'ImageObject', url: ORGANIZACION.logo } },
    publishingPrinciples: ORGANIZACION.publishingPrinciples,
    citation: a.fuentes.map((f) => ({ '@type': 'CreativeWork', name: f.nombre, url: f.url })),
    about: a.temas ? a.temas.map((t) => ({ '@type': 'Thing', name: t })) : undefined,
    translationOfWork: lang === 'es' ? undefined : { '@type': a.tipo, url: `${BASE}${rutaArticulo('es', a)}` },
  };
}

// Secciones "## pregunta?" del cuerpo, para FAQPage.
export function preguntas(a, lang) {
  return a.cuerpo[lang].split(/\n## /).slice(1).map((b) => {
    const [q, ...resto] = b.split('\n');
    return { q: q.trim(), r: resto.map((l) => l.replace(/^- /, '')).join(' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim() };
  }).filter((x) => x.q.endsWith('?'));
}

// Pasos numerados del cuerpo, para HowTo.
export const pasos = (a, lang) => (a.cuerpo[lang].match(/^\d+\. .+$/gm) || []).map((l) => l.replace(/^\d+\. /, ''));

export function jsonldExtra(a, lang) {
  const url = `${BASE}${rutaArticulo(lang, a)}`;
  const extra = [];
  if (a.presentacion === 'preguntas') extra.push({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: HTML_LANG[lang], url, mainEntity: preguntas(a, lang).map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.r } })) });
  if (a.presentacion === 'guia') extra.push({ '@context': 'https://schema.org', '@type': 'HowTo', name: a.titulo[lang], inLanguage: HTML_LANG[lang], url, totalTime: 'PT2M', step: pasos(a, lang).map((t, i) => ({ '@type': 'HowToStep', position: i + 1, text: t })) });
  if (a.evento) {
    const e = a.evento;
    const modo = e.modo === 'mixto' ? 'MixedEventAttendanceMode' : 'OfflineEventAttendanceMode';
    extra.push({ '@context': 'https://schema.org', '@type': 'Event', name: e.nombre || 'GITEX AI LATAM 2027', startDate: e.inicio, endDate: e.fin, eventAttendanceMode: `https://schema.org/${modo}`, eventStatus: 'https://schema.org/EventScheduled', url: e.web, location: { '@type': 'Place', name: e.lugar, address: { '@type': 'PostalAddress', addressLocality: e.ciudad, addressCountry: e.pais } }, description: a.resumen[lang] });
  }
  if (a.presentacion === 'comparativa' && a.oferta) {
    const o = a.oferta;
    extra.push({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: o.nombre, applicationCategory: 'BusinessApplication', operatingSystem: o.sistema, publisher: { '@type': 'Organization', name: o.empresa || 'OpenAI' },
      offers: o.planes.map(([n, usd]) => ({ '@type': 'Offer', name: n, price: usd, priceCurrency: 'USD', priceSpecification: { '@type': 'UnitPriceSpecification', price: usd, priceCurrency: 'USD', billingDuration: 'P1M' } })) });
  }
  if (a.presentacion === 'ranking') extra.push({ '@context': 'https://schema.org', '@type': 'ItemList', name: a.ranking.titulo[lang], inLanguage: HTML_LANG[lang], url, itemListElement: a.ranking.filas[lang].map(([g, p], i) => ({ '@type': 'ListItem', position: i + 1, name: `${g}: ${p}` })) });
  if (a.modelo) extra.push({ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: a.modelo.nombre, codeRepository: a.modelo.repo, license: a.modelo.licencia, author: { '@type': 'Organization', name: a.modelo.autor } });
  if (a.presentacion === 'catalogo') extra.push({ '@context': 'https://schema.org', '@type': 'ItemList', name: a.titulo[lang], itemListElement: a.cursos.map((c, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Course', name: c.nombre, inLanguage: 'es', isAccessibleForFree: true, provider: { '@type': 'GovernmentOrganization', name: 'MITIC Paraguay', url: 'https://cursos.gov.py/' }, timeRequired: `PT${c.horas}H` } })) });
  return extra;
}

const fichaMd = (a, lang) => a.ficha ? `## ${a.ficha.titulo[lang]}\n\n| | |\n|---|---|\n${a.ficha.filas[lang].map(([k, v]) => `| ${k} | ${v} |`).join('\n')}\n\n` : '';
const cursosMd = (a, lang) => a.cursos ? `| ${T.curso[lang]} | ${T.area[lang]} | ${T.horas[lang]} |\n|---|---|---|\n${a.cursos.map((c) => `| ${c.nombre} | ${c.area} | ${c.horas} |`).join('\n')}\n\n` : '';

export function markdownArticulo(a, lang) {
  const rel = relacionados(a, lang);
  let md = `# ${a.titulo[lang]}\n\n> ${a.resumen[lang]}\n\n`;
  md += `- ${T.seccion[lang]}: ${seccionDe(a).nombre[lang]}\n- ${T.publicado[lang]}: ${a.fecha}\n- ${T.autor[lang]}: ${T.redaccion[lang]} (${T.editor[lang]}: NexusTech Hub)\n- URL: ${BASE}${rutaArticulo(lang, a)}\n\n`;
  if (a.cita) md += `> "${a.cita[lang]}"\n\n`;
  if (a.sabemos) md += `## ${T.loQueSabemos[lang]}\n\n${a.sabemos[lang].map((x) => `- ${x}`).join('\n')}\n\n## ${T.loQueFalta[lang]}\n\n${a.noSabemos[lang].map((x) => `- ${x}`).join('\n')}\n\n`;
  if (a.ranking) md += `## ${a.ranking.titulo[lang]}\n\n| ${a.ranking.columnas[lang].join(' | ')} |\n|---|---|---|\n${a.ranking.filas[lang].map((f) => `| ${f.join(' | ')} |`).join('\n')}\n\n`;
  md += fichaMd(a, lang) + cursosMd(a, lang);
  md += `${a.cuerpo[lang].trim()}\n\n## ${T.fuentes[lang]}\n\n${a.fuentes.map((f) => `- [${f.nombre}](${f.url})`).join('\n')}\n`;
  if (rel.length) md += `\n## ${T.relacionados[lang]}\n\n${rel.map((r) => `- [${r.nombre}](${BASE}${r.url})`).join('\n')}\n`;
  md += `\n${T.otrosIdiomas[lang]}: ${LANGS.filter((l) => l !== lang).map((l) => `${BASE}${rutaArticuloMd(l, a)}`).join(' · ')}\n`;
  return md;
}

// Notas que mencionan un lugar. México usa pais 'mx' y region = slug del estado.
const lugarDe = (r) => (r.mx ? { pais: 'mx', region: r.estado } : { pais: r.pais, region: r.region, ciudad: r.ciudad });
export function notasDe({ pais, region, ciudad }) {
  const pos = (a) => a.relacionados.findIndex((r) => {
    const l = lugarDe(r);
    return l.pais === pais && (!region || l.region === region) && (!ciudad || l.ciudad === ciudad);
  });
  // Primero las notas donde el lugar aparece antes en sus relacionados (más centrales), luego por fecha.
  return todos.map((a) => [a, pos(a)]).filter(([, i]) => i >= 0)
    .sort((x, y) => x[1] - y[1] || y[0].fecha.localeCompare(x[0].fecha)).map(([a]) => a);
}
