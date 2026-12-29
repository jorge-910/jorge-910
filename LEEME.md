# jcarrillo.eu

Portfolio hecho con [Astro](https://astro.build). Cada pieza existe una sola vez y sale en español y en inglés.

## Verlo en tu ordenador

Necesitas Node 22 o superior.

```
npm install     (solo la primera vez)
npm run dev     abre http://localhost:4321 y se actualiza al guardar
npm run build   genera la web final en dist/
```

## Dónde está cada cosa

| Quiero cambiar... | Archivo |
| --- | --- |
| Colores, márgenes, tipografías | `src/estilos/variables.css` |
| Textos de portada, menú y contacto | `src/datos/textos.js` |
| Currículum del About | `src/datos/cv.js` |
| Un proyecto: textos, piezas y orden | `src/datos/proyectos/` |
| La estructura de una página | `src/vistas/` |
| Cabecera, pie, vídeo, bloque de la home | `src/componentes/` |
| El CSS de cada página | `src/estilos/` |
| Las animaciones | `src/estilos/animaciones.css` |
| Imágenes, vídeos y fuentes | `public/` |

## Añadir un proyecto

1. Sube las piezas a `public/img/projectes/nombre/`. Cada vídeo necesita un `.jpg` con el mismo nombre, que es su portada.
2. Copia un archivo de `src/datos/proyectos/` y cambia sus datos. El número del nombre marca el orden.
3. Los vídeos que pongas en la home necesitan una versión ligera en `public/img/inici/video/`, con el mismo nombre:

```
ffmpeg -i original.mp4 -an -vf scale=720:-2 -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -movflags +faststart public/img/inici/video/nombre.mp4
```

La página en los dos idiomas, el bloque de la home y el mapa del sitio se generan solos.

## Publicar

Al subir cambios a `main`, GitHub construye y publica la web. Límite de GitHub Pages: 1 GB en total.

## Portada y About

- El titular gigante está en `src/datos/textos.js` (`titular`): cada texto de la lista es una línea.
- Los retratos son `retrato-inicio.webp` (y su versión `-movil`) y `retrato-about.webp`, en `public/img/`. El del About tiene además una `-mascara`: marca la zona donde el titular pasa de negro a crema, y hay que rehacerla si cambias la foto.
- Los colores de los fondos salen de `src/estilos/variables.css`.

## Páginas de proyecto

- En cada archivo de `src/datos/proyectos/`, `color` es el fondo de la cabecera (`ocre`, `terracota`, `salvia` o `azul`) y `portada` la imagen que va al lado del nombre.
- El tamaño del nombre se ajusta solo a su longitud. El enlace al siguiente proyecto también sale solo.
- Cada sección puede llevar `texto` (una frase bajo el título) y cada pieza, `pie` (texto pequeño debajo).
- En la home, la primera pieza se recorta a 4:5. Con `entera: true` se ve completa.
