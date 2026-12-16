import { rutasRegion } from './_rutas.js';
import { urlRegion } from '../../../lib/regiones.js';
export const getStaticPaths = rutasRegion;
export function GET({ props: { r } }) {
  const bots = ['*', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended'];
  return new Response(`${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n')}\nSitemap: ${urlRegion(r, 'es')}sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
