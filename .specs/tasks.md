# Tareas: 001-landing-blueline

Fuentes: [spec.md](spec.md), [plan.md](plan.md) y [evidencias/decisiones-diseno.md](evidencias/decisiones-diseno.md) («DD»).
Rama de trabajo: `feature/001-landing-blueline` desde `develop`.

Leyenda: `[ ]` pendiente; `[x]` hecho y verificado; `[~]` parcial (con nota).

Notas:
- El stack es HTML/CSS/JS estático + three.js, **no Angular** (plan §1).
- T02 escribe el verificador antes del marcado.
- Las imágenes ya existen (I1-I3 en `evidencias/imagenes.md`); T03 solo las convierte.

## Implementación

| ID | Estado | Tarea | Depende de | Verificación |
|---|---|---|---|---|
| T01 | [x] | Crear la rama `feature/001-landing-blueline` desde `develop`. Crear la estructura del plan §3 y `.gitignore`. Copiar desde tarballs `npm pack` (fuera del proyecto) los archivos de three.js y fuentes del plan §2, con sus licencias. | — | Existen los 4 archivos de `vendor/three/` y los 4 `woff2` + 2 licencias; `three.module.js` contiene `from './three.core.js'`; no hay `package.json` ni `node_modules`. |
| T02 | [x] | `tools/verificar.mjs` con las 8 comprobaciones del plan §6.1. | T01 | `node tools/verificar.mjs` sale con 1 y lista fallos (aún no hay `index.html`); salida comprobada. |
| T03 | [x] | `tools/servidor.mjs` (plan §8) y conversión de imágenes a WebP (plan §7). | T01 | `curl -I http://127.0.0.1:4173/vendor/three/three.core.js` → `text/javascript`; `curl --path-as-is http://127.0.0.1:4173/../README.md` → 400/404; `curl -X POST` → 405. Los 4 WebP existen dentro de presupuesto (pesos anotados). |
| T04 | [x] | `index.html` semántico con el copy literal de DD §4: enlace de salto, navbar, Hero (h1 único con `aria-label`, chip, subtítulo, 2 CTA, 4 chips-enlace, `<picture>`/`srcset` de `hero-camara`, `cristal-fallback`, canvas `aria-hidden`), estaciones (`<ol>` de 4 `article` con glifo SVG, «Entra/Trabaja/Sale», escenario con contador y dial de 4 `button`), beneficios, testimonios con chip «Testimonios ilustrativos», FAQ `<details>`, CTA final, footer; import map, preloads, `favicon.svg`, `<script type="module" src="assets/js/main.js">`. | T02, T03 | Verificador en verde salvo el punto 8 (sin CSS aún). |
| T05 | [x] | `styles.css` completo (plan §4.3, DD §3, §4, §8): estado base sin JS y sin WebGL, mobile-first, vidrio con `@supports`, grano, animaciones solo con `no-preference`, bloque `reduce` final. | T04 | Verificador en verde (8 puntos). Chrome con JS desactivado a 375 y 1366: contenido completo, tarjetas de estación, respaldo en el Hero, nav en fila, sin desbordamiento horizontal, h1 cabe a 375. |
| T06 | [x] | `main.js`, `movimiento.js`, `navegacion.js`, `revelados.js`, `interacciones.js` (plan §4.2). | T05 | Chrome a 375: menú con trampa de foco, Esc, retorno del foco y bloqueo de scroll; navbar compacta tras 80 px; revelados una vez; a 1366 foco de luz, inclinación y magnetismo solo con puntero fino; con movimiento reducido nada se anima; consola limpia. |
| T07 | [x] | `nucleo.js` y `escena.js` (plan §4.2, DD §6-§7): 4 estados, transiciones de 900 ms, inclinación, viaje Hero → escenario, pausa por visibilidad, fotograma estático con movimiento reducido en vivo, `webglcontextlost` → respaldo. | T06 | Chrome normal: el Núcleo aparece sobre el anillo sin salto. Movimiento reducido: un fotograma, sin `rAF` continuo. Con `--disable-webgl --disable-3d-apis`: respaldo, sin petición a `vendor/three/`, sin errores. |
| T08 | [x] | `estaciones.js` y CSS `.modo-escenario` (DD §4.3, §5): activación en vivo, estación activa por `IntersectionObserver`, contador, dial con `aria-current="step"`, llamada a `establecerEstado`. | T07 | A 1366×768: las 4 estaciones cambian el Núcleo y el contador; los arcos del dial llevan a su estación; Tab recorre los artículos. A 375, con movimiento reducido o sin WebGL: tarjetas. `scrollWidth <= innerWidth`. |
| T09 | [x] | Pulido 375/1366 y accesibilidad (plan §6.3): objetivos ≥ 44×44, foco visible y no tapado, contraste puntual, sin solapamientos. | T08 | Verificador con código 0; captura headless 1366×768 con imagen del Hero y CTA sin desplazamiento. |

## Documentación, revisión, QA y entrega

| ID | Estado | Tarea | Depende de | Verificación |
|---|---|---|---|---|
| T10 | [x] | `README.md` del proyecto: qué es, arranque (`node tools/servidor.mjs`), verificación (`node tools/verificar.mjs`), estructura, versiones y licencias (three 0.187.0, Fontsource 5.3.2), procedencia de imágenes (Copilot) y sección «Contenido provisional» (testimonios ilustrativos, FAQ, `hola@blueline.example`). | T09 | README coherente con el código; criterio 10 cubierto. |
| T11 | [x] | Revisión de código y seguridad (servidor: rutas y métodos; sin recursos externos) y de diseño contra DD (no editorial, tokens, accesibilidad). | T10 | Dictamen «aprobado»; si hay hallazgos, se corrigen. |
| T12 | [x] | Validar los 16 criterios con plan §6. | T11 | 16 criterios «cumple» (el 16 se cierra con T13). |
| T13 | [x] | Dejar `node tools/servidor.mjs` en ejecución y abrir `http://127.0.0.1:4173/` en Chrome. | T12 | Página visible en Chrome desde el servidor local (criterio 16). |
| T14 | [x] | Commit en el proyecto (rama `feature/001-landing-blueline`). Push y PR solo si se piden. | T13 | Commit creado. |

## Cambios posteriores

| ID | Estado | Tarea | Verificación |
|---|---|---|---|
| T15 | [x] | Restaurar el recorrido de la gota | La gota baja del Hero a la estación 1 |
| T16 | [x] | Quitar el `mailto:` de los tres botones | Verificador en verde |
| T17 | [x] | Distintivo «Prueba de diseño» | captura a 1366 px |
| T18 | [ ] | Revisión y QA de T16 y T17 | Pendiente |
