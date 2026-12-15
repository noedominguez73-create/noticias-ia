import { LANGS, IA_EN } from '../../../../../lib/i18n.js';
import { mexico, markdownCiudad } from '../../../../../lib/america.js';
export function getStaticPaths() {
  return LANGS.flatMap((lang) => mexico.regiones.flatMap((r) => r.ciudades.map((ci) => ({ params: { lang, iaen: IA_EN[lang], estado: r.slug, municipio: ci.slug }, props: { p: mexico, r, ci } }))));
}
export function GET({ params, props }) {
  return new Response(markdownCiudad(props.p, props.r, props.ci, params.lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
