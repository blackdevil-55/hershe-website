'use strict';
(()=>{
 const header=document.querySelector('.hs-site-header'),menu=header?.querySelector('.hs-site-menu'),nav=header?.querySelector('.hs-site-nav');
 if(menu&&nav){
  const set=open=>{nav.dataset.open=String(open);menu.setAttribute('aria-expanded',String(open))};
  set(false);
  menu.addEventListener('click',()=>set(menu.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  document.addEventListener('pointerdown',e=>{if(!header.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){set(false);menu.focus()}});
  matchMedia('(min-width:1081px)').addEventListener?.('change',()=>set(false));
 }
 const pref=matchMedia('(prefers-reduced-motion: reduce)'),video=document.getElementById('hs3-hero-video'),ticker=document.getElementById('hs-health-ticker');
 let paused=false, heroPaused=false;
 function startHero(){
  if(!video||heroPaused||document.hidden)return;
  video.defaultMuted=true;video.muted=true;video.volume=0;video.loop=true;video.playsInline=true;video.autoplay=true;
  video.dataset.userPaused='false';video.hidden=false;video.play().catch(()=>{});
 }
 if(video){
  for(const event of ['loadedmetadata','loadeddata','canplay','ended','pause','stalled'])video.addEventListener(event,startHero);
  document.addEventListener('visibilitychange',startHero);
  video.addEventListener('playing',()=>{video.hidden=false;const poster=video.parentElement.querySelector('.hs3-video-poster');if(poster)poster.hidden=true;});
  const retry=setInterval(()=>{if(!heroPaused&&video.paused)startHero()},1500);
  window.addEventListener('pagehide',()=>clearInterval(retry),{once:true});
  for(const event of ['pointerdown','touchend','keydown'])document.addEventListener(event,startHero,{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))startHero()}).observe(video);
 }
 const control=document.createElement('button');control.type='button';control.className='hs-footer-motion';
 const footer=document.querySelector('footer');
 if(footer&&(video||ticker||document.querySelector('.ix-float,.ix-float-slow'))){footer.append(control);}
 function sync(){
  document.documentElement.classList.toggle('ix-paused',paused);
  if(ticker){ticker.dataset.paused=String(paused);ticker.dataset.motionOptIn=String(!paused);}
  if(video){video.dataset.userPaused=String(heroPaused);video.autoplay=!heroPaused;if(heroPaused)video.pause();else startHero();}
  document.dispatchEvent(new CustomEvent('hershe:motion',{detail:{paused}}));
  control.textContent=paused?'Enable animations':'Reduce animations';control.setAttribute('aria-pressed',String(paused));
 }
 control.addEventListener('click',()=>{paused=video?!heroPaused:!paused;heroPaused=paused;sync()});
 pref.addEventListener?.('change',e=>{if(e.matches){paused=true;heroPaused=true;sync()}else{paused=false;heroPaused=false;sync()}});
 if(ticker){ticker.addEventListener('focusin',e=>{if(e.target.matches('a:focus-visible'))ticker.dataset.paused='true'});ticker.addEventListener('focusout',e=>{if(!ticker.contains(e.relatedTarget))ticker.dataset.paused=String(paused)})}
 sync();
 addEventListener('pageshow',()=>{startHero()});
})();
