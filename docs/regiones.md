# Periódicos regionales de IA (subdominios)

Diez periódicos regionales («El Norte IA del Centro», «El Informador IA del Centro», …; el nombre del periódico de cada ciudad + "IA del Centro", con aviso visible de sitio independiente) definidos en `src/data/regiones-mx.js`.

## Cómo se sirven (sin proyectos de Pages extra)

1. `astro build` genera cada región en `dist/r/<host>/` (p. ej. `dist/r/monterrey.noticias-ia.com/`),
   con portada en español (`/`), inglés (`/en/`) y portugués (`/pt/`), más `robots.txt`, `sitemap.xml`,
   `llms.txt`, `favicon.svg` y `404.html`. El CSS va en línea; todos los enlaces son absolutos.
2. Los subdominios se agregan como dominios personalizados del MISMO proyecto de Pages `noticias-ia`
   (límite: 100 dominios por proyecto). No hay builds extra.
3. Una regla de Cloudflare (Rules > URL Rewrite) cambia la ruta según el subdominio:
   - Si: `http.host in {"monterrey.noticias-ia.com" ...} and not starts_with(http.request.uri.path, "/r/")`
   - Ruta dinámica: `concat("/r/", http.request.headers["host"][0], http.request.uri.path)`
   - Si Cloudflare no acepta la cabecera en la expresión, una regla por subdominio:
     `http.host eq "monterrey.noticias-ia.com" and not starts_with(http.request.uri.path, "/r/")` →
     `concat("/r/monterrey.noticias-ia.com", http.request.uri.path)` (el plan gratis permite 10 reglas).
4. `robots.txt` principal bloquea `/r/` en noticias-ia.com para que no haya copias; cada subdominio tiene
   su propio robots.txt.

Para agregar una región: añadirla a `regiones-mx.js`, conectar el subdominio en Pages y sumarlo a la regla.
