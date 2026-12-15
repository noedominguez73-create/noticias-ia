import { LANGS, IA_EN } from '../../../../lib/i18n.js';
import { estados, markdownEstado } from '../../../../lib/estado.js';
export function getStaticPaths() {
  return LANGS.flatMap((lang) => estados.map((e) => ({ params: { lang, iaen: IA_EN[lang], estado: e.slug }, props: { e } })));
}
export function GET({ params, props }) {
  return new Response(markdownEstado(props.e, params.lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
