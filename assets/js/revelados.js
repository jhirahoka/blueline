import { alCambiarMovimiento, movimientoReducido } from './movimiento.js';

export function iniciarRevelados() {
  const elementos = [...document.querySelectorAll('[data-revelar]')];
  if (!elementos.length || movimientoReducido()) return;

  const observador = new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (!isIntersecting) continue;
      target.classList.add('revelado');
      target.classList.remove('oculto');
      target.addEventListener('transitionend', () => target.classList.remove('revelado'), { once: true });
      observador.unobserve(target);
    }
  }, { rootMargin: '0px 0px -15% 0px' });

  for (const elemento of elementos) {
    // Lo que ya quedó por encima de la vista (enlace profundo) no se oculta.
    if (elemento.getBoundingClientRect().top < window.innerHeight * 0.85) continue;
    elemento.classList.add('oculto');
    observador.observe(elemento);
  }

  alCambiarMovimiento((reducido) => {
    if (!reducido) return;
    observador.disconnect();
    elementos.forEach((elemento) => elemento.classList.remove('oculto', 'revelado'));
  });
}
