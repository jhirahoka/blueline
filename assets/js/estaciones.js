import { alCambiarMovimiento, movimientoReducido } from './movimiento.js';

export function iniciarEstaciones({ nucleoListo, alCambiarEstacion, alCambiarModo }) {
  const articulos = [...document.querySelectorAll('.estacion')];
  const botones = [...document.querySelectorAll('.dial button')];
  const contador = document.querySelector('.contador');
  if (!articulos.length || !contador) return undefined;

  const raiz = document.documentElement;
  const escritorio = window.matchMedia('(min-width: 1024px)');
  let disponible = nucleoListo;
  let activa = 1;

  function marcar(numero) {
    activa = numero;
    contador.textContent = `0${numero}`;
    articulos.forEach((a, i) => a.classList.toggle('activa', i === numero - 1));
    botones.forEach((b, i) => (i === numero - 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    if (raiz.classList.contains('modo-escenario')) alCambiarEstacion?.(numero);
  }

  function ajustarModo() {
    const escenario = disponible && escritorio.matches && !movimientoReducido();
    raiz.classList.toggle('modo-escenario', escenario);
    articulos.forEach((a) => (escenario ? a.setAttribute('tabindex', '0') : a.removeAttribute('tabindex')));
    alCambiarEstacion?.(escenario ? activa : 1);
    alCambiarModo?.();
  }

  const observador = new IntersectionObserver((entradas) => {
    const central = entradas.find((e) => e.isIntersecting);
    // El Hero no es una estación: al volver a él, el Núcleo regresa al estado 1.
    if (central) marcar(Math.max(0, articulos.indexOf(central.target)) + 1);
  }, { rootMargin: '-50% 0px -50% 0px' });

  const irA = (indice) => articulos[indice].scrollIntoView({ block: 'start' });
  botones.forEach((boton, i) => boton.addEventListener('click', () => irA(i)));
  articulos.forEach((articulo, i) => {
    observador.observe(articulo);
    articulo.addEventListener('focus', () => {
      if (articulo.matches(':focus-visible')) irA(i);
    });
  });

  observador.observe(document.querySelector('.hero'));
  escritorio.addEventListener('change', ajustarModo);
  alCambiarMovimiento(ajustarModo);
  marcar(1);
  ajustarModo();

  return {
    sinNucleo() {
      disponible = false;
      ajustarModo();
    },
  };
}
