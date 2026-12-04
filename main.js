// CURSOR
const cur=document.getElementById('cur');
const ring=document.getElementById('ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px'});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)})();

// SCROLL REVEAL — IntersectionObserver
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      // Stagger children (excluding test-bubble — observed individually below)
      e.target.querySelectorAll('.srv-item,.tool-card,.curso-item').forEach((c,i)=>setTimeout(()=>c.classList.add('in'),i*110));
    }
  });
},{threshold:0.07,rootMargin:'0px 0px -40px 0px'});

document.querySelectorAll('.rv,.srv-item,.tool-card,.curso-item').forEach(el=>obs.observe(el));

// Testimonios: cada burbuja aparece individualmente al scrollear
const testObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      testObs.unobserve(e.target);
    }
  });
},{threshold:0.2,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.test-bubble').forEach(el=>testObs.observe(el));

// Proyectos — cada card aparece al scrollear (stagger individual)
const proyObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      proyObs.unobserve(e.target);
    }
  });
},{threshold:0.15,rootMargin:'0px 0px -60px 0px'});
document.querySelectorAll('.proy-card').forEach((c,i)=>{
  c.style.transitionDelay=i*0.08+'s';
  proyObs.observe(c);
});

// ============ MENÚ HAMBURGUESA (móvil) ============
const toggle=document.getElementById('navToggle');
const menu=document.getElementById('menu');
toggle.addEventListener('click',()=>{
  const abierto=menu.classList.toggle('open');
  toggle.classList.toggle('open',abierto);
  toggle.setAttribute('aria-expanded',abierto);
});
// al elegir una sección, se cierra el menú
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  menu.classList.remove('open');toggle.classList.remove('open');toggle.setAttribute('aria-expanded',false);
}));

// ============ LINK ACTIVO SEGÚN LA SECCIÓN ============
const links=[...menu.querySelectorAll('a')];
const secciones=links.map(a=>document.querySelector(a.getAttribute('href')));
const navObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));
    }
  });
},{threshold:0.35});
secciones.forEach(s=>s&&navObs.observe(s));

// ============ LIGHTBOX DE PROYECTOS ============
const lb=document.getElementById('lightbox');
const lbImg=document.getElementById('lbImg');
document.querySelectorAll('.proy-card img').forEach(img=>{
  img.addEventListener('click',()=>{
    lbImg.src=img.src;lbImg.alt=img.alt;
    lb.classList.add('open');lb.setAttribute('aria-hidden','false');
  });
});
function cerrarLb(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true')}
lb.addEventListener('click',cerrarLb);
document.addEventListener('keydown',e=>{if(e.key==='Escape')cerrarLb()});

// ============ BOTÓN VOLVER ARRIBA ============
const toTop=document.getElementById('toTop');
window.addEventListener('scroll',()=>toTop.classList.toggle('show',window.scrollY>600));
toTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
