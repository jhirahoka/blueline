# Plan técnico: 001-landing-blueline

Fuentes: [spec.md](spec.md) y [evidencias/decisiones-diseno.md](evidencias/decisiones-diseno.md) (en adelante, «DD»). Tareas: [tasks.md](tasks.md).
Proyecto: `blueline`. Rama de trabajo: `feature/001-landing-blueline` desde `develop`.

## 1. Resumen

Landing de una página, en español, dark por defecto, con el concepto «Cristalización» (DD §2): un único objeto 3D, el Núcleo, pasa de metal líquido a constelación a lo largo de las 4 estaciones. HTML, CSS y JS estáticos (módulos ES nativos) más three.js copiado en local. Sin framework, sin compilación, sin CDN, sin backend.

**Este proyecto no usa Angular:** nada de Angular CLI, TypeScript, `package.json`, `npm install` en el proyecto ni empaquetadores.

## 2. Stack y versiones fijadas

| Elemento | Decisión | Versión | Archivos copiados al proyecto |
|---|---|---|---|
| 3D | three.js núcleo + `RoomEnvironment` | `three@0.187.0` | `vendor/three/three.module.js`, `three.core.js`, `addons/environments/RoomEnvironment.js`, `LICENSE` |
| Display | Bricolage Grotesque variable, ejes `wght` 200-800 y `wdth` 75-100 | `@fontsource-variable/bricolage-grotesque@5.3.2` | `bricolage-grotesque-latin-standard-normal.woff2`, `…-latin-ext-standard-normal.woff2`, `LICENSE` |
| Texto | Inter variable, eje `wght` | `@fontsource-variable/inter@5.3.2` | `inter-latin-wght-normal.woff2`, `inter-latin-ext-wght-normal.woff2`, `LICENSE` |
| Servidor | `tools/servidor.mjs` con `node:http`, `node:fs`, `node:path` | Node ≥ 20 (instalado 26.13) | — |
| Imágenes | ImageMagick `magick`, WebP | 7.1.2 (equipo) | — |

Motivos y notas:
- three 0.187.0 no publica módulo minificado: `three.module.js` importa `./three.core.js`; se aceptan sin minificar (solo se descargan con WebGL). `RoomEnvironment.js` importa el especificador desnudo `three`, así que `index.html` declara un **import map** (`"three": "./vendor/three/three.module.js"`), sin compilación. El archivo se copia sin modificar.
- Fontsource: los `.woff2` se copian a `assets/fonts/` con `@font-face` propios (`font-weight: 200 800; font-stretch: 75% 100%` para Bricolage; `unicode-range` latin y latin-ext). `preload` solo de `bricolage-grotesque-latin-standard-normal.woff2` e `inter-latin-wght-normal.woff2`.
- Servidor propio en lugar de `python -m http.server`: en Windows, Python puede servir `.js` como `text/plain` y los módulos ES lo rechazan.

Obtención reproducible, en una carpeta temporal fuera del proyecto: `npm pack three@0.187.0 @fontsource-variable/bricolage-grotesque@5.3.2 @fontsource-variable/inter@5.3.2`, extraer y copiar los archivos citados. Los tarballs no se versionan.

## 3. Estructura de archivos

```text
index.html                    marcado completo, import map, preloads
favicon.svg                   glifo de cristal
.gitignore                    assets/img/*.png (originales de Copilot)
assets/css/styles.css
assets/js/main.js             añade .js a <html>, inicia módulos aislando fallos
assets/js/movimiento.js       prefers-reduced-motion con escucha de cambios
assets/js/navegacion.js       navbar compacta, menú móvil
assets/js/revelados.js        entrada del Hero y revelados de secciones
assets/js/estaciones.js       escenario fijo, estación activa, dial
assets/js/interacciones.js    foco de luz del bento, inclinación, CTA magnético
assets/js/nucleo.js           detección WebGL, import() de escena, pausa, viaje
assets/js/escena.js           escena three.js del Núcleo
assets/fonts/                 4 woff2 + LICENSE-bricolage.txt + LICENSE-inter.txt
assets/img/                   hero-camara.webp, hero-camara-960.webp, cristal-fallback.webp, cta-materia.webp
vendor/three/                 ver sección 2
tools/servidor.mjs            servidor local (no lo carga la página)
tools/verificar.mjs           verificador estático (no lo carga la página)
README.md                     documentación del proyecto
```

`tools/` solo sirve y verifica; no es paso de compilación (criterio 7).

## 4. Arquitectura del front-end

### 4.1 Mejora progresiva

1. **HTML sin JS** completo: todo el contenido visible, estaciones como tarjetas con glifo SVG, `cristal-fallback` visible sobre `hero-camara`, FAQ con `<details>` nativo, enlaces del nav en fila desplazable (botón «Menú» oculto sin JS).
2. **CSS**: tokens de DD §3, mobile-first (cortes 768 y 1024 px), animaciones decorativas solo en `@media (prefers-reduced-motion: no-preference)`; bloque `reduce` al final; `@supports not (backdrop-filter: blur(1px))` → `--surface`.
3. **JS** añade `.js` a `<html>` y activa comportamientos. Cada módulo comprueba su raíz y no lanza si falta. Las clases que ocultan contenido para revelarlo solo las añade JS.

### 4.2 Módulos

Cada módulo exporta una función `iniciarX()`; `main.js` las llama dentro de `try/catch` con `console.info` (consola sin errores, criterios 13 y 15).

| Módulo | Responsabilidad | DD |
|---|---|---|
| `movimiento.js` | `movimientoReducido()` y `alCambiarMovimiento(cb)` sobre `matchMedia('(prefers-reduced-motion: reduce)')` | §5 |
| `navegacion.js` | Navbar compacta tras 80 px; menú < 1024 px: `aria-expanded`, `aria-controls`, panel a pantalla completa, trampa de foco, Esc y cierre por enlace con retorno del foco, bloqueo de scroll | §4.1 |
| `revelados.js` | Entrada del Hero (palabras del h1 en `span aria-hidden`, h1 con `aria-label`) y revelados una vez al 85 % de la vista; nada con movimiento reducido | §5 |
| `estaciones.js` | Activa el modo escenario solo con `(min-width: 1024px)`, movimiento permitido y Núcleo listo; si cambia cualquiera, vuelve a tarjetas en vivo. `IntersectionObserver` elige el artículo central; actualiza contador 01-04, `aria-current="step"` del dial y llama a `alCambiarEstacion(n)`. Cada arco del dial es un `button` (≥ 44×44) que desplaza a su artículo | §4.3, §5 |
| `interacciones.js` | Solo con `(pointer: fine)` y movimiento permitido: `--mx/--my` en teselas del bento, inclinación de testimonios, CTA magnético (máx. 8 px) | §4.4, §4.5, §4.7 |
| `nucleo.js` | Detecta WebGL (`webgl2`/`webgl` en `try/catch`); sin WebGL o si falla `import('./escena.js')`, pone `no-webgl` en `<html>` y deja `cristal-fallback`. Con escena: oculta el respaldo tras el primer fotograma, pausa por `IntersectionObserver` y `document.hidden`, calcula el progreso del viaje Hero → escenario con `scroll` pasivo + `rAF`, renderiza un fotograma estático con movimiento reducido (en vivo), y ante `webglcontextlost` vuelve al respaldo. Devuelve el controlador (o `null`) | §5, §6, §7 |
| `escena.js` | Construye la escena de DD §6 (renderer, `RoomEnvironment` + PMREM, 2 luces puntuales, 4 estados del Núcleo, transiciones de 900 ms con `ease-in-out`, inclinación al puntero máx. 12°) | §6 |

**Única interfaz introducida**: `crearEscena(canvas, { reducido }) → { establecerEstado(n), establecerViaje(t), iniciar(), detener(), renderEstatico(), destruir() }`. Se justifica porque `escena.js` se importa de forma dinámica (no descargar three.js sin WebGL) y dos módulos la gobiernan: `nucleo.js` (ciclo de vida, viaje, pausa) y `estaciones.js` (estado 1-4). `main.js` las conecta: `const nucleo = await iniciarNucleo(); iniciarEstaciones({ alCambiarEstacion: nucleo?.establecerEstado, nucleoListo: Boolean(nucleo) })`. No hay bus de eventos, clases ni estado global.

### 4.3 CSS

Un solo `styles.css`, en este orden: `@font-face`, `:root` (todos los hex y tokens de DD §3, únicos lugares con hex), base y accesibilidad (`:focus-visible` lima, `.sr-only`, enlace de salto, `scroll-margin-top: 96px`, `overflow-x: clip` en `body`, grano SVG), componentes (botones píldora, chips, vidrio, tarjetas), secciones en orden, estados JS (`.js`, `.no-webgl`, `.modo-escenario`, `.nucleo-listo`) y `@media (prefers-reduced-motion: reduce)` al final.

## 5. Decisiones UX/UI integradas

DD es vinculante (copy literal, tokens, tamaños, `alt`). El plan solo fija dónde se implementa cada decisión.

| Tema | DD | Dónde | Criterios |
|---|---|---|---|
| Concepto no editorial: objeto escultórico, tipografía cinética, vidrio espacial | §2 | Todo | 6 |
| Color y contraste (`--ultramar` nunca en texto < 24 px; `--acid` solo acción y foco) | §3 | `:root`, componentes | 6, 11 |
| Tipografía alojada y escala | §3 | `@font-face`, preloads | 8, 11, 14 |
| Espacio, radios, sombras, grano, duraciones | §3 | Tokens y componentes | 6, 12 |
| Orden y landmarks: salto, `header`/`nav`, `main` con `#inicio`, `#estaciones`, `#beneficios`, `#testimonios`, `#preguntas`, `#contacto`, `footer` | §4 | `index.html` | 1, 11 |
| Navbar píldora y menú móvil | §4.1 | `index.html`, `navegacion.js` | 9, 11, 14 |
| Hero con `hero-camara` a sangre (`srcset` 960/1920, `fetchpriority="high"`) y Núcleo | §4.2 | `index.html`, `nucleo.js`, `escena.js` | 4, 5, 12, 13 |
| 4 estaciones (`<ol>` de `article`, copy literal, escenario fijo) | §4.3 | `index.html`, `estaciones.js` | 2, 12, 14 |
| Bento de 6 beneficios | §4.4 | `index.html`, `interacciones.js` | 1 |
| Testimonios ilustrativos con chip visible, carrusel `scroll-snap` móvil (región con `aria-label`, `tabindex="0"`) | §4.5 | `index.html`, CSS | 10, 11, 14 |
| FAQ `<details>/<summary>` | §4.6 | `index.html`, CSS | 11 |
| CTA final con `cta-materia` (`alt=""`) y velo | §4.7 | `index.html`, CSS, `interacciones.js` | 9 |
| Footer | §4.8 | `index.html` | 1, 9 |
| Movimiento y movimiento reducido en vivo | §5 | `movimiento.js` y consumidores | 12 |
| Respaldos (sin WebGL, sin `backdrop-filter`, sin JS) | §7 | `nucleo.js`, CSS | 13, 15 |
| Responsive 375/1366 | §8 | CSS | 4, 14 |
| Imágenes y `alt` | §9 | `assets/img/`, `index.html` | 5 |

CTA: todos los `mailto:` usan `hola@blueline.example`; el del Hero lleva el `subject` de DD §4.2. Contenido provisional (correo, testimonios, FAQ) se marca en el README (criterio 10).

## 6. Verificación

### 6.1 Verificador estático `tools/verificar.mjs`

Node sin dependencias, mensajes en español, código de salida 0/1. Se escribe **antes** de `index.html` (empieza en rojo) y debe acabar en verde. Comprueba:

1. `<html lang="es">`, `meta viewport` sin bloqueo de zoom, un único `<h1>`.
2. Orden: `header`, `#inicio`, `#estaciones`, `#beneficios`, `#testimonios`, `#preguntas`, `#contacto`, `footer`; cada `section` con `aria-labelledby` a un `id` existente.
3. `#estaciones` contiene exactamente 4 `article` con `h3` Requerimiento, Codificación, Aprobación, Despliegue en ese orden.
4. Todo `<img>` tiene `alt`, `width`, `height` y su archivo existe; presupuestos WebP de DD §9 (Hero 1920 ≤ 300 KB, cristal ≤ 150 KB, CTA ≤ 250 KB).
5. Todo `href` es `mailto:hola@blueline.example` (con o sin `?subject=`) o `#id` existente.
6. Sin `http(s)://` ni `//` en `src`, `href`, `url()`, `@import`, `import` e import map de `index.html`, `styles.css` y `assets/js/*.js` (se excluye `vendor/`).
7. Existen todos los `url()` de `@font-face`, los destinos del import map y los `import` relativos.
8. Fuera de `:root`, `styles.css` no tiene hex; contiene `prefers-reduced-motion`.

### 6.2 Chrome headless (servidor en `http://127.0.0.1:4173/`)

```text
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --window-size=1366,768 --screenshot=<ruta>\landing-1366.png http://127.0.0.1:4173/
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --window-size=375,812 --screenshot=<ruta>\landing-375.png http://127.0.0.1:4173/
```

La de 1366×768 prueba el criterio 4. Las finales prueban el criterio 16.

### 6.3 Comprobación manual en Chrome (375×812 y 1366×768)

- `document.documentElement.scrollWidth <= innerWidth` en `true` recorriendo toda la página (14).
- Objetivos ≥ 44×44 a 375: «Menú», CTA, `summary`, arcos del dial, enlaces del footer (14).
- Teclado: Tab completo con foco visible y no tapado por la navbar; menú con Esc y retorno; FAQ con Enter/Espacio; carrusel enfocable (11).
- DevTools > Rendering > `prefers-reduced-motion: reduce`, alternado en vivo: sin entrada, revelados, inclinaciones, magnetismo ni viaje; estaciones en tarjetas; Núcleo estático o respaldo (12).
- Chrome con `--disable-webgl --disable-3d-apis --user-data-dir=<temporal>`: `cristal-fallback`, tarjetas, contenido completo, sin petición a `vendor/three/`, consola sin errores (13).
- Network: todo contra `127.0.0.1:4173`; consola sin errores ni 404 (8, 15).
- Contraste puntual con DevTools: texto del Hero sobre la imagen, tarjetas de vidrio, CTA final con velo (11).

## 7. Imágenes

Los 3 PNG ya existen y están revisados (`evidencias/imagenes.md`, I1-I3, una sesión por imagen). La implementación los convierte:

```text
magick hero-camara.png -strip -quality 78 hero-camara.webp
magick hero-camara.png -resize 960x -strip -quality 78 hero-camara-960.webp
magick cristal-fallback.png -strip -quality 78 cristal-fallback.webp
magick cta-materia.png -strip -quality 78 cta-materia.webp
```

Si un WebP supera su presupuesto, bajar la calidad de 5 en 5 hasta 60 y anotarlo. Los PNG se excluyen con `.gitignore` y se conservan en disco. Si hiciera falta una imagen nueva, se pide en una sesión nueva con contexto limpio y se registra en `evidencias/imagenes.md`.

## 8. Servidor local y entrega

`tools/servidor.mjs`: raíz del proyecto en `127.0.0.1:4173` (`PORT` configurable), MIME explícito (`.html`, `.css`, `.js`/`.mjs` → `text/javascript`, `.svg`, `.webp`, `.png`, `.woff2`, `.ico`, `.txt`), `/` → `index.html`, solo `GET`/`HEAD` (405 en otro caso), rechazo de rutas fuera de la raíz, 404 por defecto, `Cache-Control: no-cache`. Entrega: dejarlo en ejecución y abrir la URL en Chrome.

## 9. Riesgos

| Riesgo | Mitigación |
|---|---|
| El escenario fijo deja el foco fuera de vista o crea desplazamiento horizontal | Solo en modo escenario (sección 4.2); artículos de 100vh en flujo normal, `focusin` no necesario porque el texto nunca sale del flujo; `overflow-x: clip` |
| Morph del Núcleo costoso en equipos modestos | Un renderer, geometrías creadas una vez, `pixelRatio` limitado (DD §6), pausa fuera de vista |
| three.js sin minificar (~2 MB) | Solo con WebGL; el respaldo se ve desde el primer pintado |
| h1 a `wdth` 75 desborda a 375 px | Medir; bajar el mínimo del `clamp` antes que usar `overflow-wrap: anywhere` sobre palabras normales |
| Texto del Hero sobre imagen con contraste insuficiente | Velo degradado en el tercio izquierdo si la medición baja de 4,5:1 |
| `::details-content`/`interpolate-size` no soportados | Mejora progresiva: sin animación de altura, mismo comportamiento |

## 10. Desviaciones respecto a DD

1. Bricolage Grotesque sin eje `opsz`: Fontsource publica `wght`+`wdth` (`standard`) y `opsz` en archivos separados; se prioriza `wdth`, que fija la escala de DD §3. El efecto visual es menor.
2. `vendor/three/` con `three.module.js` + `three.core.js` sin minificar y un import map para `RoomEnvironment`.
3. Se añaden `tools/servidor.mjs` y `tools/verificar.mjs` (fuera de la página).
4. Variante `hero-camara-960.webp` explícita para el `srcset` que DD §9 pide.

Ninguna altera un criterio de aceptación ni una decisión visual.

## Cambios posteriores al plan

Prevalecen sobre lo anterior (ver `spec.md`):

- CTA: los tres botones son `<button type="button">` sin acción; solo el footer usa `mailto:`.
- `.aviso-prueba` antes de `<header>`, token `--alerta`; `.cabecera` pasa de 16 a 36 px desde arriba.
- Núcleo: `nucleo.js` y `estaciones.js` conservan el viaje original; el cruce con el título se acepta.
- `.dial` fuera de `.escenario` y contornos con `paint-order` (correcciones de QA).
