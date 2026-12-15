# BlueLine · landing page

Landing de una página en español para BlueLine, empresa que vende servicios de una fábrica de software agéntica con cuatro estaciones: Requerimiento, Codificación, Aprobación y Despliegue. Dark mode por defecto, con un único objeto 3D (three.js) que pasa de metal líquido a constelación a lo largo de las estaciones.

HTML, CSS y JavaScript estáticos con módulos ES nativos. Sin framework, sin paso de compilación, sin CDN, sin backend.

**Versión:** 0.1.0 ([cambios](CHANGELOG.md))

## Skill de diseño

El diseño se hizo con el skill [`ui-ux-pro-max`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (inteligencia de diseño UI/UX: estilos, paletas, tipografías y guías de UX).

## Arranque

Requiere Node.js 20 o superior.

```bash
node tools/servidor.mjs        # http://127.0.0.1:4173/ (variable PORT para cambiar el puerto)
node tools/verificar.mjs      # verificador estático; sale con 0 si todo pasa
```

El servidor solo escucha en `127.0.0.1`, sirve únicamente `GET` y `HEAD`, y no expone archivos ocultos ni rutas fuera de la raíz del proyecto.

## Despliegue

El workflow `.github/workflows/build.yml` se ejecuta en cada push a `master`: ejecuta `node tools/verificar.mjs` y publica en GitHub Pages solo `index.html`, `favicon.svg`, `assets/` y `vendor/`. Las pull requests no lo disparan. En el repositorio, Pages debe tener como origen «GitHub Actions».

## Estructura

```text
index.html                  marcado completo, import map y preloads
favicon.svg
assets/css/styles.css       tokens, componentes, secciones y bloque de movimiento reducido
assets/js/                  módulos: main, movimiento, navegacion, revelados,
                            estaciones, interacciones, nucleo (carga diferida) y escena
assets/fonts/               Bricolage Grotesque e Inter (woff2) con sus licencias
assets/img/                 imágenes en WebP
vendor/three/               three.js 0.187.0 (núcleo y RoomEnvironment) con su licencia
tools/servidor.mjs          servidor local (no lo carga la página)
tools/verificar.mjs         comprobaciones estáticas de estructura, enlaces, recursos y CSS
.specs/                     especificación, plan, tareas, decisiones de diseño y peticiones de imágenes
.prompts/requerimiento.md   encargo para replicar el proyecto
CHANGELOG.md                cambios por versión
```

`tools/` no forma parte de la página: solo sirve y verifica.

## Fallbacks

- **Sin JavaScript:** todo el contenido es visible. Las estaciones se muestran como tarjetas, la FAQ usa `<details>` nativo y el menú móvil queda oculto con el enlace de navegación en fila.
- **Sin WebGL, o si falla la carga de three.js:** se muestra la imagen estática `cristal-fallback` en lugar de la escena. No se descarga `vendor/three/`.
- **Pérdida de contexto WebGL:** la escena se retira y aparece la imagen estática.
- **Movimiento reducido (`prefers-reduced-motion: reduce`):** no hay animaciones de entrada, revelados ni inclinación; la escena se muestra en un fotograma estático y las estaciones pasan a tarjetas. Se aplica en vivo al cambiar la preferencia.
- **Sin `backdrop-filter`:** el vidrio usa un fondo sólido.
- **Sin puntero fino:** los efectos de puntero (foco de luz, inclinación, magnetismo) se desactivan.

## Contenido provisional

- Dirección de contacto `hola@blueline.example`: ficticia y provisional. Solo la usa el enlace del footer. Los botones «Hablemos», «Cuéntanos tu idea» y «Escribir a BlueLine» no tienen acción por ahora; no hay envío de formularios.
- Testimonios: son ilustrativos, están marcados como «Testimonios ilustrativos» en la página y no corresponden a clientes reales.
- Preguntas frecuentes: texto genérico de ejemplo.
- Copy sin cifras de resultados ni nombres de clientes.

## Licencias

- **three.js 0.187.0:** licencia MIT (`vendor/three/LICENSE`).
- **Bricolage Grotesque** (Fontsource `@fontsource-variable/bricolage-grotesque` 5.3.2): SIL Open Font License 1.1 (`assets/fonts/LICENSE-bricolage.txt`).
- **Inter** (Fontsource `@fontsource-variable/inter` 5.3.2): SIL Open Font License 1.1 (`assets/fonts/LICENSE-inter.txt`).

## Imágenes generadas con IA

Las imágenes de `assets/img/` (hero, cristal y CTA) se generaron con Copilot, en una sesión por imagen y con contexto limpio. Se convirtieron a WebP con ImageMagick. Son imágenes sin personas, texto ni marcas. Las peticiones están en `.specs/evidencias/imagenes.md`.

## Documentación de código

La documentación de código (JSDoc, arquitectura de módulos y ejemplos) no está incluida en esta versión. Los comentarios de `assets/js/` se limitan a lógica no obvia.
