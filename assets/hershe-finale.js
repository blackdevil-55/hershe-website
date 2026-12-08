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
  const content={explore:{title:'Every woman. Every chapter.',body:'<p>HerShe is an education-first women’s health project covering periods, PCOS, fertility, pregnancy, postpartum, menopause and wellbeing. Our online community and app features are in development.</p><p>Explore health topics today. For diagnosis or treatment, please consult a qualified healthcare professional.</p>',text:'Read about HerShe ↗',url:'about.html'},app:{title:'The HerShe app is taking shape.',body:'<p>Our goal is a private, welcoming companion for women’s health learning. Tracking and personalized features are future plans, not currently available.</p>',text:'Our app vision ↗',url:'app.html'},community:{title:'Her Circle is growing.',body:'<p>Join our WhatsApp community and choose from four women’s health support circles.</p><p>WhatsApp group participation may reveal your phone number to other members.</p>',text:'Learn about Her Circle ↗',url:'community.html'},contact:{title:'Get in touch.',body:'<p>Visit the contact page for the available contact options. Forms currently create a local copy and do not send information to HerShe.</p>',text:'Go to contact ↗',url:'contact.html'}};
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

;(()=>{
 if(document.getElementById('hershe-wa-float'))return;
 const main='https://chat.whatsapp.com/CmLK5nUAKVg8W8UVsmzEId';
 const circles=[
 ['PCOS & PCOD','Hormonal health and shared experiences','https://chat.whatsapp.com/JIJF9vdP0M3IdrcFV7zGcL'],
 ['Pregnancy & Motherhood','Pregnancy, postpartum and motherhood','https://chat.whatsapp.com/KTorXVZiGud4SVlYwQEyqk'],
 ['Midlife & Menopause','Perimenopause, menopause and healthy ageing','https://chat.whatsapp.com/Ly1DBWROhBt2GwLEvP0Kty'],
 ['General Women’s Health','Periods, everyday wellness and general conversations','https://chat.whatsapp.com/JAg8gsFQOAe3MX3QMGPoIk']];
 const style=document.createElement('style');style.textContent=`
 #hershe-wa-float{position:fixed;right:16px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:76;display:flex;align-items:center;gap:9px;padding:0 15px;height:48px;border:1px solid #ffffff80;border-radius:28px;background:#176b48;color:white;font:600 13px/1.2 system-ui,sans-serif;box-shadow:0 5px 22px #183e3b30;cursor:pointer}
 #hershe-wa-float svg{width:24px;height:24px;flex:none} #hershe-wa-float:focus-visible,#hershe-circle-dialog a:focus-visible,#hershe-circle-dialog button:focus-visible{outline:3px solid #c35086;outline-offset:3px}
 #hershe-circle-dialog{box-sizing:border-box;width:min(460px,calc(100% - 24px));max-height:85vh;max-height:85dvh;overflow:auto;padding:24px;border:1px solid #efd5e2;border-radius:22px;background:#fff9fc;color:#702044;box-shadow:0 18px 70px #40133140;font:14px/1.5 system-ui,sans-serif}
 #hershe-circle-dialog::backdrop{background:#32132888} #hershe-circle-dialog h2{font:500 28px/1.2 Georgia,serif;margin:0 30px 8px 0;color:#702044} #hershe-circle-dialog p{margin:8px 0;color:#68475a} #hershe-circle-dialog .wa-close{float:right;border:0;background:transparent;color:#702044;font-size:25px;cursor:pointer;min-width:36px;min-height:36px}
 #hershe-circle-dialog a{display:block;text-decoration:none;color:#702044;background:white;border:1px solid #e8cedb;border-radius:12px;padding:10px 13px;margin:8px 0} #hershe-circle-dialog a:hover{background:#f8e8f0} #hershe-circle-dialog a strong,#hershe-circle-dialog a small{display:block} #hershe-circle-dialog a small{color:#76566a} #hershe-circle-dialog a.wa-main{background:#176b48;color:white;text-align:center;font-weight:650;border-color:#176b48} #hershe-circle-dialog .wa-note{font-size:12px}
 @media(max-width:600px){#hershe-wa-float{width:48px;padding:0;justify-content:center}#hershe-wa-float span{display:none}#hershe-circle-dialog{padding:18px}}
 .hs3-page-top{bottom:calc(72px + env(safe-area-inset-bottom,0px))}
 `;document.head.append(style);
 const dialog=document.createElement('dialog');dialog.id='hershe-circle-dialog';dialog.setAttribute('aria-labelledby','hershe-circle-title');
 const close=document.createElement('button');close.type='button';close.className='wa-close';close.setAttribute('aria-label','Close community finder');close.textContent='×';close.onclick=()=>dialog.close();dialog.append(close);
 const title=document.createElement('h2');title.id='hershe-circle-title';title.textContent='Find your circle';dialog.append(title);
 const intro=document.createElement('p');intro.textContent='Choose a community that fits your chapter.';dialog.append(intro);
 function link(url,label,desc){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';const strong=document.createElement('strong');strong.textContent=label+' ↗';a.append(strong);if(desc){const small=document.createElement('small');small.textContent=desc;a.append(small)}dialog.append(a);return a}
 link(main,'Join the main HerShe community').className='wa-main';circles.forEach(([name,desc,url])=>link(url,name,desc));
 const note=document.createElement('p');note.className='wa-note';note.textContent='Groups are for adults. Members may see your phone number. Peer support is not medical advice.';dialog.append(note);document.body.append(dialog);
 const button=document.createElement('button');button.type='button';button.id='hershe-wa-float';button.setAttribute('aria-label','Find your HerShe WhatsApp community');button.setAttribute('aria-haspopup','dialog');button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 7.5c-.8.5-1.1 1.6-.6 2.6 1.2 2.6 3 4.4 5.6 5.6 1 .5 2.1.2 2.6-.6l.4-1-2.6-1.3-.9 1c-1.5-.7-2.6-1.8-3.3-3.3l1-.9-1.3-2.6Z"/></svg><span>Join HerShe</span>';
 button.onclick=()=>{if(typeof dialog.showModal==='function')dialog.showModal();else location.href=main};document.body.append(button);
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
})();

;(()=>{
 const id='G-YJBJ2NQ0L8',key='hershe_analytics_consent_v1';
 const pages={'':'Home','index.html':'Home','about.html':'About','app.html':'App','partners.html':'Collaborations','contact.html':'Contact','privacy.html':'Privacy'};
 const page=location.pathname.split('/').pop()||'';
 const eligible=Object.prototype.hasOwnProperty.call(pages,page)&&!location.search;
 let consent=null,started=false;
 try{consent=localStorage.getItem(key)}catch(e){}
 window['ga-disable-'+id]=true;
 function start(){
  if(!eligible||started||consent!=='yes')return;
  started=true;window['ga-disable-'+id]=false;
  window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
  const g=window.gtag;
  g('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  g('consent','update',{analytics_storage:'granted'});
  g('js',new Date());
  g('set',{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:'',page_title:pages[page]+' | HerShe'});
  g('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
  g('event','page_view');
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;tag.referrerPolicy='no-referrer';document.head.append(tag);
  document.addEventListener('click',e=>{if(consent!=='yes')return;const el=e.target.closest('a,button');if(!el)return;let event='';
   if(el.id==='hershe-wa-float')event='community_finder_open';
   else if(el.tagName==='A'&&el.href.startsWith('https://chat.whatsapp.com/CmLK5nUAKVg8W8UVsmzEId'))event='community_join_click';
   else if(el.tagName==='A'&&el.href.startsWith('https://www.instagram.com/join.hershe/'))event='instagram_click';
   else if(el.tagName==='A'&&el.href.startsWith('https://www.youtube.com/@Join.HerShe'))event='youtube_click';
   else if(el.tagName==='A'&&el.getAttribute('href')==='app.html#early-access')event='early_access_click';
   if(event)g('event',event);
  });
 }
 function save(value){consent=value;try{localStorage.setItem(key,value)}catch(e){}if(value==='yes')start();else{window['ga-disable-'+id]=true;if(started){window.gtag('consent','update',{analytics_storage:'denied'});location.reload();}}}
 const panel=document.createElement('section');panel.id='hershe-analytics-preferences';panel.setAttribute('aria-label','Analytics preferences');
 panel.style.cssText='box-sizing:border-box;position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:90;width:min(360px,calc(100% - 24px));background:#fff9fc;color:#702044;border:1px solid #e4c3d5;border-radius:16px;padding:16px;box-shadow:0 8px 32px #70204430;font:14px/1.5 system-ui,sans-serif';
 const p=document.createElement('p');p.textContent='Allow optional analytics to help us improve HerShe? We limit measurement to general website pages.';p.style.margin='0 0 12px';panel.append(p);
 const privacy=document.createElement('a');privacy.href='privacy.html';privacy.textContent='Privacy notice';privacy.style.cssText='display:block;color:#702044;text-decoration:underline;margin-bottom:10px';panel.append(privacy);
 for(const [label,value] of [['Allow analytics','yes'],['Decline','no']]){const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='border:1px solid #702044;border-radius:20px;padding:8px 12px;margin-right:6px;cursor:pointer;background:'+(value==='yes'?'#702044;color:white':'white;color:#702044');b.onclick=()=>{panel.hidden=true;save(value)};panel.append(b)}
 panel.hidden=!(eligible&&consent===null);document.body.append(panel);
 const footer=document.querySelector('footer');if(footer){const b=document.createElement('button');b.type='button';b.textContent='Analytics preferences';b.style.cssText='display:block;margin:12px auto;background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit';b.onclick=()=>{panel.hidden=!panel.hidden};footer.append(b)}
 start();
})();
