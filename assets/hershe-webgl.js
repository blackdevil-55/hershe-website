/* HerShe original lightweight native WebGL 3D scene. No dependencies or tracking. */
'use strict';
(()=>{
 const canvases=[document.getElementById('hs3-canvas'),document.getElementById('hs3-calendar-canvas')].filter(Boolean);for(const canvas of canvases)mount(canvas);function mount(canvas){const mode=canvas.id==='hs3-calendar-canvas'?'calendar':'flower';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const coarse=matchMedia('(pointer: coarse)');
 const gl=canvas.getContext('webgl',{alpha:true,antialias:!coarse.matches,powerPreference:'low-power',premultipliedAlpha:true});
 if(!gl){document.documentElement.classList.add('hs3-no-webgl');return;}
 const vs=`attribute vec3 aPosition; attribute vec3 aNormal;uniform mat4 uModel,uView,uProjection;varying vec3 vNormal,vWorld;void main(){vec4 w=uModel*vec4(aPosition,1.);vWorld=w.xyz;vNormal=mat3(uModel)*aNormal;gl_Position=uProjection*uView*w;}`;
 const fs=`precision mediump float;varying vec3 vNormal,vWorld;uniform vec3 uColor;uniform float uOpacity;uniform vec3 uEye;void main(){vec3 N=normalize(vNormal);vec3 L=normalize(vec3(-0.5,1.0,1.8));float diff=max(dot(N,L),0.0);float rim=pow(1.-max(dot(N,normalize(uEye-vWorld)),0.),2.5);vec3 H=normalize(L+normalize(uEye-vWorld));float shine=pow(max(dot(N,H),0.),40.);vec3 color=uColor*(.48+.47*diff)+vec3(.35,.25,.38)*rim*.6+vec3(.95,.85,.98)*shine*.72;gl_FragColor=vec4(color,uOpacity);}`;
 function shader(src,type){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
 let prog;try{prog=gl.createProgram();gl.attachShader(prog,shader(vs,gl.VERTEX_SHADER));gl.attachShader(prog,shader(fs,gl.FRAGMENT_SHADER));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));}catch(e){console.warn('HerShe 3D unavailable',e);document.documentElement.classList.add('hs3-no-webgl');return}
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
 const loc={p:gl.getAttribLocation(prog,'aPosition'),n:gl.getAttribLocation(prog,'aNormal'),model:gl.getUniformLocation(prog,'uModel'),view:gl.getUniformLocation(prog,'uView'),projection:gl.getUniformLocation(prog,'uProjection'),color:gl.getUniformLocation(prog,'uColor'),opacity:gl.getUniformLocation(prog,'uOpacity'),eye:gl.getUniformLocation(prog,'uEye')};
 function mesh(positions,normals,indices){let out={};const pos=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pos);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(positions),gl.STATIC_DRAW);const nor=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,nor);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(normals),gl.STATIC_DRAW);const idx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);return {pos,nor,idx,count:indices.length}}
 function sphere(rows=22,cols=36){const p=[],n=[],ix=[];for(let i=0;i<=rows;i++){const a=Math.PI*i/rows;for(let j=0;j<=cols;j++){const b=2*Math.PI*j/cols;const x=Math.sin(a)*Math.cos(b),y=Math.cos(a),z=Math.sin(a)*Math.sin(b);p.push(x,y,z);n.push(x,y,z)}}for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;ix.push(a,b,a+1,b,b+1,a+1)}return mesh(p,n,ix)}
 function torus(R=.85,r=.065,rows=16,cols=80){const p=[],n=[],ix=[];for(let i=0;i<=rows;i++){const a=2*Math.PI*i/rows;for(let j=0;j<=cols;j++){const b=2*Math.PI*j/cols,x=Math.cos(b),z=Math.sin(b);p.push((R+r*Math.cos(a))*x,r*Math.sin(a),(R+r*Math.cos(a))*z);n.push(Math.cos(a)*x,Math.sin(a),Math.cos(a)*z)}}for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){let a=i*(cols+1)+j,b=a+cols+1;ix.push(a,b,a+1,b,b+1,a+1)}return mesh(p,n,ix)}
 function boxMesh(){const p=[],n=[],ix=[];const sides=[[[1,0,0],[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]],[[-1,0,0],[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]],[[0,1,0],[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],[[0,-1,0],[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]],[[0,0,1],[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]],[[0,0,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]];for(const side of sides){const base=p.length/3;for(let i=1;i<5;i++){p.push(...side[i]);n.push(...side[0])}ix.push(base,base+1,base+2,base,base+2,base+3)}return mesh(p,n,ix)}
 const cube=boxMesh();
 const ball=sphere(),ring=torus(),palette={plum:[.39,.055,.24],rose:[.93,.22,.49],pink:[.98,.55,.72],lilac:[.63,.52,.91],pearl:[1,.86,.94],gold:[1,.75,.59],soft:[.91,.78,.96]};
 function ident(){return [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}
 function multiply(a,b){const c=new Array(16).fill(0);for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let k=0;k<4;k++)c[x*4+y]+=a[k*4+y]*b[x*4+k];return c}
 function translate(x,y,z){const a=ident();a[12]=x;a[13]=y;a[14]=z;return a}
 function scale(x,y,z){const a=ident();a[0]=x;a[5]=y;a[10]=z;return a}
 function rotateX(t){const a=ident(),c=Math.cos(t),s=Math.sin(t);a[5]=c;a[6]=s;a[9]=-s;a[10]=c;return a}
 function rotateY(t){const a=ident(),c=Math.cos(t),s=Math.sin(t);a[0]=c;a[2]=-s;a[8]=s;a[10]=c;return a}
 function rotateZ(t){const a=ident(),c=Math.cos(t),s=Math.sin(t);a[0]=c;a[1]=s;a[4]=-s;a[5]=c;return a}
 function chain(...m){return m.reduce((a,b)=>multiply(a,b),ident())}
 function perspective(fov,aspect,near,far){const f=1/Math.tan(fov/2);const m=new Array(16).fill(0);m[0]=f/aspect;m[5]=f;m[10]=(far+near)/(near-far);m[11]=-1;m[14]=2*far*near/(near-far);return m}
 function lookAt(eye,target){let z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]}
 function sub(a,b){return a.map((v,i)=>v-b[i])}function dot(a,b){return a.reduce((s,v,i)=>s+v*b[i],0)}function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}function norm(a){let m=Math.hypot(...a)||1;return a.map(v=>v/m)}
 function draw(m,mat,color,opacity=1){gl.uniformMatrix4fv(loc.model,false,new Float32Array(mat));gl.uniform3fv(loc.color,new Float32Array(color));gl.uniform1f(loc.opacity,opacity);gl.bindBuffer(gl.ARRAY_BUFFER,m.pos);gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(loc.p);gl.bindBuffer(gl.ARRAY_BUFFER,m.nor);gl.vertexAttribPointer(loc.n,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(loc.n);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.idx);gl.drawElements(gl.TRIANGLES,m.count,gl.UNSIGNED_SHORT,0)}
 let pointer=[0,0],angle=0,visible=true,paused=reduced.matches,last=0,raf=0,scroll=0;
 const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&!raf&&!paused)raf=requestAnimationFrame(frame);},{threshold:.08});io.observe(canvas);
 canvas.addEventListener('pointermove',e=>{if(coarse.matches)return;const r=canvas.getBoundingClientRect();pointer=[((e.clientX-r.left)/r.width-.5)*2,((e.clientY-r.top)/r.height-.5)*2]},{passive:true});
 canvas.addEventListener('pointerleave',()=>{pointer=[0,0]});window.addEventListener('scroll',()=>{const r=canvas.getBoundingClientRect();scroll=Math.max(-1,Math.min(1,(innerHeight/2-(r.y+r.height/2))/innerHeight))},{passive:true});
 function render(){let w=canvas.clientWidth,h=canvas.clientHeight;if(w<1||h<1)return;const dpr=Math.min(devicePixelRatio||1,coarse.matches?1:1.5);w=Math.floor(w*dpr);h=Math.floor(h*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(prog);
 const eye=[pointer[0]*.65,1.55+pointer[1]*-.32+scroll*.3,5.85];gl.uniform3fv(loc.eye,new Float32Array(eye));gl.uniformMatrix4fv(loc.projection,false,new Float32Array(perspective(Math.PI/4,w/h,.1,60)));gl.uniformMatrix4fv(loc.view,false,new Float32Array(lookAt(eye,[0,.02,0])));
 const parent=chain(rotateY(angle*.3+pointer[0]*.18),rotateX(.14+pointer[1]*.08+scroll*.13));
 const o=(m,local,col)=>draw(m,chain(parent,local),col);
 if(mode==='calendar'){
   // Sculptural 3D calendar: rounded-volume body, month header, raised date beads and hanging rings.
   const wobble=.12*Math.sin(angle*.8);const base=chain(rotateY(.22+wobble+pointer[0]*.15),rotateX(-.14+pointer[1]*.08));
   o(cube,chain(base,scale(1.25,1.50,.20)),palette.pearl);
   o(cube,chain(base,translate(0,1.19,.14),scale(1.25,.27,.18)),palette.plum);
   for(let row=0;row<3;row++)for(let col=0;col<4;col++){
     const x=-.88+col*.59,y=.60-row*.58;
     o(ball,chain(base,translate(x,y,.30),scale(.17,.16,.07)),row===1&&col===2?palette.rose:palette.soft)
   }
   for(let i=0;i<2;i++)o(ring,chain(base,translate(i? .72:-.72,1.51,.05),rotateX(Math.PI/2),scale(.19,.19,.19)),palette.gold);
   for(let i=0;i<5;i++){const t=angle*.18+i*1.26;o(ball,chain(translate(Math.cos(t)*1.65,Math.sin(t)*1.15,Math.sin(t*2)*.42),scale(.09,.09,.09)),i%2?palette.rose:palette.lilac)}
  }else{
  // Flower is assembled from individual shaded 3D petal meshes, two rotating torus rings and orbiting pearls.
  for(let i=0;i<6;i++){const a=i*Math.PI/3+angle*.05;const petal=chain(translate(Math.cos(a)*.64,Math.sin(a)*.64,0),rotateZ(a-Math.PI/2),rotateX(.20),scale(.33,.72,.15));o(ball,petal,i%2?palette.pink:palette.lilac)}
  o(ball,scale(.42,.42,.42),palette.pearl);o(ball,chain(translate(0,0,.35),scale(.14,.14,.14)),palette.gold);
  o(ring,chain(rotateX(.5),rotateZ(.4+angle*.3),scale(1.48,1.48,1.48)),palette.gold);
  o(ring,chain(rotateX(1.1),rotateZ(-.5-angle*.15),scale(1.72,1.72,1.72)),palette.lilac);
  for(let i=0;i<7;i++){const a=angle*(i%2?.2:-.13)+i*Math.PI*2/7;const r=1.65+.05*Math.sin(angle+i);o(ball,chain(translate(Math.cos(a)*r,Math.sin(a*1.31)*.9,Math.sin(a)*.45),scale(.10+(i%3)*.028,.10+(i%3)*.028,.10+(i%3)*.028)),i%3===0?palette.gold:i%3===1?palette.rose:palette.soft)}
  for(let i=0;i<3;i++){const a=angle*.18+i*2.1;o(ball,chain(translate(Math.sin(a)*1.12,-.9+i*.85,Math.cos(a)*.8),scale(.09,.15,.09)),palette.pearl)}
  }
 }
 function frame(now){raf=0;if(paused||!visible)return;if(last)angle+=Math.min(.05,(now-last)/1000)*.78;last=now;render();raf=requestAnimationFrame(frame)}
 document.addEventListener('hershe:motion',e=>{paused=e.detail.paused;if(paused){cancelAnimationFrame(raf);raf=0;last=0;render()}else if(!raf){raf=requestAnimationFrame(frame)}});
 reduced.addEventListener?.('change',e=>{paused=e.matches;if(paused){cancelAnimationFrame(raf);raf=0;render()}else if(!raf)raf=requestAnimationFrame(frame)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf&&!paused)raf=requestAnimationFrame(frame)});
 render();if(!paused)raf=requestAnimationFrame(frame);
}
})();
