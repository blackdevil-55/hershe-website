'use strict';
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const progress=document.createElement('div');progress.className='hs3-scroll-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
 const up=document.createElement('a');up.className='hs3-page-top';up.href='#main';up.textContent='↑';up.setAttribute('aria-label','Back to top');document.body.append(up);
 const hero=document.getElementById('hs3-hero-video');
 const movie=document.getElementById('hs3-scroll-video');
 function enableBackgroundLoop(video){
  if(!video)return;
  video.muted=true;
  video.defaultMuted=true;
  video.volume=0;
  video.autoplay=true;
  video.loop=true;
  video.playsInline=true;
  video.setAttribute('autoplay','');
  video.setAttribute('muted','');
  video.setAttribute('loop','');
  video.setAttribute('playsinline','');
  video.setAttribute('webkit-playsinline','');
  video.preload='auto';
  const start=()=>{if(!video.isConnected||video.dataset.userPaused==='true')return;const p=video.play();if(p&&typeof p.catch==='function')p.catch(()=>{});};
  video.addEventListener('canplay',start);
  video.addEventListener('loadeddata',start,{once:true});
  video.addEventListener('ended',start);
  window.addEventListener('pageshow',start);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)start()});
  start();
  return start;
 }
 const startHero=enableBackgroundLoop(hero);
 const pauseButton=document.querySelector('.hs-screen-pause');
 if(hero&&pauseButton){
  const syncPause=()=>{
   const stopped=hero.dataset.userPaused==='true';
   pauseButton.textContent=stopped?'▶':'Ⅱ';
   pauseButton.setAttribute('aria-label',stopped?'Resume hero animation':'Pause hero animation');
   pauseButton.setAttribute('aria-pressed',String(stopped));
  };
  pauseButton.addEventListener('click',()=>{
   const stopped=hero.dataset.userPaused==='true';
   hero.dataset.userPaused=String(!stopped);
   if(stopped){hero.autoplay=true;startHero?.();}
   else{hero.autoplay=false;hero.pause();}
   syncPause();
  });
  syncPause();
 }

 if(hero){
  const fallback=()=>{const poster=hero.parentElement.querySelector('.hs3-video-poster');if(poster){hero.hidden=true;poster.hidden=false}};
  hero.addEventListener('error',fallback);
  hero.querySelector('source')?.addEventListener('error',fallback);
 }
 // Pointer-parallax on video frame at a maximum of 1.5 degrees.
 if(matchMedia('(hover: hover) and (pointer:fine)').matches&&!reduced.matches){
  document.querySelectorAll('[data-hs3-tilt]').forEach(el=>{let frame=0;el.addEventListener('pointermove',e=>{if(frame)return;const box=el.getBoundingClientRect();const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;frame=requestAnimationFrame(()=>{el.style.setProperty('--hs3-ry',`${x*3}deg`);el.style.setProperty('--hs3-rx',`${-y*3}deg`);frame=0})},{passive:true});el.addEventListener('pointerleave',()=>{el.style.setProperty('--hs3-rx','0deg');el.style.setProperty('--hs3-ry','0deg')})})
 }
 // Secondary illustration loops too: no play button and no scroll scrubbing.
 const startMovie=enableBackgroundLoop(movie);
 if(movie){
  const play=document.getElementById('hs3-cinema-play');
  if(play)play.hidden=true;
  movie.addEventListener('timeupdate',()=>{
   const scrub=document.getElementById('hs3-cinema-progress');
   if(scrub&&movie.duration)scrub.style.width=(movie.currentTime/movie.duration*100).toFixed(1)+'%';
  });
 }
 let queued=false;function onScroll(){if(queued)return;queued=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-innerHeight;const pos=max>0?Math.min(1,scrollY/max):0;progress.style.transform=`scaleX(${pos})`;up.classList.toggle('hs3-visible',scrollY>700);queued=false})}addEventListener('scroll',onScroll,{passive:true});onScroll();
 // Native dialog: focus trap and Escape are provided by the browser.
 const dialog=document.getElementById('hs3-dialog');if(dialog){const title=document.getElementById('hs3-dialog-title');const body=document.getElementById('hs3-dialog-body');const action=document.getElementById('hs3-dialog-link');
  const content={explore:{title:'Every woman. Every chapter.',body:'<p>HerShe is an education-first women’s health project covering periods, PCOS, fertility, pregnancy, postpartum, menopause and wellbeing. Our online community and app features are in development.</p><p>Explore health topics today. For diagnosis or treatment, please consult a qualified healthcare professional.</p>',text:'Read about HerShe ↗',url:'about.html'},app:{title:'The HerShe app is taking shape.',body:'<p>Our goal is a private, welcoming companion for women’s health learning. Tracking and personalized features are future plans, not currently available.</p>',text:'Our app vision ↗',url:'app.html'},community:{title:'Her Circle is growing.',body:'<p>We are preparing moderated women’s health groups. There are no verified group invitations available on this site yet.</p><p>WhatsApp group participation may reveal your phone number to other members.</p>',text:'Learn about Her Circle ↗',url:'community.html'},contact:{title:'Get in touch.',body:'<p>Visit the contact page for the available contact options. Forms currently create a local copy and do not send information to HerShe.</p>',text:'Go to contact ↗',url:'contact.html'}};
  document.querySelectorAll('[data-hs3-modal]').forEach(btn=>btn.addEventListener('click',()=>{const data=content[btn.dataset.hs3Modal]||content.explore;title.textContent=data.title;body.innerHTML=data.body;action.textContent=data.text;action.href=data.url;dialog.showModal()}));
  dialog.querySelectorAll('[data-hs3-close]').forEach(btn=>btn.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 }
 // Low-pressure feature information buttons on appropriate existing pages.
 const page=(location.pathname.split('/').pop()||'index.html');if(dialog&&page==='index.html'){
  const app=document.querySelector('.h-app-grid .h-btn');if(app){const more=document.createElement('button');more.type='button';more.className='hs3-focus-btn';more.dataset.hs3Modal='app';more.textContent='What will the app include?';app.insertAdjacentElement('afterend',more);more.addEventListener('click',()=>{const data={title:'The app is in development.',body:'<p>We’re building toward a thoughtful women’s health companion. Features are not yet available to use, and there is no live booking or medical consultation service.</p>',text:'Explore the app vision ↗',url:'app.html'};document.getElementById('hs3-dialog-title').textContent=data.title;document.getElementById('hs3-dialog-body').innerHTML=data.body;document.getElementById('hs3-dialog-link').textContent=data.text;document.getElementById('hs3-dialog-link').href=data.url;dialog.showModal()})}
 }
 // Decorative motion controls never pause the continually looping hero animation.
 const toggle=document.querySelector('.ix-motion-toggle');
 if(toggle)toggle.addEventListener('click',()=>{
  const off=document.documentElement.classList.contains('ix-paused');
  document.documentElement.classList.toggle('hs3-motion-off',off);
  document.dispatchEvent(new CustomEvent('hershe:motion',{detail:{paused:off}}));
 });
 reduced.addEventListener?.('change',e=>{
  document.dispatchEvent(new CustomEvent('hershe:motion',{detail:{paused:e.matches}}));
  if(startHero)startHero();
  if(startMovie)startMovie();
 });
 // Optional welcome pop-up: NOT forced. Expose as discoverable action instead.
 const about=document.querySelector('.h-nav a[href="about.html"]');if(about&&page==='index.html'){about.title='About HerShe — explore our mission'}
})();
