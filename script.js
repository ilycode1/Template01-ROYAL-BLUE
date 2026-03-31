(function(){
  const g = document.getElementById('dotGrid');
  for(let i=0;i<25;i++){const d=document.createElement('div');d.className='dot-el';g.appendChild(d);}
})();

// ── NAVBAR ──
const navbar  = document.getElementById('navbar');
const burger  = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks= document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navMenu.classList.toggle('open');
});
navLinks.forEach(l => l.addEventListener('click', () => {
  burger.classList.remove('open');
  navMenu.classList.remove('open');
}));

// Active link via IntersectionObserver
const navSections = document.querySelectorAll('section[id]');
const secObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){
      navLinks.forEach(l => l.classList.remove('active'));
      const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
      if(a) a.classList.add('active');
    }
  });
}, {threshold: 0.3});
navSections.forEach(s => secObserver.observe(s));

// ── HERO SLIDER ──
const slides     = document.querySelectorAll('.hero-slide');
const slDotsWrap = document.getElementById('slDots');
let   curSlide   = 0, slTimer;

slides.forEach((_,i) => {
  const d = document.createElement('button');
  d.className = 'sl-dot' + (i===0 ? ' active' : '');
  d.addEventListener('click', () => { goSlide(i); resetSlTimer(); });
  slDotsWrap.appendChild(d);
});

function goSlide(n){
  slides[curSlide].classList.remove('active');
  slDotsWrap.children[curSlide].classList.remove('active');
  curSlide = (n + slides.length) % slides.length;
  slides[curSlide].classList.add('active');
  slDotsWrap.children[curSlide].classList.add('active');
}
function resetSlTimer(){ clearInterval(slTimer); slTimer = setInterval(() => goSlide(curSlide+1), 4000); }

document.getElementById('slNext').addEventListener('click', () => { goSlide(curSlide+1); resetSlTimer(); });
document.getElementById('slPrev').addEventListener('click', () => { goSlide(curSlide-1); resetSlTimer(); });
resetSlTimer();

// ── HERO PARALLAX ──
document.querySelector('.hero').addEventListener('mousemove', e => {
  const {left,top,width,height} = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - left - width/2)  / width;
  const y = (e.clientY - top  - height/2) / height;
  document.querySelectorAll('.flt').forEach((el,i) => {
    const s = (i+1) * 7;
    el.style.transform = `translate(${x*s}px, ${y*s}px)`;
  });
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal');
const revObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('visible'); revObserver.unobserve(e.target); }
  });
}, {threshold: 0.15});
revealEls.forEach(el => revObserver.observe(el));

// ── COUNTER ANIMATION ──
function animCount(el, target, duration=2000){
  const start = performance.now();
  (function tick(now){
    const p = Math.min((now-start)/duration, 1);
    const ease = 1 - Math.pow(1-p, 3);
    el.textContent = Math.round(ease * target).toLocaleString('id-ID');
    if(p < 1) requestAnimationFrame(tick);
  })(start);
}
const cntEls = document.querySelectorAll('.stat-number[data-target]');
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting){ animCount(e.target, +e.target.dataset.target); cntObs.unobserve(e.target); }
  });
}, {threshold: 0.15});
cntEls.forEach(el => cntObs.observe(el));

// ── 3D TILT ──
function applyTilt(sel){
  document.querySelectorAll(sel).forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width  - 0.5;
      const y = (e.clientY - r.top )/r.height - 0.5;
      card.style.transform   = `perspective(900px) rotateX(${-y*8}deg) rotateY(${x*8}deg) translateY(-6px)`;
      card.style.boxShadow   = `${-x*12}px ${y*12}px 40px rgba(26,60,110,0.18)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform=''; card.style.boxShadow=''; });
  });
}
applyTilt('.prog-card');
applyTilt('.news-card');

// ── TABS ──
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// ── LIGHTBOX ──
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');

document.querySelectorAll('.gal-item').forEach(item => {
  item.addEventListener('click', () => {
    lbImg.src = item.dataset.src;
    lbCaption.textContent = item.dataset.caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
function closeLb(){ lightbox.classList.remove('open'); document.body.style.overflow=''; }
document.getElementById('lbClose').addEventListener('click', closeLb);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLb(); });
document.addEventListener('keydown', e => { if(e.key==='Escape') closeLb(); });

// ── TESTIMONIAL CAROUSEL ──
const testiTrack = document.getElementById('testiTrack');
const testiDots  = document.getElementById('testiDots');
const tSlides    = document.querySelectorAll('.testi-slide');
let   tCur = 0, tTimer;

tSlides.forEach((_,i) => {
  const d = document.createElement('button');
  d.className = 't-dot' + (i===0 ? ' active' : '');
  d.addEventListener('click', () => goTesti(i));
  testiDots.appendChild(d);
});
function goTesti(n){
  testiDots.children[tCur].classList.remove('active');
  tCur = (n + tSlides.length) % tSlides.length;
  testiTrack.style.transform = `translateX(-${tCur*100}%)`;
  testiDots.children[tCur].classList.add('active');
}
function startT(){ tTimer = setInterval(() => goTesti(tCur+1), 5000); }
function stopT() { clearInterval(tTimer); }
startT();
const tw = document.getElementById('testiWrap');
tw.addEventListener('mouseenter', stopT);
tw.addEventListener('mouseleave', startT);