// 1. Configuración básica de Escena, Cámara y Renderizador
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d0d1a);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.3, 4.8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// 2. Iluminación suave tipo estudio anime
const ambientLight = new THREE.AmbientLight(0xffe6f2, 2.2);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
dirLight.position.set(2, 4, 5);
scene.add(dirLight);

const fillLight = new THREE.DirectionalLight(0x80e5ff, 0.9);
fillLight.position.set(-3, -1, 4);
scene.add(fillLight);

const backLight = new THREE.DirectionalLight(0xff80df, 1.5);
backLight.position.set(0, 5, -5);
scene.add(backLight);


const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

//  (Aura / Escudo Mágico)
const uniforms = {
  uTime: { value: 0.0 },
  uIntensity: { value: 0.6 },
  uAttackBoost: { value: 0.0 }
};

const auraShaderMaterial = new THREE.ShaderMaterial({
  uniforms: uniforms,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;
    uniform float uTime;
    uniform float uIntensity;
    uniform float uAttackBoost;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vPosition = position;

      vec3 pos = position;
      float amp = 0.03 * uIntensity + 0.08 * uAttackBoost;
      pos += normal * sin(position.y * 8.0 + uTime * 5.0) * amp;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;
    uniform float uTime;
    uniform float uIntensity;
    uniform float uAttackBoost;

    void main() {
      vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
      float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 2.2);
      float wave = sin(vPosition.y * 10.0 - uTime * 4.0) * 0.5 + 0.5;

      vec3 colorCian = vec3(0.0, 0.9, 1.0);
      vec3 colorRosa = vec3(1.0, 0.3, 0.8);
      vec3 colorFinal = mix(colorCian, colorRosa, wave);

      float alpha = (fresnel * 0.8 + wave * 0.25) * (uIntensity + uAttackBoost);
      gl_FragColor = vec4(colorFinal, clamp(alpha, 0.0, 1.0));
    }
  `
});

const auraGeometry = new THREE.SphereGeometry(1.55, 48, 48);
const auraMesh = new THREE.Mesh(auraGeometry, auraShaderMaterial);
scene.add(auraMesh);

// 5. Círculo de Invocación Estilo Yu-Gi-Oh! + Pilar de Luz
const summonGroup = new THREE.Group();
summonGroup.position.y = -1.35;
scene.add(summonGroup);

// Anillo exterior dorado
const outerRing = new THREE.Mesh(
  new THREE.RingGeometry(1.4, 1.65, 64),
  new THREE.MeshBasicMaterial({ color: 0xffd700, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
);
outerRing.rotation.x = -Math.PI / 2;
summonGroup.add(outerRing);

// Anillo interior 
const innerRing = new THREE.Mesh(
  new THREE.RingGeometry(0.9, 1.15, 6), // Hexágono mágico
  new THREE.MeshBasicMaterial({ color: 0x00e5ff, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
);
innerRing.rotation.x = -Math.PI / 2;
innerRing.position.y = 0.02;
summonGroup.add(innerRing);

// Columna / Pilar de luz de invocación
const pillarGeo = new THREE.CylinderGeometry(1.3, 1.3, 4.5, 32, 1, true);
const pillarMat = new THREE.MeshBasicMaterial({
  color: 0xffe066,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.0,
  depthWrite: false
});
const summonPillar = new THREE.Mesh(pillarGeo, pillarMat);
summonPillar.position.y = 2.25;
summonGroup.add(summonPillar);

const sliderEfecto = document.getElementById('sliderEfecto');
sliderEfecto.addEventListener('input', (evento) => {
  const val = parseFloat(evento.target.value);
  uniforms.uIntensity.value = val;
});

// 6. Sistema de Invocación y Ataque Mágico
const projectiles = [];
const particles = [];
let attackTimer = 0;
let summonTimer = 0;
let baseScale = 1;

function iniciarInvocacion() {
  summonTimer = 1.5; // Dura 1.5 segundos la invocación
  pillarMat.opacity = 0.65;
  if (loadedModel) {
    loadedModel.scale.setScalar(0.01); // Empieza pequeña y crece en el pilar de luz
  }
}

function lanzarAtaqueMagico() {
  attackTimer = 0.6;

  const orbGeo = new THREE.SphereGeometry(0.28, 24, 24);
  const orbMat = new THREE.MeshBasicMaterial({ color: 0xff40b4 });
  const orb = new THREE.Mesh(orbGeo, orbMat);

  const haloGeo = new THREE.RingGeometry(0.32, 0.55, 32);
  const haloMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  orb.add(halo);

  orb.position.set(0, 0.2, 0.8);
  scene.add(orb);
  projectiles.push({ mesh: orb, speed: 9.0, life: 1.5 });

  for (let i = 0; i < 25; i++) {
    const pGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const pMat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x00e5ff : 0xff66cc });
    const p = new THREE.Mesh(pGeo, pMat);
    p.position.set(0, 0.2, 0.8);
    scene.add(p);

    particles.push({
      mesh: p,
      vel: new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4,
        Math.random() * 6 + 2
      ),
      life: 0.8
    });
  }
}

document.getElementById('btnInvocar')?.addEventListener('click', iniciarInvocacion);
document.getElementById('btnAtaque')?.addEventListener('click', lanzarAtaqueMagico);

// 7. Carga del modelo 3D (GLTFLoader con 3 callbacks y normalización M·E·C)
let mixer = null;
let loadedModel = null;
const clock = new THREE.Clock();
const estadoTxt = document.getElementById('estado');

const loader = new THREE.GLTFLoader();

loader.load(
  './mascota.glb',

  (gltf) => {
    const model = gltf.scene;
    estadoTxt.textContent = '¡Maga Oscura invocada!';

    // Método M·E·C (Medir, Escalar, Centrar) a 2.5 unidades
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    baseScale = 2.5 / maxDim;
    model.scale.setScalar(baseScale);

    const boxEscalado = new THREE.Box3().setFromObject(model);
    const center = boxEscalado.getCenter(new THREE.Vector3());
    model.position.sub(center);

    loadedModel = model;
    scene.add(model);

    // Disparar efecto de invocación automáticamente al cargar
    iniciarInvocacion();

    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(model);
      const action = mixer.clipAction(gltf.animations);
      action.play();
    }
  },

  (xhr) => {
    if (xhr.total > 0) {
      const porcentaje = Math.round((xhr.loaded / xhr.total) * 100);
      estadoTxt.textContent = `Cargando mascota: ${porcentaje}%`;
    } else {
      estadoTxt.textContent = 'Cargando mascota...';
    }
  },

  (error) => {
    console.error('Error cargando GLB:', error);
    estadoTxt.textContent = 'Error al cargar mascota.glb';
  }
);

// 8. Bucle de animación
function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  const elapsedTime = clock.getElapsedTime();
  uniforms.uTime.value = elapsedTime;

  // Animación de Invocación (pilar de luz + aparición girando)
  if (summonTimer > 0) {
    summonTimer -= delta;
    const progreso = 1.0 - Math.max(summonTimer / 1.5, 0.0); // Va de 0 a 1

    pillarMat.opacity = (1.0 - progreso) * 0.7;
    summonPillar.rotation.y += delta * 6.0;
    outerRing.rotation.z += delta * 5.0;
    innerRing.rotation.z -= delta * 7.0;

    if (loadedModel) {
      loadedModel.scale.setScalar(baseScale * progreso);
      loadedModel.rotation.y += delta * 12.0 * (1.0 - progreso);
      loadedModel.position.y = -1.0 * (1.0 - progreso);
    }
  } else {
    // Giro constante suave de los anillos de invocación
    outerRing.rotation.z += delta * 0.8;
    innerRing.rotation.z -= delta * 1.2;

    if (loadedModel) {
      loadedModel.scale.setScalar(baseScale);

      if (attackTimer > 0) {
        attackTimer -= delta;
        uniforms.uAttackBoost.value = attackTimer * 1.5;
        loadedModel.rotation.y = 0;
        loadedModel.rotation.x = Math.sin(attackTimer * Math.PI) * 0.25;
        loadedModel.position.y = Math.sin(attackTimer * Math.PI) * 0.25;
      } else {
        uniforms.uAttackBoost.value = 0.0;
        loadedModel.rotation.x = 0;
        loadedModel.position.y = Math.sin(elapsedTime * 2.0) * 0.12;
        loadedModel.rotation.y += delta * 0.6;
      }
    }
  }

  // Actualizar proyectiles
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const proj = projectiles[i];
    proj.mesh.position.z += proj.speed * delta;
    proj.mesh.rotation.z += delta * 10;
    proj.life -= delta;

    if (proj.life <= 0) {
      scene.remove(proj.mesh);
      projectiles.splice(i, 1);
    }
  }

  // Actualizar partículas
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.mesh.position.addScaledVector(p.vel, delta);
    p.mesh.scale.multiplyScalar(0.95);
    p.life -= delta;

    if (p.life <= 0) {
      scene.remove(p.mesh);
      particles.splice(i, 1);
    }
  }

  if (mixer) {
    mixer.update(delta);
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
