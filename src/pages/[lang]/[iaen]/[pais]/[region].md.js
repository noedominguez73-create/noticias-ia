import { LANGS, IA_EN } from '../../../../lib/i18n.js';
import { paises, markdownRegion } from '../../../../lib/america.js';
export function getStaticPaths() {
  return LANGS.flatMap((lang) => paises.flatMap((p) => p.regiones.map((r) => ({ params: { lang, iaen: IA_EN[lang], pais: p.slug[lang], region: r.slug }, props: { p, r } }))));
}
export function GET({ params, props }) {
  return new Response(markdownRegion(props.p, props.r, params.lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
