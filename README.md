# LIVINEX · Tienda de colágenos Nutrideli (Naturlab)

Tienda estática mobile-first (HTML + CSS + JS puro). Los pedidos se cierran por WhatsApp.

## Antes de publicar
1. Cambia `TELEFONO` en `js/app.js` (formato `57` + celular, ej. `573001234567`).
2. Sube las fotos a `img/` con los nombres que aparecen en `js/productos.js`.
3. Fotos extra (parte posterior, preparación): agrégalas al arreglo `imagenes` del producto.
4. Video: añade `video: "img/preparacion.mp4"` y (opcional) `poster: "img/poster.webp"` al producto.

## Estructura
- `index.html` / `producto.html`: páginas (el encabezado, menú, carrito y footer se generan en `js/app.js`)
- `js/productos.js`: catálogo · `js/home.js`: inicio · `js/producto.js`: ficha
- `css/styles.css`: estilos
