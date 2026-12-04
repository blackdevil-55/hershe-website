"use strict";
(()=>{
const rm=window.matchMedia("(prefers-reduced-motion: reduce)");
const isHome=(location.pathname.split("/").pop()||"index.html")==="index.html";
const motion={paused:rm.matches};
const progress=document.createElement("div");progress.className="hs5-progress";progress.setAttribute("aria-hidden","true");document.body.append(progress);
const toTop=document.createElement("a");toTop.href="#main";toTop.className="hs5-top";toTop.textContent="↑";toTop.setAttribute("aria-label","Back to top");document.body.append(toTop);
const onScroll=()=>{const d=document.documentElement;progress.style.transform="scaleX("+Math.min(1,scrollY/Math.max(1,d.scrollHeight-innerHeight))+")";toTop.classList.toggle("hs5-visible",scrollY>700)};window.addEventListener("scroll",onScroll,{passive:true});onScroll();
const motionToggle=document.createElement("button");motionToggle.className="hs5-motion";motionToggle.type="button";motionToggle.setAttribute("aria-pressed",String(motion.paused));motionToggle.textContent=motion.paused?"Enable motion":"Pause motion";document.body.append(motionToggle);
const moveObservers=[];
motionToggle.addEventListener("click",()=>{motion.paused=!motion.paused;motionToggle.textContent=motion.paused?"Enable motion":"Pause motion";motionToggle.setAttribute("aria-pressed",String(motion.paused));document.body.classList.toggle("hs5-reduced",motion.paused);document.querySelectorAll("video").forEach(v=>motion.paused?v.pause():v.play().catch(()=>{}));for(const fn of moveObservers)fn(motion.paused)});
if(motion.paused)document.body.classList.add("hs5-reduced");
const makeModal=()=>{
const dlg=document.createElement("dialog");dlg.className="hs5-dialog";dlg.innerHTML='<div class="hs5-modal"><button type="button" class="hs5-close" aria-label="Close dialog">×</button><div class="hs5-modal-content"></div></div>';document.body.append(dlg);
dlg.querySelector(".hs5-close").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
return (heading,content,href,text)=>{const box=dlg.querySelector(".hs5-modal-content");box.replaceChildren();const h=document.createElement("h2");h.textContent=heading;const p=document.createElement("p");p.textContent=content;box.append(h,p);if(href){const a=document.createElement("a");a.className="hs5-modal-link";a.href=href;a.textContent=text||"Learn more →";box.append(a)}dlg.showModal()};
};
const show=makeModal();
document.querySelectorAll('a[href="community.html"]').forEach(a=>{if(a.textContent.toLowerCase().includes("join")&&a.closest("header"))a.textContent="Community"});
if(isHome){
 const main=document.querySelector("main");if(!main)return;
 const sections=document.querySelectorAll(".h4-home .h4-section");const target=sections[0];
 const story=document.createElement("section");story.className="hs5-story";story.id="immersive-journey";
 story.innerHTML='<div class="hs5-wrap"><div class="hs5-copy"><span class="hs5-kicker">YOUR HEALTH · YOUR JOURNEY</span><h2>Every chapter<br><em>has a story.</em></h2><p>A closer look at the questions, changes and experiences that make every woman’s health journey unique.</p><div class="hs5-mini-actions"><a href="periods.html">Explore period health ↗</a><button type="button" data-hs5-info>Why HerShe?</button></div></div><div class="hs5-art" data-hs5-tilt><canvas id="hs5-flower" aria-label="Interactive three-dimensional lavender and rose wellness sculpture" role="img"></canvas><div class="hs5-fallback" aria-hidden="true">✿</div><div class="hs5-orb hs5-orb-a" aria-hidden="true">✧</div><div class="hs5-orb hs5-orb-b" aria-hidden="true">♡</div></div></div>';
 if(target)main.insertBefore(story,target);else main.append(story);
 const period=document.createElement("section");period.className="hs5-period";period.innerHTML='<div class="hs5-wrap hs5-period-inner"><div class="hs5-art hs5-calendar-art" data-hs5-tilt><canvas id="hs5-calendar" role="img" aria-label="Interactive sculptural calendar representing cycles and changing health patterns"></canvas><div class="hs5-fallback hs5-calendar-fallback" aria-hidden="true">▦</div></div><div class="hs5-copy"><span class="hs5-kicker">PERIODS & CYCLES</span><h2>Not every cycle<br><em>follows a calendar.</em></h2><p>From missed periods to unusual pain, HerShe helps you find clear starting points for conversations about your health.</p><button type="button" class="hs5-outline-button" data-hs5-calendar>Why can periods change?</button><p class="hs5-small">Educational information only. Seek professional care for severe or persistent symptoms.</p></div></div></section>';
 const anchor=document.querySelector(".h4-mist");if(anchor)main.insertBefore(period,anchor);else main.append(period);
 story.querySelector("[data-hs5-info]").addEventListener("click",()=>show("Why HerShe?","Women's health is not one-size-fits-all. HerShe brings approachable education together across periods, hormones, fertility, pregnancy, postpartum and menopause.","about.html","Our story →"));
 period.querySelector("[data-hs5-calendar]").addEventListener("click",()=>show("Why periods can change","Stress, medication, pregnancy, illness, hormone changes and several health conditions can affect menstrual timing. Sudden or persistent changes are worth discussing with a qualified clinician.","periods.html","Explore periods →"));
}
const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)e.target.classList.add("hs5-inview")},{threshold:.08});document.querySelectorAll(".h4-card,.h4-steps article,.hs5-copy,.hs5-art").forEach(e=>{e.classList.add("hs5-reveal");io.observe(e)});
if(matchMedia("(hover:hover) and (pointer:fine)").matches){document.querySelectorAll("[data-hs5-tilt]").forEach(el=>{el.addEventListener("pointermove",e=>{if(motion.paused)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty("--hs5-tiltx",(-y*5)+"deg");el.style.setProperty("--hs5-tilty",(x*5)+"deg")},{passive:true});el.addEventListener("pointerleave",()=>{el.style.setProperty("--hs5-tiltx","0deg");el.style.setProperty("--hs5-tilty","0deg")})})}
function webglScene(canvas,calendar){
 if(!canvas)return;const gl=canvas.getContext("webgl",{alpha:true,antialias:true,powerPreference:"low-power"});if(!gl){canvas.parentNode.classList.add("hs5-gl-fallback");return;}
 const vs='attribute vec3 pos,nor;uniform mat4 proj,view,model;varying vec3 vN;varying vec3 vP;void main(){vec4 p=model*vec4(pos,1.);vP=p.xyz;vN=mat3(model)*nor;gl_Position=proj*view*p;}';
 const fs='precision mediump float;varying vec3 vN,vP;uniform vec3 col;void main(){vec3 N=normalize(vN);vec3 L=normalize(vec3(-0.5,0.9,1.5));float d=max(dot(N,L),0.);float rim=pow(1.-max(dot(N,normalize(vec3(0.,0.,5.)-vP)),0.),2.);vec3 c=col*(.55+.48*d)+vec3(.34,.17,.32)*rim*.24;gl_FragColor=vec4(c,1.);}';
 function compile(t,s){let x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
 let program;try{program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vs));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("Shader link failed")}catch(e){canvas.parentNode.classList.add("hs5-gl-fallback");return}
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 function mesh(p,n,indices){const a=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,a);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(p),gl.STATIC_DRAW);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(n),gl.STATIC_DRAW);const c=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,c);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);return {a,b,c,count:indices.length}}
 function sphere(){const p=[],n=[],ii=[],lat=22,lon=30;for(let i=0;i<=lat;i++)for(let j=0;j<=lon;j++){const a=Math.PI*i/lat,b=2*Math.PI*j/lon,x=Math.sin(a)*Math.cos(b),y=Math.cos(a),z=Math.sin(a)*Math.sin(b);p.push(x,y,z);n.push(x,y,z)}for(let i=0;i<lat;i++)for(let j=0;j<lon;j++){let a=i*(lon+1)+j,b=a+lon+1;ii.push(a,b,a+1,b,b+1,a+1)}return mesh(p,n,ii)}
 function cube(){const p=[],n=[],ix=[];for(const [d,k] of [[1,0],[-1,0],[1,1],[-1,1],[1,2],[-1,2]]){const v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[1,-1,1],[-1,-1,1],[-1,1,1],[1,1,1]];const face=k===0?(d>0?[1,4,7,2]:[5,0,3,6]):k===1?(d>0?[3,2,7,6]:[0,5,4,1]):(d>0?[4,5,6,7]:[0,1,2,3]);const at=p.length/3;for(const z of face){p.push(...v[z]);n.push(...(k===0?[d,0,0]:k===1?[0,d,0]:[0,0,d]))}ix.push(at,at+1,at+2,at,at+2,at+3)}return mesh(p,n,ix)}
 const ball=sphere(),block=cube(),loc={p:gl.getAttribLocation(program,"pos"),n:gl.getAttribLocation(program,"nor"),proj:gl.getUniformLocation(program,"proj"),view:gl.getUniformLocation(program,"view"),model:gl.getUniformLocation(program,"model"),color:gl.getUniformLocation(program,"col")};
 function mul(a,b){let c=Array(16).fill(0);for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let k=0;k<4;k++)c[x*4+y]+=a[k*4+y]*b[x*4+k];return c}
 function ident(){return [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}
 function tr(x,y,z){let a=ident();a[12]=x;a[13]=y;a[14]=z;return a}
 function sc(x,y,z){let a=ident();a[0]=x;a[5]=y;a[10]=z;return a}
 function ry(t){let a=ident(),c=Math.cos(t),s=Math.sin(t);a[0]=c;a[2]=-s;a[8]=s;a[10]=c;return a}
 function rz(t){let a=ident(),c=Math.cos(t),s=Math.sin(t);a[0]=c;a[1]=s;a[4]=-s;a[5]=c;return a}
 function ch(...m){return m.reduce((a,b)=>mul(a,b),ident())}
 function draw(m,mm,color){gl.uniformMatrix4fv(loc.model,false,new Float32Array(mm));gl.uniform3fv(loc.color,new Float32Array(color));gl.bindBuffer(gl.ARRAY_BUFFER,m.a);gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(loc.p);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(loc.n);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.c);gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT,0)}
 const purple=[.52,.31,.78],rose=[.92,.25,.52],blush=[1,.73,.83],gold=[.96,.73,.42],pearl=[1,.91,.95];
 let angle=0,visible=true,raf=0,previous=0;
 const obs=new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible&&!raf&&!motion.paused)raf=requestAnimationFrame(tick)},{threshold:.05});obs.observe(canvas);
 function render(){let w=Math.round(canvas.clientWidth*Math.min(devicePixelRatio||1,1.4)),h=Math.round(canvas.clientHeight*Math.min(devicePixelRatio||1,1.4));if(!w||!h)return;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const aspect=w/h,f=2.7;const p=Array(16).fill(0);p[0]=f/aspect;p[5]=f;p[10]=-1.003;p[11]=-1;p[14]=-.2003;gl.uniformMatrix4fv(loc.proj,false,new Float32Array(p));const view=ident();view[14]=-6.2;gl.uniformMatrix4fv(loc.view,false,new Float32Array(view));
 const base=ry(angle*.33);const obj=(m,pos,size,col,rot=0)=>draw(m,ch(base,tr(...pos),rz(rot),sc(...size)),col);
 if(calendar){
 obj(block,[0,0,0],[1.22,1.37,.18],pearl);obj(block,[0,1.12,.2],[1.22,.24,.11],purple);
 for(let i=0;i<12;i++){const x=-.82+(i%4)*.54,y=.65-Math.floor(i/4)*.57;obj(ball,[x,y,.32],[.16,.14,.08],i===6?rose:blush)}
 for(let i=0;i<3;i++){const a=angle*.7+i*2.1;obj(ball,[1.8*Math.sin(a),1.1*Math.cos(a),.6],[.12,.12,.12],gold)}
 }else{
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7+angle*.12;obj(ball,[.75*Math.cos(a),.75*Math.sin(a),0],[.36,.70,.18],i%2?blush:purple,a-Math.PI/2)}
 obj(ball,[0,0,.23],[.41,.41,.41],pearl);obj(ball,[0,0,.53],[.17,.17,.17],gold);
 for(let i=0;i<8;i++){const a=angle*.42+i*Math.PI/4;obj(ball,[1.5*Math.cos(a),1.25*Math.sin(a),.4*Math.sin(a*2)],[.12,.12,.12],i%3?rose:gold)}
 }}
 function tick(t){raf=0;if(!visible||motion.paused)return;if(previous)angle+=Math.min(.045,(t-previous)/1000)*.7;previous=t;render();raf=requestAnimationFrame(tick)}
 moveObservers.push(v=>{cancelAnimationFrame(raf);raf=0;previous=0;render();if(!v&&visible)raf=requestAnimationFrame(tick)});
 document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!motion.paused&&!raf){raf=requestAnimationFrame(tick)}});
 render();if(!motion.paused)raf=requestAnimationFrame(tick)
}
webglScene(document.getElementById("hs5-flower"),false);
webglScene(document.getElementById("hs5-calendar"),true);
})();
