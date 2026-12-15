import { LANGS, IA_EN, T, fmt } from '../../../../lib/i18n.js';
import { estados, markdownEstado } from '../../../../lib/estado.js';
import { mexico, rutaCiudad } from '../../../../lib/america.js';
export function getStaticPaths() {
  return LANGS.flatMap((lang) => estados.map((e) => ({ params: { lang, iaen: IA_EN[lang], estado: e.slug }, props: { e } })));
}
export function GET({ params, props }) {
  const lang = params.lang;
  let md = markdownEstado(props.e, lang);
  const reg = mexico.regiones.find((r) => r.slug === props.e.slug);
  if (reg.ciudades.length) {
    const lista = reg.ciudades.map((m) => `- [${m.nombre}](https://noticias-ia.com${rutaCiudad(lang, mexico, reg, m)}): ${fmt(m.poblacion, lang)}`).join('\n');
    md = md.replace(`\n## ${T.herramientas[lang]}`, `\n## ${T.municipios[lang]}\n\n${lista}\n\n## ${T.herramientas[lang]}`);
  }
  return new Response(md, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
