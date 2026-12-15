import { movimientoReducido } from './movimiento.js';

const punteroFino = window.matchMedia('(pointer: fine)');

function seguirPuntero(selector, variables) {
  document.querySelectorAll(selector).forEach((elemento) => {
    elemento.addEventListener('pointermove', ({ clientX, clientY }) => {
      if (!punteroFino.matches || movimientoReducido()) return;
      const { left, top, width, height } = elemento.getBoundingClientRect();
      const valores = variables(clientX - left, clientY - top, width, height);
      Object.entries(valores).forEach(([nombre, valor]) => elemento.style.setProperty(nombre, valor));
    });
    elemento.addEventListener('pointerleave', () => elemento.removeAttribute('style'));
  });
}

export function iniciarInteracciones() {
  seguirPuntero('.tesela', (x, y) => ({ '--mx': `${x}px`, '--my': `${y}px` }));
  seguirPuntero('.cita', (x, y, ancho, alto) => ({
    '--rx': `${(0.5 - y / alto) * 6}deg`,
    '--ry': `${(x / ancho - 0.5) * 6}deg`,
  }));
  seguirPuntero('[data-magnetico]', (x, y, ancho, alto) => ({
    '--tx': `${(x / ancho - 0.5) * 16}px`,
    '--ty': `${(y / alto - 0.5) * 16}px`,
  }));
}
