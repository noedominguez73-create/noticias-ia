import paises from '../data/america.json';
import estadosMx from '../data/estados.json';
import municipiosMx from '../data/municipios-mx.json';
import herramientas from '../data/herramientas.json';
import { T, IA_EN, LANGS, fmt, ACTUALIZADO, HTML_LANG } from './i18n.js';
import { enlaceHerramienta, FUENTE_CENSO } from './estado.js';

const pct = (a, b, lang) => { const v = (a / b) * 100; return v < 0.1 ? `< ${(0.1).toLocaleString(HTML_LANG[lang])}` : v.toLocaleString(HTML_LANG[lang], { maximumFractionDigits: 1 }); };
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

// México: sus estados viven en estados.json (páginas propias); aquí solo se arma
// para las páginas de municipios, que usan las mismas funciones que las ciudades.
export const mexico = {
  id: 'mx',
  nombre: { es: 'México', en: 'Mexico', pt: 'México' },
  slug: { es: 'mexico', en: 'mexico', pt: 'mexico' },
  tipo: { es: ['estado', 'estados'], en: ['state', 'states'], pt: ['estado', 'estados'] },
  censo: { nombre: FUENTE_CENSO.nombre, anio: 2020, url: FUENTE_CENSO.url },
  regiones: estadosMx.map((e) => ({
    slug: e.slug, nombre: e.nombre, capital: e.capital, poblacion: e.poblacion,
    ciudades: municipiosMx.filter((m) => m.estado === e.slug).map(({ slug, nombre, poblacion }) => ({ slug, nombre, poblacion })),
  })),
};

// Rankings calculados una vez
for (const p of [...paises, mexico]) {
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
  es: { us: 'un estado', ca: 'una provincia o territorio', br: 'un estado', co: 'un departamento', pe: 'un departamento', cl: 'una región', ec: 'una provincia', bo: 'un departamento', ar: 'una provincia', ve: 'un estado', uy: 'un departamento', py: 'un departamento', gt: 'un departamento', pa: 'una provincia', gy: 'una región administrativa', jm: 'una parroquia', do: 'una provincia', cr: 'una provincia' },
  en: { us: 'a state', ca: 'a province or territory', br: 'a state', co: 'a department', pe: 'a department', cl: 'a region', ec: 'a province', bo: 'a department', ar: 'a province', ve: 'a state', uy: 'a department', py: 'a department', gt: 'a department', pa: 'a province', gy: 'an administrative region', jm: 'a parish', do: 'a province', cr: 'a province' },
  pt: { us: 'um estado', ca: 'uma província ou território', br: 'uma unidade da federação', co: 'um departamento', pe: 'um departamento', cl: 'uma região', ec: 'uma província', bo: 'um departamento', ar: 'uma província', ve: 'um estado', uy: 'um departamento', py: 'um departamento', gt: 'um departamento', pa: 'uma província', gy: 'uma região administrativa', jm: 'uma paróquia', do: 'uma província', cr: 'uma província' },
};
const ESPECIAL = {
  'us/district-of-columbia': { es: 'el distrito federal', en: 'the federal district', pt: 'o distrito federal' },
  'br/distrito-federal': { es: 'el distrito federal', en: 'the federal district', pt: 'o distrito federal' },
  'co/bogota-d-c': { es: 'el Distrito Capital', en: 'the Capital District', pt: 'o Distrito Capital' },
  'pe/callao': { es: 'la Provincia Constitucional', en: 'the Constitutional Province', pt: 'a Província Constitucional' },
  'ar/ciudad-autonoma-de-buenos-aires': { es: 'la ciudad autónoma y capital', en: 'the autonomous city and capital', pt: 'a cidade autônoma e capital' },
  've/distrito-capital': { es: 'el Distrito Capital', en: 'the Capital District', pt: 'o Distrito Capital' },
  've/dependencias-federales': { es: 'el conjunto de islas de las Dependencias Federales', en: 'the island group of the Federal Dependencies', pt: 'o conjunto de ilhas das Dependências Federais' },
  'do/distrito-nacional': { es: 'el Distrito Nacional', en: 'the National District', pt: 'o Distrito Nacional' },
  'py/asuncion': { es: 'la capital', en: 'the capital', pt: 'a capital' },
  'pa/comarca-guna-yala': { es: 'una comarca indígena', en: 'an indigenous region (comarca)', pt: 'uma comarca indígena' },
  'pa/comarca-embera-wounaan': { es: 'una comarca indígena', en: 'an indigenous region (comarca)', pt: 'uma comarca indígena' },
  'pa/comarca-ngabe-bugle': { es: 'una comarca indígena', en: 'an indigenous region (comarca)', pt: 'uma comarca indígena' },
};
const tipoRegion = (p, r, lang) => (ESPECIAL[`${p.id}/${r.slug}`] || {})[lang] || TIPO[lang][p.id];
const esMunicipio = (p) => p.id === 'ca' || p.id === 'mx';
const etiquetaCiudades = (p, lang) => (esMunicipio(p) ? T.municipios[lang] : T.ciudades[lang]);
const fuenteCiudades = (p) => p.censoCiudades || p.censo;

const EN_THE = new Set(['us', 'do', 'bs']);
const conArticulo = (p, lang) => (lang === 'en' && EN_THE.has(p.id) ? `the ${p.nombre.en}` : p.nombre[lang]);
const PT_ART = { us: 'os', ca: 'o', br: 'o', co: 'a', pe: 'o', cl: 'o', ec: 'o', bo: 'a', ar: 'a', ve: 'a', uy: 'o', py: 'o', gt: 'a', pa: 'o', gy: 'a', jm: 'a', ni: 'a', cr: 'a', do: 'a', ht: 'o', bs: 'as', dm: 'a', mx: 'o' };
const PT_DE = Object.fromEntries([...paises, mexico].map((p) => { const a = PT_ART[p.id]; return [p.id, a ? `d${a} ${p.nombre.pt}` : `de ${p.nombre.pt}`]; }));
const PT_EM = Object.fromEntries(paises.map((p) => { const a = PT_ART[p.id]; return [p.id, a ? `n${a} ${p.nombre.pt}` : `em ${p.nombre.pt}`]; }));
const PT_SUJ = (p) => { const a = PT_ART[p.id]; const n = p.nombre.pt; return a ? `${a.toUpperCase().slice(0, 1)}${a.slice(1)} ${n}` : n; };
const alternosDe = (f) => Object.fromEntries(LANGS.map((l) => [l, f(l)]));

// ---------- País ----------
const POB_MX = estadosMx.reduce((a, e) => a + e.poblacion, 0);
const RANK_AMERICA = [{ id: 'mx', poblacion: POB_MX }, ...paises.map((p) => ({ id: p.id, poblacion: p.poblacion }))]
  .sort((a, b) => b.poblacion - a.poblacion).map((x) => x.id);
export const TOTAL_PAISES = RANK_AMERICA.length;

export function contenidoPais(p, lang) {
  const P = p.nombre[lang];
  const Pa = conArticulo(p, lang);
  const PaM = Pa.replace(/^./, (x) => x.toUpperCase());
  const pob = fmt(p.poblacion, lang);
  const N = p.regiones.length;
  const c = p.censo.nombre;
  const k = RANK_AMERICA.indexOf(p.id) + 1;
  const M = TOTAL_PAISES;
  const tools = listaTools();
  const cap = p.capital;
  let detalle = { es: '', en: '', pt: '' };
  if (N) {
    const tipos = p.tipo[lang][1];
    const tiposN = p.tipoNota ? p.tipoNota[lang] : `${N} ${tipos}`;
    const may = p.ordenRegiones[0];
    const men = p.ordenRegiones[N - 1];
    detalle = {
      es: ` La población se reparte en ${tiposN}. La división más poblada es ${may.nombre}, con ${fmt(may.poblacion, lang)} habitantes (${pct(may.poblacion, p.poblacion, lang)} %), y la menos poblada es ${men.nombre}, con ${fmt(men.poblacion, lang)}.`,
      en: ` The population is split among ${tiposN}. The most populous is ${may.nombre}, with ${fmt(may.poblacion, lang)} inhabitants (${pct(may.poblacion, p.poblacion, lang)}%), and the least populous is ${men.nombre}, with ${fmt(men.poblacion, lang)}.`,
      pt: ` A população se divide em ${tiposN}. A divisão mais populosa é ${may.nombre}, com ${fmt(may.poblacion, lang)} habitantes (${pct(may.poblacion, p.poblacion, lang)}%), e a menos populosa é ${men.nombre}, com ${fmt(men.poblacion, lang)}.`,
    };
  }
  const textos = {
    es: {
      titulo: `Inteligencia artificial en ${P}`,
      descripcion: `Desarrollo de inteligencia artificial en ${P}: población oficial según ${c}, capital${N ? ', divisiones' : ''} y herramientas de IA.`,
      resumen: `${P} tiene ${pob} habitantes según ${c}.${cap ? ` Su capital es ${cap}.` : ''} Ocupa el lugar ${k} por población entre los ${M} países y territorios de América de este sitio.${p.nota ? ` ${p.nota.es}` : ''}${detalle.es}`,
      faq: [
        [`¿Cuántos habitantes tiene ${P}?`, `${P} tiene ${pob} habitantes según ${c}.`],
        ...(cap ? [[`¿Cuál es la capital de ${P}?`, `La capital de ${P} es ${cap}.`]] : []),
        [`¿Cuándo fue el último censo de ${P}?`, `La cifra de esta página viene de ${c}, levantado en ${p.censo.anio}.`],
        [`¿Qué herramientas de IA se pueden usar en ${P}?`, `Herramientas en línea como ${tools} funcionan en ${P} con una conexión a internet.`],
      ],
    },
    en: {
      titulo: `Artificial intelligence in ${Pa}`,
      descripcion: `Artificial intelligence development in ${Pa}: official population from the ${c}, capital${N ? ', divisions' : ''} and AI tools.`,
      resumen: `${PaM} has ${pob} inhabitants according to the ${c}.${cap ? ` Its capital is ${cap}.` : ''} It ranks ${k} by population among the ${M} countries and territories of the Americas on this site.${p.nota ? ` ${p.nota.en}` : ''}${detalle.en}`,
      faq: [
        [`What is the population of ${Pa}?`, `${PaM} has ${pob} inhabitants according to the ${c}.`],
        ...(cap ? [[`What is the capital of ${Pa}?`, `The capital of ${Pa} is ${cap}.`]] : []),
        [`When was the last census of ${Pa}?`, `The figure on this page comes from the ${c}, taken in ${p.censo.anio}.`],
        [`Which AI tools can be used in ${Pa}?`, `Online tools such as ${tools} work in ${Pa} with an internet connection.`],
      ],
    },
    pt: {
      titulo: `Inteligência artificial ${PT_EM[p.id]}`,
      descripcion: `Desenvolvimento de inteligência artificial ${PT_EM[p.id]}: população oficial segundo ${c}, capital${N ? ', divisões' : ''} e ferramentas de IA.`,
      resumen: `${PT_SUJ(p)} ${p.id === 'bs' || p.id === 'us' ? 'têm' : 'tem'} ${pob} habitantes segundo ${c}.${cap ? ` Sua capital é ${cap}.` : ''} Ocupa a posição ${k} em população entre os ${M} países e territórios das Américas deste site.${p.nota ? ` ${p.nota.pt}` : ''}${detalle.pt}`,
      faq: [
        [`Quantos habitantes ${p.id === 'bs' || p.id === 'us' ? 'têm' : 'tem'} ${PT_SUJ(p)}?`, `${PT_SUJ(p)} ${p.id === 'bs' || p.id === 'us' ? 'têm' : 'tem'} ${pob} habitantes segundo ${c}.`],
        ...(cap ? [[`Qual é a capital ${PT_DE[p.id]}?`, `A capital ${PT_DE[p.id]} é ${cap}.`]] : []),
        [`Quando foi o último censo ${PT_DE[p.id]}?`, `O número desta página vem de ${c}, realizado em ${p.censo.anio}.`],
        [`Quais ferramentas de IA podem ser usadas ${PT_EM[p.id]}?`, `Ferramentas online como ${tools} funcionam ${PT_EM[p.id]} com conexão à internet.`],
      ],
    },
  }[lang];
  const calc = { nombre: T.calculo[lang], url: p.censo.url };
  const tabla = [
    ...(cap ? [[T.capital[lang], cap, null]] : []),
    [T.poblacionSimple[lang], pob, p.censo],
    [T.anioCenso[lang], String(p.censo.anio), p.censo],
    [T.lugarAmerica[lang], `${k} / ${M}`, calc],
    ...(N ? [[T.divisiones[lang], String(N), p.censo]] : []),
  ];
  const filas = (p.ordenRegiones || []).map((r) => ({
    nombre: r.nombre, url: rutaRegion(lang, p, r), capital: r.capital || '-',
    poblacion: fmt(r.poblacion, lang), pct: pct(r.poblacion, p.poblacion, lang),
  }));
  return { ...textos, tabla, filas, fuente: p.censo, herramientas, alternos: alternosDe((l) => rutaPais(l, p)), actualizado: ACTUALIZADO };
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
      resumen: `${n} es ${tipo} de ${P} con ${pob} habitantes según ${c} (${pp} % de la población del país, lugar ${r.lugar} de ${N}).${r.capital ? ` Su capital es ${r.capital}.` : ''}${ciudadesTxt}`,
      faq: [
        [`¿Cuántos habitantes tiene ${n}?`, `${n} tiene ${pob} habitantes según ${c}.`],
        ...(r.capital ? [[`¿Cuál es la capital de ${n}?`, `La capital de ${n} es ${r.capital}.`]] : []),
        [`¿Qué lugar ocupa ${n} por población en ${P}?`, `${n} ocupa el lugar ${r.lugar} de ${N} por población en ${P}, con el ${pp} % del total nacional.`],
        [`¿Qué herramientas de IA se pueden usar en ${n}?`, `Herramientas en línea como ${tools} funcionan en ${n} igual que en el resto de ${P}.`],
      ],
    },
    en: {
      titulo: `Artificial intelligence in ${n}, ${P}`,
      descripcion: `Data on artificial intelligence development in ${n} (${P}): official population, capital, cities and AI tools.`,
      resumen: `${n} is ${tipo} of ${Pa} with ${pob} inhabitants according to the ${c} (${pp}% of the national population, ranked ${r.lugar} of ${N}).${r.capital ? ` Its capital is ${r.capital}.` : ''}${ciudadesTxt}`,
      faq: [
        [`What is the population of ${n}?`, `${n} has ${pob} inhabitants according to the ${c}.`],
        ...(r.capital ? [[`What is the capital of ${n}?`, `The capital of ${n} is ${r.capital}.`]] : []),
        [`How does ${n} rank by population in ${Pa}?`, `${n} ranks ${r.lugar} of ${N} by population in ${Pa}, with ${pp}% of the national total.`],
        [`Which AI tools can be used in ${n}?`, `Online tools such as ${tools} work in ${n} as in the rest of ${Pa}.`],
      ],
    },
    pt: {
      titulo: `Inteligência artificial em ${n}, ${P}`,
      descripcion: `Dados sobre o desenvolvimento de inteligência artificial em ${n} (${P}): população oficial, capital, cidades e ferramentas de IA.`,
      resumen: `${n} é ${tipo} ${PT_DE[p.id]} com ${pob} habitantes segundo ${c} (${pp}% da população do país, posição ${r.lugar} de ${N}).${r.capital ? ` Sua capital é ${r.capital}.` : ''}${ciudadesTxt}`,
      faq: [
        [`Quantos habitantes tem ${n}?`, `${n} tem ${pob} habitantes segundo ${c}.`],
        ...(r.capital ? [[`Qual é a capital de ${n}?`, `A capital de ${n} é ${r.capital}.`]] : []),
        [`Qual a posição de ${n} por população ${PT_EM[p.id]}?`, `${n} ocupa a posição ${r.lugar} de ${N} por população ${PT_EM[p.id]}, com ${pp}% do total nacional.`],
        [`Quais ferramentas de IA podem ser usadas em ${n}?`, `Ferramentas online como ${tools} funcionam em ${n} como no resto ${PT_DE[p.id]}.`],
      ],
    },
  }[lang];
  const calc = { nombre: T.calculo[lang], url: p.censo.url };
  const tabla = [
    [T.pais[lang], P, null],
    ...(r.capital ? [[T.capital[lang], r.capital, null]] : []),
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
  const conArea = typeof ci.areaKm2 === 'number';
  const area = conArea ? dec(ci.areaKm2, lang) : '';
  const dens = conArea ? dec(ci.poblacion / ci.areaKm2, lang) : '';
  const pr = pct(ci.poblacion, r.poblacion, lang);
  const M = p.totalCiudades;
  const mun = esMunicipio(p);
  const tools = listaTools();
  const textos = {
    es: {
      titulo: `Inteligencia artificial en ${n}, ${r.nombre} (${P})`,
      descripcion: `Datos sobre inteligencia artificial en ${n}, ${r.nombre}: población oficial, superficie, densidad y herramientas de IA.`,
      resumen: `${n} es ${mun ? 'un municipio' : 'una ciudad'} de ${r.nombre}, ${P}, con ${pob} habitantes según ${f.nombre}.${conArea ? ` Su superficie terrestre es de ${area} km²${ci.areaOrig ? ` (${ci.areaOrig} en la fuente)` : ''}, con una densidad de ${dens} habitantes por km².` : ''} Concentra el ${pr} % de la población de ${r.nombre} y ocupa el lugar ${ci.lugar} entre ${M} ${mun ? 'municipios' : 'ciudades'} de ${P} ${mun ? 'incluidos' : 'incluidas'} en este sitio.`,
      faq: [
        [`¿Cuántos habitantes tiene ${n}?`, `${n} tiene ${pob} habitantes según ${f.nombre}.`],
        [`¿En qué ${p.tipo.es[0]} está ${n}?`, `${n} está en ${r.nombre}, ${P}. La capital de ${r.nombre} es ${r.capital}.`],
        ...(conArea ? [[`¿Qué superficie tiene ${n}?`, `${n} tiene ${area} km² de superficie terrestre, con ${dens} habitantes por km².`]] : []),
        [`¿Qué herramientas de IA se pueden usar en ${n}?`, `Herramientas en línea como ${tools} funcionan en ${n} igual que en el resto de ${P}.`],
      ],
    },
    en: {
      titulo: `Artificial intelligence in ${n}, ${r.nombre} (${P})`,
      descripcion: `Data on artificial intelligence in ${n}, ${r.nombre}: official population, land area, density and AI tools.`,
      resumen: `${n} is ${mun ? 'a municipality' : 'a city'} in ${r.nombre}, ${P}, with ${pob} inhabitants according to the ${f.nombre}.${conArea ? ` Its land area is ${area} km²${ci.areaOrig ? ` (${ci.areaOrig} in the source)` : ''}, a density of ${dens} people per km².` : ''} It holds ${pr}% of the population of ${r.nombre} and ranks ${ci.lugar} among the ${M} ${mun ? 'municipalities' : 'cities'} of ${Pa} covered on this site.`,
      faq: [
        [`What is the population of ${n}?`, `${n} has ${pob} inhabitants according to the ${f.nombre}.`],
        [`Which ${p.tipo.en[0]} is ${n} in?`, `${n} is in ${r.nombre}, ${P}. The capital of ${r.nombre} is ${r.capital}.`],
        ...(conArea ? [[`What is the land area of ${n}?`, `${n} has a land area of ${area} km², with ${dens} people per km².`]] : []),
        [`Which AI tools can be used in ${n}?`, `Online tools such as ${tools} work in ${n} as in the rest of ${Pa}.`],
      ],
    },
    pt: {
      titulo: `Inteligência artificial em ${n}, ${r.nombre} (${P})`,
      descripcion: `Dados sobre inteligência artificial em ${n}, ${r.nombre}: população oficial, área, densidade e ferramentas de IA.`,
      resumen: `${n} é ${mun ? 'um município' : 'uma cidade'} de ${r.nombre}, ${P}, com ${pob} habitantes segundo ${f.nombre}.${conArea ? ` Sua área terrestre é de ${area} km²${ci.areaOrig ? ` (${ci.areaOrig} na fonte)` : ''}, com densidade de ${dens} habitantes por km².` : ''} Concentra ${pr}% da população de ${r.nombre} e ocupa a posição ${ci.lugar} entre ${M} ${mun ? 'municípios' : 'cidades'} ${PT_DE[p.id]} ${mun ? 'incluídos' : 'incluídas'} neste site.`,
      faq: [
        [`Quantos habitantes tem ${n}?`, `${n} tem ${pob} habitantes segundo ${f.nombre}.`],
        [`Em qual ${p.tipo.pt[0]} fica ${n}?`, `${n} fica em ${r.nombre}, ${P}. A capital de ${r.nombre} é ${r.capital}.`],
        ...(conArea ? [[`Qual é a área de ${n}?`, `${n} tem ${area} km² de área terrestre, com ${dens} habitantes por km².`]] : []),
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
    ...(conArea ? [[T.superficie[lang], `${area} km²${ci.areaOrig ? ` (${ci.areaOrig})` : ''}`, f], [T.densidad[lang], dens, calc]] : []),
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
  const c = { ...contenidoPais(p, lang), lang };
  const extra = c.filas.length
    ? `\n## ${p.tipo[lang][1]}\n\n| ${p.tipo[lang][1]} | ${T.capital[lang]} | ${T.poblacionSimple[lang]} | % |\n| --- | --- | --- | --- |\n${c.filas.map((f) => `| [${f.nombre}](https://noticias-ia.com${f.url}) | ${f.capital} | ${f.poblacion} | ${f.pct} % |`).join('\n')}\n`
    : '';
  return md(c, rutaPais(lang, p), extra);
}

// ---------- Resumen continental (incluye México) ----------
export function listaPaises(lang) {
  const mx = {
    id: 'mx', nombre: T.mexico[lang], url: `${rutaAmerica(lang)}mexico/`, poblacion: estadosMx.reduce((a, e) => a + e.poblacion, 0),
    divisiones: estadosMx.length, censo: FUENTE_CENSO,
  };
  const otros = paises.map((p) => ({ id: p.id, nombre: p.nombre[lang], url: rutaPais(lang, p), poblacion: p.poblacion, divisiones: p.regiones.length, censo: p.censo }));
  return [mx, ...otros].sort((a, b) => b.poblacion - a.poblacion);
}

// Zona de cada país para agrupar la portada de IA en América.
export const ZONAS = [
  { id: 'norte', nombre: { es: 'Norteamérica', en: 'North America', pt: 'América do Norte' }, paises: ['us', 'mx', 'ca'] },
  { id: 'centro', nombre: { es: 'Centroamérica', en: 'Central America', pt: 'América Central' }, paises: ['gt', 'bz', 'hn', 'sv', 'ni', 'cr', 'pa'] },
  { id: 'caribe', nombre: { es: 'El Caribe', en: 'The Caribbean', pt: 'Caribe' }, paises: ['cu', 'do', 'ht', 'pr', 'jm', 'tt', 'bs', 'bb', 'lc', 'gd', 'vc', 'ag', 'dm', 'kn'] },
  { id: 'sur', nombre: { es: 'Sudamérica', en: 'South America', pt: 'América do Sul' }, paises: ['br', 'co', 'ar', 'pe', 've', 'cl', 'ec', 'bo', 'py', 'uy', 'gy', 'sr'] },
];

export { paises };
