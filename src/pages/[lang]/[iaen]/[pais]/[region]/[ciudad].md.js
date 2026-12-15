import { LANGS, IA_EN } from '../../../../../lib/i18n.js';
import { paises, markdownCiudad } from '../../../../../lib/america.js';
export function getStaticPaths() {
  return LANGS.flatMap((lang) => paises.flatMap((p) => p.regiones.flatMap((r) => r.ciudades.map((ci) => ({ params: { lang, iaen: IA_EN[lang], pais: p.slug[lang], region: r.slug, ciudad: ci.slug }, props: { p, r, ci } })))));
}
export function GET({ params, props }) {
  return new Response(markdownCiudad(props.p, props.r, props.ci, params.lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
