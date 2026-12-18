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

## 2. Capturas en distintos dispositivos y navegadores

| Captura | Dispositivo | Navegador | Qué demuestra |
|---|---|---|---|
| ![iPhone](docs/capturas/chrome-iphone-index.jpg) | iPhone | Chrome | Portada con el vídeo, pósters y botones adaptados a móvil |
| ![Android](docs/capturas/chrome-android-perfil-audio.jpg) | Android | Chrome | Vista de Perfil en Android (capturada con una versión anterior, que incluía un reproductor de audio) |
| ![Tablet](docs/capturas/edge-tablet-index.png) | Tablet | Edge | Portada y fila de pósters con el vídeo en marcha |
| ![Escritorio](docs/capturas/edge-escritorio-index.png) | Escritorio | Edge | Cabecera completa, portada y carrusel |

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

- Las imágenes, el vídeo y el audio cargan sin errores en Chrome y Edge, en móvil, tablet y escritorio.
- Los formatos de respaldo (`.jpg`, `.mp4`, `.mp3`) cubren los navegadores que no leen WebP, WebM u OGG.
- Si el navegador bloquea la reproducción automática, el sonido de entrada suena con el primer clic o tecla, sin romper la página.
- Pendiente: una captura en Firefox para tener un navegador que no sea Chromium.
