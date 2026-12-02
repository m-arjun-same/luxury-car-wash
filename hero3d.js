/* Clean n Easy hero — EXACT BREEZY reference: white ground, giant
   LUXURY (red-orange) / CAR WASH (light grey), black 3D car top-view
   sliding in from the right and stopping centre, price band below.
   No buttons: cars auto-switch. Plus a racetrack loading screen and
   removal of the intro strip section. Ponytail: one file, no build. */
const BASE = '/luxury-car-wash/';
const CARS = [
  { model: BASE + 'assets/cars/lamborghini-gallardo-lp560.glb' },
  { model: BASE + 'assets/cars/ferrari-f40.glb' },
  { model: BASE + 'assets/cars/mclaren-senna.glb' },
  { model: BASE + 'assets/cars/nissan-skyline-gtr-r35.glb' }
];

const CSS = `
section[class*="sc-2b039258-0"]{display:none!important}
html.h3light header{color:#161616!important}
#raceload{position:fixed;inset:0;z-index:2000;background:#08080D;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;font-family:var(--font-geist-sans,'Geist',Arial,sans-serif);transition:opacity .7s ease}
#raceload.done{opacity:0;pointer-events:none}
.rl-track{width:min(620px,88vw);height:auto}
.rl-name{color:#F2F1ED;font-weight:900;letter-spacing:.34em;font-size:15px;text-indent:.34em}
.rl-name span{color:#E63E21}
.rl-pct{color:#F2F1ED;font-size:52px;font-weight:900;line-height:1}
.rl-sub{color:rgba(242,241,237,.55);font-size:10px;letter-spacing:.32em;text-indent:.32em}
section.hero3d-on{position:relative!important}
.hero3d{position:absolute;inset:0;z-index:60;overflow:hidden;background:linear-gradient(180deg,#FFFFFF 0%,#F4F4F4 57%,#DEDEDE 100%);font-family:var(--font-geist-sans,'Geist',Arial,sans-serif);color:#161616}
.h3-nav{position:absolute;top:0;left:0;right:0;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:24px 42px;opacity:0;transform:translateY(-12px);transition:opacity .8s ease,transform .8s ease}
.hero3d.in .h3-nav{opacity:1;transform:none}
.h3-logo{display:flex;align-items:center;gap:9px;font-weight:900;font-size:19px;letter-spacing:.03em;color:#161616;text-decoration:none}
.h3-links{display:flex;gap:36px}
.h3-links a{color:#2A2A2A;text-decoration:none;font-size:14px;font-weight:500}
.h3-links a:hover{color:#E63E21}
.h3-word{position:absolute;left:0;right:0;text-align:center;margin:0;font-weight:900;line-height:.78;z-index:1;white-space:nowrap}
.h3-luxury{top:11.5%;font-size:15.4vw;color:#E63B1E!important;-webkit-text-fill-color:#E63B1E;letter-spacing:-.015em}
.h3-carwash{top:54.5%;font-size:14.4vw;letter-spacing:-.005em;background:linear-gradient(180deg,#83838A 0%,#AEAEB4 55%,#C9C9CE 100%);-webkit-background-clip:text;background-clip:text;color:transparent!important;-webkit-text-fill-color:transparent}
.h3-word .wi{display:inline-block;opacity:0;transform:translateY(46px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
.hero3d.in .h3-luxury .wi{opacity:1;transform:none;transition-delay:.05s}
.hero3d.in .h3-carwash .wi{opacity:1;transform:none;transition-delay:.22s}
.h3-stage{position:absolute;left:0;right:0;top:20.5%;height:47.5%;z-index:2}
.h3-stage canvas{width:100%;height:100%;display:block}
.h3-load{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:10px;letter-spacing:.3em;color:#8A8A8A;z-index:3}
.h3-side{position:absolute;top:47%;z-index:3;font-size:13px;line-height:1.55;color:#1C1C1C;font-weight:500;opacity:0;transition:opacity .8s ease .45s}
.hero3d.in .h3-side{opacity:1}
.h3-side.left{left:6.2%}
.h3-side.right{right:6.2%;display:flex;gap:10px;align-items:flex-start}
.h3-side .dash{display:inline-block;width:30px;height:2px;background:#1C1C1C;vertical-align:middle;margin-right:10px;position:relative;top:-3px}
.h3-side b{font-weight:800}
.h3-band{position:absolute;left:0;right:0;bottom:54px;z-index:3;display:flex;background:linear-gradient(180deg,#EFEFEF,#DBDBDB);border-top:1px solid #C6C6C6;transform:translateY(106%);transition:transform .9s cubic-bezier(.2,.7,.2,1) .3s}
.hero3d.in .h3-band{transform:none}
.h3-cell{flex:1;display:flex;align-items:center;gap:20px;padding:15px 42px;min-width:0}
.h3-cell.right{border-left:1px solid #C4C4C4}
.h3-lab{font-size:14px;font-weight:800;line-height:1.15;color:#161616}
.h3-amt{font-size:44px;font-weight:800;color:#E63E21;line-height:1}
.h3-feat{font-size:12.5px;line-height:1.5;color:#5A5A5A;font-weight:500;white-space:nowrap}
.h3-next{position:absolute;left:0;right:0;bottom:0;height:54px;z-index:3;background:#FFFFFF;display:flex;align-items:center;padding:0 42px;font-size:29px;font-weight:800;color:#141414;opacity:0;transition:opacity .8s ease .55s}
.hero3d.in .h3-next{opacity:1}
.h3-next span{color:#E63E21}
@media (max-width:760px){
.h3-nav{padding:16px 18px}
.h3-logo{font-size:14.5px}
.h3-links{gap:15px}
.h3-links a{font-size:11.5px}
.h3-links a:nth-child(2){display:none}
.h3-luxury{top:13.5%;font-size:16.8vw}
.h3-carwash{top:46.5%;font-size:15.4vw}
.h3-stage{top:23%;height:39%}
.h3-side{top:40.5%;font-size:9px;line-height:1.5}
.h3-side.left{left:4.5%}
.h3-side.right{right:4.5%}
.h3-side .dash{width:15px;margin-right:6px}
.h3-band{bottom:40px}
.h3-cell{gap:9px;padding:10px 12px}
.h3-lab{font-size:9.5px}
.h3-amt{font-size:25px}
.h3-feat{font-size:8.5px;white-space:normal;line-height:1.45}
.h3-next{height:40px;padding:0 18px;font-size:16.5px}
}
`;

const styleEl = document.createElement('style');
styleEl.textContent = CSS;
document.head.appendChild(styleEl); 

/* ---------- Racetrack loading screen ---------- */
const TRACK_PATH = 'M120,150 C120,70 240,44 340,66 C440,88 520,52 548,116 C576,180 500,252 380,246 C260,240 120,238 120,150 Z';
(function racetrackLoader() {
  const loader = document.createElement('div');
  loader.id = 'raceload';
  loader.innerHTML = `
    <svg class="rl-track" viewBox="0 0 640 300" fill="none" aria-hidden="true">
      <path d="${TRACK_PATH}" stroke="rgba(0,2,204,.4)" stroke-width="42"/>
      <path d="${TRACK_PATH}" stroke="#1C1C26" stroke-width="32"/>
      <path d="${TRACK_PATH}" stroke="#F2F1ED" stroke-width="2" stroke-dasharray="1 14" opacity=".55"/>
      <circle r="8" fill="#BF032F" stroke="#FFFFFF" stroke-width="2.5">
        <animateMotion dur="3.4s" repeatCount="indefinite" path="${TRACK_PATH}"/>
      </circle>
    </svg>
    <div class="rl-name">CLEAN <span>N</span> EASY</div>
    <div class="rl-pct" id="rlpct">0%</div>
    <div class="rl-sub">LOADING</div>`;
  document.body.appendChild(loader);
  const pctEl = loader.querySelector('#rlpct');
  let pct = 0;
  const timer = setInterval(() => {
    const ready = [...document.querySelectorAll('button')].some(b => /ENTER/i.test(b.innerText));
    pct = Math.min(pct + (ready ? 9 : Math.random() * 2.2), ready ? 100 : 92);
    pctEl.textContent = Math.floor(pct) + '%';
    if (pct >= 100) finish();
  }, 110);
  function finish() {
    clearInterval(timer);
    loader.classList.add('done');
    setTimeout(() => loader.remove(), 800);
  }
  setTimeout(() => { if (document.body.contains(loader)) finish(); }, 15000);
})();

/* ---------- Hero overlay ---------- */
const GEAR = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1C1C1C" stroke-width="1.7"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>`;
const LOGO_ICON = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#E63E21" stroke-width="2.1"><circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v3.4M12 18.1v3.4M2.5 12h3.4M18.1 12h3.4M5.2 5.2l2.4 2.4M16.4 16.4l2.4 2.4M18.8 5.2l-2.4 2.4M7.6 16.4l-2.4 2.4"/></svg>`;


function gateCovering() {
  const g = document.querySelector('.bvdQTf');
  if (!g) return false;
  const r = g.getBoundingClientRect();
  if (r.width === 0 || r.height === 0) return false;
  const top = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
  return !!(top && g.contains(top));
}

function build(section) {
  
  if (section.querySelector('.hero3d')) return;
  section.classList.add('hero3d-on');
  const el = document.createElement('div');
  el.className = 'hero3d';
  el.innerHTML = `
    <nav class="h3-nav">
      <a class="h3-logo" href="#" data-act="top">${LOGO_ICON}CLEAN N EASY</a>
      <div class="h3-links">
        <a href="#" data-act="top">Home</a>
        <a href="#" data-act="services">Services</a>
        <a href="https://instagram.com/cleaneasy00" target="_blank" rel="noopener">Work</a>
        <a href="https://wa.me/17133024558" target="_blank" rel="noopener">Contact</a>
      </div>
    </nav>
    <h2 class="h3-word h3-luxury"><span class="wi">LUXURY</span></h2>
    <div class="h3-stage">
      <canvas id="h3canvas"></canvas>
      <div class="h3-load" id="h3load">LOADING 3D</div>
    </div>
    <h2 class="h3-word h3-carwash"><span class="wi">CAR WASH</span></h2>
    <div class="h3-side left"><span class="dash"></span><b>PROTECT</b><br>YOUR VEHICLE FROM<br>DAILY RISK.</div>
    <div class="h3-side right">${GEAR}<div><b>HAND WASH</b><br>&amp; DETAILING</div></div>
    <div class="h3-band">
      <div class="h3-cell">
        <div class="h3-lab">BASIC<br>WASH</div>
        <div class="h3-amt">$35</div>
        <div class="h3-feat">- FOAMING&nbsp; - CLEAN WASH<br>- DRY VACUUM&nbsp; - SPRAY WAX</div>
      </div>
      <div class="h3-cell right">
        <div class="h3-lab">ELITE<br>WASH</div>
        <div class="h3-amt">$50</div>
        <div class="h3-feat">- FOAMING&nbsp; - CLEAN WASH<br>- DRY VACUUM&nbsp; - SPRAY WAX</div>
      </div>
    </div>
    <div class="h3-next">OUR BEST <span>&nbsp;CAR WASH&nbsp;</span> SERVICE</div>`;
  section.appendChild(el);
  new MutationObserver(() => { if (!section.contains(el)) section.appendChild(el); }).observe(section, { childList: true });

  el.querySelectorAll('[data-act]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (a.dataset.act === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    if (a.dataset.act === 'services') {
      const s = [...document.querySelectorAll('section')].find(x => /Hand Wash & Detail/.test(x.textContent) && /Service/.test(x.textContent));
      if (s) s.scrollIntoView({ behavior: 'smooth' });
    }
  }));

  /* Header: dark only while the light hero is up and no gate/menu covers it. */
  let heroVis = false;
  new IntersectionObserver(en => { heroVis = en[0].intersectionRatio > .35; }, { threshold: [.35] }).observe(section);
  setInterval(() => {
    const gate = [...document.querySelectorAll('button')].some(b => /ENTER/i.test(b.innerText));
    let menu = false;
    if (!gate) menu = [...document.body.children].some(d => {
      if (d.id === 'raceload' || /SCRIPT|STYLE/.test(d.tagName)) return false;
      const s = getComputedStyle(d), r = d.getBoundingClientRect();
      return s.position === 'fixed' && r.width > innerWidth * .9 && r.height > innerHeight * .9 &&
        s.display !== 'none' && s.visibility !== 'hidden' && d.querySelectorAll('a').length >= 3 && !d.querySelector('h1');
    });
    document.documentElement.classList.toggle('h3light', heroVis && !gate && !menu);
  }, 700);

  /* Scroll parallax: words drift apart, car sinks a touch. */
  let par = 0;
  addEventListener('scroll', () => {
    const r = section.getBoundingClientRect();
    par = Math.min(Math.max(-r.top / innerHeight, 0), 1);
    el.querySelector('.h3-luxury').style.transform = `translateY(${-42 * par}px)`;
    el.querySelector('.h3-carwash').style.transform = `translateY(${30 * par}px)`;
    el.querySelector('.h3-stage').style.transform = `translateY(${16 * par}px)`;
  }, { passive: true });
  el._par = () => par;

  /* Start the 3D only after the intro gate is gone, so the site's own
     intro film keeps the main thread and reveals at full speed. */
  const watch = setInterval(() => {
    if (!gateCovering()) { clearInterval(watch); el.classList.add('in'); init3D(el); }
  }, 400);
  setTimeout(() => clearInterval(watch), 60000);
}

/* ---------- 3D stage ---------- */
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeIn = t => t * t * t;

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
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    try {
      const hdr = await new RGBELoader().loadAsync(BASE + 'assets/studio.hdr');
      scene.environment = pmrem.fromEquirectangular(hdr).texture;
      hdr.dispose();
    } catch (e) {
      scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
    }

    const camera = new THREE.PerspectiveCamera(33, 1, .1, 100);
    camera.position.set(0, 8.4, 0.9);           /* pure top view, like the reference */
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, .9));
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(5, 9, 4); scene.add(key);
    const top = new THREE.DirectionalLight(0xffffff, 1.2); top.position.set(0, 10, 1); scene.add(top);
    const rim = new THREE.DirectionalLight(0xbfd0ff, 1.0); rim.position.set(-6, 5, -5); scene.add(rim);

    /* Soft contact shadow, carried inside each car group so it slides with the car. */
    const shC = document.createElement('canvas'); shC.width = shC.height = 256;
    const shX = shC.getContext('2d');
    const grad = shX.createRadialGradient(128, 128, 10, 128, 128, 128);
    grad.addColorStop(0, 'rgba(10,10,14,0.5)'); grad.addColorStop(0.55, 'rgba(10,10,14,0.26)'); grad.addColorStop(1, 'rgba(10,10,14,0)');
    shX.fillStyle = grad; shX.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shC);
    function makeShadow() {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(8.0, 4.3),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
      );
      m.rotation.x = -Math.PI / 2; m.position.y = 0.004;
      return m;
    }

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const cache = new Map();
    const group = new THREE.Group(); scene.add(group);
    let current = null, idx = 0, visible = true, gated = true, anim = null, autoTimer = null;
    setInterval(() => { gated = gateCovering(); }, 400);

    async function load(i) {
      if (!cache.has(i)) cache.set(i, (async () => {
        const gltf = await loader.loadAsync(CARS[i].model);
        const obj = gltf.scene;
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
            /* Per-car colour truth. Hero car (Gallardo) goes glossy black
               like the reference; F40 back to deep Rosso Corsa; GT-R tamed. */
            if (i === 0 && m.name.indexOf('gallardo_paint') === 0) {
              m.color.setRGB(0.010, 0.010, 0.013);
              if ('clearcoat' in m) { m.clearcoat = 1; m.clearcoatRoughness = 0.06; m.roughness = Math.min(m.roughness, 0.3); }
              m.envMapIntensity = 1.25; m.needsUpdate = true;
            }
            if (i === 1 && m.name === 'material') { m.color.setRGB(0.5, 0.012, 0.014); m.envMapIntensity = 1.0; }
            if (i === 3) m.envMapIntensity = 0.8;
          });
        });
        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const scale = 6.3 / Math.max(size.x, size.z);
        obj.scale.setScalar(scale);
        const c = box.getCenter(new THREE.Vector3());
        obj.position.set(-c.x * scale, -box.min.y * scale, -c.z * scale);
        const wrap = new THREE.Group();
        wrap.add(obj); wrap.add(makeShadow());
        wrap.rotation.y = -Math.PI / 2;         /* nose points left, as in the reference */
        return wrap;
      })());
      return cache.get(i);
    }

    function slideIn() { group.position.x = 7.6; anim = { from: 7.6, to: 0, t: 0, dur: 1.2, ease: easeOut, done: null }; }

    /* Click-the-car door action: only the Gallardo ships with separate
       hinged door groups (gallardo_door_L/R); the other models' doors are
       fused into the body mesh. Wrap each door in a pivot at its front
       (nose-side) edge so it swings like a real hinge. */
    function buildDoors(wrap) {
      if (wrap.userData.doors) return;
      const found = [];
      wrap.traverse(o => { if (/^gallardo_door_[LR]$/.test(o.name)) found.push(o); });
      if (!found.length) return;
      group.updateMatrixWorld(true);
      const carC = new THREE.Box3().setFromObject(wrap).getCenter(new THREE.Vector3());
      wrap.userData.doors = found.map(door => {
        const db = new THREE.Box3().setFromObject(door);
        const dc = db.getCenter(new THREE.Vector3());
        const pivot = new THREE.Group();
        pivot.position.copy(wrap.worldToLocal(new THREE.Vector3(db.min.x, dc.y, dc.z)));
        wrap.add(pivot);
        wrap.updateMatrixWorld(true);
        pivot.attach(door);
        return { pivot, side: Math.sign(dc.z - carC.z) || 1 };
      });
      wrap.userData.doorsOpen = false;
    }
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    let downAt = null;
    canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
    canvas.addEventListener('pointerup', e => {
      if (!downAt) return;
      const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); downAt = null;
      if (moved > 6 || !current || !current.userData.doors) return;
      const r = canvas.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, camera);
      if (ray.intersectObject(current, true).length) current.userData.doorsOpen = !current.userData.doorsOpen;
    });

    async function show(i) {
      try {
        const wrap = await load(i);
        if (current) group.remove(current);
        current = wrap; group.add(wrap);
        buildDoors(wrap);
        loadEl.style.display = 'none';
        slideIn();
        scheduleAuto();
      } catch (e) { loadEl.textContent = '3D UNAVAILABLE'; }
    }
    function next() {
      if (anim) return;
      const n = (idx + 1) % CARS.length;
      anim = { from: group.position.x, to: -7.6, t: 0, dur: .5, ease: easeIn, done: () => { idx = n; show(n); } };
    }
    function scheduleAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => { if (visible && !document.hidden) next(); }, 6000);
    }

    function resize() {
      const r = canvas.parentElement.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      const fit = camera.aspect >= 1.8 ? 1 : camera.aspect >= 1.2 ? .82 : .68;
      group.scale.setScalar(fit);
    }
    resize(); addEventListener('resize', resize);
    new IntersectionObserver(en => { visible = en[0].isIntersecting; }, { threshold: .02 }).observe(el);

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      if (!visible || gated) return;
      const dt = Math.min(clock.getDelta(), .05);
      if (anim) {
        anim.t += dt;
        const k = Math.min(anim.t / anim.dur, 1);
        group.position.x = anim.from + (anim.to - anim.from) * anim.ease(k);
        if (k >= 1) { const d = anim.done; anim = null; if (d) d(); }
      }
      if (current && current.userData.doors) {
        const goal0 = current.userData.doorsOpen ? 1 : 0;
        current.userData.doors.forEach(d => {
          const goal = -d.side * 0.95 * goal0;
          d.pivot.rotation.y += (goal - d.pivot.rotation.y) * Math.min(1, dt * 7);
        });
      }
      group.position.y = -0.3 * (el._par ? el._par() : 0);
      renderer.render(scene, camera);
    });

    show(0);
    CARS.forEach((c, i) => { if (i) setTimeout(() => load(i), 2500 * i); });  /* warm cache, staggered */
  } catch (e) { loadEl.textContent = '3D UNAVAILABLE'; }
}

/* Wait for the app to hydrate (gate buttons live), then take over the hero. */
setInterval(() => {
  const h1 = document.querySelector('h1');
  if (!h1) return;
  let s = h1; while (s && s.tagName !== 'SECTION') s = s.parentElement;
  if (s && !s.querySelector('.hero3d')) build(s);
}, 1000);
