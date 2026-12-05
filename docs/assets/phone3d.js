// Shed website: the 3D iPhone.
//
// One WebGL canvas, fixed over the page, draws an iPhone on top of every flat
// phone marked [data-slot] and the flat ones are hidden. The hero phone flies
// into the scroll story with one full turn; the others turn a little as they
// scroll past. The screens are the same app screenshots the flat phones use.
// If anything here fails, the flat phones come back (see index.html).

import * as THREE from './vendor/three.module.min.js';

const root = document.documentElement;
const DEG = Math.PI / 180;
const CAMERA_Z = 10;

const slots = Object.fromEntries(
  [...document.querySelectorAll('[data-slot]')].map((el) => [el.dataset.slot, el])
);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (t) => t * t * (3 - 2 * t);
const screenName = (img) => img.getAttribute('src').split('/').pop().replace(/\.webp$/, '');
const slotScreens = (el) => (el.dataset.screens || '').split(/\s+/).filter(Boolean);

function fallBack(error) {
  if (error) console.warn('Shed: showing the flat phones instead of the 3D one.', error);
  root.classList.remove('webgl', 'phone-ready');
}

if (root.classList.contains('webgl') && Object.keys(slots).length) {
  start().catch(fallBack);
}

/* The model. Units: the phone is 1 tall. The screen has the screenshots'
   exact proportions, with a thin black border and a titanium rim around it. */

const SCREEN_W = 0.446;
const SCREEN_H = SCREEN_W * (1652 / 760);
const RIM = 0.007; // titanium seen from the front, around the glass
const BEZEL = 0.008; // black border between the glass edge and the screen
const BODY_W = SCREEN_W + 2 * (RIM + BEZEL);
const BODY_H = SCREEN_H + 2 * (RIM + BEZEL);
const DEPTH = 0.056;
const CORNER = 0.076;

// A rounded rectangle. Smooth corners ease into the straight edges the way
// Apple's hardware does; plain ones are circular (used for pills).
function roundedRect(w, h, r, smooth = true) {
  const L = Math.min(smooth ? r * 1.3 : r, w / 2, h / 2);
  const k = smooth ? 0.32 : 0.4477;
  const x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
  const s = new THREE.Shape();
  const line = (x, y) => {
    if (Math.hypot(s.currentPoint.x - x, s.currentPoint.y - y) > 1e-6) s.lineTo(x, y);
  };
  s.moveTo(x0 + L, y0);
  line(x1 - L, y0);
  s.bezierCurveTo(x1 - k * L, y0, x1, y0 + k * L, x1, y0 + L);
  line(x1, y1 - L);
  s.bezierCurveTo(x1, y1 - k * L, x1 - k * L, y1, x1 - L, y1);
  line(x0 + L, y1);
  s.bezierCurveTo(x0 + k * L, y1, x0, y1 - k * L, x0, y1 - L);
  line(x0, y0 + L);
  s.bezierCurveTo(x0, y0 + k * L, x0 + k * L, y0, x0 + L, y0);
  return s;
}

function buildGeometry() {
  const edge = 0.015; // how far the rounded edge runs into the sides
  const body = new THREE.ExtrudeGeometry(roundedRect(BODY_W, BODY_H, CORNER), {
    depth: DEPTH - 2 * edge,
    bevelEnabled: true,
    bevelThickness: edge,
    bevelSize: RIM,
    bevelOffset: -RIM,
    bevelSegments: 10,
    curveSegments: 28,
  });
  body.translate(0, 0, -(DEPTH - 2 * edge) / 2);

  const glass = new THREE.ShapeGeometry(roundedRect(BODY_W - 2 * RIM, BODY_H - 2 * RIM, CORNER - RIM), 28);

  const screen = new THREE.ShapeGeometry(
    roundedRect(SCREEN_W, SCREEN_H, CORNER - RIM - BEZEL),
    28
  );
  const pos = screen.attributes.position;
  const uv = screen.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / SCREEN_W + 0.5, pos.getY(i) / SCREEN_H + 0.5);
  }

  const island = new THREE.ShapeGeometry(roundedRect(0.143, 0.042, 0.021, false), 16);

  // Side buttons: rounded slabs whose length runs along the phone's height.
  const button = (length) => {
    const g = new THREE.ExtrudeGeometry(roundedRect(0.017, length, 0.0085, false), {
      depth: 0.004,
      bevelEnabled: true,
      bevelThickness: 0.0015,
      bevelSize: 0.0015,
      bevelOffset: -0.0015,
      bevelSegments: 3,
      curveSegments: 10,
    });
    g.rotateY(Math.PI / 2); // extrude outwards along x
    return g;
  };

  // Camera plateau on the back, with three lenses, a flash and a sensor.
  const plateau = new THREE.ExtrudeGeometry(roundedRect(0.205, 0.205, 0.05), {
    depth: 0.006,
    bevelEnabled: true,
    bevelThickness: 0.002,
    bevelSize: 0.003,
    bevelOffset: -0.003,
    bevelSegments: 4,
    curveSegments: 20,
  });
  plateau.rotateY(Math.PI); // face the back

  const disc = (radius, height) => {
    const g = new THREE.CylinderGeometry(radius, radius, height, 48);
    g.rotateX(Math.PI / 2);
    return g;
  };
  const pupil = new THREE.CircleGeometry(0.016, 32);
  pupil.rotateY(Math.PI);

  return {
    body, glass, screen, island, plateau, pupil,
    buttons: { short: button(0.034), volume: button(0.062), power: button(0.1), control: button(0.058) },
    ring: disc(0.043, 0.008),
    lens: disc(0.034, 0.009),
    dot: disc(0.013, 0.004),
  };
}

function buildMaterials() {
  // Desert-toned titanium and frosted back glass, warm like the page.
  return {
    frame: new THREE.MeshPhysicalMaterial({ color: 0xb59c86, metalness: 1, roughness: 0.3 }),
    back: new THREE.MeshPhysicalMaterial({
      color: 0xd9cdc0, metalness: 0, roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.4,
    }),
    plateau: new THREE.MeshPhysicalMaterial({
      color: 0xdac8b6, metalness: 0, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x030303, metalness: 0, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04,
    }),
    lens: new THREE.MeshPhysicalMaterial({
      color: 0x0b0d13, metalness: 0.2, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02,
      iridescence: 0.7, iridescenceIOR: 1.6,
    }),
    pupil: new THREE.MeshBasicMaterial({ color: 0x000000 }),
    flash: new THREE.MeshPhysicalMaterial({ color: 0xf1e4c6, roughness: 0.35 }),
  };
}

const SCREEN_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = -mv.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
  }
`;

const SCREEN_FRAGMENT = /* glsl */ `
  uniform sampler2D mapA;
  uniform sampler2D mapB;
  uniform float progress;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    // The next screen fades in over the last one, as on the flat phones.
    vec3 color = mix(texture2D(mapA, vUv).rgb, texture2D(mapB, vUv).rgb, progress);

    // Cover glass: a soft sheen at grazing angles and a faint reflected band
    // that slides across as the phone turns.
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    float fresnel = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 4.0);
    vec3 r = reflect(-v, n);
    float band = 1.0 - smoothstep(0.0, 0.3, abs(r.x * 0.8 + r.y * 0.6 + 0.3));
    color += vec3(1.0, 0.94, 0.9) * (fresnel * 0.35 + band * 0.05);

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

function makePhone(geo, mat) {
  const group = new THREE.Group();
  const add = (geometry, material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };
  const front = DEPTH / 2;
  const backZ = -DEPTH / 2;

  add(geo.body, [mat.back, mat.frame]);
  add(geo.glass, mat.glass, 0, 0, front + 0.0004);

  const screen = new THREE.ShaderMaterial({
    uniforms: { mapA: { value: null }, mapB: { value: null }, progress: { value: 0 } },
    vertexShader: SCREEN_VERTEX,
    fragmentShader: SCREEN_FRAGMENT,
  });
  add(geo.screen, screen, 0, 0, front + 0.0008);
  add(geo.island, mat.glass, 0, SCREEN_H / 2 - 0.0125 - 0.021, front + 0.0012);

  // Buttons: action and volume on the left, side button and Camera Control on the right.
  const left = -BODY_W / 2 - 0.004 + 0.0015;
  const right = BODY_W / 2 - 0.0015;
  add(geo.buttons.short, mat.frame, left, 0.305);
  add(geo.buttons.volume, mat.frame, left, 0.222);
  add(geo.buttons.volume, mat.frame, left, 0.144);
  add(geo.buttons.power, mat.frame, right, 0.205);
  add(geo.buttons.control, mat.frame, right, -0.075);

  // Camera plateau: top right from the front, so top left when seen from behind.
  const px = BODY_W / 2 - 0.024 - 0.1025;
  const py = BODY_H / 2 - 0.024 - 0.1025;
  add(geo.plateau, mat.plateau, px, py, backZ + 0.001);
  const face = backZ - 0.007; // the plateau's outer face
  for (const [dx, dy] of [[0.047, 0.05], [0.047, -0.05], [-0.05, 0]]) {
    add(geo.ring, mat.frame, px + dx, py + dy, face - 0.002);
    add(geo.lens, mat.lens, px + dx, py + dy, face - 0.0025);
    add(geo.pupil, mat.pupil, px + dx, py + dy, face - 0.0072);
  }
  add(geo.dot, mat.flash, px - 0.055, py + 0.068, face - 0.001);
  add(geo.dot, mat.lens, px - 0.055, py - 0.068, face - 0.001);

  return { group, screen };
}

// A warm studio for reflections: soft boxes around the phone, with a coral
// strip on one side so the titanium picks up the page's colour.
function studio(renderer) {
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(
    new THREE.BoxGeometry(14, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0x0d0805, side: THREE.BackSide })
  ));
  const light = (w, h, hex, strength, x, y, z) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(strength), side: THREE.DoubleSide })
    );
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    env.add(mesh);
  };
  light(5, 3, 0xffffff, 6, -3, 4, 4); // key, above left
  light(0.8, 7, 0xff7a4f, 2.4, 5, 0, 0); // coral strip, right, mostly on the edges
  light(1.2, 7, 0xffe2d0, 2.5, -5, 0, -1); // pale strip, left and behind
  light(8, 1.5, 0xffffff, 1.4, 0, -5, 3); // floor bounce
  light(4, 4, 0xfff0e6, 1.6, 0, 2, -5); // behind, for the back glass

  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(env, 0.035).texture;
  pmrem.dispose();
  env.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  return texture;
}

async function start() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NeutralToneMapping;

  // Every screenshot a slot shows, loaded before the phone appears.
  const storySlot = slots.story;
  const storyBase = storySlot ? screenName(storySlot.querySelector('img.is-base')) : null;
  const stepScreens = storySlot
    ? [...document.querySelectorAll('[data-step]')].map((step) =>
        screenName(storySlot.querySelector(`img[data-screen="${step.dataset.screen}"]`)))
    : [];
  const names = new Set(
    [storyBase, ...stepScreens, ...Object.values(slots).flatMap(slotScreens)].filter(Boolean)
  );
  const loader = new THREE.TextureLoader();
  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  const textures = new Map(await Promise.all([...names].map(async (name) => {
    const texture = await loader.loadAsync(`assets/screens/${name}.webp`);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = anisotropy;
    return [name, texture];
  })));

  // Too late: the page already settled on the flat phones.
  if (!root.classList.contains('webgl')) {
    renderer.dispose();
    return;
  }

  const canvas = renderer.domElement;
  canvas.className = 'phone-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    fallBack();
  });
  document.body.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(-2, 3, 4);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  camera.position.set(0, 0, CAMERA_Z);

  const geometry = buildGeometry();
  const materials = buildMaterials();
  const phones = {};
  for (const name of Object.keys(slots)) {
    phones[name] = makePhone(geometry, materials);
    scene.add(phones[name].group);
  }

  let width = 0;
  let height = 0;
  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === width && h === height) return;
    width = w;
    height = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };

  const boxOf = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height };
  };
  const poseOf = (el) => ({
    yaw: (Number(el.dataset.yaw) || 0) * DEG,
    pitch: (Number(el.dataset.pitch) || 0) * DEG,
    roll: (Number(el.dataset.roll) || 0) * DEG,
  });

  // Put a phone over a placeholder: same centre and height, seen through a
  // camera whose z = 0 plane matches CSS pixels.
  const place = (phone, box, pose, scale = 1) => {
    const unit = (2 * Math.tan((camera.fov * DEG) / 2) * CAMERA_Z) / height;
    const g = phone.group;
    g.position.set((box.x - width / 2) * unit, (height / 2 - box.y) * unit, 0);
    g.scale.setScalar((box.h / BODY_H) * unit * scale);
    g.rotation.set(pose.pitch, pose.yaw, pose.roll, 'YXZ');
    g.visible = box.y + box.h > 0 && box.y - box.h < height;
  };

  const show = (phone, a, b = a, progress = 0) => {
    const u = phone.screen.uniforms;
    u.mapA.value = textures.get(a);
    u.mapB.value = textures.get(b);
    u.progress.value = progress;
  };

  const update = () => {
    const still = reduceMotion.matches;

    if (storySlot) {
      // The story phone shows the last finished step, fading to the one in progress.
      const progress = window.shedStory?.progress() ?? [];
      let a = storyBase;
      let b = null;
      let p = 0;
      progress.forEach((e, i) => {
        if (e >= 1) a = stepScreens[i];
        else if (e > 0 && b === null) {
          b = stepScreens[i];
          p = e;
        }
      });
      show(phones.story, a, b ?? a, p);

      const storyBox = boxOf(storySlot);
      const storyPose = poseOf(storySlot);
      if (slots.hero && !still) {
        // One phone flies from the hero into the story, turning once and
        // rising slightly at the midpoint. Then it sways a little per step.
        const heroBox = boxOf(slots.hero);
        const heroPose = poseOf(slots.hero);
        const top = storySlot.closest('.story').getBoundingClientRect().top;
        const t = easeInOut(clamp(1 - top / height));
        const played = progress.reduce((sum, e) => sum + e, 0);
        place(phones.story, {
          x: lerp(heroBox.x, storyBox.x, t),
          y: lerp(heroBox.y, storyBox.y, t),
          h: lerp(heroBox.h, storyBox.h, t),
        }, {
          yaw: lerp(heroPose.yaw, storyPose.yaw + Math.PI * 2, t) + Math.sin(Math.PI * played) * 0.07,
          pitch: lerp(heroPose.pitch, storyPose.pitch, t),
          roll: lerp(heroPose.roll, storyPose.roll, t),
        }, 1 + Math.sin(Math.PI * t) * 0.06);
        if (phones.hero) phones.hero.group.visible = false;
      } else {
        place(phones.story, storyBox, storyPose);
        if (slots.hero) {
          place(phones.hero, boxOf(slots.hero), poseOf(slots.hero));
          show(phones.hero, slotScreens(slots.hero)[0]);
        }
      }
    }

    for (const [name, el] of Object.entries(slots)) {
      if (name === 'story' || name === 'hero') continue;
      const box = boxOf(el);
      const pose = poseOf(el);
      // Turns up to about 10° either way as it scrolls past.
      if (!still) pose.yaw += ((height / 2 - box.y) / height) * 0.35;
      place(phones[name], box, pose);

      // A second screen fades in while the phone rises into view, so it is fully
      // shown by the time the phone reaches the middle of the window.
      const [a, b = a] = slotScreens(el);
      let p = b === a ? 0 : smooth(clamp((height * 0.8 - box.y) / (height * 0.3)));
      if (still) p = p >= 0.5 ? 1 : 0;
      show(phones[name], a, b, p);
    }
  };

  let queued = 0;
  const frame = () => {
    queued = 0;
    resize();
    update();
    renderer.render(scene, camera);
  };
  const schedule = () => {
    if (!queued) queued = requestAnimationFrame(frame);
  };

  resize();
  update();
  textures.forEach((texture) => renderer.initTexture(texture));
  renderer.compile(scene, camera);
  renderer.render(scene, camera);
  root.classList.add('phone-ready');

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  document.fonts?.ready.then(schedule);
  reduceMotion.addEventListener?.('change', schedule);
  // The inspect section changes layout once the 3D phone takes over.
  schedule();
}
