/* Clean n Easy — "Our Approach" section rebuilt as the reference gallery:
   light background, huge black HAVE A LOOK AT OUR CAR WASHES heading,
   small intro text top-right, four staggered portrait wash photos.
   Same injection pattern as hero3d.js; original section content is
   hidden by the .gal-on CSS rule. */
const GBASE = '/mirror-forgeautomotive/';
const GPHOTOS = ['g1.jpg', 'g2.jpg', 'g3.jpg', 'g4.jpg'];
const GALTS = [
  'Porsche covered in wash foam',
  'Ceramic coating applied by hand',
  'Foam wash inside the detail bay',
  'Hand wash with thick foam'
];

const GCSS = `
.gal{position:absolute;inset:0;z-index:6;background:#F4F8FA;color:#0B0D10;font-family:var(--font-geist-sans,'Geist',Arial,sans-serif);padding:clamp(28px,5vh,56px) clamp(20px,4vw,56px);box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden}
.gal-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
.gal h2{margin:0;font-weight:900;font-size:clamp(34px,4.7vw,70px);line-height:1.0;letter-spacing:-.015em;color:#0B0D10;text-transform:uppercase}
.gal-head p{margin:6px 0 0;width:min(300px,32vw);font-size:14.5px;line-height:1.55;color:#23272D}
.gal-row{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(14px,2.2vw,30px);margin-top:clamp(20px,4vh,44px);min-height:0}
.gal-row figure{margin:0;overflow:hidden;background:#fff;padding:6px;box-shadow:0 14px 34px rgba(11,13,16,.13);opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform .8s cubic-bezier(.22,.8,.3,1)}
.gal-row figure:nth-child(even){transform:translateY(106px)}
.gal.in .gal-row figure{opacity:1}
.gal.in .gal-row figure:nth-child(1){transform:translateY(0);transition-delay:.05s}
.gal.in .gal-row figure:nth-child(2){transform:translateY(72px);transition-delay:.16s}
.gal.in .gal-row figure:nth-child(3){transform:translateY(0);transition-delay:.27s}
.gal.in .gal-row figure:nth-child(4){transform:translateY(72px);transition-delay:.38s}
.gal-row img{width:100%;height:100%;object-fit:cover;display:block}
@media (max-width:760px){
  .gal-head{flex-direction:column;gap:10px}
  .gal-head p{width:100%;margin:0}
  .gal-row{grid-template-columns:1fr 1fr;gap:14px}
  .gal.in .gal-row figure:nth-child(2){transform:translateY(34px)}
  .gal.in .gal-row figure:nth-child(4){transform:translateY(34px)}
  .gal-row figure:nth-child(even){transform:translateY(68px)}
}
`;

function buildGal(section) {
  if (section.querySelector('.gal')) return;
  const st = document.createElement('style'); st.textContent = GCSS; document.head.appendChild(st);
  section.classList.add('gal-on');
  const el = document.createElement('div');
  el.className = 'gal';
  el.innerHTML = `
    <div class="gal-head">
      <h2>Have a look at<br>our car washes</h2>
      <p>Explore a variety of snapshots showcasing our hand wash, detailing and ceramic services.</p>
    </div>
    <div class="gal-row">
      ${GPHOTOS.map((g, i) => `<figure><img src="${GBASE}assets/gallery/${g}" alt="${GALTS[i]}" loading="lazy"></figure>`).join('')}
    </div>`;
  section.appendChild(el);
  new IntersectionObserver((en, ob) => { if (en[0].isIntersecting) { el.classList.add('in'); ob.disconnect(); } }, { threshold: .18 }).observe(el);
  /* fallback: rect poll in case IO misbehaves inside the app's scroller */
  const gp = setInterval(() => {
    if (el.classList.contains('in')) { clearInterval(gp); return; }
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.88 && r.bottom > 0) el.classList.add('in');
  }, 500);
  setTimeout(() => clearInterval(gp), 120000);
}

const gTimer = setInterval(() => {
  const h = [...document.querySelectorAll('h1,h2')].find(e => /Our Approach/i.test(e.textContent));
  const gate = [...document.querySelectorAll('button')].some(b => /ENTER/i.test(b.innerText));
  if (h && gate) {
    clearInterval(gTimer);
    let s = h; while (s && s.tagName !== 'SECTION') s = s.parentElement;
    if (s) buildGal(s);
  }
}, 300);
setTimeout(() => clearInterval(gTimer), 30000);
