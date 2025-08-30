// ===== Nav móvil =====
const menuBtn=document.getElementById('menuToggle');
const nav=document.getElementById('site-nav');
menuBtn.addEventListener('click',()=>{
  const exp=menuBtn.getAttribute('aria-expanded')==='true';
  menuBtn.setAttribute('aria-expanded',!exp);
  nav.setAttribute('aria-expanded',!exp);
});

// ===== Scrollspy simple para aria-current =====
const links=[...document.querySelectorAll('nav a')];
const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const spy=()=>{
  let idx=0;
  sections.forEach((sec,i)=>{
    const r=sec.getBoundingClientRect();
    if(r.top<=120) idx=i;
  });
  links.forEach((a,i)=>a.setAttribute('aria-current',i===idx?'true':'false'));
};
spy(); addEventListener('scroll',spy);

// ===== Modal portafolio accesible =====
const modal=document.createElement('div');
modal.className='modal';
modal.setAttribute('role','dialog');
modal.setAttribute('aria-modal','true');
modal.setAttribute('aria-hidden','true');
modal.innerHTML=`<div class="modal__dialog"><button class="modal__close" aria-label="Cerrar imagen">&times;</button><img alt=""></div>`;
document.body.appendChild(modal);

const mImg=modal.querySelector('img'), mClose=modal.querySelector('.modal__close');

function openModal(src,alt){
  mImg.src=src; mImg.alt=alt;
  modal.setAttribute('aria-hidden','false');
  mClose.focus();
}
function closeModal(){
  modal.setAttribute('aria-hidden','true'); mImg.src='';
}

document.querySelectorAll('[data-modal]').forEach(img=>{
  img.addEventListener('click',()=>openModal(img.dataset.modal,img.alt));
  img.parentElement.setAttribute('role','button');
  img.parentElement.setAttribute('tabindex','0');
  img.parentElement.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();openModal(img.dataset.modal,img.alt)}
  });
});
mClose.addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.getAttribute('aria-hidden')==='false')closeModal()});

// ===== Carrusel testimonios =====
const track=document.getElementById('track');
const slides=[...track.children];
const prev=document.querySelector('.prev');
const next=document.querySelector('.next');
const dots=[...document.querySelectorAll('.dot')];
let index=0;

function go(i){
  index=(i+slides.length)%slides.length;
  track.style.transform=`translateX(-${index*100}%)`;
  dots.forEach((d,di)=>{
    d.setAttribute('aria-current',di===index?'true':'false');
    d.setAttribute('aria-selected',di===index?'true':'false');
  });
}

prev.addEventListener('click',()=>go(index-1));
next.addEventListener('click',()=>go(index+1));
dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));

let auto=setInterval(()=>go(index+1),6000);
track.addEventListener('pointerenter',()=>clearInterval(auto));
track.addEventListener('pointerleave',()=>auto=setInterval(()=>go(index+1),6000));

// ===== Botón volver arriba =====
const toTop=document.getElementById('toTop');
addEventListener('scroll',()=>{toTop.dataset.visible=window.scrollY>400});

// Cerrar menú móvil al clickear un enlace
document.querySelectorAll('#site-nav a').forEach(a=>{
  a.addEventListener('click',()=>{
    if (getComputedStyle(document.querySelector('.menu-btn')).display !== 'none') {
      menuBtn.setAttribute('aria-expanded','false');
      nav.setAttribute('aria-expanded','false');
    }
  });
});

let lastTrigger=null;
document.querySelectorAll('[data-modal]').forEach(img=>{
  const trigger = img.parentElement;
  const open = ()=>{ lastTrigger=trigger; openModal(img.dataset.modal, img.alt); };
  trigger.addEventListener('click', open);
  trigger.setAttribute('role','button');
  trigger.setAttribute('tabindex','0');
  trigger.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); }
  });
});
function closeModal(){
  modal.setAttribute('aria-hidden','true');
  mImg.src='';
  if (lastTrigger) lastTrigger.focus();
}

// ===== Sistemas: panel descriptivo por hover/click =====
const sysPanel = document.getElementById('sys-desc');
const sysBadges = document.querySelectorAll('#sistemas .badge');

if (sysPanel && sysBadges.length){
  const baseMsg = 'Pasá el cursor o tocá un sistema para ver de qué trata.';
  let active = null;

  function setActive(badge){
    sysBadges.forEach(b=>b.classList.remove('is-active'));
    if (badge){
      badge.classList.add('is-active');
      sysPanel.textContent = badge.getAttribute('data-desc') || baseMsg;
      active = badge;
    }else{
      sysPanel.textContent = baseMsg;
      active = null;
    }
  }

  sysBadges.forEach(b=>{
    b.addEventListener('mouseenter', ()=> setActive(b));
    b.addEventListener('focus',     ()=> setActive(b));
    b.addEventListener('mouseleave',()=> setActive(active)); // mantiene el último en desktop
    b.addEventListener('blur',      ()=> setActive(active));
    b.addEventListener('click',     ()=> setActive(b));      // tap en mobile
    b.setAttribute('role','button'); // accesible
    b.setAttribute('aria-pressed','false');
  });
  // Estado inicial
  setActive(null);
}
