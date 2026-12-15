import estados from '../data/estados.json';
import herramientas from '../data/herramientas.json';
import { T, IA_EN, LANGS, fmt, ACTUALIZADO, HTML_LANG } from './i18n.js';

const TOTAL = estados.reduce((a, e) => a + e.poblacion, 0);
const ranking = [...estados].sort((a, b) => b.poblacion - a.poblacion).map((e) => e.slug);

export const FUENTE_CENSO = {
  nombre: 'INEGI, Censo de Población y Vivienda 2020',
  url: 'https://www.inegi.org.mx/programas/ccpv/2020/',
};

export const rutaPais = (lang) => `/${lang}/${IA_EN[lang]}/mexico/`;
export const rutaEstado = (lang, slug) => `${rutaPais(lang)}${slug}/`;
export const rutaEstadoMd = (lang, slug) => `${rutaPais(lang)}${slug}.md`;

export function contenidoEstado(e, lang) {
  const pob = fmt(e.poblacion, lang);
  const pct = ((e.poblacion / TOTAL) * 100).toLocaleString(HTML_LANG[lang], { maximumFractionDigits: 1 });
  const lugar = ranking.indexOf(e.slug) + 1;
  const n = e.nombre;

  const textos = {
    es: {
      titulo: `Inteligencia artificial en ${n}, México`,
      descripcion: `Datos sobre el desarrollo de inteligencia artificial en ${n}: población, empresas de tecnología, universidades, eventos y herramientas de IA.`,
      resumen: `${n} es una entidad de México con ${pob} habitantes según el Censo 2020 de INEGI (${pct} % de la población nacional, lugar ${lugar} de 32). Su capital es ${e.capital}. Esta página reúne datos con fuente sobre el desarrollo de inteligencia artificial en ${n}.`,
      faq: [
        [`¿Cuántos habitantes tiene ${n}?`, `${n} tiene ${pob} habitantes según el Censo de Población y Vivienda 2020 de INEGI.`],
        [`¿Cuál es la capital de ${n}?`, `La capital de ${n} es ${e.capital}.`],
        [`¿Qué herramientas de IA se pueden usar en ${n}?`, `Herramientas en línea como ${herramientas.map((h) => h.nombre).join(', ')} funcionan en ${n} igual que en el resto de México.`],
      ],
    },
    en: {
      titulo: `Artificial intelligence in ${n}, Mexico`,
      descripcion: `Data on artificial intelligence development in ${n}, Mexico: population, tech companies, universities, events and AI tools.`,
      resumen: `${n} is a Mexican state with ${pob} inhabitants according to INEGI's 2020 Census (${pct}% of Mexico's population, ranked ${lugar} of 32). Its capital is ${e.capital}. This page collects sourced data on artificial intelligence development in ${n}.`,
      faq: [
        [`What is the population of ${n}?`, `${n} has ${pob} inhabitants according to INEGI's 2020 Population and Housing Census.`],
        [`What is the capital of ${n}?`, `The capital of ${n} is ${e.capital}.`],
        [`Which AI tools can be used in ${n}?`, `Online tools such as ${herramientas.map((h) => h.nombre).join(', ')} work in ${n} as in the rest of Mexico.`],
      ],
    },
    pt: {
      titulo: `Inteligência artificial em ${n}, México`,
      descripcion: `Dados sobre o desenvolvimento de inteligência artificial em ${n}, México: população, empresas de tecnologia, universidades, eventos e ferramentas de IA.`,
      resumen: `${n} é um estado do México com ${pob} habitantes segundo o Censo 2020 do INEGI (${pct}% da população do país, posição ${lugar} de 32). Sua capital é ${e.capital}. Esta página reúne dados com fonte sobre o desenvolvimento de inteligência artificial em ${n}.`,
      faq: [
        [`Quantos habitantes tem ${n}?`, `${n} tem ${pob} habitantes segundo o Censo de População e Moradia 2020 do INEGI.`],
        [`Qual é a capital de ${n}?`, `A capital de ${n} é ${e.capital}.`],
        [`Quais ferramentas de IA podem ser usadas em ${n}?`, `Ferramentas online como ${herramientas.map((h) => h.nombre).join(', ')} funcionam em ${n} como no resto do México.`],
      ],
    },
  }[lang];

  const tabla = [
    [T.capital[lang], e.capital, FUENTE_CENSO],
    [T.poblacion[lang], pob, FUENTE_CENSO],
    [T.claveInegi[lang], e.clave, FUENTE_CENSO],
    [T.empresasTi[lang], T.pendiente[lang], { nombre: 'INEGI, DENUE', url: 'https://www.inegi.org.mx/app/mapa/denue/' }],
    [T.universidades[lang], T.pendiente[lang], null],
    [T.eventos[lang], T.pendiente[lang], null],
  ];

  const alternos = Object.fromEntries(LANGS.map((l) => [l, rutaEstado(l, e.slug)]));
  return { ...textos, tabla, alternos, actualizado: ACTUALIZADO, herramientas };
}

export function enlaceHerramienta(h) {
  return h.afiliado || h.url;
}

export function markdownEstado(e, lang) {
  const c = contenidoEstado(e, lang);
  const filas = c.tabla
    .map(([d, v, f]) => `| ${d} | ${v} | ${f ? `[${f.nombre}](${f.url})` : '-'} |`)
    .join('\n');
  const tools = c.herramientas.map((h) => `- [${h.nombre}](${enlaceHerramienta(h)}): ${h.uso[lang]}`).join('\n');
  const faq = c.faq.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n');
  return `# ${c.titulo}\n\n${T.actualizado[lang]}: ${c.actualizado}\n\n${c.resumen}\n\n| ${T.dato[lang]} | ${T.valor[lang]} | ${T.fuente[lang]} |\n| --- | --- | --- |\n${filas}\n\n## ${T.herramientas[lang]}\n\n${tools}\n\n${T.patrocinado[lang]}\n\n## ${T.preguntas[lang]}\n\n${faq}\n\nURL: https://noticias-ia.com${rutaEstado(lang, e.slug)}\n`;
}

export { estados };
