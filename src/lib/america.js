import paises from '../data/america.json';
import estadosMx from '../data/estados.json';
import herramientas from '../data/herramientas.json';
import { T, IA_EN, LANGS, fmt, ACTUALIZADO, HTML_LANG } from './i18n.js';
import { enlaceHerramienta, FUENTE_CENSO } from './estado.js';

const pct = (a, b, lang) => ((a / b) * 100).toLocaleString(HTML_LANG[lang], { maximumFractionDigits: 1 });
const dec = (n, lang) => n.toLocaleString(HTML_LANG[lang], { maximumFractionDigits: 1 });
const listaTools = () => herramientas.map((h) => h.nombre).join(', ');

// Rutas
export const rutaAmerica = (lang) => `/${lang}/${IA_EN[lang]}/`;
export const rutaPais = (lang, p) => `${rutaAmerica(lang)}${p.slug[lang]}/`;
export const rutaPaisMd = (lang, p) => `${rutaAmerica(lang)}${p.slug[lang]}.md`;
export const rutaRegion = (lang, p, r) => `${rutaPais(lang, p)}${r.slug}/`;
export const rutaRegionMd = (lang, p, r) => `${rutaPais(lang, p)}${r.slug}.md`;
export const rutaCiudad = (lang, p, r, c) => `${rutaRegion(lang, p, r)}${c.slug}/`;
export const rutaCiudadMd = (lang, p, r, c) => `${rutaRegion(lang, p, r)}${c.slug}.md`;

// Rankings calculados una vez
for (const p of paises) {
  const orden = [...p.regiones].sort((a, b) => b.poblacion - a.poblacion);
  orden.forEach((r, i) => { r.lugar = i + 1; });
  p.ordenRegiones = orden;
  const ciudades = p.regiones.flatMap((r) => r.ciudades.map((c) => ({ c, r })));
  ciudades.sort((a, b) => b.c.poblacion - a.c.poblacion).forEach(({ c }, i) => { c.lugar = i + 1; });
  p.totalCiudades = ciudades.length;
  p.ciudadesOrden = ciudades;
  for (const r of p.regiones) r.ciudades.sort((a, b) => b.poblacion - a.poblacion);
}

// Cómo se llama cada división ("un estado", "una provincia"...)
const TIPO = {
  es: { us: 'un estado', ca: 'una provincia o territorio', br: 'un estado', co: 'un departamento', pe: 'un departamento', cl: 'una región', ec: 'una provincia', bo: 'un departamento' },
  en: { us: 'a state', ca: 'a province or territory', br: 'a state', co: 'a department', pe: 'a department', cl: 'a region', ec: 'a province', bo: 'a department' },
  pt: { us: 'um estado', ca: 'uma província ou território', br: 'uma unidade da federação', co: 'um departamento', pe: 'um departamento', cl: 'uma região', ec: 'uma província', bo: 'um departamento' },
};
const ESPECIAL = {
  'us/district-of-columbia': { es: 'el distrito federal', en: 'the federal district', pt: 'o distrito federal' },
  'br/distrito-federal': { es: 'el distrito federal', en: 'the federal district', pt: 'o distrito federal' },
  'co/bogota-d-c': { es: 'el Distrito Capital', en: 'the Capital District', pt: 'o Distrito Capital' },
  'pe/callao': { es: 'la Provincia Constitucional', en: 'the Constitutional Province', pt: 'a Província Constitucional' },
};
const tipoRegion = (p, r, lang) => (ESPECIAL[`${p.id}/${r.slug}`] || {})[lang] || TIPO[lang][p.id];
const esMunicipio = (p) => p.id === 'ca';
const etiquetaCiudades = (p, lang) => (esMunicipio(p) ? T.municipios[lang] : T.ciudades[lang]);
const fuenteCiudades = (p) => p.censoCiudades || p.censo;

const conArticulo = (p, lang) => (lang === 'en' && p.id === 'us' ? 'the United States' : p.nombre[lang]);
const PT_DE = { us: 'dos Estados Unidos', ca: 'do Canadá', br: 'do Brasil', co: 'da Colômbia', pe: 'do Peru', cl: 'do Chile', ec: 'do Equador', bo: 'da Bolívia' };
const PT_EM = { us: 'nos Estados Unidos', ca: 'no Canadá', br: 'no Brasil', co: 'na Colômbia', pe: 'no Peru', cl: 'no Chile', ec: 'no Equador', bo: 'na Bolívia' };
const alternosDe = (f) => Object.fromEntries(LANGS.map((l) => [l, f(l)]));

// ---------- País ----------
export function contenidoPais(p, lang) {
  const P = p.nombre[lang];
  const Pa = conArticulo(p, lang);
  const pob = fmt(p.poblacion, lang);
  const N = p.regiones.length;
  const tipos = p.tipo[lang][1];
  const tiposN = p.tipoNota ? p.tipoNota[lang] : `${N} ${tipos}`;
  const may = p.ordenRegiones[0];
  const men = p.ordenRegiones[N - 1];
  const c = p.censo.nombre;
  const textos = {
    es: {
      titulo: `Inteligencia artificial en ${P}`,
      descripcion: `Desarrollo de inteligencia artificial en ${P}: ${tiposN} con población oficial (${c}), capitales, ciudades y herramientas de IA.`,
      resumen: `${P} tiene ${pob} habitantes según ${c}, suma de sus ${tiposN}. La división más poblada es ${may.nombre}, con ${fmt(may.poblacion, lang)} habitantes (${pct(may.poblacion, p.poblacion, lang)} %), y la menos poblada es ${men.nombre}, con ${fmt(men.poblacion, lang)}.`,
    },
    en: {
      titulo: `Artificial intelligence in ${Pa}`,
      descripcion: `Artificial intelligence development in ${P}: ${tiposN} with official population (${c}), capitals, cities and AI tools.`,
      resumen: `${Pa.replace(/^./, (x) => x.toUpperCase())} has ${pob} inhabitants according to the ${c}, the sum of its ${tiposN}. The most populous is ${may.nombre}, with ${fmt(may.poblacion, lang)} inhabitants (${pct(may.poblacion, p.poblacion, lang)}%), and the least populous is ${men.nombre}, with ${fmt(men.poblacion, lang)}.`,
    },
    pt: {
      titulo: `Inteligência artificial ${PT_EM[p.id]}`,
      descripcion: `Desenvolvimento de inteligência artificial ${PT_EM[p.id]}: ${tiposN} com população oficial (${c}), capitais, cidades e ferramentas de IA.`,
      resumen: `Segundo ${c}, a população ${PT_DE[p.id]} é de ${pob} habitantes, soma de ${tiposN}. A divisão mais populosa é ${may.nombre}, com ${fmt(may.poblacion, lang)} habitantes (${pct(may.poblacion, p.poblacion, lang)}%), e a menos populosa é ${men.nombre}, com ${fmt(men.poblacion, lang)}.`,
    },
  }[lang];
  const filas = p.ordenRegiones.map((r) => ({
    nombre: r.nombre, url: rutaRegion(lang, p, r), capital: r.capital,
    poblacion: fmt(r.poblacion, lang), pct: pct(r.poblacion, p.poblacion, lang),
  }));
  return { ...textos, filas, fuente: p.censo, alternos: alternosDe((l) => rutaPais(l, p)), actualizado: ACTUALIZADO };
}

// ---------- Estado / provincia / departamento ----------
export function contenidoRegion(p, r, lang) {
  const P = p.nombre[lang];
  const Pa = conArticulo(p, lang);
  const n = r.nombre;
  const pob = fmt(r.poblacion, lang);
  const pp = pct(r.poblacion, p.poblacion, lang);
  const N = p.regiones.length;
  const tipo = tipoRegion(p, r, lang);
  const c = p.censo.nombre;
  const m = r.ciudades.length;
  const c1 = r.ciudades[0];
  const ciudadesTxt = {
    es: m ? ` Esta página enlaza ${m} ${esMunicipio(p) ? 'municipios' : 'ciudades'} de ${n} con datos de su censo; ${esMunicipio(p) ? 'el más poblado' : 'la más poblada'} es ${c1.nombre} (${fmt(c1.poblacion, lang)} habitantes).` : '',
    en: m ? ` This page links ${m} ${esMunicipio(p) ? 'municipalities' : 'cities'} in ${n} with census data; the most populous is ${c1.nombre} (${fmt(c1.poblacion, lang)} inhabitants).` : '',
    pt: m ? ` Esta página traz ${m} ${esMunicipio(p) ? 'municípios' : 'cidades'} de ${n} com dados do censo; ${esMunicipio(p) ? 'o mais populoso' : 'a mais populosa'} é ${c1.nombre} (${fmt(c1.poblacion, lang)} habitantes).` : '',
  }[lang];
  const tools = listaTools();
  const textos = {
    es: {
      titulo: `Inteligencia artificial en ${n}, ${P}`,
      descripcion: `Datos sobre el desarrollo de inteligencia artificial en ${n} (${P}): población oficial, capital, ciudades y herramientas de IA.`,
      resumen: `${n} es ${tipo} de ${P} con ${pob} habitantes según ${c} (${pp} % de la población del país, lugar ${r.lugar} de ${N}). Su capital es ${r.capital}.${ciudadesTxt}`,
      faq: [
        [`¿Cuántos habitantes tiene ${n}?`, `${n} tiene ${pob} habitantes según ${c}.`],
        [`¿Cuál es la capital de ${n}?`, `La capital de ${n} es ${r.capital}.`],
        [`¿Qué lugar ocupa ${n} por población en ${P}?`, `${n} ocupa el lugar ${r.lugar} de ${N} por población en ${P}, con el ${pp} % del total nacional.`],
        [`¿Qué herramientas de IA se pueden usar en ${n}?`, `Herramientas en línea como ${tools} funcionan en ${n} igual que en el resto de ${P}.`],
      ],
    },
    en: {
      titulo: `Artificial intelligence in ${n}, ${P}`,
      descripcion: `Data on artificial intelligence development in ${n} (${P}): official population, capital, cities and AI tools.`,
      resumen: `${n} is ${tipo} of ${Pa} with ${pob} inhabitants according to the ${c} (${pp}% of the national population, ranked ${r.lugar} of ${N}). Its capital is ${r.capital}.${ciudadesTxt}`,
      faq: [
        [`What is the population of ${n}?`, `${n} has ${pob} inhabitants according to the ${c}.`],
        [`What is the capital of ${n}?`, `The capital of ${n} is ${r.capital}.`],
        [`How does ${n} rank by population in ${Pa}?`, `${n} ranks ${r.lugar} of ${N} by population in ${Pa}, with ${pp}% of the national total.`],
        [`Which AI tools can be used in ${n}?`, `Online tools such as ${tools} work in ${n} as in the rest of ${Pa}.`],
      ],
    },
    pt: {
      titulo: `Inteligência artificial em ${n}, ${P}`,
      descripcion: `Dados sobre o desenvolvimento de inteligência artificial em ${n} (${P}): população oficial, capital, cidades e ferramentas de IA.`,
      resumen: `${n} é ${tipo} ${PT_DE[p.id]} com ${pob} habitantes segundo ${c} (${pp}% da população do país, posição ${r.lugar} de ${N}). Sua capital é ${r.capital}.${ciudadesTxt}`,
      faq: [
        [`Quantos habitantes tem ${n}?`, `${n} tem ${pob} habitantes segundo ${c}.`],
        [`Qual é a capital de ${n}?`, `A capital de ${n} é ${r.capital}.`],
        [`Qual a posição de ${n} por população ${PT_EM[p.id]}?`, `${n} ocupa a posição ${r.lugar} de ${N} por população ${PT_EM[p.id]}, com ${pp}% do total nacional.`],
        [`Quais ferramentas de IA podem ser usadas em ${n}?`, `Ferramentas online como ${tools} funcionam em ${n} como no resto ${PT_DE[p.id]}.`],
      ],
    },
  }[lang];
  const calc = { nombre: T.calculo[lang], url: p.censo.url };
  const tabla = [
    [T.pais[lang], P, null],
    [T.capital[lang], r.capital, null],
    [T.poblacionSimple[lang], pob, p.censo],
    [T.anioCenso[lang], String(p.censo.anio), p.censo],
    [T.pctPais[lang], `${pp} %`, calc],
    [T.lugarPais[lang], `${r.lugar} / ${N}`, calc],
  ];
  const ciudades = r.ciudades.map((ci) => ({ nombre: ci.nombre, url: rutaCiudad(lang, p, r, ci), poblacion: fmt(ci.poblacion, lang) }));
  return { ...textos, tabla, ciudades, etiquetaCiudades: etiquetaCiudades(p, lang), alternos: alternosDe((l) => rutaRegion(l, p, r)), actualizado: ACTUALIZADO, herramientas };
}

// ---------- Ciudad ----------
export function contenidoCiudad(p, r, ci, lang) {
  const P = p.nombre[lang];
  const Pa = conArticulo(p, lang);
  const n = ci.nombre;
  const pob = fmt(ci.poblacion, lang);
  const f = fuenteCiudades(p);
  const area = dec(ci.areaKm2, lang);
  const dens = dec(ci.poblacion / ci.areaKm2, lang);
  const pr = pct(ci.poblacion, r.poblacion, lang);
  const M = p.totalCiudades;
  const mun = esMunicipio(p);
  const tools = listaTools();
  const textos = {
    es: {
      titulo: `Inteligencia artificial en ${n}, ${r.nombre} (${P})`,
      descripcion: `Datos sobre inteligencia artificial en ${n}, ${r.nombre}: población oficial, superficie, densidad y herramientas de IA.`,
      resumen: `${n} es ${mun ? 'un municipio' : 'una ciudad'} de ${r.nombre}, ${P}, con ${pob} habitantes según ${f.nombre}. Su superficie terrestre es de ${area} km²${ci.areaOrig ? ` (${ci.areaOrig} en la fuente)` : ''}, con una densidad de ${dens} habitantes por km². Concentra el ${pr} % de la población de ${r.nombre} y ocupa el lugar ${ci.lugar} entre ${M} ${mun ? 'municipios' : 'ciudades'} de ${P} ${mun ? 'incluidos' : 'incluidas'} en este sitio.`,
      faq: [
        [`¿Cuántos habitantes tiene ${n}?`, `${n} tiene ${pob} habitantes según ${f.nombre}.`],
        [`¿En qué ${p.tipo.es[0]} está ${n}?`, `${n} está en ${r.nombre}, ${P}. La capital de ${r.nombre} es ${r.capital}.`],
        [`¿Qué superficie tiene ${n}?`, `${n} tiene ${area} km² de superficie terrestre, con ${dens} habitantes por km².`],
        [`¿Qué herramientas de IA se pueden usar en ${n}?`, `Herramientas en línea como ${tools} funcionan en ${n} igual que en el resto de ${P}.`],
      ],
    },
    en: {
      titulo: `Artificial intelligence in ${n}, ${r.nombre} (${P})`,
      descripcion: `Data on artificial intelligence in ${n}, ${r.nombre}: official population, land area, density and AI tools.`,
      resumen: `${n} is ${mun ? 'a municipality' : 'a city'} in ${r.nombre}, ${P}, with ${pob} inhabitants according to the ${f.nombre}. Its land area is ${area} km²${ci.areaOrig ? ` (${ci.areaOrig} in the source)` : ''}, a density of ${dens} people per km². It holds ${pr}% of the population of ${r.nombre} and ranks ${ci.lugar} among the ${M} ${mun ? 'municipalities' : 'cities'} of ${Pa} covered on this site.`,
      faq: [
        [`What is the population of ${n}?`, `${n} has ${pob} inhabitants according to the ${f.nombre}.`],
        [`Which ${p.tipo.en[0]} is ${n} in?`, `${n} is in ${r.nombre}, ${P}. The capital of ${r.nombre} is ${r.capital}.`],
        [`What is the land area of ${n}?`, `${n} has a land area of ${area} km², with ${dens} people per km².`],
        [`Which AI tools can be used in ${n}?`, `Online tools such as ${tools} work in ${n} as in the rest of ${Pa}.`],
      ],
    },
    pt: {
      titulo: `Inteligência artificial em ${n}, ${r.nombre} (${P})`,
      descripcion: `Dados sobre inteligência artificial em ${n}, ${r.nombre}: população oficial, área, densidade e ferramentas de IA.`,
      resumen: `${n} é ${mun ? 'um município' : 'uma cidade'} de ${r.nombre}, ${P}, com ${pob} habitantes segundo ${f.nombre}. Sua área terrestre é de ${area} km²${ci.areaOrig ? ` (${ci.areaOrig} na fonte)` : ''}, com densidade de ${dens} habitantes por km². Concentra ${pr}% da população de ${r.nombre} e ocupa a posição ${ci.lugar} entre ${M} ${mun ? 'municípios' : 'cidades'} ${PT_DE[p.id]} ${mun ? 'incluídos' : 'incluídas'} neste site.`,
      faq: [
        [`Quantos habitantes tem ${n}?`, `${n} tem ${pob} habitantes segundo ${f.nombre}.`],
        [`Em qual ${p.tipo.pt[0]} fica ${n}?`, `${n} fica em ${r.nombre}, ${P}. A capital de ${r.nombre} é ${r.capital}.`],
        [`Qual é a área de ${n}?`, `${n} tem ${area} km² de área terrestre, com ${dens} habitantes por km².`],
        [`Quais ferramentas de IA podem ser usadas em ${n}?`, `Ferramentas online como ${tools} funcionam em ${n} como no resto ${PT_DE[p.id]}.`],
      ],
    },
  }[lang];
  const calc = { nombre: T.calculo[lang], url: f.url };
  const tabla = [
    [T.pais[lang], P, null],
    [p.tipo[lang][0].replace(/^./, (x) => x.toUpperCase()), r.nombre, null],
    [T.poblacionSimple[lang], pob, f],
    [T.anioCenso[lang], String(f.anio), f],
    [T.superficie[lang], `${area} km²${ci.areaOrig ? ` (${ci.areaOrig})` : ''}`, f],
    [T.densidad[lang], dens, calc],
    [`${T.pctRegion[lang]} ${r.nombre}`, `${pr} %`, calc],
  ];
  return { ...textos, tabla, alternos: alternosDe((l) => rutaCiudad(l, p, r, ci)), actualizado: ACTUALIZADO, herramientas };
}

// ---------- Markdown para IA ----------
function md(c, url, extra = '') {
  const filas = c.tabla.map(([d, v, f]) => `| ${d} | ${v} | ${f ? `[${f.nombre}](${f.url})` : '-'} |`).join('\n');
  const tools = c.herramientas.map((h) => `- [${h.nombre}](${enlaceHerramienta(h)}): ${h.uso[c.lang]}`).join('\n');
  const faq = c.faq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n');
  const L = c.lang;
  return `# ${c.titulo}\n\n${T.actualizado[L]}: ${c.actualizado}\n\n${c.resumen}\n\n| ${T.dato[L]} | ${T.valor[L]} | ${T.fuente[L]} |\n| --- | --- | --- |\n${filas}\n${extra}\n## ${T.herramientas[L]}\n\n${tools}\n\n${T.patrocinado[L]}\n\n## ${T.preguntas[L]}\n\n${faq}\n\nURL: https://noticias-ia.com${url}\n`;
}
export function markdownRegion(p, r, lang) {
  const c = { ...contenidoRegion(p, r, lang), lang };
  const extra = c.ciudades.length
    ? `\n## ${c.etiquetaCiudades}\n\n${c.ciudades.map((x) => `- [${x.nombre}](https://noticias-ia.com${x.url}): ${x.poblacion}`).join('\n')}\n`
    : '';
  return md(c, rutaRegion(lang, p, r), extra);
}
export function markdownCiudad(p, r, ci, lang) {
  return md({ ...contenidoCiudad(p, r, ci, lang), lang }, rutaCiudad(lang, p, r, ci));
}
export function markdownPais(p, lang) {
  const c = contenidoPais(p, lang);
  const filas = c.filas.map((f) => `| [${f.nombre}](https://noticias-ia.com${f.url}) | ${f.capital} | ${f.poblacion} | ${f.pct} % |`).join('\n');
  return `# ${c.titulo}\n\n${T.actualizado[lang]}: ${c.actualizado}\n\n${c.resumen}\n\n${T.fuente[lang]}: [${c.fuente.nombre}](${c.fuente.url})\n\n| ${p.tipo[lang][1]} | ${T.capital[lang]} | ${T.poblacionSimple[lang]} | % |\n| --- | --- | --- | --- |\n${filas}\n\nURL: https://noticias-ia.com${rutaPais(lang, p)}\n`;
}

// ---------- Resumen continental (incluye México) ----------
export function listaPaises(lang) {
  const mx = {
    nombre: T.mexico[lang], url: `${rutaAmerica(lang)}mexico/`, poblacion: estadosMx.reduce((a, e) => a + e.poblacion, 0),
    divisiones: estadosMx.length, censo: FUENTE_CENSO,
  };
  const otros = paises.map((p) => ({ nombre: p.nombre[lang], url: rutaPais(lang, p), poblacion: p.poblacion, divisiones: p.regiones.length, censo: p.censo }));
  return [mx, ...otros].sort((a, b) => b.poblacion - a.poblacion);
}

export { paises };
