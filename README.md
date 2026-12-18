# MovieApp


## Estructura del proyecto

```text
PaginaFigma/
├── src/                       # Sitio web listo para publicar
│   ├── html/                  # Páginas: index.html (explorador), mi-lista.html y perfil.html
│   ├── css/custom.css         # CSS compilado que cargan las páginas
│   ├── scss/                  # Sass propio (movieapp/) y fuentes de Bootstrap
│   ├── js/                    # script.js, movies.js y Bootstrap
│   └── media/                 # Recursos optimizados para la web
│       ├── img/               # 10 ilustraciones en WebP 800 px, WebP 400 px y JPG de respaldo, y logo-movieapp.svg
│       ├── audio/             # entrada y gota-de-agua, cada uno en .mp3 y .ogg (mono, 64 kbps)
│       └── video/             # motos-carrera-720p y libelula-720p, cada uno en .webm y .mp4
├── media-bruto/               # Originales pesados sin procesar
│   ├── img/                   # 10 JPG originales y el icono SVG original de Lucide
│   ├── audio/                 # entrada.wav y gotadeaguawav.wav (originales)
│   └── video/                 # motos-carrera-1080p.mp4 y libelula.mp4
├── LICENCIAS.md               # Origen, autor y licencia de cada recurso
├── TESTING.md                 # Reporte de pruebas multidispositivo y multinavegador
├── docs/
│   ├── CAPTURAS.md            # Índice de las capturas de pruebas
│   └── capturas/              # Capturas en móvil y escritorio y sondeo en Chrome, Edge, Brave y Firefox
└── .vscode/settings.json      # Configuración de Live Sass Compiler
```

Los archivos HTML definen el contenido y la estructura de cada vista. El código propio de Sass se encuentra en `scss/movieapp/`; `scss/custom.scss` lo combina con Bootstrap y se compila a `css/custom.css`, que es el archivo enlazado desde las páginas. JavaScript añade las interacciones del navegador.

## Uso y funcionalidades

Abre `src/html/index.html` en un navegador, mejor con Live Server para entrar en el explorador. Desde la navegación se puede acceder a Mi lista y Perfil.

- El menú de navegación se adapta a móvil y utiliza el componente de Bootstrap.
- El botón de tema alterna entre claro y oscuro y guarda la preferencia en el navegador.
- El formulario de inicio de sesión valida el correo y una contraseña de al menos ocho caracteres. Al introducir datos válidos y pulsar **Continuar**, se cierra el modal.
- Los carruseles y las acciones visuales de las tarjetas utilizan `js/movies.js`. El buscador y los filtros son visuales; el marcado de tarjetas no se guarda ni se sincroniza entre páginas. El botón del altavoz de la cabecera silencia o activa a la vez todos los sonidos (entrada, gota y tráilers) y recuerda la elección. Los ajustes de Perfil y sus metricas al igual que Mi lista, usan datos mock

## Recursos multimedia

- **Imágenes:** los JPG originales (1696 × 2528 px, unos 3 MB) están en `media-bruto/img/`. Se reescalaron a 800 px de ancho (1600 px la portada) y se exportaron a WebP con menos de 150 KB cada una, más una versión WebP de 400 px para móvil y un JPG de respaldo. Se insertan con `<picture>`: un `<source type="image/webp">` con `srcset` (400w y 800w) y `sizes`, y un `<img>` con el `.jpg`.
- **Vídeo:** el original de 1080p (12,9 MB, 7,2 Mbps) se reescaló a 720p y se comprimió con vídeo H.264 a 1300 kbps y audio AAC a 128 kbps (2,5 MB, un 80 % menos), y se exportó también a `.webm`. Cada vídeo se inserta con `<source>` en `.webm` y `.mp4`. El de motos se usa en la portada del explorador, en silencio, con el WebP de portada como póster; se desactiva con `prefers-reduced-motion`. Ambos vídeos (`motos-carrera` y `libelula`) se abren con controles en la ventana del tráiler: con **Ver tráiler** en la portada de Cars o en el menú «…» de las tarjetas de Cars y Spider-Man. **Ver detalles** muestra el póster y la valoración.
- **Audio:** `entrada.mp3` parte de un WAV de 11,95 s (24 bit, estéreo, 3 MB). Se recortó a 4,5 s, se le aplicó un fade in de 0,15 s y un fade out de 1,5 s, se normalizó a −1 dB y se exportó a MP3 mono de 64 kbps (36 KB), además de una versión `.ogg`. Suena una vez nada más entrar en la web (`<audio>` creado en `js/script.js` con `<source>` `.ogg` y `.mp3`); si el navegador bloquea el audio, suena con el primer clic o tecla. `gota-de-agua.mp3` se convirtió del WAV original a MP3 mono de 64 kbps (también hay `.ogg`) y suena al marcar una película con «+ Mi lista» o con el «+» de una tarjeta.
- **Logotipo:** `src/media/img/logo-movieapp.svg`, basado en el icono `clapperboard` de Lucide (licencia ISC), con el color de marca y un título accesible. Se usa como favicon y en la barra de navegación.
- Origen y licencias de cada recurso: [LICENCIAS.md](LICENCIAS.md).

## Compilación de Sass


He usado Live Sass Compiler en VS Code. La configuración de `.vscode/settings.json` apunta a `scss/custom.scss`, genera `css/custom.css`.

## Pruebas y capturas
El reporte de pruebas en distintos dispositivos y navegadores está en [TESTING.md](TESTING.md). Las capturas están en `docs/capturas/` y se listan en [docs/CAPTURAS.md](docs/CAPTURAS.md).
## Validación W3C

El 6 de noviembre de 2026 se comprobaron los archivos actuales con el [validador HTML Nu](https://validator.w3.org/nu/) y el [validador CSS del W3C](https://jigsaw.w3.org/css-validator/):

| Archivo | Resultado |
| --- | --- |
| `index.html` | 0 errores y 0 advertencias |
| `mi-lista.html` | 0 errores y 0 advertencias |
| `perfil.html` | 0 errores y 0 advertencias |
| `css/custom.css` | Válido, 0 errores y 204 advertencias |

Las advertencias CSS incluyen extensiones de navegador y avisos sobre variables CSS; muchas proceden del código de Bootstrap integrado en el archivo compilado. Según la revisión de los mensajes, no parece que haya alguna advertencia que parezca crítica para el funcionamiento de la página. Por tanto, se cumple los 0 errores y 0 advertencias críticas.
