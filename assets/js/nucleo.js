import { alCambiarMovimiento, movimientoReducido } from './movimiento.js';

function hayWebGL() {
  try {
    const lienzo = document.createElement('canvas');
    return Boolean(lienzo.getContext('webgl2') || lienzo.getContext('webgl'));
  } catch {
    return false;
  }
}

const limitar = (v) => Math.min(1, Math.max(0, v));
const mezclar = (a, b, t) => a + (b - a) * t;

export async function iniciarNucleo({ alPerder } = {}) {
  const raiz = document.documentElement;
  const ancla = document.querySelector('.nucleo-ancla');
  if (!ancla) return null;

  const sinEscena = (motivo, error) => {
    raiz.classList.add('no-webgl');
    raiz.classList.remove('nucleo-listo');
    console.info(motivo, error ?? '');
    return null;
  };
  if (!hayWebGL()) return sinEscena('Sin WebGL: se muestra la imagen de respaldo.');

  const lienzo = document.createElement('canvas');
  lienzo.className = 'nucleo-lienzo';
  lienzo.setAttribute('aria-hidden', 'true');
  let escena;
  try {
    const { crearEscena } = await import('./escena.js');
    ancla.append(lienzo);
    escena = crearEscena(lienzo, { reducido: movimientoReducido() });
  } catch (error) {
    lienzo.remove();
    return sinEscena('No se pudo crear la escena 3D.', error);
  }

  const destino = document.querySelector('.escenario__ancla');
  const rejilla = document.querySelector('.estaciones__rejilla');
  let enVista = true;
  let pendiente = false;
  let perdida = false;

  function gobernar() {
    if (perdida) return;
    if (movimientoReducido()) {
      escena.detener();
      escena.renderEstatico();
    } else if (enVista && !document.hidden && lienzo.style.opacity !== '0') {
      escena.iniciar();
    } else {
      escena.detener();
    }
  }

  // Viaje del Núcleo: del anclaje del Hero al centro del escenario fijo.
  function colocar() {
    pendiente = false;
    if (perdida) return;
    if (!raiz.classList.contains('modo-escenario')) {
      lienzo.removeAttribute('style');
      escena.establecerViaje(0);
      gobernar();
      return;
    }
    const hero = ancla.getBoundingClientRect();
    const meta = destino.getBoundingClientRect();
    const escenario = destino.parentElement.getBoundingClientRect();
    const zona = rejilla.getBoundingClientRect();
    const t = limitar(window.scrollY / (zona.top + window.scrollY));
    const e = t * t * (3 - 2 * t);
    const salida = Math.min(0, zona.bottom - window.innerHeight);
    const base = hero.width * 1.5;
    const lado = mezclar(base, meta.width * 1.5, e);
    const x = mezclar(hero.left + hero.width / 2, meta.left + meta.width / 2, e);
    const y = mezclar(hero.top + window.scrollY + hero.height / 2, meta.top - escenario.top + meta.height / 2, e) + salida;
    lienzo.style.width = `${base}px`;
    lienzo.style.height = `${base}px`;
    lienzo.style.transform = `translate3d(${x - lado / 2}px, ${y - lado / 2}px, 0) scale(${lado / base})`;
    lienzo.style.opacity = String(limitar(1 + salida / (window.innerHeight * 0.5)));
    escena.establecerViaje(e);
    gobernar();
  }

  function actualizar() {
    if (pendiente || perdida) return;
    pendiente = true;
    requestAnimationFrame(colocar);
  }

  const observador = new IntersectionObserver(([entrada]) => {
    enVista = entrada.isIntersecting;
    gobernar();
  });
  observador.observe(lienzo);

  window.addEventListener('scroll', () => {
    if (raiz.classList.contains('modo-escenario')) actualizar();
  }, { passive: true });
  window.addEventListener('resize', actualizar);
  document.addEventListener('visibilitychange', gobernar);
  alCambiarMovimiento(gobernar);

  lienzo.addEventListener('webglcontextlost', () => {
    perdida = true;
    observador.disconnect();
    escena.destruir();
    lienzo.remove();
    sinEscena('Se perdió el contexto WebGL.');
    alPerder?.();
  });

  gobernar();
  raiz.classList.add('nucleo-listo');

  return {
    establecerEstado: (numero) => {
      if (!perdida) escena.establecerEstado(numero);
    },
    actualizar,
  };
}
