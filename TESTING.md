# Reporte de testing (RA4)

Pruebas de MovieApp con Live Server, simulando dispositivos en las DevTools y abriendo la web en más de un navegador. Todos los recursos multimedia están en `src/media`.

## 1. Qué se ha probado

| Recurso | Dónde | Marcado |
|---|---|---|
| 21 imágenes | `index.html`, `mi-lista.html` | `<picture>` con `<source type="image/webp" srcset="…-400.webp 1x, ….webp 2x">` y `<img>` de respaldo `.jpg` (ver «Tamaño de los pósters» en el apartado 2) |
| Vídeo de portada | `index.html` | `<video>` con `<source>` `.webm` y `.mp4`, póster WebP, botón propio de pausa |
| Tráilers | «Ver tráiler» en la portada de Cars y en el menú «…» de las tarjetas de Cars y Spider-Man (`js/movies.js`) | `<video controls>` con `.webm` y `.mp4` |
| Sonido de entrada | Nada más entrar en la web, una vez por visita (`js/script.js`) | `<audio id="audio-entrada">` en el HTML de las tres páginas, con `<source>` `entrada.ogg` (por defecto) y `entrada.mp3` (respaldo) |
| Sonido de gota | Al pulsar «+ Mi lista» o el «+» de una tarjeta (`js/movies.js`) | `<audio id="audio-gota">` en `index.html` y `mi-lista.html`, con `<source>` `gota-de-agua.mp3` (por defecto) y `gota-de-agua.ogg` (respaldo) |
| Música de ambiente | Solo en `perfil.html`, bajo la tarjeta de «Editar perfil» y «Cerrar sesión» (`js/script.js`) | `<audio id="audio-musica-perfil" controls>` con `<source>` `musica-perfil.ogg` (por defecto) y `musica-perfil.mp3` (respaldo), dentro del desplegable «Ajustes de música» |
| Interruptor de sonido | Botón del altavoz en la cabecera de las tres páginas (`js/script.js`) | `<button id="sound-toggle" aria-pressed>`; silencia o activa a la vez el sonido de entrada, la gota y los tráilers, y recuerda la elección |

## 2. Capturas de las tres vistas, en escritorio, tablet y móvil

Las capturas se hicieron en Edge 159 con la emulación de dispositivo de las DevTools, con el servidor local: escritorio a 1440×900, tablet a 768×1024 y móvil a 390×844 (Pixel 8, escala ×2). Cada captura empieza arriba del todo, así que se ve **primero el encabezado** (logo, navegación, búsqueda, tema y acceso a perfil) y **debajo el contenido** de la página.

| Vista | Escritorio (1440×900) | Tablet (768×1024) | Móvil (390×844) |
|---|---|---|---|
| Explorador (`index.html`) | <img src="docs/capturas/escritorio-index.png" alt="Explorador en escritorio" width="640"> | <img src="docs/capturas/tablet-index.png" alt="Explorador en tablet" width="400"> | <img src="docs/capturas/movil-index.png" alt="Explorador en móvil" width="260"> |
| Mi lista (`mi-lista.html`) | <img src="docs/capturas/escritorio-mi-lista.png" alt="Mi lista en escritorio" width="640"> | <img src="docs/capturas/tablet-mi-lista.png" alt="Mi lista en tablet" width="400"> | <img src="docs/capturas/movil-mi-lista.png" alt="Mi lista en móvil" width="260"> |
| Perfil (`perfil.html`) | <img src="docs/capturas/perfil-escritorio.png" alt="Perfil en escritorio" width="640"> | <img src="docs/capturas/perfil-tablet.png" alt="Perfil en tablet" width="400"> | <img src="docs/capturas/perfil-movil.png" alt="Perfil en móvil" width="260"> |

| Vista | Qué demuestra |
|---|---|
| Explorador | Encabezado, portada con el vídeo (botón de pausa en tablet y móvil), buscador, filtros y fila de pósters adaptados a cada ancho |
| Mi lista | Encabezado, título con contador, pestañas y tarjetas; en escritorio con panel lateral de categorías, en tablet con las categorías sobre tres columnas de tarjetas y en móvil en dos columnas |
| Perfil | Encabezado completo y debajo la tarjeta del usuario, los ajustes de cuenta y, bajo la tarjeta del usuario, el desplegable «Ajustes de música»; en móvil, a una sola columna |

Comprobación hecha en cada una de las nueve capturas:

| Comprobación | Escritorio | Tablet | Móvil |
|---|---|---|---|
| Imágenes que cargan (Explorador / Mi lista) | 17 de 17 / 4 de 4 | 17 de 17 / 4 de 4 | 17 de 17 / 4 de 4 |
| Vídeo de portada (`motos-carrera-720p.webm`) | Correcto | Correcto | Correcto |

**Tamaño de los pósters.** Todos los pósters de las tarjetas (Explorador y Mi lista) están en el mismo tamaño, 400 px de ancho, en escritorio, tablet y móvil. El marcado es `srcset="…-400.webp 1x, ….webp 2x"`: está preparado para que las pantallas de mucha densidad (2x) usen los pósters grandes, de 800 px, y el resto usa los de 400 px.

La imagen grande se usa en otros dos casos:

- **Tráiler**: es el póster del `<video>` del tráiler (`poster="…/superheroe-libelula.webp"`). Se muestra mientras el vídeo no se ha cargado o no se puede mostrar. En la portada ocurre igual con `motos-portada.webp`.
- **Detalle de una película (pendiente)**: cuando exista esa vista, se podrá usar la imagen grande en dispositivos grandes.

## 3. Comprobaciones de carga en tres navegadores

La web se abrió desde un servidor local (1259 × 952 px) en **Chrome 159**, **Edge 159** y **Firefox 162** (este último con otro motor, Gecko). En cada navegador se recorrieron las tres páginas y se comprobó con JavaScript que las imágenes, el vídeo y los audios cargan sin error.

| Página | Chrome 159 | Edge 159 | Firefox 162 |
|---|---|---|---|
| Explorador | <img src="docs/capturas/chrome-index.jpg" alt="Explorador en Chrome" width="330"> | <img src="docs/capturas/edge-index.png" alt="Explorador en Edge" width="330"> | <img src="docs/capturas/firefox-index.png" alt="Explorador en Firefox" width="330"> |
| Mi lista | <img src="docs/capturas/chrome-mi-lista.jpg" alt="Mi lista en Chrome" width="330"> | <img src="docs/capturas/edge-mi-lista.png" alt="Mi lista en Edge" width="330"> | <img src="docs/capturas/firefox-mi-lista.png" alt="Mi lista en Firefox" width="330"> |
| Perfil | Brave (Chromium)<br><img src="docs/capturas/perfil-brave.png" alt="Perfil en Brave, navegador basado en Chromium" width="330"> | <img src="docs/capturas/perfil-edge.png" alt="Perfil en Edge" width="330"> | <img src="docs/capturas/perfil-firefox.png" alt="Perfil en Firefox" width="330"> |

Resultado de la comprobación, igual en los tres navegadores:

| Elemento | Explorador | Mi lista | Perfil |
|---|---|---|---|
| Imágenes (`<picture>`) | 17 de 17 cargan; el navegador elige `.webp` | 4 de 4 cargan; `.webp` | No tiene imágenes |
| Vídeo de portada | `motos-carrera-720p.webm`, `readyState` 4, sin error y en reproducción | No tiene | No tiene |
| Audio de entrada | `entrada.mp3` (el respaldo) decodifica (4,5 s); el formato por defecto, `entrada.ogg`, se comprueba en el apartado 4 | Igual | Igual |
| Audio de la gota | `gota-de-agua.mp3` decodifica (0,13 s) | Igual | Igual |

## 4. Carga de recursos en la pestaña Network

Estas tres capturas se hicieron en Chrome con las DevTools abiertas en la pestaña **Network**, con la limitación de red en **Slow 4G** para que cada petición se vea por separado. Muestran qué archivos se piden y en qué momento.

### 4.1. Al cargar la página

<img src="docs/capturas/chrome-red-carga-pagina.webp" alt="Network de Chrome al cargar el Explorador: documento, CSS, scripts, vídeo, audio e imágenes" width="900">

Todas las peticiones devuelven **200**. Por tipo:

| Tipo | Archivos | Qué se ve |
|---|---|---|
| **Audio (`media`)** | **`entrada.ogg`** y **`gota-de-agua.mp3`** | Los dos audios se piden al cargar la página, porque los `<audio>` están en el HTML con `preload="auto"`, aunque no suenen todavía |
| Vídeo (`media`) | `motos-carrera-720p.webm` | El navegador elige `.webm` y no `.mp4` |
| Imágenes (`webp`) | `motos-portada.webp` y los pósters `…-400.webp` | Todos los pósters son de 400 px en WebP, no el `.jpg` de respaldo, sea cual sea el tamaño del dispositivo |

Lo importante del audio en esta captura:

- **`entrada.ogg` es el audio que se sirve por defecto**; no se pide `entrada.mp3`, así que el navegador ha podido reproducir OGG y el respaldo no hace falta.
- El tipo es `media` y el estado 200, igual que el vídeo, y el audio de entrada tarda 1 ms.
- `gota-de-agua.mp3` también se precarga (`preload="auto"` en su `<audio>`), por eso aparece aquí aunque el sonido solo suene al pulsar «+ Mi lista».

### 4.2. Al abrir un tráiler (archivos nuevos)

<img src="docs/capturas/chrome-red-trailer.png" alt="Tráiler de Spider-Man: No Way Home en el modal, con los controles del reproductor, y la lista de archivos nuevos en Network" width="900">

Al pulsar «Ver tráiler» en Spider-Man: No Way Home se abre un modal con un `<video controls>` y aparecen **archivos nuevos** en la lista de Network, por debajo de los que se cargaron al abrir la página:

| Archivo nuevo | Tipo | Para qué |
|---|---|---|
| `superheroe-libelula.webp` | `webp` | Póster del tráiler (versión de 800 px) |
| `libelula-720p.webm` | `media` | El tráiler; se pide solo al abrirlo, no al cargar la página |
| `data:image/svg+xml…` (varios) | `svg+xml` | Iconos de los botones (cerrar, menú, pausa, volumen, pantalla completa); van incrustados en el CSS y salen de la caché de memoria, sin petición de red |

### 4.3. Página de Perfil (música de ambiente)

<img src="docs/capturas/chrome-red-perfil.png" alt="Network de Chrome al cargar el Perfil en vista móvil: perfil.html, CSS, scripts, musica-perfil.ogg, entrada.ogg y los iconos, todos con estado 200, y el desplegable Ajustes de música con el reproductor" width="900">

Captura de `perfil.html` en Chrome con la vista de móvil, la pestaña **Network** y **Slow 4G**. A la izquierda se ve la página con el desplegable «Ajustes de música», bajo la tarjeta de «Editar Perfil» y «Cerrar sesión», y su reproductor (`<audio controls>`) con la música ya reproducida hasta el final (0:25 / 0:25). A la derecha, los archivos que pide la página. Todas las peticiones devuelven **200**:

| Tipo | Archivos | Qué se ve |
|---|---|---|
| Documento, CSS y scripts | `perfil.html`, `custom.css`, `bootstrap.bundle.min.js`, `script.js` | Los mismos que en el resto de páginas; `script.js` es el que programa el inicio de la música a los 2 s |
| **Audio (`media`)** | **`musica-perfil.ogg`** | La música de ambiente. El navegador elige el formato **OGG** (el primero de los `<source>`); **no se pide `musica-perfil.mp3`**, así que el respaldo no hace falta |
| **Audio (`media`)** | **`entrada.ogg`** | El sonido de entrada, que también está en el HTML de Perfil |
| Imágenes (`svg`) | `logo-movieapp.svg` y varios `data:image/svg+xml…` | El logotipo (aparece dos veces: cabecera y pie) y los iconos del reproductor de audio (más opciones, reproducir, volumen y pausa); los `data:` los pone el propio navegador en sus controles y no hacen petición de red |

## 5. Resultado

- Las imágenes, el vídeo y el audio cargan sin errores en Chrome, Edge y Firefox en las tres páginas. La vista móvil se comprobó con la emulación de dispositivo de Edge.
- El sonido de entrada usa `entrada.ogg` por defecto y `entrada.mp3` como respaldo; el resto de formatos de respaldo (`.jpg`, `.mp4`) cubren los navegadores que no leen WebP o WebM.
- Si el navegador bloquea la reproducción automática, el sonido de entrada suena con el primer clic o tecla, sin romper la página.
- La música de ambiente del perfil lleva fundido de entrada y de salida, intenta empezar a los 2 s al 20 % de volumen (si el navegador lo bloquea, suena con el primer clic o tecla) y tiene `controls` para pausarla o cambiar el volumen, dentro del desplegable «Ajustes de música» bajo la tarjeta de «Editar perfil» y «Cerrar sesión». Está medida en Edge en tres tamaños y comprobada visualmente en Firefox.
- Las tres vistas muestran el encabezado y el contenido tanto en escritorio como en móvil.
- Firefox usa otro motor (Gecko) y reproduce todo igual: elige WebP y WebM, y decodifica los dos MP3. Los formatos de respaldo quedan como red de seguridad para navegadores más antiguos, como Safari, que no se ha probado.
