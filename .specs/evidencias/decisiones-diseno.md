# Decisiones de diseño UX/UI · 001 Landing BlueLine

Decisiones de diseño de la landing; `plan.md` las integra.
Skill de diseño: `ui-ux-pro-max`.

## 1. Consultas al skill y qué se tomó

| Consulta | Resultado | Decisión |
|---|---|---|
| `"agentic AI software factory developer B2B immersive dark" --design-system --variance 9 --motion 9 --density 3` | Patrón Hero + Features + CTA; estilo Brutalism; paleta clara azul/naranja; Inter; anti-patrón «dark mode por defecto». | Se toman el patrón (CTA en Hero y al final), la densidad espaciosa y el checklist. Se descartan el Brutalism, la paleta clara y el anti-patrón, porque la spec exige dark mode y la variante 9 empuja a un estilo que ya usaron otros prototipos. |
| `"dark immersive 3D kinetic futuristic" --domain style` | `3d-and-hyperrealism`, `kinetic-typography`, `spatial-ui-visionos`, `dark-mode-oled`. | Mezcla propia: **objeto 3D hiperrealista + tipografía cinética + superficies espaciales de vidrio** sobre negro OLED violáceo. |
| `"dark technical display monospace" --domain typography` y `"Bricolage Grotesque" --domain google-fonts` | Pares mono/HUD (Space Mono, Orbitron, JetBrains); Bricolage Grotesque variable (opsz 12–96, wdth 75–100, wght 200–800). | Se evita la estética mono/HUD (ya usada por hermanos). Display: Bricolage Grotesque; texto: Inter. |
| `"AI developer tool dark neon" --domain color` | Fondos `#0F172A`/`#020617`, acento verde «run». | Se mantiene la idea de acento de acción ácido, pero con fondo propio violáceo y azul ultramar de marca. |
| `"scroll pinned timeline horizontal" --domain gsap` | Fijar como máximo 1–2 secciones; scrub suave; estado final con movimiento reducido. | Una sola sección con escenario fijo (estaciones); sin GSAP (sin CDN), con JS propio. |
| `"reduced motion webgl fallback" --stack threejs` | `matchMedia` reactivo con `change`; `antialias` en el constructor; etiqueta del canvas. | Aplicado en §6. El canvas es decorativo (`aria-hidden="true"`), porque el texto describe cada estado. |

## 2. Concepto: «Cristalización»

Una idea llega **líquida** (difusa, cambiante) y la fábrica la **cristaliza** en software sólido. El protagonista es un único objeto 3D, **el Núcleo**, que cambia de materia en cada estación:

| Estación | Estado del Núcleo | Lectura |
|---|---|---|
| 01 Requerimiento | Gota de metal líquido cromado que ondula. | La idea, todavía sin forma. |
| 02 Codificación | La gota se aquieta; aparece una malla de alambre y 6 luces-agente orbitan soldando vértices. | Agentes construyendo en paralelo. |
| 03 Aprobación | Cristal facetado nítido; un anillo lima lo escanea de arriba abajo y se cierra en el ecuador como un sello. | Compuerta humana y pruebas. |
| 04 Despliegue | El cristal se separa en sus 20 caras, que salen a órbita formando una constelación con un punto lima en el centro. | El software sale a producción. |

Por qué no es editorial ni repite a los hermanos: no hay línea/haz/metro ni retícula HUD ni esquinas achaflanadas. No hay columnas de texto, serif ni rejilla de revista. Hay un objeto escultórico protagonista, tipografía de cartel elástica, vidrio espacial con radios amplios y pantallas completas.

## 3. Tokens

### Color (dark por defecto, sin modo claro; `color-scheme: dark`)

| Token | Valor | Uso | Contraste sobre `--bg` |
|---|---|---|---|
| `--bg` | `#07060B` | Fondo base | — |
| `--bg-raised` | `#110F1A` | Secciones alternas, footer | — |
| `--surface` | `#1A1726` | Tarjetas | — |
| `--glass` | `rgb(26 23 38 / .55)` + `backdrop-filter: blur(18px) saturate(140%)` | Navbar, tarjetas sobre imagen. Con `@supports not (backdrop-filter…)` usar `--surface` opaco. | — |
| `--border` | `rgb(238 240 255 / .12)` | Bordes 1 px | — |
| `--text` | `#EEF0FF` | Texto principal | ≈18:1 |
| `--text-muted` | `#A3A8C7` | Texto secundario | ≈8:1 |
| `--ultramar` | `#4B5BFF` | Marca: luces, trazos, iconos, texto ≥24 px | ≈4:1 (solo texto grande y elementos no textuales) |
| `--ultramar-soft` | `#8C97FF` | Enlaces y texto pequeño de acento | ≈7:1 |
| `--acid` | `#D4FF3A` | CTA primario (fondo), foco, sello de Aprobación | ≈16:1 |
| `--on-acid` | `#07060B` | Texto sobre `--acid` | ≈16:1 |
| `--chrome` | `linear-gradient(100deg,#EEF0FF 0%,#8C97FF 35%,#EEF0FF 55%,#4B5BFF 80%,#EEF0FF 100%)` | Palabra «líquida» del h1 (`background-clip:text`) | Todos los tonos ≥4:1 en texto de ≥44 px |

Regla: `--acid` solo para acción y foco (no decoración), y `--ultramar` nunca para texto de menos de 24 px.

### Tipografía (alojada en `assets/fonts/`, woff2, OFL, sin CDN)

- Display: **Bricolage Grotesque** variable (`wght` 200–800, `wdth` 75–100, `opsz` 12–96), subset latin + latin-ext (acentos y ñ). `<link rel="preload">` del woff2.
- Texto: **Inter** variable (`wght` 400–700), latin + latin-ext.
- `font-display: swap`; respaldo `system-ui, sans-serif`.

| Rol | Tamaño | Ajustes |
|---|---|---|
| h1 | `clamp(2.75rem, 1.2rem + 6.4vw, 7.5rem)` | Bricolage 800, `wdth` 75, `line-height` .92, `letter-spacing` -.02em |
| h2 | `clamp(2.25rem, 1rem + 4vw, 4.75rem)` | Bricolage 750, `wdth` 80, `line-height` 1 |
| h3 | `clamp(1.375rem, 1rem + 1.2vw, 1.875rem)` | Bricolage 650 |
| Contador de estación | `clamp(6rem, 18vw, 16rem)` | Bricolage 800 en contorno (`-webkit-text-stroke: 1.5px var(--ultramar)`, relleno transparente), `aria-hidden` |
| Etiqueta (chip) | `.875rem` | Bricolage 600, `wdth` 100, mayúscula de frase (no versalitas ni mono) |
| Cuerpo | `1.0625rem` / 1.6 | Inter 400, medida máx. 62ch |

### Espacio, forma, profundidad

- Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144 px. Secciones: `padding-block: clamp(96px, 12vw, 176px)`.
- Contenedor: máx. 1280 px; `padding-inline: clamp(20px, 4vw, 56px)`.
- Radios: `--r-pill: 999px` (navbar, botones, chips), `--r-card: 28px`, `--r-sm: 14px`.
- Sombra/brillo: `0 30px 80px -30px rgb(75 91 255 / .35)` en tarjetas elevadas; sin sombras grises.
- Grano: capa fija de ruido SVG al 4 % de opacidad sobre todo (`pointer-events:none`).

### Movimiento

- `--ease-out: cubic-bezier(.16,1,.3,1)`; `--ease-in-out: cubic-bezier(.65,0,.35,1)`.
- `--dur-fast: 160ms` (hover/press), `--dur-base: 280ms` (acordeón, menú), `--dur-slow: 640ms` (revelados), entrada del Hero 900 ms en total.
- Solo se animan `transform`, `opacity` y `filter`.

## 4. Secciones (orden fijo de la spec)

Cada sección es `<section id aria-labelledby>` con su h2; un único h1 en el Hero.

1. **Navbar** (`<header>` + `<nav aria-label="Principal">`): píldora de vidrio flotante centrada a 16 px del borde superior, fija. Contenido: marca «BlueLine» (texto + glifo SVG de cristal, enlace a `#inicio`), enlaces Estaciones, Beneficios, Testimonios, Preguntas y CTA «Hablemos» (`mailto:`, fondo `--acid`). Al bajar más de 80 px reduce su padding. En <1024 px: marca + botón «Menú» (44×44, `aria-expanded`, `aria-controls`) que abre un panel de pantalla completa con enlaces grandes (Esc cierra y el foco vuelve al botón). Enlace «Saltar al contenido» como primer foco.
2. **Hero** (`#inicio`, `min-height: 100svh`): imagen `hero-camara` a sangre (`object-fit: cover`, `object-position: 65% 50%`) + canvas del Núcleo centrado en el anillo de la imagen (escritorio: a la derecha, en el 60 % del ancho; móvil: en la mitad superior, escala .7). Texto en el tercio izquierdo:
   - Chip: «Fábrica de software agéntica».
   - h1: «Tu idea entra *líquida*. Sale como software.» («líquida» con `--chrome` y un desplazamiento lento del degradado).
   - Subtítulo: «Agentes especializados llevan tu requerimiento por cuatro estaciones, con personas aprobando cada paso, hasta dejarlo desplegado.»
   - CTA primario «Cuéntanos tu idea» (`mailto:hola@blueline.example?subject=Quiero%20empezar%20con%20BlueLine`) y secundario contorno «Ver las 4 estaciones» (`#estaciones`).
   - Pie del Hero: 4 chips-enlace (01 Requerimiento … 04 Despliegue) que llevan a cada estación.
   - El Núcleo se inclina hacia el puntero (máx. 12°, solo `pointer: fine`).
3. **Estaciones** (`#estaciones`, h2 «Cuatro estaciones. Una sola materia.»): `<ol>` de 4 `<li><article>` con h3, descripción breve y tres datos («Entra», «Trabaja», «Sale»). En ≥1024 px con WebGL y movimiento permitido: dos columnas; a la izquierda, el escenario fijo (`position: sticky`, 100vh) donde el Núcleo cambia de estado y el contador de contorno muestra 01–04; a la derecha, cada artículo mide 100vh y el que está en el centro de la vista activa el estado (IntersectionObserver). Un dial circular de 4 arcos en el escenario marca el avance; cada arco es un botón (44×44 de área) que desplaza a su estación. En el resto de casos: tarjetas apiladas, cada una con su glifo SVG (gota, malla, cristal con anillo, constelación), sin escenario fijo. El texto está siempre en el DOM y en orden.
   - Copy de estaciones: Requerimiento: «Convertimos una idea suelta en una especificación clara, con criterios de aceptación que se pueden comprobar.» Codificación: «Los agentes escriben primero las pruebas y después el código mínimo que las supera, en paralelo y por tareas.» Aprobación: «Revisión de código, seguridad y QA. Nada avanza sin que una persona lo apruebe.» Despliegue: «Publicamos con un plan de reversión y verificamos que todo funciona en producción.»
4. **Beneficios** (`#beneficios`, h2 «Lo que cambia cuando trabajas con BlueLine»): bento asimétrico de 6 teselas (1366: rejilla de 4 columnas, dos teselas de 2×1; 768: 2 columnas; 375: 1 columna). Cada tesela: icono SVG de trazo (estilo Lucide, `aria-hidden`), h3 y una frase. Efecto foco de luz: un degradado radial ultramar sigue al puntero dentro de la tesela (variables CSS `--mx`/`--my`, solo `pointer: fine`). Beneficios: Trazabilidad de punta a punta; Personas en cada compuerta; Pruebas antes que código; Entregas pequeñas y frecuentes; Tu repositorio, tus reglas; Documentación al día.
5. **Prueba social provisional** (`#testimonios`, h2 «Equipos que ya cristalizan sus ideas»): chip visible «Testimonios ilustrativos». Fila de 3 tarjetas de vidrio con cita, rol y sector genéricos (p. ej. «Responsable de producto · empresa de logística»), con avatar de iniciales (sin fotos ni nombres). Escritorio: 3 columnas con leve inclinación 3D al pasar el puntero. Móvil: carrusel horizontal con `scroll-snap`, sin desplazamiento automático y con la siguiente tarjeta asomando 24 px; la región lleva `aria-label` y es enfocable con teclado. Debajo, una franja de «sectores» en texto (no logotipos).
6. **FAQ** (`#preguntas`, h2 «Preguntas frecuentes»): escritorio en dos columnas (h2 fijo a la izquierda, acordeón a la derecha); móvil en una. Acordeón con `<details>/<summary>` nativo (estado expandido expuesto por el navegador), icono «+» que gira 45° y altura animada con `interpolate-size`/`::details-content` cuando exista. 6 preguntas: qué es una fábrica agéntica; quién aprueba; qué tecnologías; cómo empieza un proyecto; propiedad del código; qué pasa si algo falla en producción.
7. **CTA final** (`#contacto`): pantalla casi completa (`min-height: 80svh`) con `cta-materia` de fondo (`alt=""`) y velo `linear-gradient(180deg, rgb(7 6 11/.2), rgb(7 6 11/.85))`. h2 enorme «Pon tu primera idea en la fábrica.», frase de apoyo, CTA primario `mailto:` grande (altura 64 px) con efecto magnético (desplazamiento máx. 8 px hacia el puntero, solo `pointer: fine`) y enlace secundario «Repasar las estaciones» (`#estaciones`).
8. **Footer** (`<footer>`, `--bg-raised`): palabra «BlueLine» a ancho completo en contorno (`aria-hidden`; la marca accesible está en el texto), enlaces de sección, correo, «Volver arriba» (`#inicio`) y «© 2026 BlueLine. Contenido provisional.»

## 5. Movimiento

- **Entrada del Hero:** las palabras del h1 suben 24 px y pasan de `blur(8px)` a 0 con escalonado de 60 ms; subtítulo y CTA después; el Núcleo crece de .85 a 1. El texto se divide en `<span>` con `aria-hidden` y el h1 conserva el texto completo para lectores (o `aria-label` en el h1).
- **Revelados:** las secciones entran con `opacity` 0→1 y `translateY` 16→0 (`--dur-slow`) al cruzar el 85 % de la vista; una sola vez. Sin JS el contenido es visible (la clase que oculta la añade JS).
- **Transición Hero → Estaciones (≥1024 px):** un único canvas fijo; el Núcleo viaja del lado derecho del Hero al centro del escenario fijo, interpolado con el scroll, y el canvas se desvanece al salir de Estaciones.
- **Morfología del Núcleo:** cambios de estado de 900 ms con `--ease-in-out`, guiados por la estación activa (no por cada píxel de scroll), para que se lean como pasos.
- **`prefers-reduced-motion: reduce`** (con `matchMedia` y listener `change` en vivo): sin entrada, revelados, desplazamiento del degradado, inclinación, efecto magnético, viaje del Núcleo ni bucle de render. El escenario no se fija; las estaciones se muestran como tarjetas con glifo y el Hero muestra un único fotograma estático del Núcleo (o la imagen de respaldo). `scroll-behavior: auto`.

## 6. Escena three.js

- three.js como módulo ES alojado en el proyecto (sin CDN), cargado con `import()` dinámico solo si hay WebGL; el resto de la página no depende de él.
- Renderer: `{ antialias: true, alpha: true, powerPreference: 'high-performance' }`, `setPixelRatio(Math.min(devicePixelRatio, 1.75))` (1.5 por debajo de 768 px), `outputColorSpace` sRGB, tone mapping ACES.
- Iluminación: `RoomEnvironment` + `PMREMGenerator` (sin HDR externo) y dos luces puntuales: ultramar (izquierda-arriba) y lima tenue (abajo-derecha).
- Núcleo: icosaedro de detalle alto con desplazamiento de vértices por ruido en el shader (`onBeforeCompile`) para el estado líquido; material `MeshPhysicalMaterial` metálico (metalness 1, roughness .12, clearcoat 1). Estado 2: amplitud a 0 y malla `wireframe` ultramar a opacidad 1, con 6 esferas emisivas en órbita. Estado 3: se funde con un icosaedro de detalle 0 con `flatShading` (metalness .3, roughness .05) y un toro lima emisivo que baja y se fija en el ecuador. Estado 4: las 20 caras como mallas independientes salen a órbita (radio 1,8–2,6) y giran lentamente; esfera lima emisiva en el centro.
- Rendimiento: un solo renderer y una sola escena; bucle pausado cuando el canvas no es visible (IntersectionObserver) o con `document.hidden`; geometrías y materiales creados una vez; resize con `ResizeObserver` y debounce.
- Accesibilidad: canvas con `aria-hidden="true"` y `pointer-events: none`; no captura scroll ni foco.

## 7. Respaldos

| Caso | Comportamiento |
|---|---|
| Sin WebGL o fallo del módulo (detección con `canvas.getContext('webgl2') \|\| getContext('webgl')` y `try/catch` del `import()`) | `<html class="no-webgl">`: no se crea el canvas; en el Hero se muestra `cristal-fallback` sobre el anillo de `hero-camara` (`mix-blend-mode: screen`, ya que el fondo es negro); las estaciones usan las tarjetas con glifo SVG. Sin errores en consola (solo `console.info` opcional). |
| Movimiento reducido | §5. |
| Sin `backdrop-filter` | Superficies opacas `--surface`. |
| Sin JS | Todo el contenido visible; navegación por anclas; menú móvil sustituido por los enlaces visibles en una fila desplazable (el botón se muestra solo con JS). |

## 8. Responsive (verificar en 375 y 1366 px)

- **1366 px:** Hero con texto en columnas 1–6 de 12 y Núcleo en 7–12; imagen del Hero visible sin desplazamiento (criterio 4). Estaciones con escenario fijo 5/12 + artículos 7/12. Bento de 4 columnas. FAQ 4/12 + 8/12.
- **375 px:** navbar con marca + «Menú» (44×44). Hero: Núcleo en la mitad superior (o `cristal-fallback`), texto debajo; h1 a 2,75rem; CTA a ancho completo, apilados, 52 px de alto, 12 px de separación. Estaciones, beneficios y FAQ en una columna; testimonios en carrusel `scroll-snap`. Contador de estación oculto (`display:none`). Footer apilado.
- Sin desplazamiento horizontal: `overflow-x: clip` en `body` como red de seguridad, palabras largas con `overflow-wrap: anywhere` en h1/h2 y nada con ancho fijo en px.
- Objetivos táctiles ≥44×44 y ≥8 px entre ellos.
- Foco: `:focus-visible { outline: 2px solid var(--acid); outline-offset: 3px; }` en todo elemento interactivo, también sobre imagen y vidrio. `scroll-margin-top: 96px` en las secciones para que la navbar fija no tape el destino.

## 9. Imágenes y texto alternativo

Generadas con Copilot, una por sesión (registro en `evidencias/imagenes.md`). Se entregan en PNG en `assets/img/`; la implementación las convierte a WebP (calidad ~78, sin metadatos) con dimensiones explícitas (`width`/`height`) y `loading="lazy"` salvo la del Hero (`fetchpriority="high"`).

| Archivo | Uso | `alt` |
|---|---|---|
| `hero-camara` (1920×1080, WebP ≤300 KB; variante 960 px para móvil vía `srcset`) | Fondo del Hero, siempre visible | «Cámara de laboratorio en penumbra con un anillo de luz azul ultramar, el espacio donde BlueLine da forma al software.» |
| `cristal-fallback` (1200×1200, WebP ≤150 KB) | Sustituto del Núcleo sin WebGL o con movimiento reducido | «Objeto que pasa de metal líquido a cristal facetado: una idea que se convierte en software.» |
| `cta-materia` (1920×1080, WebP ≤250 KB, `loading="lazy"`) | Fondo del CTA final | `alt=""` (decorativa) |

Glifos de estación, iconos de beneficios y marca: SVG en línea con `aria-hidden="true"`; sin emojis.

## 10. Checklist del skill (para QA)

Contraste 4,5:1 (3:1 en grande), foco visible, `alt`, teclado completo, objetivos ≥44 px, `prefers-reduced-motion`, sin desplazamiento horizontal, espacio reservado para imágenes (sin CLS), iconos SVG, cursor pointer en elementos clicables y transiciones de hover de 150–300 ms.
