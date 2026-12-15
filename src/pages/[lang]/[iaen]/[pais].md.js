import { LANGS, IA_EN } from '../../../lib/i18n.js';
import { paises, markdownPais } from '../../../lib/america.js';
export function getStaticPaths() {
  return LANGS.flatMap((lang) => paises.map((p) => ({ params: { lang, iaen: IA_EN[lang], pais: p.slug[lang] }, props: { p } })));
}
export function GET({ params, props }) {
  return new Response(markdownPais(props.p, params.lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
