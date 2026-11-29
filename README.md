# jerolan.github.com

Sitio personal de Jerome Olvera, generado con Astro y publicado en [GitHub Pages](https://jerolan.github.io/).

## Desarrollo

Usa Node.js 24 y Bun 1.4.3.

```sh
bun install --frozen-lockfile
bun start
```

`bun run build` valida la colección de artículos y genera el sitio estático en `dist/`. Usa `bun run preview` para revisar ese resultado en el navegador.

## Publicar un artículo

Guarda el Markdown en `data/<slug>.md`. Conserva el nombre del archivo al editar un artículo publicado porque determina su ruta `/blog/<slug>`. El archivo de artículos se ordena por fecha, del más reciente al más antiguo.

Incluye `title`, `excerpt`, `date` (fecha ISO o fecha y hora ISO con zona), `cover.src` (ruta relativa a `public/images/`) y `cover.alt`. `author` es opcional. Guarda las imágenes en `public/images/` y enlázalas desde el cuerpo con rutas `/images/…`. Comprueba la portada, los créditos y la representación del Markdown en la compilación.

Un push a `main` activa el workflow **Deploy**, que compila Astro y publica `dist/` en la rama `gh-pages`. GitHub Pages sirve esa rama en el dominio actual.
