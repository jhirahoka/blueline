import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const puerto = Number(process.env.PORT ?? 4173);
const tipos = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};

function responder(res, codigo, texto, cabeceras = {}) {
  res.writeHead(codigo, { 'Content-Type': 'text/plain; charset=utf-8', ...cabeceras });
  res.end(texto);
}

createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return responder(res, 405, 'Método no permitido', { Allow: 'GET, HEAD' });
  let ruta;
  try {
    ruta = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    return responder(res, 400, 'Petición incorrecta');
  }
  const partes = ruta.split(/[\\/]/);
  if (ruta.includes('\0') || partes.some((parte) => parte.startsWith('.'))) return responder(res, 404, 'No encontrado');
  const archivo = join(raiz, ruta === '/' ? 'index.html' : ruta);
  if (!archivo.startsWith(raiz + sep)) return responder(res, 404, 'No encontrado');
  try {
    const datos = await stat(archivo);
    if (!datos.isFile()) return responder(res, 404, 'No encontrado');
    res.writeHead(200, {
      'Content-Type': tipos[extname(archivo).toLowerCase()] ?? 'application/octet-stream',
      'Content-Length': datos.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') return res.end();
    createReadStream(archivo).on('error', () => res.destroy()).pipe(res);
  } catch {
    responder(res, 404, 'No encontrado');
  }
}).listen(puerto, '127.0.0.1', () => console.log(`BlueLine en http://127.0.0.1:${puerto}/`));
