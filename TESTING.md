# Reporte de testing (RA4)

Pruebas de MovieApp con Live Server, simulando dispositivos en las DevTools y abriendo la web en más de un navegador. Todos los recursos multimedia están en `src/media`.

## 1. Qué se ha probado

| Recurso | Dónde | Marcado |
|---|---|---|
| 21 imágenes | `index.html`, `mi-lista.html` | `<picture>` con `<source type="image/webp" srcset="… 400w, … 800w" sizes>` y `<img>` de respaldo `.jpg` |
| Vídeo de portada | `index.html` | `<video>` con `<source>` `.webm` y `.mp4`, póster WebP, botón propio de pausa |
| Tráilers | «Ver tráiler» en la portada de Cars y en el menú «…» de las tarjetas de Cars y Spider-Man (`js/movies.js`) | `<video controls>` con `.webm` y `.mp4` |
| Sonido de entrada | Nada más entrar en la web, una vez por visita (`js/script.js`) | `<audio>` con `<source>` `.ogg` y `.mp3` |
| Sonido de gota | Al pulsar «+ Mi lista» o el «+» de una tarjeta (`js/movies.js`) | `gota-de-agua.mp3` |

## 2. Capturas de las tres vistas, en escritorio y en móvil

Las capturas se hicieron en Edge 159 con la emulación de dispositivo de las DevTools, con el servidor local: escritorio a 1440×900 y móvil a 390×844 (Pixel 8, escala ×2). Cada captura empieza arriba del todo, así que se ve **primero el encabezado** (logo, navegación, búsqueda, tema y acceso a perfil) y **debajo el contenido** de la página.

| Vista | Escritorio (1440×900) | Móvil (390×844) |
|---|---|---|
| Explorador (`index.html`) | ![Explorador en escritorio](docs/capturas/escritorio-index.png) | ![Explorador en móvil](docs/capturas/movil-index.png) |
| Mi lista (`mi-lista.html`) | ![Mi lista en escritorio](docs/capturas/escritorio-mi-lista.png) | ![Mi lista en móvil](docs/capturas/movil-mi-lista.png) |
| Perfil (`perfil.html`) | ![Perfil en escritorio](docs/capturas/escritorio-perfil.png) | ![Perfil en móvil](docs/capturas/movil-perfil.png) |

| Vista | Qué demuestra |
|---|---|
| Explorador | Encabezado, portada con el vídeo (botón de pausa en móvil), buscador, filtros y fila de pósters adaptados a cada ancho |
| Mi lista | Encabezado, título con contador, pestañas y tarjetas; en escritorio con panel lateral de categorías y en móvil en dos columnas |
| Perfil | Encabezado completo y debajo la tarjeta del usuario y los ajustes de cuenta; en móvil, a una sola columna |

## 3. Comprobaciones de carga (Chrome 156, servidor local)

| Comprobación | Resultado |
|---|---|
| Las 16 imágenes del explorador se decodifican | Correcto (16 de 16) |
| Anchura de 375 px | El navegador elige `…-400.webp` |
| Vídeo de portada | Carga `motos-carrera-720p.webm` (`readyState` 4, sin error) |
| `canPlayType` | WebM, MP4, MP3 y OGG: `probably` |
| Sonido de entrada | Se reproduce al cargar la página, o con el primer clic si el navegador lo bloquea |
| Pulsar «+» en una tarjeta | Se reproduce `gota-de-agua.mp3` y el botón pasa a `aria-pressed="true"` |

## 4. Resultado

- Las imágenes, el vídeo y el audio cargan sin errores en Chrome y Edge, en móvil y escritorio.
- Los formatos de respaldo (`.jpg`, `.mp4`, `.mp3`) cubren los navegadores que no leen WebP, WebM u OGG.
- Si el navegador bloquea la reproducción automática, el sonido de entrada suena con el primer clic o tecla, sin romper la página.
- Las tres vistas muestran el encabezado y el contenido tanto en escritorio como en móvil.
- Pendiente: una captura en Firefox para tener un navegador que no sea Chromium.
