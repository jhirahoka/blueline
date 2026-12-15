# 001 - Landing page BlueLine

Proyecto: `blueline` (`../projects/blueline`).
Estado: aclaración resuelta, sin preguntas abiertas. Los cambios posteriores están sin revisión ni QA.

## Objetivo

Disponer de una landing page en español para «BlueLine», empresa que vende los servicios de una fábrica de software agéntica organizada en 4 estaciones (Requerimiento, Codificación, Aprobación y Despliegue), con una propuesta visual disruptiva y ambiciosa, que no sea de estilo editorial, y que sirva además como prototipo para evaluar la librería de diseño `ui-ux-pro-max`.

## Historias de usuario

- Como visitante, quiero entender en el Hero qué ofrece BlueLine y qué hago a continuación, para decidir si me interesa.
- Como visitante, quiero conocer las 4 estaciones de la fábrica, para comprender cómo se transforma una idea en software desplegado.
- Como visitante, quiero ver beneficios, prueba social y respuestas a dudas frecuentes, para confiar en el servicio.
- Como visitante, quiero un llamado a la acción claro, para contactar a BlueLine sin fricción.
- Como visitante con necesidades de accesibilidad, con preferencia de movimiento reducido o sin WebGL, quiero una experiencia completa y usable.
- Como responsable del prototipo, quiero un resultado reproducible y verificable, para evaluar la librería `ui-ux-pro-max`.

## Alcance

### Incluido

1. Una landing page de una sola página, en español, con las secciones: navbar, Hero, las 4 estaciones (Requerimiento, Codificación, Aprobación, Despliegue), beneficios, prueba social provisional, FAQ, CTA final y footer.
2. Dirección visual disruptiva y ambiciosa, no editorial, decidida libremente por el diseñador. Dark mode por defecto. Se permiten three.js y motion graphics.
3. Imágenes/fotos donde el diseñador lo decida; el Hero debe tener al menos una imagen obligatoria. Cada imagen se solicita a Copilot (modo autopilot, allow-all) en sesiones paralelas, una por imagen y con contexto limpio.
4. Implementación con HTML, CSS y JavaScript estáticos con three.js, sin framework, ejecutable con un servidor local simple.
5. Botones «Hablemos», «Cuéntanos tu idea» y «Escribir a BlueLine» sin acción por ahora; el contacto es el enlace `mailto:hola@blueline.example` (provisional) del footer. Sin backend.
5 bis. Distintivo de alerta «Prueba de diseño», fijo en la esquina superior derecha.
5 ter. En escritorio, la gota de metal nace en el Hero y baja con el scroll hasta la estación 1.
6. Fuentes alojadas dentro del proyecto, sin CDN ni recursos externos de tipografía.
7. Copy provisional de tono profesional-cercano, sin cifras ni clientes reales.
8. Accesibilidad básica, respeto de `prefers-reduced-motion` y alternativa funcional cuando no hay WebGL.
9. Verificación en viewports de 375 px y 1366 px de ancho.
10. Al terminar: levantar el servidor local y mostrar la página en Chrome.
11. Skill de diseño: `ui-ux-pro-max`.

### Fuera de alcance

- Backend, formularios con envío al servidor.
- CMS.
- Analítica.
- Multi-idioma.
- Hosting productivo.

## Criterios de aceptación

Cada criterio es verificable por inspección, prueba manual o herramienta automática.

1. Contenido y estructura: la página contiene, en este orden, navbar, Hero, 4 estaciones, beneficios, prueba social, FAQ, CTA final y footer; cada sección es localizable por un encabezado o región etiquetada.
2. Estaciones: se presentan exactamente 4 estaciones, nombradas Requerimiento, Codificación, Aprobación y Despliegue, en ese orden, cada una con un título y una descripción breve.
3. Idioma: `<html lang="es">` y todo el texto visible está en español.
4. Hero: existe un Hero con titular, subtítulo, un llamado a la acción y al menos una imagen visible sin desplazamiento en 1366 px de ancho.
5. Imágenes: la imagen del Hero existe como archivo dentro del proyecto; cada imagen tiene texto alternativo (o `alt=""` si es decorativa) y el registro de su solicitud a Copilot indica una sesión de Copilot distinta por imagen.
6. Estilo: la página tiene dark mode por defecto (fondo oscuro con contraste de texto conforme al criterio 11) y la revisión de diseño confirma que no adopta un estilo editorial (sin maquetación tipo revista/artículo).
7. Tecnologías: el proyecto contiene solo HTML, CSS y JavaScript estáticos más three.js; no hay framework ni paso de compilación obligatorio, y se sirve con un servidor local simple.
8. Autonomía: no se cargan recursos externos (CDN, fuentes remotas, scripts de terceros); las peticiones de red de la página se resuelven todas contra el servidor local. Las fuentes están dentro del proyecto.
9. CTA: los botones «Hablemos», «Cuéntanos tu idea» y «Escribir a BlueLine» son `<button type="button">` sin acción; los enlaces apuntan a `mailto:hola@blueline.example` o a un ancla interna existente; no hay peticiones a un backend.
10. Copy: no contiene cifras de resultados ni nombres de clientes reales; la prueba social está marcada como provisional en la documentación del proyecto y su contenido es genérico.
11. Accesibilidad básica: HTML semántico con un único `h1` y jerarquía de encabezados coherente; contraste de texto de al menos 4.5:1 (3:1 en texto grande); toda funcionalidad es operable con teclado con foco visible; enlaces y controles tienen nombre accesible; la FAQ es operable con teclado y expone su estado expandido/colapsado.
12. Movimiento reducido: con `prefers-reduced-motion: reduce`, las animaciones y escenas en movimiento se detienen o se sustituyen por un estado estático, sin pérdida de contenido.
13. Sin WebGL: al deshabilitar WebGL, la página sigue mostrando todo el contenido y una alternativa visual estática en lugar de la escena three.js, sin errores no controlados en consola.
14. Responsive: en 375 px y en 1366 px de ancho no hay desplazamiento horizontal, ningún contenido queda recortado o superpuesto y los objetivos táctiles principales miden al menos 44x44 px en 375 px.
15. Consola: la carga de la página no produce errores en la consola del navegador.
16. Entrega: el servidor local queda en ejecución y la página se muestra en Chrome, con capturas de 375 px y 1366 px guardadas como evidencia.
17. Distintivo: «Prueba de diseño» se ve arriba a la derecha durante todo el recorrido y no tapa la navegación.
18. Recorrido: desde 1024 px y sin movimiento reducido, la gota baja de forma continua del Hero a la estación 1 y vuelve al subir.

Excepción aceptada por el usuario a los criterios 11 y 14: durante ese recorrido la gota cruza el título de Estaciones.

## Restricciones

- El diseño se apoya en el skill `ui-ux-pro-max`.
- Las imágenes se generan solo mediante Copilot (autopilot, allow-all) en sesiones paralelas, una por imagen y con contexto limpio.
- Sin framework, sin CDN, sin backend.
- La dirección de contacto `hola@blueline.example` es provisional.
- La copia replicable del encargo se guarda en `.prompts/requerimiento.md`.
- El diseñador decide libremente el diseño.
- El usuario autoriza sin consulta todo hasta el commit, incluidas las sesiones de Copilot; solo se consultan aclaraciones.

## Preguntas abiertas

Ninguna.

## Cambios posteriores

Peticiones del usuario del 2026-12-15, ya integradas arriba:

- Recuperar el recorrido de la gota del Hero a la estación 1, tras la corrección de QA que lo sustituyó por un fundido.
- Quitar el `mailto:` de los tres botones, sin destino nuevo.
- Añadir el distintivo «Prueba de diseño»; la navbar baja 20 px.
- Versión 0.1.0, visible en el distintivo («Prueba de diseño · v0.1.0») y en el footer, con README y CHANGELOG.md.
