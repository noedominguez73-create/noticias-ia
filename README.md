# noticias-ia.com

Periódico de desarrollo de tecnología de IA en español, inglés y portugués, hecho para que las IA lo lean y lo citen. Sitio estático con Astro, publicado en Cloudflare Pages.

## Comandos

- `npm install`
- `npm run build` genera el sitio en `dist/`
- `npm run dev` abre una vista previa local

## Dónde está cada cosa

- `src/data/estados.json`: los 32 estados de México (Censo 2020 de INEGI).
- `src/data/municipios-mx.json`: los 48 municipios de México con más habitantes (Censo 2020 de INEGI), sin Ciudad de México porque es una entidad.
- `src/data/america.json`: los 35 países de América (más Puerto Rico; México está en `estados.json`). 18 países tienen sus divisiones (ahora también República Dominicana y Costa Rica) (estados, provincias, departamentos...) y hay 149 ciudades de EE. UU. y Canadá. Los demás tienen solo el dato nacional. Cada país guarda su fuente (`censo`) y cada cifra viene del censo oficial más reciente de ese país.
- `src/lib/america.js`: contenido de las páginas de país, división y ciudad, en HTML y en Markdown.
- `src/data/herramientas.json`: herramientas de IA. Pon el enlace de afiliado en `afiliado` cuando lo tengas.
- `src/data/articulos.js`: los artículos (noticias, blog, etc.), cada uno en español, inglés y portugués, con sus fuentes y enlaces a páginas de país o estado. Para publicar uno nuevo, agrega un objeto a la lista; la página, su versión `.md`, la portada, la sección, `llms.txt` y `sitemap.xml` se actualizan solos.
- `src/lib/editorial.js`: datos del medio y del editor (Quiénes somos, Política editorial, JSON-LD de Organization).
- `src/lib/articulos.js`: rutas, JSON-LD (NewsArticle, OpinionNewsArticle, BlogPosting, TechArticle) y Markdown de los artículos.
- `src/lib/i18n.js`: secciones y textos en los tres idiomas.
- `src/lib/estado.js`: contenido de cada página "IA en [estado]", también en Markdown.
- `public/robots.txt`: abierto a los bots de IA.
- `/llms.txt` y `/sitemap.xml` se generan solos.

## Edición México en su subdominio

La Edición México (32 estados y sus municipios) se publica en https://mexico.noticias-ia.com (español en `/`, inglés en `/en/`, portugués en `/pt/`). `npm run build` corre `astro build` y luego `scripts/separar-mexico.mjs`, que saca esas páginas de `dist/` a `dist-mexico/`, cambia todos los enlaces al subdominio, deja redirecciones 301 de las rutas viejas (`dist/_redirects`) y genera `sitemap.xml`, `robots.txt` y `llms.txt` propios del subdominio. Se escriben igual que siempre en `src/`; no hay que tocar nada para publicarlas.

## Cloudflare Pages

Build command `npm run build`, output directory `dist`. El subdominio es un segundo proyecto de Pages (`noticias-ia-mexico`) con el mismo repo y el mismo build command, pero output directory `dist-mexico`. Astro 7 necesita Node 22.23.4 o superior; `.node-version` fija Node 22.
