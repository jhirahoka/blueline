import * as THREE from 'three';
import { RoomEnvironment } from '../../vendor/three/addons/environments/RoomEnvironment.js';

const RADIO = 1.25;
const TRANSICION = 900;
const ULTRAMAR = 0x4b5bff;
const ACIDO = 0xd4ff3a;
const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const RUIDO = /* glsl */ `
uniform float uTiempo;
uniform float uAmplitud;
float ola(vec3 p) {
  float t = uTiempo;
  return sin(p.x * 2.6 + t * 1.3) * sin(p.y * 2.2 - t) * sin(p.z * 2.4 + t * .8)
       + .45 * sin(p.x * 4.1 - t * 1.7 + p.y * 3.3) * sin(p.z * 3.7 + t * 1.1);
}
vec3 deformar(vec3 p) { return p * (1. + uAmplitud * ola(p)); }
`;

function crearGota(uniformes) {
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xcfd3ff, metalness: 1, roughness: 0.12, clearcoat: 1, transparent: true,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniformes);
    shader.vertexShader = RUIDO + shader.vertexShader
      .replace('#include <beginnormal_vertex>', `
        vec3 n0 = normalize(position);
        vec3 t1 = normalize(cross(n0, vec3(0., 1., .0137)));
        vec3 t2 = cross(n0, t1);
        vec3 p0 = deformar(position);
        vec3 p1 = deformar(normalize(position + t1 * .02) * length(position));
        vec3 p2 = deformar(normalize(position + t2 * .02) * length(position));
        vec3 objectNormal = normalize(cross(p1 - p0, p2 - p0));
        if (dot(objectNormal, n0) < 0.) objectNormal = -objectNormal;`)
      .replace('#include <begin_vertex>', 'vec3 transformed = deformar(position);');
  };
  return new THREE.Mesh(new THREE.IcosahedronGeometry(RADIO, 40), material);
}

function crearMalla() {
  const grupo = new THREE.Group();
  const linea = new THREE.LineBasicMaterial({ color: 0x8c97ff, transparent: true });
  const forma = new THREE.IcosahedronGeometry(RADIO * 1.04, 2);
  const nodos = new THREE.PointsMaterial({ color: ACIDO, size: 0.05, transparent: true });
  grupo.add(new THREE.LineSegments(new THREE.WireframeGeometry(forma), linea), new THREE.Points(forma, nodos));

  const luz = new THREE.MeshBasicMaterial({ color: 0xeef0ff, transparent: true });
  const rastro = new THREE.MeshBasicMaterial({ color: ULTRAMAR, transparent: true });
  const bola = new THREE.SphereGeometry(0.07, 16, 16);
  const estela = new THREE.TorusGeometry(1, 0.006, 4, 64, Math.PI * 0.6);
  const agentes = Array.from({ length: 6 }, (_, i) => {
    const orbita = new THREE.Group();
    orbita.rotation.set(i * 1.05, i * 0.7, i * 0.45);
    const giro = new THREE.Group();
    const radio = RADIO * (1.3 + (i % 3) * 0.14);
    const agente = new THREE.Mesh(bola, luz);
    agente.position.x = radio;
    const cola = new THREE.Mesh(estela, rastro);
    cola.scale.setScalar(radio);
    cola.rotation.z = -Math.PI * 0.6;
    giro.add(agente, cola);
    orbita.add(giro);
    grupo.add(orbita);
    return giro;
  });
  return { grupo, agentes, materiales: [linea, nodos, luz, rastro] };
}

function crearCristal() {
  const grupo = new THREE.Group();
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x7f8aff, metalness: 0.85, roughness: 0.08, clearcoat: 1, iridescence: 0.7, flatShading: true, transparent: true,
  });
  const forma = new THREE.IcosahedronGeometry(RADIO, 0);
  const aristas = new THREE.LineBasicMaterial({ color: 0xeef0ff, transparent: true });
  const cuerpo = new THREE.Mesh(forma, material);
  cuerpo.add(new THREE.LineSegments(new THREE.EdgesGeometry(forma), aristas));
  const sello = new THREE.MeshBasicMaterial({ color: ACIDO, transparent: true });
  const halo = sello.clone();
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(RADIO * 1.32, 0.022, 12, 128), sello);
  anillo.rotation.x = Math.PI / 2;
  anillo.add(new THREE.Mesh(new THREE.TorusGeometry(RADIO * 1.32, 0.09, 12, 128), halo));
  const eje = new THREE.Group();
  eje.rotation.x = 0.28;
  eje.add(anillo);
  grupo.add(cuerpo, eje);
  return { grupo, cuerpo, anillo, halo, materiales: [material, aristas, sello] };
}

function crearConstelacion() {
  const grupo = new THREE.Group();
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x8f99ff, metalness: 0.85, roughness: 0.12, clearcoat: 1, flatShading: true, transparent: true,
  });
  const posiciones = new THREE.IcosahedronGeometry(RADIO, 0).getAttribute('position');
  const caras = Array.from({ length: posiciones.count / 3 }, (_, i) => {
    const [a, b, c] = [0, 1, 2].map((v) => new THREE.Vector3().fromBufferAttribute(posiciones, i * 3 + v));
    const centro = a.clone().add(b).add(c).divideScalar(3);
    const punta = centro.clone().multiplyScalar(0.72);
    const vertices = [a, b, c, a, punta, b, b, punta, c, c, punta, a].flatMap((p) => p.clone().sub(centro).toArray());
    const geometria = new THREE.BufferGeometry();
    geometria.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometria.computeVertexNormals();
    const cara = new THREE.Mesh(geometria, material);
    const radio = 1.8 + ((i * 7) % 20) / 25;
    cara.userData = { centro, destino: centro.clone().normalize().multiplyScalar(radio) };
    grupo.add(cara);
    return cara;
  });

  const hilo = new THREE.LineBasicMaterial({ color: ULTRAMAR, transparent: true });
  const hilos = new THREE.BufferGeometry();
  hilos.setAttribute('position', new THREE.BufferAttribute(new Float32Array(caras.length * 4 * 3), 3));
  const lineas = new THREE.LineSegments(hilos, hilo);
  lineas.frustumCulled = false;
  const centro = new THREE.MeshBasicMaterial({ color: ACIDO, transparent: true });
  const punto = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 32), centro);
  grupo.add(lineas, punto);
  return { grupo, caras, hilos, punto, materiales: [material, centro], hilo };
}

function crearPolvo() {
  const puntos = new Float32Array(240 * 3);
  for (let i = 0; i < 240; i += 1) {
    new THREE.Vector3().randomDirection().multiplyScalar(1.7 + Math.random() * 1.1).toArray(puntos, i * 3);
  }
  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute('position', new THREE.BufferAttribute(puntos, 3));
  return new THREE.Points(geometria, new THREE.PointsMaterial({ color: 0x8c97ff, size: 0.022, transparent: true, opacity: 0.7 }));
}

const opacar = (materiales, opacidad) => materiales.forEach((m) => { m.opacity = opacidad; });

export function crearEscena(lienzo, { reducido }) {
  const renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camara.position.z = 10.8;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const habitacion = new RoomEnvironment();
  const entorno = pmrem.fromScene(habitacion, 0.04);
  escena.environment = entorno.texture;
  escena.environmentIntensity = 0.5;
  habitacion.dispose();
  pmrem.dispose();

  const azul = new THREE.PointLight(ULTRAMAR, 90);
  azul.position.set(-3.5, 2.5, 2.5);
  const lima = new THREE.PointLight(ACIDO, 14);
  lima.position.set(3, -2.5, 2);
  const contra = new THREE.DirectionalLight(ULTRAMAR, 3);
  contra.position.set(2, 3, -3);
  escena.add(azul, lima, contra);

  const uniformes = { uTiempo: { value: 1.4 }, uAmplitud: { value: 0.16 } };
  const gota = crearGota(uniformes);
  const malla = crearMalla();
  const cristal = crearCristal();
  const constelacion = crearConstelacion();
  const polvo = crearPolvo();
  const nucleo = new THREE.Group();
  nucleo.add(gota, malla.grupo, cristal.grupo, constelacion.grupo);
  escena.add(nucleo, polvo);

  // Peso de cada estado: gota, malla, cristal y constelación.
  const pesos = [1, 0, 0, 0];
  let origen = [...pesos];
  let objetivo = 0;
  let inicioTransicion = 0;
  let viaje = 0;
  let cuadro = 0;
  let tiempo = 1.4;
  let anterior = 0;
  const puntero = new THREE.Vector2();
  const inclinacion = new THREE.Vector2();
  const punteroFino = window.matchMedia('(pointer: fine)');

  function componerGota(liquido, alambre) {
    const cuerpo = Math.min(1, liquido + alambre);
    uniformes.uTiempo.value = tiempo;
    uniformes.uAmplitud.value = 0.16 * liquido;
    gota.visible = cuerpo > 0.01;
    gota.material.opacity = cuerpo;
    gota.material.roughness = 0.12 + alambre * 0.3;
    gota.scale.setScalar(1 - alambre * 0.12 - (1 - cuerpo) * 0.2);
    gota.rotation.y = tiempo * 0.15;
  }

  function componerMalla(peso) {
    malla.grupo.visible = peso > 0.01;
    opacar(malla.materiales, peso);
    malla.grupo.scale.setScalar(0.7 + peso * 0.3);
    malla.grupo.rotation.y = tiempo * 0.12;
    malla.agentes.forEach((giro, i) => { giro.rotation.z = tiempo * (0.9 + i * 0.13) + i; });
  }

  function componerCristal(peso) {
    cristal.grupo.visible = peso > 0.01;
    opacar(cristal.materiales, peso);
    cristal.halo.opacity = peso * 0.18;
    cristal.cuerpo.rotation.set(tiempo * 0.09, tiempo * 0.2, 0);
    cristal.cuerpo.scale.setScalar(0.8 + peso * 0.2);
    cristal.anillo.position.y = (1 - peso ** 2) * 1.7;
  }

  function componerConstelacion(peso) {
    constelacion.grupo.visible = peso > 0.01;
    opacar(constelacion.materiales, peso);
    constelacion.hilo.opacity = peso * 0.6;
    constelacion.grupo.rotation.y = tiempo * 0.16;
    constelacion.punto.scale.setScalar(peso * (1 + Math.sin(tiempo * 2.4) * 0.08));
    constelacion.caras.forEach((cara, i) => {
      cara.position.copy(cara.userData.centro).lerp(cara.userData.destino, peso);
      cara.scale.setScalar(1 - peso * 0.55);
      cara.rotation.set(peso * (tiempo * 0.4 + i), peso * tiempo * 0.3, 0);
    });
    const linea = constelacion.hilos.getAttribute('position');
    constelacion.caras.forEach(({ position }, i) => {
      const vecina = constelacion.caras[(i + 7) % constelacion.caras.length].position;
      linea.setXYZ(i * 4, 0, 0, 0);
      linea.setXYZ(i * 4 + 1, position.x, position.y, position.z);
      linea.setXYZ(i * 4 + 2, position.x, position.y, position.z);
      linea.setXYZ(i * 4 + 3, vecina.x, vecina.y, vecina.z);
    });
    linea.needsUpdate = true;
  }

  function componer() {
    const [liquido, alambre, facetado, orbital] = pesos;
    componerGota(liquido, alambre);
    componerMalla(alambre);
    componerCristal(facetado);
    componerConstelacion(orbital);
    inclinacion.lerp(puntero, 0.06);
    nucleo.rotation.set(inclinacion.y, inclinacion.x + viaje * Math.PI * 2, 0);
    polvo.rotation.y = tiempo * 0.04;
    renderer.render(escena, camara);
  }

  function transicionar(ahora) {
    const e = suavizar(Math.min(1, Math.max(0, (ahora - inicioTransicion) / TRANSICION)));
    pesos.forEach((_, i) => { pesos[i] = origen[i] + ((i === objetivo ? 1 : 0) - origen[i]) * e; });
  }

  function bucle(ahora) {
    cuadro = requestAnimationFrame(bucle);
    tiempo += Math.min(0.05, Math.max(0, ahora - (anterior || ahora)) / 1000);
    anterior = ahora;
    transicionar(ahora);
    componer();
  }

  function renderEstatico() {
    pesos.forEach((_, i) => { pesos[i] = i === objetivo ? 1 : 0; });
    // Si no, al reanudar el bucle la transición volvería a empezar desde el origen antiguo.
    origen = [...pesos];
    puntero.set(0, 0);
    inclinacion.set(0, 0);
    componer();
  }

  function seguir({ clientX, clientY }) {
    if (!punteroFino.matches) return;
    const maximo = THREE.MathUtils.degToRad(12);
    puntero.set((clientX / window.innerWidth - 0.5) * 2 * maximo, (clientY / window.innerHeight - 0.5) * 2 * maximo);
  }

  function detener() {
    cancelAnimationFrame(cuadro);
    cuadro = 0;
    anterior = 0;
    window.removeEventListener('pointermove', seguir);
  }

  function iniciar() {
    if (cuadro) return;
    window.addEventListener('pointermove', seguir, { passive: true });
    cuadro = requestAnimationFrame(bucle);
  }

  function ajustarTamano() {
    const { clientWidth, clientHeight } = lienzo;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camara.aspect = clientWidth / clientHeight;
    camara.updateProjectionMatrix();
    componer();
  }

  let espera = 0;
  const observador = new ResizeObserver(() => {
    clearTimeout(espera);
    espera = setTimeout(ajustarTamano, 120);
  });
  observador.observe(lienzo);
  ajustarTamano();
  if (reducido) renderEstatico();

  return {
    iniciar,
    detener,
    renderEstatico,
    establecerViaje(t) {
      viaje = t;
    },
    establecerEstado(numero) {
      if (numero - 1 === objetivo) return;
      objetivo = numero - 1;
      origen = [...pesos];
      inicioTransicion = performance.now();
      if (!cuadro) renderEstatico();
    },
    destruir() {
      detener();
      clearTimeout(espera);
      observador.disconnect();
      entorno.dispose();
      renderer.dispose();
    },
  };
}
