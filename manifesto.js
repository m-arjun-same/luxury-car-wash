/* Clean n Easy — manifesto section rebuilt as the reference "Art of Speed"
   scan card: dark panel, live 3D car, a WORKING scan that sweeps the car
   and reports which washes/treatments it needs. GSAP + ScrollTrigger
   (vendored), Lenis is the site's own. Injection pattern like hero3d.js. */
const MBASE = '/mirror-forgeautomotive/';
const ZONES = [
  { at: 6,  zone: 'Paint',      find: 'Swirl marks & dull finish found',      need: 'Paint Correction' },
  { at: 27, zone: 'Wheels',     find: 'Brake-dust build-up on all wheels',    need: 'Tire & Wheel Cleaning' },
  { at: 48, zone: 'Body',       find: 'Road film & water spots on panels',    need: 'Hand Wash & Detail' },
  { at: 69, zone: 'Interior',   find: 'Dust in vents, seats need care',       need: 'Interior Detailing' },
  { at: 87, zone: 'Protection', find: 'No coating — paint is unprotected',    need: 'Ceramic Coating + Spray Wax' }
];

const MCSS = `
.man{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;padding:clamp(12px,3vh,30px) clamp(10px,2.5vw,34px);box-sizing:border-box;font-family:var(--font-geist-sans,'Geist',Arial,sans-serif)}
.man-panel{position:relative;width:100%;height:100%;max-height:860px;border-radius:26px;background:linear-gradient(135deg,#17181D 0%,#0C0C10 55%,#101116 100%);border:1px solid rgba(255,255,255,.09);box-shadow:0 40px 90px rgba(0,0,0,.5);display:grid;grid-template-columns:minmax(300px,42%) 1fr;overflow:hidden;color:#F2F1ED;opacity:.25;transform:translateY(46px) scale(.985);transition:opacity 1.1s ease,transform 1.1s cubic-bezier(.22,.8,.3,1)}
.man.in .man-panel{opacity:1;transform:none}
.man-h .line>span{transform:translateY(118%);transition:transform 1.05s cubic-bezier(.19,.8,.22,1)}
.man.in .man-h .line:nth-child(1)>span{transform:none;transition-delay:.10s}
.man.in .man-h .line:nth-child(2)>span{transform:none;transition-delay:.23s}
.man.in .man-h .line:nth-child(3)>span{transform:none;transition-delay:.36s}
.man-eyebrow,.man-p,.man-chips,.man-note{opacity:0;transform:translateY(22px);transition:opacity .8s ease,transform .8s ease}
.man.in .man-eyebrow{opacity:1;transform:none;transition-delay:.30s}
.man.in .man-p{opacity:1;transform:none;transition-delay:.42s}
.man.in .man-chips{opacity:1;transform:none;transition-delay:.54s}
.man.in .man-note{opacity:1;transform:none;transition-delay:.66s}
.man-left{padding:clamp(22px,4vh,44px) clamp(20px,3vw,44px);display:flex;flex-direction:column;justify-content:center;min-width:0}
.man-eyebrow{font-size:10px;letter-spacing:.3em;color:#BF032F;font-weight:700;margin-bottom:16px}
.man-h{margin:0;font-size:clamp(30px,3.4vw,50px);line-height:1.08;font-weight:500;letter-spacing:-.01em}
.man-h .line{display:block;overflow:hidden}
.man-h .line>span{display:inline-block;will-change:transform}
.man-h em{font-style:normal;color:#fff;font-weight:800}
.man-h b{font-weight:900}
.man-pill{display:inline-flex;width:74px;height:34px;border-radius:20px;background:#26272E;vertical-align:middle;margin:0 8px;position:relative;top:-4px;align-items:center;justify-content:flex-end;padding:0 5px;box-sizing:border-box}
.man-pill i{width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#BF032F,#FF5A2F);display:block}
.man-p{margin:18px 0 0;font-size:13.5px;line-height:1.65;color:rgba(242,241,237,.66);max-width:400px}
.man-chips{margin-top:24px;display:flex;flex-wrap:wrap;gap:9px;align-items:center}
.man-chip{font-size:12px;letter-spacing:.06em;padding:10px 15px;border-radius:13px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:rgba(242,241,237,.85)}
.man-chip.buy{background:#F2F1ED;color:#101116;font-weight:800;text-decoration:none;padding:12px 22px;border-radius:14px}
.man-chip.buy:hover{background:#BF032F;color:#fff}
.man-note{margin-top:22px;font-size:11px;letter-spacing:.14em;color:rgba(242,241,237,.42)}
.man-right{display:flex;flex-direction:column;padding:clamp(16px,3vh,30px) clamp(16px,2.4vw,34px) clamp(16px,3vh,26px) 0;min-width:0}
.man-stage{position:relative;flex:1;min-height:230px;border-radius:18px;background:radial-gradient(90% 100% at 50% 100%,#1D1E26 0%,#101116 70%);overflow:hidden}
.man-stage canvas{width:100%;height:100%;display:block}
.man-fallback{position:absolute;inset:0;background:url(${MBASE}assets/gallery/g3.jpg) center/cover;opacity:.5}
.man-scanbar{position:absolute;top:0;bottom:0;width:74px;left:-80px;background:linear-gradient(90deg,transparent,rgba(191,3,47,.16) 55%,rgba(255,80,60,.4));border-right:2px solid rgba(255,90,60,.95);filter:drop-shadow(0 0 12px rgba(255,60,40,.8));opacity:0;pointer-events:none}
.man-glass{position:absolute;top:16px;right:16px;width:212px;padding:14px 16px;border-radius:16px;background:rgba(16,17,22,.55);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.man-glass-t{font-size:15px;font-weight:700;color:#fff}
.man-glass-s{margin-top:3px;font-size:11.5px;color:rgba(242,241,237,.65);display:flex;justify-content:space-between}
.man-glass-s b{color:#FF5A2F}
.man-meter{margin-top:10px;height:4px;border-radius:3px;background:rgba(255,255,255,.14);overflow:hidden}
.man-meter i{display:block;height:100%;width:0%;background:linear-gradient(90deg,#BF032F,#FF5A2F);border-radius:3px}
.man-results{list-style:none;margin:16px 0 0;padding:0;display:flex;flex-direction:column;gap:7px}
.man-results li{display:flex;align-items:center;gap:11px;padding:9px 13px;border-radius:12px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.06);font-size:12.5px;opacity:.38;transition:opacity .4s,border-color .4s,background .4s}
.man-results li .dot{width:8px;height:8px;border-radius:50%;background:#55565E;flex:none}
.man-results li .z{font-weight:800;letter-spacing:.08em;font-size:11px;min-width:74px;color:#fff}
.man-results li .f{color:rgba(242,241,237,.6);flex:1;min-width:0}
.man-results li .n{font-weight:700;color:#FF8A70;white-space:nowrap}
.man-results li.scan{opacity:.85;border-color:rgba(191,3,47,.55)}
.man-results li.scan .dot{background:#FF5A2F;animation:manPulse 0.8s infinite alternate}
.man-results li.done{opacity:1;background:rgba(255,255,255,.07)}
.man-results li.done .dot{background:#3ECF6E}
.man-results li .tick{color:#3ECF6E;font-weight:900;display:none}
.man-results li.done .tick{display:inline}
.man-final{margin-top:11px;padding:12px 15px;border-radius:12px;background:linear-gradient(90deg,rgba(191,3,47,.28),rgba(255,90,47,.16));border:1px solid rgba(191,3,47,.5);font-size:13px;display:none;align-items:center;justify-content:space-between;gap:12px}
.man-final a{color:#fff;font-weight:800;text-decoration:none;background:#BF032F;padding:9px 16px;border-radius:10px;white-space:nowrap}
@keyframes manPulse{from{transform:scale(1)}to{transform:scale(1.5)}}
@media (max-width:860px){
  .man-panel{grid-template-columns:1fr;overflow-y:auto;max-height:none}
  .man-right{padding:0 16px 18px}
  .man-stage{min-height:250px}
  .man-glass{width:178px}
  .man-results li .f{display:none}
}
`;

function buildMan(section) {
  if (section.querySelector('.man')) return;
  const st = document.createElement('style'); st.textContent = MCSS; document.head.appendChild(st);
  section.classList.add('man-on');
  const el = document.createElement('div');
  el.className = 'man';
  el.innerHTML = `
  <div class="man-panel">
    <div class="man-left">
      <div class="man-eyebrow">CLEAN N EASY — LIVE DETAIL SCAN</div>
      <h2 class="man-h">
        <span class="line"><span>The Art of <em>Shine</em></span></span>
        <span class="line"><span>/// <span class="man-pill"><i></i></span> Personalized</span></span>
        <span class="line"><span>Nissan <b>GT-R R35</b></span></span>
      </h2>
      <p class="man-p">Our scan reads every panel, wheel and stitch — then tells you exactly which washes and treatments your car needs. Nothing more, nothing less.</p>
      <div class="man-chips">
        <span class="man-chip">Cars · Full Service&nbsp;<b>$35</b></span>
        <span class="man-chip">Trucks · Full Service&nbsp;<b>$50</b></span>
        <a class="man-chip buy" href="https://wa.me/17133024558" target="_blank" rel="noopener">Book Your Detail</a>
      </div>
      <div class="man-note">PREMIUM CARE · UNMATCHED QUALITY · ROSHARON, TX</div>
    </div>
    <div class="man-right">
      <div class="man-stage" id="manStage">
        <canvas id="manCanvas"></canvas>
        <div class="man-scanbar" id="manBar"></div>
        <div class="man-glass">
          <div class="man-glass-t">Scanning the car</div>
          <div class="man-glass-s"><span id="manStatus">In progress…</span><b id="manPct">0%</b></div>
          <div class="man-meter"><i id="manMeter"></i></div>
        </div>
      </div>
      <ul class="man-results">
        ${ZONES.map(z => `<li data-at="${z.at}"><span class="dot"></span><span class="z">${z.zone.toUpperCase()}</span><span class="f">${z.find}</span><span class="n">${z.need}</span><span class="tick">✓</span></li>`).join('')}
      </ul>
      <div class="man-final" id="manFinal"><span><b>Scan complete.</b> This car needs 5 treatments — its detail plan is ready.</span><a href="https://wa.me/17133024558" target="_blank" rel="noopener">Book on WhatsApp</a></div>
    </div>
  </div>`;
  section.appendChild(el);
  startMan(el);
}

function startMan(el) {
  const hasGsap = typeof gsap !== 'undefined';

  /* Entrance motion is CSS-driven via .man.in (added by the observer
     below) — the site's Lenis/ScrollTrigger sync proved unreliable for
     injected overlays, IntersectionObserver + CSS is deterministic. */

  /* ---------- the working scan ---------- */
  const bar = el.querySelector('#manBar');
  const pct = el.querySelector('#manPct');
  const meter = el.querySelector('#manMeter');
  const status = el.querySelector('#manStatus');
  const final = el.querySelector('#manFinal');
  const rows = [...el.querySelectorAll('.man-results li')];
  const state = { p: 0 };
  let tween = null, inView = false;

  function render() {
    const p = state.p;
    pct.textContent = Math.round(p) + '%';
    meter.style.width = p + '%';
    const stage = el.querySelector('#manStage');
    bar.style.left = `calc(${p}% - 40px)`;
    bar.style.opacity = p > 0 && p < 100 ? 1 : 0;
    rows.forEach((li, i) => {
      const at = ZONES[i].at;
      li.classList.toggle('done', p >= at + 11);
      li.classList.toggle('scan', p >= at && p < at + 11);
    });
    if (p >= 100) { status.textContent = 'Complete'; final.style.display = 'flex'; }
    else { status.textContent = 'In progress…'; }
    void stage;
  }
  function playScan() {
    if (!hasGsap) { state.p = 100; render(); final.style.display = 'flex'; return; }
    if (tween) tween.kill();
    rows.forEach(li => li.classList.remove('done', 'scan'));
    final.style.display = 'none';
    state.p = 0; render();
    tween = gsap.to(state, {
      p: 100, duration: 7.5, ease: 'power1.inOut', onUpdate: render,
      onComplete: () => { gsap.delayedCall(3.6, () => { if (inView) playScan(); }); }
    });
  }

  /* ---------- 3D car (GT-R, rear three-quarter like the reference) ---------- */
  let carGroup = null, baseRot = 0;
  (async () => {
    try {
      const THREE = await import('three');
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
      const { RGBELoader } = await import('three/addons/loaders/RGBELoader.js');
      const { MeshoptDecoder } = await import('three/addons/libs/meshopt_decoder.module.js');
      const canvas = el.querySelector('#manCanvas');
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.22;
      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      try {
        const hdr = await new RGBELoader().loadAsync(MBASE + 'assets/studio.hdr');
        scene.environment = pmrem.fromEquirectangular(hdr).texture;
        hdr.dispose();
      } catch (e) { /* lights below still carry it */ }
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(4.6, 1.55, 4.2);
      camera.lookAt(0, 0.42, 0);
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(5, 9, 4); scene.add(key);
      const rim = new THREE.DirectionalLight(0xff6a50, 1.1); rim.position.set(-6, 4, -6); scene.add(rim);
      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      const gltf = await loader.loadAsync(MBASE + 'assets/cars/nissan-skyline-gtr-r35.glb');
      const obj = gltf.scene;
      obj.traverse(o => {
        if (!o.isMesh) return;
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
          if (!m) return;
          m.envMapIntensity = 0.85;
          if ('clearcoat' in m && m.clearcoat > 0) { m.clearcoatRoughness = 0.06; if (m.roughness > 0.32) m.roughness = 0.32; }
        });
      });
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const scale = 5.1 / Math.max(size.x, size.z);
      obj.scale.setScalar(scale);
      const c = box.getCenter(new THREE.Vector3());
      obj.position.set(-c.x * scale, -box.min.y * scale, -c.z * scale);
      carGroup = new THREE.Group();
      carGroup.add(obj);
      /* long axis along X: rotate so the car's length faces the camera's diagonal */
      baseRot = size.z >= size.x ? Math.PI / 2 : 0;
      baseRot += 2.45; /* rear three-quarter */
      carGroup.rotation.y = baseRot;
      scene.add(carGroup);

      function resize() {
        const r = canvas.parentElement.getBoundingClientRect();
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / r.height;
        camera.updateProjectionMatrix();
      }
      resize(); addEventListener('resize', resize);
      let visible = false;
      new IntersectionObserver(en => { visible = en[0].isIntersecting; }, { threshold: 0.04 }).observe(el);
      renderer.setAnimationLoop(() => {
        if (!visible) return;
        if (carGroup) {
          /* scroll-driven turn: progress of the section through the viewport */
          const r = el.getBoundingClientRect();
          const prog = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
          carGroup.rotation.y = baseRot + prog * 1.15;
        }
        renderer.render(scene, camera);
      });
    } catch (e) {
      const fb = document.createElement('div');
      fb.className = 'man-fallback';
      el.querySelector('#manStage').prepend(fb);
    }
  })();

  /* run the scan only while the section is on screen */
  function onEnter() {
    el.classList.add('in');
    inView = true;
    if (tween && tween.isActive()) return;
    if (tween && state.p < 100) { tween.resume(); return; }
    playScan();
  }
  function onLeave() { inView = false; if (tween) tween.pause(); }
  new IntersectionObserver(en => { en[0].isIntersecting ? onEnter() : onLeave(); }, { threshold: 0.18 }).observe(el);
  /* belt-and-braces: rect poll in case IO misbehaves inside the app's scroller */
  const poll = setInterval(() => {
    const r = el.getBoundingClientRect();
    const vis = r.top < innerHeight * 0.85 && r.bottom > innerHeight * 0.15;
    if (vis && !inView) onEnter();
    if (!vis && inView) onLeave();
  }, 600);
  setTimeout(() => clearInterval(poll), 180000);
}

/* Wait for hydration (gate buttons live), then take over the manifesto section. */
const mTimer = setInterval(() => {
  const h = [...document.querySelectorAll('h1,h2')].find(e => /clean car says/i.test(e.textContent));
  const gate = [...document.querySelectorAll('button')].some(b => /ENTER/i.test(b.innerText));
  if (h && gate) {
    clearInterval(mTimer);
    let s = h; while (s && s.tagName !== 'SECTION') s = s.parentElement;
    if (s) buildMan(s);
  }
}, 300);
setTimeout(() => clearInterval(mTimer), 30000);
