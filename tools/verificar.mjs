import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fallos = [];
const exigir = (condicion, mensaje) => { if (!condicion) fallos.push(mensaje); };
const leer = (ruta) => (existsSync(join(raiz, ruta)) ? readFileSync(join(raiz, ruta), 'utf8') : '');
const existe = (ruta, base = '.') => existsSync(resolve(raiz, base, ruta.split(/[?#]/)[0]));

const html = leer('index.html').replace(/<!--[\s\S]*?-->/g, '');
const css = leer('assets/css/styles.css').replace(/\/\*[\s\S]*?\*\//g, '');
const carpetaJs = join(raiz, 'assets/js');
const scripts = existsSync(carpetaJs) ? readdirSync(carpetaJs).filter((n) => n.endsWith('.js')) : [];
const atributo = (etiqueta, nombre) => etiqueta.match(new RegExp(`\\s${nombre}="([^"]*)"`))?.[1];
const etiquetas = (nombre) => html.match(new RegExp(`<${nombre}\\b[^>]*>`, 'g')) ?? [];
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

exigir(html, '1. Falta index.html');
exigir(/<html[^>]*\slang="es"/.test(html), '1. Falta <html lang="es">');
const viewport = etiquetas('meta').find((m) => atributo(m, 'name') === 'viewport');
exigir(viewport && !/user-scalable\s*=\s*no|maximum-scale/.test(viewport), '1. meta viewport ausente o bloquea el zoom');
exigir(etiquetas('h1').length === 1, '1. Debe haber exactamente un <h1>');

const marcas = ['<header', 'id="inicio"', 'id="estaciones"', 'id="beneficios"', 'id="testimonios"', 'id="preguntas"', 'id="contacto"', '<footer'];
const posiciones = marcas.map((marca) => html.indexOf(marca));
exigir(posiciones.every((p, i) => p >= 0 && (i === 0 || p > posiciones[i - 1])), '2. Secciones ausentes o desordenadas');
for (const seccion of etiquetas('section')) {
  exigir(ids.has(atributo(seccion, 'aria-labelledby')), `2. section sin aria-labelledby válido: ${seccion}`);
}

const estaciones = html.match(/<section[^>]*id="estaciones"[\s\S]*?<\/section>/)?.[0] ?? '';
const titulos = [...estaciones.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => m[1].trim());
exigir((estaciones.match(/<article\b/g) ?? []).length === 4, '3. #estaciones debe tener 4 article');
exigir(titulos.join() === 'Requerimiento,Codificación,Aprobación,Despliegue', '3. h3 de estaciones incorrectos');

const presupuestos = { 'hero-camara.webp': 300, 'cristal-fallback.webp': 150, 'cta-materia.webp': 250 };
for (const img of etiquetas('img')) {
  const src = atributo(img, 'src') ?? '';
  exigir(atributo(img, 'alt') !== undefined && atributo(img, 'width') && atributo(img, 'height'), `4. img sin alt/width/height: ${src}`);
  exigir(src && existe(src), `4. No existe la imagen ${src}`);
}
for (const [archivo, kb] of Object.entries(presupuestos)) {
  const ruta = join(raiz, 'assets/img', archivo);
  exigir(existsSync(ruta) && statSync(ruta).size <= kb * 1024, `4. ${archivo} ausente o mayor de ${kb} KB`);
}

for (const a of etiquetas('a')) {
  const href = atributo(a, 'href') ?? '';
  const correo = /^mailto:hola@blueline\.example(\?subject=[^&"]*)?$/.test(href);
  exigir(correo || (href.startsWith('#') && ids.has(href.slice(1))), `5. href no permitido o sin destino: ${href}`);
}

const fuentes = { 'index.html': html, 'styles.css': css };
for (const nombre of scripts) fuentes[nombre] = leer(`assets/js/${nombre}`);
const remoto = /(?:\b(?:src|href|srcset)=["']|url\(\s*["']?|@import\s+["']|\bfrom\s+["']|\bimport\s*\(?\s*["']|"three[^"]*"\s*:\s*")(?:https?:)?\/\//;
for (const [nombre, texto] of Object.entries(fuentes)) exigir(!remoto.test(texto), `6. Recurso externo en ${nombre}`);

for (const [, url] of css.matchAll(/url\(\s*["']?([^"')]+)/g)) {
  if (!url.startsWith('data:') && !url.startsWith('%23')) exigir(existe(url, 'assets/css'), `7. No existe url(${url})`);
}
const mapa = html.match(/<script type="importmap">([\s\S]*?)<\/script>/)?.[1];
exigir(mapa, '7. Falta el import map');
for (const destino of Object.values(mapa ? JSON.parse(mapa).imports : {})) exigir(existe(destino), `7. No existe ${destino}`);
for (const nombre of scripts) {
  for (const [, ruta] of fuentes[nombre].matchAll(/(?:\bfrom\s+|\bimport\s*\(\s*)["'](\.[^"']+)["']/g)) {
    exigir(existe(ruta, 'assets/js'), `7. ${nombre}: no existe ${ruta}`);
  }
}

const sinRaiz = css.replace(/:root\s*\{[^}]*\}/g, '').replace(/url\("data:[^"]*"\)/g, '');
exigir(css && !/:[^;{}]*#[0-9a-f]{3,8}\b[^{}]*[;}]/i.test(sinRaiz), '8. Hay colores hex fuera de :root (o falta styles.css)');
exigir(css.includes('prefers-reduced-motion'), '8. styles.css no contempla prefers-reduced-motion');

if (fallos.length) {
  console.error(`Verificación fallida (${fallos.length}):\n- ${fallos.join('\n- ')}`);
  process.exit(1);
}
console.log('Verificación superada: 8 comprobaciones sin fallos.');
