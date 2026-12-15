const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');

export const movimientoReducido = () => consulta.matches;

export const alCambiarMovimiento = (callback) => consulta.addEventListener('change', () => callback(consulta.matches));
