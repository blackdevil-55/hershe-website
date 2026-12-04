'use strict';
(()=>{
  const menu=document.querySelector('.h-menu');const nav=document.querySelector('.h-nav');
  if(menu&&nav){const set=(open)=>{nav.classList.toggle('is-open',open);menu.setAttribute('aria-expanded',String(open))};menu.addEventListener('click',()=>set(!nav.classList.contains('is-open')));nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});}
  const video=document.querySelector('.h-stage-character video');const control=document.querySelector('.h-control');
  const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(video&&control){
    if(reduced){video.pause();control.textContent='Play animation';control.setAttribute('aria-pressed','true')}
    else{const p=video.play();if(p&&p.catch)p.catch(()=>{control.textContent='Play animation'})}
    control.addEventListener('click',()=>{if(video.paused){const p=video.play();if(p&&p.catch)p.catch(()=>{});control.textContent='Pause animation';control.setAttribute('aria-pressed','false')}else{video.pause();control.textContent='Play animation';control.setAttribute('aria-pressed','true')}});
    video.addEventListener('error',()=>{const parent=video.parentElement;parent.classList.add('video-fallback');control.hidden=true;video.hidden=true;const fallback=parent.querySelector('img');if(fallback)fallback.hidden=false});
  }
})();
