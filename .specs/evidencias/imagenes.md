# Imágenes generadas con Copilot · 001-landing-blueline

Registro del criterio 5, 2026-12-15. Cada imagen se pidió en una **sesión de Copilot nueva y distinta** (contexto limpio), en paralelo y en modo autopilot y allow-all.

Cada petición pedía una sola imagen PNG en una ruta absoluta de `assets/img/`, sin crear ni modificar otros archivos del proyecto y sin commits ni operaciones de git.

## Resumen

| ID | Archivo | Tamaño (px) | Peso PNG | Reintentos |
|---|---|---|---|---|
| I1 | `assets/img/hero-camara.png` | 1920x1080 | 3,49 MB | ninguno |
| I2 | `assets/img/cristal-fallback.png` | 1200x1200 | 1,50 MB | ninguno |
| I3 | `assets/img/cta-materia.png` | 1920x1080 | 2,97 MB | ninguno |

Copilot generó cada imagen y la recortó o escaló al tamaño pedido con System.Drawing. `git status` del proyecto después de la generación: solo aparecen estos 3 PNG sin seguimiento; no hay otros archivos ni commits nuevos. La conversión a WebP (DD §9) corresponde a la implementación.

## Revisión visual

- **I1 `hero-camara`:** cámara oscura con un anillo de luz ultramar arriba, al centro-derecha (~63 % horizontal), haces volumétricos, niebla, polvo luminoso, suelo reflectante y un reflejo lima en el borde derecho. El tercio izquierdo queda casi negro, útil para el texto. El centro del escenario (~63 % / 50 %) está despejado para el Núcleo. **Correcta.** Nota de implementación: anclar el canvas del Núcleo bajo el anillo (`object-position` ~65 % 50 %).
- **I2 `cristal-fallback`:** objeto que pasa de metal líquido con gotas (izquierda-abajo) a un cristal facetado (derecha-arriba), con borde ultramar y un destello lima en una faceta, sobre negro puro. **Correcta.** Funde bien con `mix-blend-mode: screen`.
- **I3 `cta-materia`:** metal líquido oscuro con ondas, reflejos ultramar y toques lima, con el centro amplio casi negro, que admite texto blanco. **Correcta.**

Ninguna contiene texto, letras, números, personas, logotipos ni marcas de agua.

## Peticiones literales

Las tres terminaban con estas reglas: «Reglas: genera UNA sola imagen raster (PNG) con la herramienta de generacion de imagenes que tengas disponible (si no tienes una nativa, usa cualquier API o herramienta de generacion de imagenes accesible desde esta maquina). Guardala exactamente en la ruta indicada. No crees, modifiques ni borres ningun otro archivo del proyecto (ni scripts auxiliares dentro del proyecto: usa una carpeta temporal fuera de el si lo necesitas). No hagas commits ni operaciones de git. Al terminar, responde solo con la ruta y las dimensiones en pixeles.»

### I1 · Hero

Crea una imagen fotorrealista cinematografica horizontal de 1920x1080 pixeles: el interior de una camara de laboratorio futurista casi a oscuras, vacia en el centro, como un escenario esperando un objeto. Suelo negro brillante y reflectante, paredes curvas de metal oscuro apenas insinuadas, un anillo de luz ultramar intenso (#4B5BFF) suspendido al fondo en el centro, haces de luz volumetrica ultramar y un tenue reflejo verde acido (#D4FF3A) en el borde inferior derecho, niebla fina, polvo luminoso suspendido, fondo casi negro violaceo (#07060B), mucho espacio negativo oscuro en el tercio izquierdo para colocar texto encima, centro despejado. Sin personas, sin texto, sin letras, sin numeros, sin logotipos, sin marcas de agua. Ruta de salida: `<proyecto>\assets\img\hero-camara.png`.

### I2 · Cristal

Crea una imagen fotorrealista cuadrada de 1200x1200 pixeles: un unico objeto flotante en el centro sobre fondo negro puro (#000000), mitad liquido y mitad cristal: la parte inferior izquierda es metal liquido cromado ondulante con gotas suspendidas, y se transforma de forma continua hacia arriba a la derecha en un cristal facetado perfecto y nitido, como un icosaedro tallado. Reflejos y luz de borde ultramar intenso (#4B5BFF), un unico destello verde acido (#D4FF3A) en una faceta, refracciones iridiscentes sutiles, iluminacion de estudio dramatica, objeto ocupando aproximadamente el 60 por ciento del encuadre con margen negro alrededor, bordes del objeto limpios para poder fundirlo sobre un fondo oscuro. Sin personas, sin texto, sin letras, sin numeros, sin logotipos, sin marcas de agua. Ruta de salida: `<proyecto>\assets\img\cristal-fallback.png`.

### I3 · CTA

Crea una imagen fotorrealista macro horizontal de 1920x1080 pixeles: superficie de metal liquido cromado oscuro en movimiento, con ondas suaves y profundas como seda liquida, que refleja franjas de luz ultramar (#4B5BFF) y algun reflejo verde acido (#D4FF3A) muy puntual, zonas amplias casi negras (#07060B) especialmente en el centro para que el texto blanco encima sea legible, poca profundidad de campo, aspecto abstracto y premium. Sin personas, sin texto, sin letras, sin numeros, sin logotipos, sin marcas de agua. Ruta de salida: `<proyecto>\assets\img\cta-materia.png`.
