export function iniciarNavegacion() {
  const cabecera = document.querySelector('.cabecera');
  const boton = cabecera?.querySelector('.menu-boton');
  const menu = cabecera?.querySelector('.menu');
  if (!boton || !menu) return;

  const compactar = () => cabecera.classList.toggle('cabecera--compacta', window.scrollY > 80);
  window.addEventListener('scroll', compactar, { passive: true });
  compactar();

  const abierto = () => boton.getAttribute('aria-expanded') === 'true';
  const fondo = [document.querySelector('main'), document.querySelector('footer')];

  function alternar(abrir) {
    boton.setAttribute('aria-expanded', String(abrir));
    boton.textContent = abrir ? 'Cerrar' : 'Menú';
    cabecera.classList.toggle('menu-abierto', abrir);
    document.documentElement.classList.toggle('sin-scroll', abrir);
    fondo.forEach((elemento) => elemento?.toggleAttribute('inert', abrir));
  }

  boton.addEventListener('click', () => alternar(!abierto()));
  menu.addEventListener('click', (evento) => {
    if (!abierto() || !evento.target.closest('a')) return;
    alternar(false);
    boton.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (evento) => {
    if (!abierto()) return;
    if (evento.key === 'Escape') {
      alternar(false);
      boton.focus();
      return;
    }
    if (evento.key !== 'Tab') return;
    const enfocables = [boton, ...menu.querySelectorAll('a')];
    const actual = enfocables.indexOf(document.activeElement);
    const salto = evento.shiftKey ? -1 : 1;
    evento.preventDefault();
    enfocables[(actual + salto + enfocables.length) % enfocables.length].focus();
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', () => alternar(false));
}
