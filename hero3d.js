/* Clean n Easy hero: BREEZY-style composition — giant LUXURY / CAR WASH
   type with a real 3D car in the middle and a car switcher.
   Injected over the mirrored hero section; original hero content is
   hidden by the .hero3d-on CSS rule. Ponytail: one file, no build. */
const BASE = '/mirror-forgeautomotive/';
const CARS = [
  { name: 'FERRARI F40',          tag: 'PAINT CORRECTION — MIRROR FINISH', model: BASE + 'assets/cars/ferrari-f40.glb' },
  { name: 'MCLAREN SENNA',        tag: 'CERAMIC COATING — DEEP GLOSS',     model: BASE + 'assets/cars/mclaren-senna.glb' },
  { name: 'LAMBORGHINI GALLARDO', tag: 'FULL DETAIL — INSIDE & OUT',       model: BASE + 'assets/cars/lamborghini-gallardo-lp560.glb' },
  { name: 'NISSAN GT-R R35',      tag: 'HAND WASH & DETAIL — BY HAND',     model: BASE + 'assets/cars/nissan-skyline-gtr-r35.glb' }
];

const CSS = `
.hero3d{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;pointer-events:none;background:radial-gradient(120% 90% at 50% 0%,#101018 0%,#01000C 58%);font-family:var(--font-geist-sans,'Geist',Arial,sans-serif);padding:84px 20px 26px;box-sizing:border-box}
.h3-glow{position:absolute;left:50%;top:47%;width:min(820px,96vw);aspect-ratio:1.6;transform:translate(-50%,-50%);background:radial-gradient(50% 50% at 50% 50%,rgba(0,2,204,.5),rgba(0,2,204,0) 70%);pointer-events:none}
.h3-luxury{margin:0;line-height:.86;font-weight:900;letter-spacing:-.015em;font-size:min(clamp(64px,15.5vw,216px),19vh);color:#BF032F;text-align:center;z-index:1}
.h3-carwash{margin:0;line-height:.9;font-weight:900;letter-spacing:.005em;font-size:min(clamp(52px,13vw,182px),16.5vh);text-align:center;z-index:1;background:linear-gradient(180deg,#565D6B,#23262E);-webkit-background-clip:text;background-clip:text;color:transparent}
.h3-stage{position:relative;width:min(700px,94vw);height:clamp(215px,37vh,400px);margin:clamp(-46px,-4.5vw,-18px) 0;z-index:2}
.h3-stage canvas{width:100%;height:100%;display:block;pointer-events:auto;touch-action:pan-y;cursor:grab}
.h3-stage canvas:active{cursor:grabbing}
.h3-side{position:absolute;top:50%;transform:translateY(-50%);font-size:10px;letter-spacing:.14em;line-height:1.75;color:#F2F1ED;opacity:.85;z-index:3;max-width:130px}
.h3-side b{display:block;width:26px;height:1px;background:#BF032F;margin-bottom:9px}
.h3-side.left{left:-118px;text-align:left}
.h3-side.right{right:-118px;text-align:left}
.h3-arrow{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:1px solid rgba(242,241,237,.4);background:rgba(1,0,12,.35);color:#F2F1ED;font-size:21px;line-height:1;cursor:pointer;pointer-events:auto;z-index:4;display:flex;align-items:center;justify-content:center;transition:border-color .25s,background .25s}
.h3-arrow:hover{border-color:#BF032F;background:rgba(191,3,47,.25)}
.h3-arrow.prev{left:4px}.h3-arrow.next{right:4px}
.h3-switch{margin-top:clamp(8px,1.6vh,18px);text-align:center;z-index:3}
.h3-name{font-size:clamp(15px,2vw,20px);letter-spacing:.3em;font-weight:700;color:#F2F1ED}
.h3-tag{margin-top:5px;font-size:10px;letter-spacing:.24em;color:#BF032F;font-weight:700}
.h3-dots{margin-top:11px;display:flex;gap:9px;justify-content:center}
.h3-dots button{width:26px;height:3px;border:0;padding:0;background:rgba(242,241,237,.28);cursor:pointer;pointer-events:auto}
.h3-dots button.on{background:#BF032F}
.h3-load{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:10px;letter-spacing:.3em;color:#F2F1ED;opacity:.7;z-index:3}
.h3-strip{margin-top:clamp(12px,2.4vh,26px);width:min(1060px,94vw);border-top:1px solid rgba(242,241,237,.16);padding-top:14px;display:flex;justify-content:space-between;gap:18px;z-index:3}
.h3-price{font-size:11px;letter-spacing:.12em;line-height:1.8;color:rgba(242,241,237,.75)}
.h3-price b{color:#F2F1ED;font-size:13px;letter-spacing:.14em}
.h3-price .amt{color:#BF032F;font-weight:900;font-size:24px;letter-spacing:0;margin:0 7px;vertical-align:-4px}
.h3-price.right{text-align:right}
@media (max-width:900px){.h3-side{display:none}}
@media (max-width:560px){.hero3d{padding-top:70px}.h3-strip{flex-direction:column;gap:6px}.h3-price.right{text-align:left}.h3-stage{height:clamp(190px,30vh,300px)}}
`;

function build(section) {
  if (section.querySelector('.hero3d')) return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  section.classList.add('hero3d-on');
  const el = document.createElement('div');
  el.className = 'hero3d';
  el.innerHTML = `
    <div class="h3-glow"></div>
    <h2 class="h3-luxury">LUXURY</h2>
    <div class="h3-stage">
      <div class="h3-side left"><b></b>PROTECT<br>YOUR VEHICLE FROM<br>DAILY RISK.</div>
      <canvas id="h3canvas"></canvas>
      <div class="h3-load" id="h3load">LOADING 3D</div>
      <div class="h3-side right"><b></b>HAND WASH &amp;<br>CERAMIC<br>COATING</div>
      <button class="h3-arrow prev" id="h3prev" aria-label="Previous car">&#8249;</button>
      <button class="h3-arrow next" id="h3next" aria-label="Next car">&#8250;</button>
    </div>
    <h2 class="h3-carwash">CAR WASH</h2>
    <div class="h3-switch">
      <div class="h3-name" id="h3name"></div>
      <div class="h3-tag" id="h3tag"></div>
      <div class="h3-dots" id="h3dots"></div>
    </div>
    <div class="h3-strip">
      <div class="h3-price"><b>FULL SERVICE — CARS</b><span class="amt">$35</span>FOAM WASH · VACUUM · HAND DRY</div>
      <div class="h3-price right"><b>TRUCKS</b><span class="amt">$50</span>FREE SPRAY WAX WITH FLYER</div>
    </div>`;
  section.appendChild(el);
  wire(el);
  /* Start the 3D only after the intro gate is gone, so the site's own
     intro film keeps the main thread and reveals at full speed. */
  const watch = setInterval(() => {
    const gated = [...document.querySelectorAll('button')].some(b => /ENTER/i.test(b.innerText));
    if (!gated) { clearInterval(watch); init3D(el); }
  }, 400);
  setTimeout(() => clearInterval(watch), 60000);
}

let idx = 0, switchTo = null;
function paint(el) {
  el.querySelector('#h3name').textContent = CARS[idx].name;
  el.querySelector('#h3tag').textContent = CARS[idx].tag;
  el.querySelectorAll('#h3dots button').forEach((d, j) => d.classList.toggle('on', j === idx));
}
function go(el, i) { idx = (i + CARS.length) % CARS.length; paint(el); if (switchTo) switchTo(idx); }

function wire(el) {
  const dots = el.querySelector('#h3dots');
  CARS.forEach((c, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', c.name); b.addEventListener('click', () => go(el, i)); dots.appendChild(b); });
  el.querySelector('#h3prev').addEventListener('click', () => go(el, idx - 1));
  el.querySelector('#h3next').addEventListener('click', () => go(el, idx + 1));
  paint(el);
}

async function init3D(el) {
  const canvas = el.querySelector('#h3canvas');
  const loadEl = el.querySelector('#h3load');
  try {
    const THREE = await import('three');
    const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
    const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');
    const { RGBELoader } = await import('three/addons/loaders/RGBELoader.js');
    const { MeshoptDecoder } = await import('three/addons/libs/meshopt_decoder.module.js');

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    /* Real studio HDRI = proper car-paint reflections; RoomEnvironment is the fallback. */
    try {
      const hdr = await new RGBELoader().loadAsync(BASE + 'assets/studio.hdr');
      scene.environment = pmrem.fromEquirectangular(hdr).texture;
      hdr.dispose();
    } catch (e) {
      scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
    }

    const camera = new THREE.PerspectiveCamera(33, 1, .1, 100);
    camera.position.set(0, 6.6, 3.4);           /* steep top view, like the reference */
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, .8));
    const key = new THREE.DirectionalLight(0xffffff, 3.0); key.position.set(5, 9, 4); scene.add(key);
    const top = new THREE.DirectionalLight(0xffffff, 1.6); top.position.set(0, 10, 1); scene.add(top);
    const rim = new THREE.DirectionalLight(0xbfd0ff, 1.4); rim.position.set(-6, 5, -5); scene.add(rim);

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const cache = new Map();
    const group = new THREE.Group(); scene.add(group);
    let current = null, targetRot = -.5, dragging = false, lastX = 0, vel = 0, sweep = 0, visible = true, gated = true;
    /* The intro gate's exit film needs the main thread — render only after it is gone. */
    setInterval(() => { gated = [...document.querySelectorAll('button')].some(b => /ENTER/i.test(b.innerText)); }, 400);

    /* Soft contact shadow so the car sits on the stage, not floats. */
    const shC = document.createElement('canvas'); shC.width = shC.height = 256;
    const shX = shC.getContext('2d');
    const grad = shX.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, 'rgba(0,0,0,0.62)'); grad.addColorStop(0.55, 'rgba(0,0,0,0.32)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    shX.fillStyle = grad; shX.fillRect(0, 0, 256, 256);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 6.4),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shC), transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.002;
    scene.add(shadow);

    async function load(i) {
      if (!cache.has(i)) cache.set(i, (async () => {
        const gltf = await loader.loadAsync(CARS[i].model);
        const obj = gltf.scene;
        /* Paint polish: glossy clearcoat, sane roughness, full env reflections. */
        obj.traverse(o => {
          if (!o.isMesh) return;
          (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
            if (!m) return;
            m.envMapIntensity = 1.15;
            if ('clearcoat' in m && m.clearcoat > 0) {
              m.clearcoatRoughness = 0.06;
              if (m.roughness > 0.32) m.roughness = 0.32;
              m.needsUpdate = true;
            }
          });
        });
        /* Per-car colour truth: F40 back to deep Rosso Corsa (HDRI was washing
           it orange), Gallardo deeper Arancio, GT-R pearl white tamed. */
        obj.traverse(o => {
          if (!o.isMesh) return;
          (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
            if (!m) return;
            if (i === 0 && m.name === 'material') { m.color.setRGB(0.5, 0.012, 0.014); m.envMapIntensity = 1.0; }
            if (i === 2 && m.name.indexOf('gallardo_paint') === 0) { m.color.setRGB(0.9, 0.1, 0.005); m.envMapIntensity = 1.1; }
            if (i === 3) m.envMapIntensity = 0.8;
          });
        });
        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const scale = 4.9 / Math.max(size.x, size.z);
        obj.scale.setScalar(scale);
        const c = box.getCenter(new THREE.Vector3());
        obj.position.set(-c.x * scale, -box.min.y * scale, -c.z * scale);
        return obj;
      })());
      return cache.get(i);
    }
    async function show(i) {
      try {
        const obj = await load(i);
        if (current) group.remove(current);
        current = obj; group.add(obj);
        loadEl.style.display = 'none';
        sweep = 2.6;                            /* spin-in sweep on switch */
      } catch (e) { loadEl.textContent = '3D UNAVAILABLE'; }
    }
    switchTo = show;

    function resize() {
      const r = canvas.parentElement.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    }
    resize(); addEventListener('resize', resize);
    new IntersectionObserver(en => { visible = en[0].isIntersecting; }, { threshold: .02 }).observe(el);

    canvas.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (!dragging) return; vel = (e.clientX - lastX) * .005; lastX = e.clientX; targetRot += vel; });
    addEventListener('pointerup', () => { dragging = false; });

    renderer.setAnimationLoop(() => {
      if (!visible || gated) return;
      if (!dragging) {
        if (sweep > .01) { targetRot += sweep * .09; sweep *= .92; }
        else { targetRot += .0032; if (Math.abs(vel) > .0004) { targetRot += vel; vel *= .94; } }
      }
      group.rotation.y += (targetRot - group.rotation.y) * .12;
      renderer.render(scene, camera);
    });

    show(0);
    CARS.forEach((c, i) => { if (i) setTimeout(() => load(i), 2500 * i); });  /* warm cache, staggered */
  } catch (e) { loadEl.textContent = '3D UNAVAILABLE'; }
}

/* Wait for the app to hydrate (gate buttons live), then take over the hero. */
const timer = setInterval(() => {
  const h1 = [...document.querySelectorAll('h1')].find(e => /Drive Clean/i.test(e.textContent));
  const gate = [...document.querySelectorAll('button')].some(b => /ENTER/i.test(b.innerText));
  if (h1 && gate) {
    clearInterval(timer);
    let s = h1; while (s && s.tagName !== 'SECTION') s = s.parentElement;
    if (s) build(s);
  }
}, 300);
setTimeout(() => clearInterval(timer), 30000);
