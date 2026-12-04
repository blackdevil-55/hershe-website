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
 let paused=pref.matches;
 const control=document.createElement('button');control.type='button';control.className='hs-footer-motion';
 const footer=document.querySelector('footer');
 if(footer&&(video||ticker||document.querySelector('.ix-float,.ix-float-slow'))){footer.append(control);}
 function sync(){
  document.documentElement.classList.toggle('ix-paused',paused);
  if(ticker){ticker.dataset.paused=String(paused);ticker.dataset.motionOptIn=String(!paused);}
  if(video){video.dataset.userPaused=String(paused);video.muted=true;video.loop=true;video.playsInline=true;video.autoplay=!paused;if(paused)video.pause();else video.play().catch(()=>{});}
  document.dispatchEvent(new CustomEvent('hershe:motion',{detail:{paused}}));
  control.textContent=paused?'Enable animations':'Reduce animations';control.setAttribute('aria-pressed',String(paused));
 }
 control.addEventListener('click',()=>{paused=!paused;sync()});
 pref.addEventListener?.('change',e=>{paused=e.matches;sync()});
 if(ticker){ticker.addEventListener('focusin',e=>{if(e.target.matches('a:focus-visible'))ticker.dataset.paused='true'});ticker.addEventListener('focusout',e=>{if(!ticker.contains(e.relatedTarget))ticker.dataset.paused=String(paused)})}
 sync();
 addEventListener('pageshow',()=>{if(video&&!paused)video.play().catch(()=>{})});
})();
