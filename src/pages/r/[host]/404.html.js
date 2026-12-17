import { rutasRegion } from './_rutas.js';
import { nombreSitio, avisoIndependiente } from '../../../lib/regiones.js';
export const getStaticPaths = rutasRegion;
export function GET({ props: { r } }) {
  const s = nombreSitio(r);
  return new Response(`<!doctype html>
<html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Página no encontrada · ${s}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1rem"><h1>Página no encontrada</h1><p><a href="/">Ir a la portada de ${s}</a> · <a href="https://noticias-ia.com/">Noticias IA</a></p><p><small>${avisoIndependiente(r).es}</small></p></body></html>
`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
