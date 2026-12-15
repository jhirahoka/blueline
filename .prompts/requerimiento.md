# Prompt replicable: 007 Landing BlueLine (awwwwards + ui-ux-pro-max)

Usa este encargo para repetir el requerimiento.

nuevo requisito:

- Landing page en español y con un nombre de empresa BlueLine, para una empresa que vende servicios de una fábrica de software agentica con 4 estaciones: Requerimiento, Codificación, Aprobación y Despliegue.
- Evita el estilo editorial.
- Debe haber un Hero.
- Puedes usar fotos o imágenes donde quieras. Para pedir las fotos puedes abrir sesiones de Copilot en autopilot y allow-all en paralelo y solicitar su creacion (una por sesión, con contexto limpio para cada foto).
- El diseñador puede tomar decisiones por su cuenta en cuanto al diseño.
- Sé disruptivo y ambicioso.
- Puedes usar three.js y motion graphics.
- Dark mode por defecto.
- Al terminar corre el servidor y muéstrame el resultado en Chrome.

## Aclaraciones adoptadas

- HTML+CSS+JS estáticos con three.js, sin framework; servidor local simple.
- Secciones completas: navbar, Hero, 4 estaciones, beneficios, prueba social provisional, FAQ, CTA final, footer.
- Botones «Hablemos», «Cuéntanos tu idea» y «Escribir a BlueLine» sin `mailto:` y sin acción; el único contacto es el enlace `mailto:hola@blueline.example` (provisional) del footer. Sin backend.
- Distintivo de alerta «Prueba de diseño» fijo en la esquina superior derecha durante todo el recorrido, sin tapar la navegación.
- En escritorio, un objeto 3D (gota de metal líquido) nace en el Hero y baja con el scroll hasta la estación 1, aunque cruce el título de la sección; no sustituirlo por un fundido.
- Fuentes alojadas en el proyecto, sin CDN.
- Copy provisional profesional-cercano, sin cifras ni clientes reales.
- Imágenes: Hero obligatorio; el resto lo decide el diseñador (Copilot, una por sesión, contexto limpio).
- Accesibilidad básica, `prefers-reduced-motion`, fallback sin WebGL; verificado en 375 y 1366 px.
- Fuera de alcance: backend, CMS, analítica, multi-idioma, hosting productivo.
- Skill de diseño: `ui-ux-pro-max`.
- Aprobar todo hasta hacer commit, incluidas las sesiones de Copilot (con excepción de aclaraciones).

Especificación completa: `.specs/spec.md`.
Decisiones de diseño: `.specs/evidencias/decisiones-diseno.md`.
Peticiones de imágenes a Copilot: `.specs/evidencias/imagenes.md`.
Plan técnico (opcional, para organizar igual el código): `.specs/plan.md`.
Si alguno contradice a la especificación, manda la especificación.
