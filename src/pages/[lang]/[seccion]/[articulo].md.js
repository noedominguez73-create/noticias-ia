import { LANGS } from '../../../lib/i18n.js';
import { todos, seccionDe, markdownArticulo } from '../../../lib/articulos.js';
export function getStaticPaths() {
  return LANGS.flatMap((lang) => todos.map((a) => ({ params: { lang, seccion: seccionDe(a).slug[lang], articulo: a.slug[lang] }, props: { a } })));
}
export function GET({ params, props }) {
  return new Response(markdownArticulo(props.a, params.lang), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
