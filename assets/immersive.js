"use strict";
(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const reveal=Array.from(document.querySelectorAll('.ix-reveal'));
 if('IntersectionObserver' in window && !reduced.matches){
  const io=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ix-visible');io.unobserve(entry.target)}})},{threshold:0.08,rootMargin:'0px 0px 80px 0px'});
  reveal.forEach(el=>io.observe(el));
 } else reveal.forEach(el=>el.classList.add('ix-visible'));
 const tilts=[...document.querySelectorAll('[data-tilt]')];
 if(window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduced.matches){
  tilts.forEach(el=>{let raf=0;
   el.addEventListener('pointermove',e=>{if(raf)return;const rect=el.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width-.5;const y=(e.clientY-rect.top)/rect.height-.5;raf=requestAnimationFrame(()=>{el.style.setProperty('--ix-ry',`${(x*5).toFixed(2)}deg`);el.style.setProperty('--ix-rx',`${(-y*4).toFixed(2)}deg`);raf=0})},{passive:true});
   el.addEventListener('pointerleave',()=>{el.style.setProperty('--ix-ry','0deg');el.style.setProperty('--ix-rx','0deg')})
  });
 }
 const motion=document.createElement('button');motion.type='button';motion.className='ix-motion-toggle';motion.setAttribute('aria-label','Toggle decorative animations');motion.title='Toggle decorative animations';
 motion.innerHTML='<span aria-hidden="true">◌</span> Motion';
 document.body.append(motion);
 const sheet=document.createElement('style');sheet.textContent='.ix-motion-toggle{position:fixed;right:15px;bottom:15px;z-index:200;border:1px solid #e7bfd1;border-radius:99px;background:#fffefefa;color:#702044;padding:9px 15px;font:700 12px "DM Sans",sans-serif;box-shadow:0 8px 26px #7020441f;cursor:pointer}.ix-paused .ix-float,.ix-paused .ix-float-slow{animation-play-state:paused!important}.ix-paused .ix-tilt{transform:none!important}.ix-motion-toggle:focus-visible{outline:3px solid #d4427d;outline-offset:2px}';document.head.append(sheet);
 let paused=reduced.matches; const setPaused=()=>{document.documentElement.classList.toggle('ix-paused',paused);motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Motion off':'Motion on';};setPaused();
 motion.addEventListener('click',()=>{paused=!paused;setPaused();const v=document.querySelector('.h-stage-character video');if(v){if(paused){v.pause()}else{const p=v.play();if(p&&p.catch)p.catch(()=>{})}}});
 reduced.addEventListener?.('change',e=>{paused=e.matches;setPaused()});
})();