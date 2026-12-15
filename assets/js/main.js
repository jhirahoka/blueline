import { iniciarEstaciones } from './estaciones.js';
import { iniciarInteracciones } from './interacciones.js';
import { iniciarNavegacion } from './navegacion.js';
import { iniciarNucleo } from './nucleo.js';
import { iniciarRevelados } from './revelados.js';

document.documentElement.classList.add('js');

function aislar(nombre, iniciar) {
  try {
    return iniciar();
  } catch (error) {
    console.info(`No se pudo iniciar ${nombre}.`, error);
    return undefined;
  }
}

aislar('la navegación', iniciarNavegacion);
aislar('los revelados', iniciarRevelados);
aislar('las interacciones', iniciarInteracciones);

let estaciones;
const nucleo = await iniciarNucleo({ alPerder: () => estaciones?.sinNucleo() }).catch((error) => {
  console.info('No se pudo iniciar el Núcleo.', error);
  return null;
});
estaciones = aislar('las estaciones', () => iniciarEstaciones({
  nucleoListo: Boolean(nucleo),
  alCambiarEstacion: nucleo?.establecerEstado,
  alCambiarModo: nucleo?.actualizar,
}));
