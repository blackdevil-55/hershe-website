'use strict';
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const progress=document.createElement('div');progress.className='hs3-scroll-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
 const up=document.createElement('a');up.className='hs3-page-top';up.href='#main';up.textContent='↑';up.setAttribute('aria-label','Back to top');document.body.append(up);
 const hero=document.getElementById('hs3-hero-video');const control=document.getElementById('hs3-video-control');const movie=document.getElementById('hs3-scroll-video');let cinematicPlaying=false;let paused=!!reduced.matches;
 function setVideoPause(v,pause){if(!v)return;if(pause)v.pause();else{const promise=v.play();if(promise&&promise.catch)promise.catch(()=>{})}}
 if(hero){
  // Pause the video when it leaves the viewport, save mobile battery.
  const io=new IntersectionObserver(entries=>{const visible=entries[0].isIntersecting;if(!visible)hero.pause();else if(!paused)setVideoPause(hero,false);},{threshold:.1});io.observe(hero);
  hero.addEventListener('error',()=>{hero.hidden=true;const poster=hero.parentElement.querySelector('.hs3-video-poster');if(poster)poster.hidden=false;if(control)control.hidden=true});
  const src=hero.querySelector('source');src?.addEventListener('error',()=>{hero.hidden=true;const poster=hero.parentElement.querySelector('.hs3-video-poster');if(poster)poster.hidden=false;if(control)control.hidden=true});
  if(control){function sync(){control.innerHTML=paused?'Play animation <span aria-hidden="true">▶</span>':'Pause animation <span aria-hidden="true">Ⅱ</span>';control.setAttribute('aria-pressed',String(paused))}sync();control.addEventListener('click',()=>{paused=!paused;setVideoPause(hero,paused);sync();document.dispatchEvent(new CustomEvent('hershe:motion',{detail:{paused}}))})}
  if(reduced.matches)hero.pause();
 }
 // Pointer-parallax on video frame at a maximum of 1.5 degrees.
 if(matchMedia('(hover: hover) and (pointer:fine)').matches&&!reduced.matches){
  document.querySelectorAll('[data-hs3-tilt]').forEach(el=>{let frame=0;el.addEventListener('pointermove',e=>{if(frame)return;const box=el.getBoundingClientRect();const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;frame=requestAnimationFrame(()=>{el.style.setProperty('--hs3-ry',`${x*3}deg`);el.style.setProperty('--hs3-rx',`${-y*3}deg`);frame=0})},{passive:true});el.addEventListener('pointerleave',()=>{el.style.setProperty('--hs3-rx','0deg');el.style.setProperty('--hs3-ry','0deg')})})
 }
 // Scroll video: scrub only when the story block is visible and user isn't pressing play.
 if(movie){const scrub=document.getElementById('hs3-cinema-progress');const play=document.getElementById('hs3-cinema-play');const section=document.getElementById('cinematic-story');
  movie.addEventListener('loadedmetadata',()=>{movie.currentTime=0});
  const io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){movie.preload='metadata';movie.load()}else{movie.pause();cinematicPlaying=false;if(play)play.textContent='play the clip'}},{threshold:.04});io.observe(section);
  const read=()=>{if(!movie.duration||cinematicPlaying||reduced.matches)return;const box=section.getBoundingClientRect();const total=innerHeight+box.height;const ratio=Math.max(0,Math.min(1,(innerHeight-box.top)/total));const target=ratio*movie.duration;try{if(Math.abs(movie.currentTime-target)>.11)movie.currentTime=target}catch{}if(scrub)scrub.style.width=(ratio*100).toFixed(1)+'%'};
  addEventListener('scroll',read,{passive:true});
  if(play)play.addEventListener('click',()=>{if(movie.paused){cinematicPlaying=true;setVideoPause(movie,false);play.textContent='pause the clip'}else{movie.pause();cinematicPlaying=false;play.textContent='play the clip'}});
  movie.addEventListener('timeupdate',()=>{if(cinematicPlaying&&scrub&&movie.duration)scrub.style.width=(movie.currentTime/movie.duration*100).toFixed(1)+'%'});
  movie.addEventListener('ended',()=>{cinematicPlaying=false;play.textContent='play the clip'});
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
 // Existing site motion control coexists: synchronize with the actual WebGL render loop.
 const toggle=document.querySelector('.ix-motion-toggle');if(toggle){toggle.addEventListener('click',()=>{const off=document.documentElement.classList.contains('ix-paused');document.documentElement.classList.toggle('hs3-motion-off',off);document.dispatchEvent(new CustomEvent('hershe:motion',{detail:{paused:off}}));if(hero&&control){paused=off;setVideoPause(hero,paused);control.textContent=paused?'Play animation':'Pause animation'}})}
 reduced.addEventListener?.('change',e=>{paused=e.matches;if(hero)setVideoPause(hero,paused);document.dispatchEvent(new CustomEvent('hershe:motion',{detail:{paused}}))});
 // Optional welcome pop-up: NOT forced. Expose as discoverable action instead.
 const about=document.querySelector('.h-nav a[href="about.html"]');if(about&&page==='index.html'){about.title='About HerShe — explore our mission'}
})();
