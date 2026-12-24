import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const Q=new URLSearchParams(location.search),SC=Q.get('s'),N=+(Q.get('n')||40),PO=Q.get('th')==='poruwa';
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const rr=(a,b)=>a+(b-a)*rnd();
const lerp=(a,b,t)=>a+(b-a)*t,cl=x=>Math.min(1,Math.max(0,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const PI=Math.PI;
/* sheet from a function (u,v)->[x,y,z], optional colour */
function sheet(nu,nv,f,col){const p=[],c=[],uv=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv;p.push(...f(u,v));uv.push(i/nu,v);const k=col?col(u,v):[1,1,1];c.push(...k)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,d=a+nu+1,e=d+1;ix.push(a,b,d,b,e,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
const lin=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]};const mixc=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t));
/* garden rose: petals wrap the heart, outer ones open and curl */
function roseGeo(seed,open=1){sd=seed;const gs=[],n=46,base=lin('#b97f4c'),mid=lin('#e6c497'),tip=lin('#f8e8cf');
 for(let i=0;i<n;i++){const t=i/(n-1),th=i*2.39996+rr(-.15,.15),r0=.02+.36*t**1.15,L=lerp(.34,.80,t**.8)*rr(.93,1.06),A=lerp(1.75,.62,t**.55)*rr(.92,1.08),e0=lerp(1.5,.62,t)*(open),e1=lerp(1.42,-.18,t**.9),ph=rr(0,6),lift=lerp(.12,0,t);
  gs.push(sheet(16,12,(u,v)=>{const k=(1-Math.abs(u)**3.2)**.5*(1-.10*Math.exp(-((u/.16)**2))*ss(.3,1,t));const V=v*lerp(.25,1,k);let r=r0,z=lift;const st=10;for(let q=0;q<st;q++){const w=(q+.5)/st*V;let e=lerp(e0,e1,w**1.5)-ss(.80,1,w)*lerp(.5,1.5,t);r+=Math.cos(e)*L*V/st;z+=Math.sin(e)*L*V/st}
   const a=th+u*A*(.55+.45*Math.sin(Math.min(1,v*1.25)*PI/2)),ru=.018*Math.sin(u*6+ph+v*3)*v*lerp(.4,1.6,t);return[(r+ru)*Math.cos(a),(r+ru)*Math.sin(a),z+ru*1.2+u*.05*v]},
   (u,v)=>{const c=mixc(base,mid,ss(0,.55,v+.25*t));return mixc(c,tip,ss(.45,1,v))}))}
 return mergeGeometries(gs)}
function leafGeo(L,W,bend,seed){sd=seed;const a=lin('#30452f'),b=lin('#5d7350'),c=lin('#9aa983');const tw=rr(-.3,.3);
 return sheet(12,18,(u,v)=>{const w=W*Math.sin(PI*v**.8)**.85*(1-.25*v);const x=u*w,z=Math.abs(u)*w*.42+Math.sin(v*PI)*L*.10-bend*v*v*L+.012*Math.cos(v*46-Math.abs(u)*9)*(1-Math.abs(u)*.4)*Math.sin(PI*v);return[x*Math.cos(tw*v)-z*Math.sin(tw*v)*.4,v*L,z+x*Math.sin(tw*v)]},
 (u,v)=>{const d=Math.abs(u);let k=mixc(a,b,.35+.5*v+.15*Math.sin(d*8));return d<.09?mixc(k,c,.8):k})}
/* materials */
const bumpTex=(w,h,draw,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(rep)t.repeat.set(...rep);t.anisotropy=8;return t};
const grain=bumpTex(512,512,(x,w,h)=>{const d=x.createImageData(w,h);for(let i=0;i<w*h;i++){const v=128+(Math.random()-.5)*70;d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);x.filter='blur(1.2px)';x.drawImage(x.canvas,0,0)},[1,1]);
const M=(o)=>new T.MeshPhysicalMaterial({side:T.DoubleSide,...o});
const mat={stem:M({color:'#5c6240',roughness:.6,envMapIntensity:.3}),petal:M({vertexColors:true,roughness:.62,sheen:.5,sheenRoughness:.5,sheenColor:new T.Color('#fff3dd'),envMapIntensity:.32}),leaf:M({vertexColors:true,roughness:.42,envMapIntensity:.45}),
 gold:M({color:'#dfae55',metalness:1,roughness:.24,envMapIntensity:1.25}),gold2:M({color:'#c08d3a',metalness:1,roughness:.36,envMapIntensity:1.1}),
 pearl:M({color:'#fbf3e4',roughness:.16,clearcoat:1,clearcoatRoughness:.12,sheen:1,sheenColor:new T.Color('#ffe6ee'),envMapIntensity:.75}),
 satin:M({color:'#0b5338',roughness:.36,sheen:1,sheenRoughness:.3,sheenColor:new T.Color('#3fae7f'),specularIntensity:1,envMapIntensity:1.0}),
 wax:M({color:'#0b4a33',roughness:.34,clearcoat:.55,clearcoatRoughness:.25,envMapIntensity:.8})};
mat.trim=mat.gold;
if(PO){mat.trim=M({color:'#7d1024',roughness:.35,envMapIntensity:.9});mat.satin.color.set('#c9912f');mat.satin.sheenColor.set('#ffe9a8');mat.satin.metalness=.35;mat.satin.roughness=.33;mat.wax.color.set('#5a0818');mat.wax.clearcoat=.3;mat.wax.envMapIntensity=.55}
/* studio reflections */
function envScene(){const s=new T.Scene();s.background=new T.Color('#5d564a');const b=(c,i,w,h,p)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);s.add(m)};
 b('#fff4e0',9,5,5,[-6,7,7]);b('#ffffff',4,3,9,[8,1,5]);b('#ffe0b0',3,8,2.5,[0,-8,5]);b('#ffffff',2.5,3,3,[0,1,10]);b('#1d1a15',1,7,7,[5,8,2]);b('#1d1a15',1,5,8,[-9,-3,3]);return s}
const scene=new T.Scene(),root=new T.Group();scene.add(root);
const add=(g,m,p=[0,0,0],r=[0,0,0],s=1,par=root)=>{const o=new T.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);o.scale.setScalar(s);o.castShadow=o.receiveShadow=true;par.add(o);return o};
let ROSES;const rose=(x,y,z,s,i=0,tx=0,ty=0)=>{if(PO)return arali(x,y,z,s*.98,i,tx,ty);ROSES??=[roseGeo(11),roseGeo(57),roseGeo(203)];return add(ROSES[i%3],mat.petal,[x,y,z],[tx,ty,i*1.7],s)};
/* araliya (frangipani): five petals that overlap like a pinwheel */
function araliGeo(seed){sd=seed;const w=lin('#fffaf0'),y=lin('#f2a81c'),p=lin('#fbe7c4');return mergeGeometries([sheet(12,4,(u,v)=>[Math.cos(u*PI)*v*.11,Math.sin(u*PI)*v*.11,.10-v*v*.05],()=>lin('#d98a10')),...[...Array(5)].map((_,i)=>{const a=i*2*PI/5+rr(-.05,.05),L=rr(.96,1.05);return sheet(16,20,(u,v)=>{const wd=.44*Math.sin(PI*Math.min(1,(.06+.94*v))**.82)**.62*(v>.98?.6:1),r=.03+v*L,x=u*wd+.16*v*v,z=.10+.42*Math.sin(v*1.7)*.62-.30*v*v+u*.13*(1-v*.4)+.10*u*u*v+.05*Math.exp(-((Math.abs(u)-1)**2)*30)*v;return[r*Math.cos(a)-x*Math.sin(a),r*Math.sin(a)+x*Math.cos(a),z]},(u,v)=>mixc(mixc(y,p,ss(.12,.42,v)),w,ss(.32,.62,v)))})])}
let ARA;const arali=(x,y,z,s,i=0,tx=0,ty=0)=>{ARA??=[araliGeo(5),araliGeo(17),araliGeo(41)];const o=add(ARA[i%3],mat.petal,[x,y,z],[tx+rr(-.2,.2),ty+rr(-.2,.2),i*1.1+rr(0,2)],s*1.02);return o};
let LEAVES;const spray=(x,y,z,ang,len,n,s=1)=>{LEAVES??=[leafGeo(1.25,.34,.2,3),leafGeo(1.1,.36,.35,9),leafGeo(1.35,.30,.1,21)];const g=new T.Group();g.position.set(x,y,z);g.rotation.z=ang;root.add(g);
 const cv=new T.QuadraticBezierCurve3(new T.Vector3(0,0,0),new T.Vector3(.2,len*.5,.35),new T.Vector3(-.1,len,.1));add(new T.TubeGeometry(cv,20,.03,6),mat.stem,[0,0,0],[0,0,0],1,g);
 for(let i=0;i<n;i++){const t=.12+.86*i/n,p=cv.getPoint(t),sg=i%2?1:-1;add(LEAVES[i%3],mat.leaf,[p.x,p.y,p.z],[rr(-.25,.15),sg*rr(0,.4),sg*-rr(.65,1.05)],s*lerp(1,.62,t)*rr(.9,1.1),g)}add(LEAVES[0],mat.leaf,[cv.v2.x,cv.v2.y,cv.v2.z],[0,0,.1],s*.6,g)};
const bead=new T.SphereGeometry(1,20,14);
/* damask relief */
const glow=(x,y,z,s,k=1)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,2,64,64,64);r.addColorStop(0,`rgba(255,190,90,${.55*k})`);r.addColorStop(.3,`rgba(255,160,60,${.2*k})`);r.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=r;g.fillRect(0,0,128,128);const o=add(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending}),[x,y,z]);o.castShadow=o.receiveShadow=false};
const lathe=(p,m,at,s=1,n=40)=>add(new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n),m,at,[.12,0,0],s);
const damask=(rep)=>bumpTex(512,768,(x,w,h)=>{x.fillStyle='#6a6a6a';x.fillRect(0,0,w,h);x.filter='blur(2.5px)';x.strokeStyle='#c4c4c4';x.fillStyle='#c4c4c4';
 for(const [cx,cy]of[[256,384],[0,0],[512,0],[0,768],[512,768]]){for(let i=0;i<8;i++){x.save();x.translate(cx,cy);x.rotate(i*Math.PI/4);x.beginPath();x.moveTo(0,-26);x.bezierCurveTo(34,-60,30,-96,0,-122);x.bezierCurveTo(-30,-96,-34,-60,0,-26);x.fill();x.restore()}x.beginPath();x.arc(cx,cy,16,0,7);x.fill();
  x.lineWidth=11;x.beginPath();x.moveTo(cx,cy-300);x.bezierCurveTo(cx+30,cy-200,cx+205,cy-150,cx+205,cy);x.bezierCurveTo(cx+205,cy+150,cx+30,cy+200,cx,cy+300);x.bezierCurveTo(cx-30,cy+200,cx-205,cy+150,cx-205,cy);x.bezierCurveTo(cx-205,cy-150,cx-30,cy-200,cx,cy-300);x.stroke()}},rep);
/* gold mouldings along a path */
const swept=(pts,r,m,z,closed=false,seg=400)=>{const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],p[1],z)),closed,'centripetal');add(new T.TubeGeometry(c,seg,r,14,closed),m);return c};
const beads=(c,n,r,m,dz=0)=>{const I=new T.InstancedMesh(bead,m,n),q=new T.Matrix4();c.getSpacedPoints(n-1).forEach((p,i)=>{q.makeScale(r,r,r);q.setPosition(p.x,p.y,p.z+dz);I.setMatrixAt(i,q)});I.castShadow=I.receiveShadow=true;root.add(I)};
const W=10.8;let H=23.16,cam,alpha=true,w,h,px=100;
function lantern(x,y,z,s){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.set(.08,.35,0);root.add(g);const A=(ge,m,p=[0,0,0],r=[0,0,0],k=1)=>add(ge,m,p,r,k,g);
 A(new T.LatheGeometry([[0,1.75],[.07,1.7],[.1,1.55],[.2,1.45],[.16,1.32],[.42,1.18],[.66,.92],[.74,.74],[.86,.68],[.86,.60],[0,.60]].map(p=>new T.Vector2(...p)),6),mat.gold);A(new T.LatheGeometry([[0,-1.3],[.12,-1.24],[.16,-1.1],[.5,-.98],[.72,-.82],[.86,-.76],[.86,-.68],[0,-.66]].map(p=>new T.Vector2(...p)),6),mat.gold);A(new T.TorusGeometry(.13,.035,10,24),mat.gold,[0,1.86,0]);
 const gl=new T.MeshBasicMaterial({color:new T.Color('#ffc766').multiplyScalar(.95)});const o=A(new T.CylinderGeometry(.66,.66,1.3,6,1),gl);o.castShadow=false;const hot=A(new T.SphereGeometry(.3,20,20),new T.MeshBasicMaterial({color:new T.Color('#fff0c0').multiplyScalar(3)}),[0,-.15,.5]);hot.scale.set(.5,1.05,.4);hot.castShadow=false;
 for(let i=0;i<6;i++){const a=i*PI/3,q=[Math.sin(a)*.74,0,Math.cos(a)*.74];A(new T.CylinderGeometry(.055,.055,1.36,10),mat.gold,q);const a2=a+PI/6;const f=new T.Group();f.position.set(Math.sin(a2)*.65,0,Math.cos(a2)*.65);f.rotation.y=a2;g.add(f);add(new T.TorusGeometry(.2,.028,8,24),mat.gold,[0,.18,0],[0,0,0],1,f);for(const r of[.78,-.78])add(new T.CylinderGeometry(.024,.024,.95,8),mat.gold,[0,0,0],[0,0,r],1,f)}
 const c=document.createElement('canvas');c.width=c.height=128;const k=c.getContext('2d'),gr=k.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(255,190,90,.30)');gr.addColorStop(.4,'rgba(255,185,80,.09)');gr.addColorStop(1,'rgba(255,190,80,0)');k.fillStyle=gr;k.fillRect(0,0,128,128);const sp=add(new T.PlaneGeometry(5.4,5.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending}),[x,y,z+1.4],[0,0,0],s);sp.castShadow=sp.receiveShadow=false;
 add(new T.CylinderGeometry(.03,.03,14,6),mat.gold2,[x,y+7+1.9*s,z])}
const ARCH=()=>{const p=[];const R=[[4.1,-13],[4.1,-6],[4.1,0],[4.1,3.2],[4.02,4.1],[3.6,4.75],[3.05,5.1],[2.75,5.6],[2.45,6.2],[1.8,6.6],[1.1,7.0],[.5,7.65],[.14,8.3],[0,8.75]];R.forEach(a=>p.push(a));return[...p,...R.slice(0,-1).reverse().map(([x,y])=>[-x,y])]};
const inner=(P,d)=>P.map(([x,y])=>[x*(1-d/4.1),y>0?y-d*(1+.45*(1-Math.abs(x)/4.1)):y]);
/* satin ribbon pieces: k = 0 tied, 1 undone */
const gt=(u)=>Math.abs(u)>.86&&Math.abs(u)<.955;const gs=lin('#0b5338');
function ribbon(nu,nv,f,z=0){const g=sheet(nu,nv,f);add(g,mat.satin);for(const s of[1,-1])add(sheet(3,nv,(u,v)=>{const p=f(s*(.9+u*.045),v);return[p[0],p[1],p[2]+.018]}),mat.trim)}
function bow(k){const L=3.35*(1-k)**.8,on=k<.97;
 for(const s of[1,-1]){if(on)ribbon(26,90,(u,v)=>{const a=v*2*PI,o=Math.sin(PI*v),wd=lerp(.34,1.28,o**.75)*(.6+.4*(1-k)),x=L*(1-Math.cos(a))/2*(1-.20*u*u*o)*(1+.05*u),dep=Math.sin(a)*.62*(1-k*.6);const fold=.10*Math.cos(u*8.5+1)*(1-o*.72)+.05*Math.cos(u*4+a);const y=u*wd+.18*o,z=.75+dep*(1+.0*u)-(u)*wd*.42*o+fold;const tl=.20-.5*k;return[s*(x*Math.cos(tl)-y*Math.sin(tl)*.6),x*Math.sin(tl)+y*Math.cos(tl)-.35*k*o,z]});
  const TL=lerp(4.1,5.6,k),an=s*lerp(.34,.12,k);ribbon(24,80,(u,v)=>{const cut=v*TL*(1-0)-(1-Math.abs(u))*.62*ss(.85,1,v)*1.1,wd=lerp(.30,.80,ss(0,.55,v)),wv=.34*Math.sin(v*6.2+s*.6+k*2.4)*v+.09*Math.cos(u*8+v*2)*(1-v*.55);const sw=.32*Math.sin(v*4.4+s+k)*v;const x=u*wd+sw,y=-cut;return[x*Math.cos(an)-y*Math.sin(an),x*Math.sin(an)+y*Math.cos(an),.45+wv+.25*Math.sin(v*3)]})}
 const g=sheet(30,24,(u,v)=>{const a=(v-.5)*PI*1.02,r=.62,b=.05*Math.cos(u*13);return[u*.52*(1+.12*Math.cos(a*2)),Math.sin(a)*r,1.05+Math.cos(a)*(.42+b)]});add(g,mat.satin)}
const paperMat=(c,rep)=>M({color:c,roughness:.7,bumpMap:damask(rep),bumpScale:7,envMapIntensity:.3});
const spiral=(x,y,sx,sy,r,turn,m=mat.gold,z=.22,t0=0)=>{const p=[];for(let i=0;i<=40;i++){const t=i/40,a=t0+t*turn*2*PI,q=r*(1-t*.88);p.push([x+sx*(Math.cos(a)*q-r*Math.cos(t0)),y+sy*(Math.sin(a)*q-r*Math.sin(t0))])}const c=new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q[0],q[1],z)));add(new T.TubeGeometry(c,90,.055,10),m);const e=p[40];add(bead,m,[e[0],e[1],z],[0,0,0],.12)};
/* the poruwa: platform, turned pillars, carved beam, tiered roof, lamp and pots of coconut flower */
function poruwa(){H=23.16;alpha=false;
 const gc=document.createElement('canvas');gc.width=256;gc.height=512;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(128,235,10,128,250,300);gr.addColorStop(0,'#7c1129');gr.addColorStop(.45,'#560919');gr.addColorStop(1,'#26030a');gx.fillStyle=gr;gx.fillRect(0,0,256,512);const gt2=new T.CanvasTexture(gc);gt2.colorSpace=T.SRGBColorSpace;
 const wm=paperMat('#ffffff',[4.2,5.2]);wm.map=gt2;wm.bumpScale=5;wm.envMapIntensity=.18;add(new T.PlaneGeometry(14,26),wm,[0,0,-1.2]);
 const mar=M({color:'#5c0918',roughness:.5,envMapIntensity:.28}),box=(w,h,d,m,x,y,z)=>add(new T.BoxGeometry(w,h,d),m,[x,y,z]),bar=(x0,x1,y,z,r,m=mat.gold)=>add(new T.CylinderGeometry(r,r,x1-x0,16),m,[(x0+x1)/2,y,z],[0,0,PI/2]);
 const lp=leafGeo(.62,.21,-.25,4);const lotus=(x0,x1,y,z,n,s=1,up=1)=>{for(let i=0;i<n;i++){const p=add(lp,mat.gold,[lerp(x0,x1,(i+.5)/n),y,z],[.25*up,0,up>0?0:PI],s);p.scale.x*=1.25}};
 // platform and steps
 [[5.0,-7.35,1.0,1.1],[5.35,-8.25,.95,1.5],[5.9,-9.25,1.15,1.9]].forEach(([hw,y,h,z],i)=>{box(hw*2,h,2,i%2?mat.gold2:mar,0,y,z-1);bar(-hw,hw,y+h/2,z,.09);bar(-hw,hw,y-h/2+.05,z,.07);if(i%2){for(let k=0;k<21;k++)add(bead,k%2?mar:mat.gold,[lerp(-hw+.2,hw-.2,k/20),y,z+.02],[0,0,0],k%2?.13:.19)}else lotus(-hw,hw,y-h*.36,z+.06,i?22:20,i?1.15:.98)});
 // pillars
 const pr=[];const P0=[[.62,0],[.62,.25],[.5,.35],[.56,.55],[.40,.75],[.30,.95],[.44,1.35],[.50,1.75],[.40,2.2],[.27,2.5],[.36,2.62],[.27,2.74]];P0.forEach(p=>pr.push(p));for(let i=0;i<5;i++){const y=2.8+i*1.42;pr.push([.25,y],[.33,y+.35],[.35,y+.7],[.29,y+1.1],[.24,y+1.22],[.36,y+1.31],[.24,y+1.40])}pr.push([.28,10.0],[.52,10.4],[.40,10.55],[.66,10.95],[.66,11.2],[0,11.2]);
 for(const s of[1,-1]){const x=s*4.35;add(new T.LatheGeometry(pr.map(q=>new T.Vector2(...q)),36),mat.gold,[x,-6.85,.75]);for(let i=0;i<5;i++)for(let k=-2;k<=2;k++){const a=k*.5;add(bead,mar,[x+Math.sin(a)*.34,-6.85+2.8+i*1.42+.66,.75+Math.cos(a)*.34],[0,0,0],.075)}}
 // beam with lotus petals and a fretted valance
 box(10.1,.95,1.2,mar,0,4.75,.55);bar(-5.1,5.1,5.25,1.15,.12);bar(-5.1,5.1,4.27,1.15,.12);for(let i=0;i<13;i++){const x=lerp(-4.6,4.6,i/12);for(let k=0;k<8;k++)add(lp,mat.gold,[x,4.76,1.17],[.2,0,k*PI/4],.5);add(bead,mat.pearl,[x,4.76,1.25],[0,0,0],.075)}
 {const p=[];for(let i=0;i<=120;i++){const t=i/120,x=lerp(-3.85,3.85,t);p.push([x,4.05-Math.abs(Math.sin(t*PI*5))*.0-(1-Math.abs(Math.sin(t*PI*5)))*.55])}swept(p,.08,mat.gold,.95);for(let i=0;i<=5;i++){const x=lerp(-3.85,3.85,i/5);add(bead,mat.gold,[x,3.38,.95],[0,0,0],.15)}for(let i=0;i<5;i++){const x=lerp(-3.85,3.85,(i+.5)/5);for(const s2 of[1,-1])spiral(x+s2*.08,3.78,s2,1,.22,1.3,mat.gold,.95)}}
 // roof: two tiers of beaten gold tiles
 const tile=new T.SphereGeometry(1,14,10);const tier=(y0,y1,w0,w1,rows,z)=>{const f=t=>lerp(w1,w0,(1-t)**1.75);const sh=new T.Shape();sh.moveTo(-f(0),y0);for(let i=0;i<=24;i++)sh.lineTo(-f(i/24),lerp(y0,y1,i/24));for(let i=24;i>=0;i--)sh.lineTo(f(i/24),lerp(y0,y1,i/24));add(new T.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false}),mar,[0,0,z-.4]);
  for(let r=0;r<rows;r++){const t=r/rows,y=lerp(y0,y1,t+.4/rows),hw=f(t+.4/rows)-.12,n=Math.max(3,Math.round(hw*2/.46));for(let i=0;i<n;i++){const x=n>1?lerp(-hw,hw,(i+(r%2?.5:.0)+.25)/(n)):0;if(Math.abs(x)>hw)continue;const o=add(tile,mat.gold2,[x,y,z+.02-r*.012],[-.35,0,0]);o.scale.set(.245,(y1-y0)/rows*.78,.11)}}
  for(const s of[1,-1]){const p=[];for(let i=0;i<=20;i++)p.push([s*f(i/20),lerp(y0,y1,i/20)]);swept(p,.12,mat.gold,z+.06,false,60);add(leafGeo(.95,.24,-.7,2),mat.gold,[s*(f(0)-.05),y0+.02,z+.1],[0,0,s*-1.15]);add(bead,mat.gold,[s*f(0),y0,z+.1],[0,0,0],.2)}bar(-f(0),f(0),y0,z+.1,.13);const m=Math.round(f(0)*4);for(let i=0;i<m;i++){const x=lerp(-f(0)+.15,f(0)-.15,i/(m-1));add(new T.ConeGeometry(.085,.34,10),mat.gold,[x,y0-.3,z+.05],[PI,0,0]);add(bead,mat.pearl,[x,y0-.5,z+.05],[0,0,0],.055)}};
 tier(5.75,7.35,5.35,2.5,5,1.0);box(4.2,.75,.8,mar,0,7.65,.5);bar(-2.1,2.1,7.98,.9,.08);lotus(-2.05,2.05,7.42,.95,9,.85);tier(8.15,9.35,2.95,.42,4,1.05);
 lathe([[.62,0],[.62,.14],[.42,.22],[.55,.42],[.34,.62],[.18,.72],[.34,.95],[.36,1.1],[.16,1.32],[.09,1.5],[.13,1.62],[.05,1.8],[0,2.15]],mat.gold,[0,9.3,1.0],.82);
 // jasmine strings
 const jas=add(new T.SphereGeometry(1,10,8),mat.pearl,[0,0,-50]);const J=(c,n)=>{const I=new T.InstancedMesh(new T.SphereGeometry(1,10,8),mat.pearl,n),q=new T.Matrix4();c.getSpacedPoints(n-1).forEach((p,i)=>{q.makeRotationZ(i*1.3);q.scale(new T.Vector3(.10,.075,.085));q.setPosition(p.x+(i%2?.03:-.03),p.y,p.z);I.setMatrixAt(i,q)});I.castShadow=I.receiveShadow=true;root.add(I)};
 for(const s of[1,-1]){J(new T.QuadraticBezierCurve3(new T.Vector3(s*3.8,3.95,.8),new T.Vector3(s*1.9,1.9,.9),new T.Vector3(0,3.95,.8)),46);for(const [x,l]of[[3.72,4.6],[3.42,3.1],[3.12,1.9]]){J(new T.LineCurve3(new T.Vector3(s*x,3.6,.7),new T.Vector3(s*x,3.6-l,.7)),Math.round(l*8));add(new T.ConeGeometry(.13,.42,12),mat.gold,[s*x,3.35-l,.7]);const a=arali(s*x,3.0-l,.75,.27,1)}}
 // brass lamp with five flames
 const LY=-6.85;lathe([[1.0,0],[1.02,.12],[.8,.22],[.55,.42],[.24,.62],[.17,.9],[.3,1.05],[.17,1.2],[.14,1.7],[.27,1.85],[.14,2.0],[.13,2.45],[.25,2.58],[.17,2.7],[.5,2.86],[.86,3.02],[.9,3.14],[.78,3.12],[.2,3.05],[.1,3.2],[.1,3.45],[.2,3.56],[.09,3.7],[0,4.05]],mat.gold,[0,LY,1.5],.98);
 for(let i=0;i<5;i++){const a=(i-2)*.62,x=Math.sin(a)*.84,z=1.5+Math.cos(a)*.84+.0;const fl=add(new T.SphereGeometry(1,16,16),new T.MeshBasicMaterial({color:new T.Color('#ffc250').multiplyScalar(2.6)}),[x,LY+3.33+(1-Math.cos(a))*.12,z]);fl.scale.set(.062,.2,.06);fl.castShadow=false;const co=add(new T.SphereGeometry(1,12,12),new T.MeshBasicMaterial({color:new T.Color('#fff3cf').multiplyScalar(4)}),[x,LY+3.27+(1-Math.cos(a))*.12,z+.05]);co.scale.set(.032,.1,.03);co.castShadow=false}glow(0,LY+3.35,3.2,5.4,1);
 // punkalas: pots of coconut flower
 for(const s of[1,-1]){const x=s*2.55;lathe([[.5,0],[.55,.1],[.36,.24],[.42,.34],[.86,.75],[.98,1.15],[.82,1.55],[.42,1.78],[.36,1.95],[.62,2.12],[.6,2.2],[.3,2.1]],mat.gold,[x,LY,1.45],.86);for(let k=0;k<9;k++)add(lp,mar,[x+Math.sin((k-4)*.36)*.82,LY+.72,1.5+Math.cos((k-4)*.36)*.82],[0,(k-4)*.36,0],.7);
  sd=77;for(let k=0;k<15;k++){const a=(k-7)/7*1.12+rr(-.05,.05),L=rr(2.1,2.9),c=new T.QuadraticBezierCurve3(new T.Vector3(x,LY+1.8,1.45),new T.Vector3(x+Math.sin(a)*L*.35,LY+1.8+L*.75,1.5+rr(-.2,.4)),new T.Vector3(x+Math.sin(a)*L*.92,LY+1.8+Math.cos(a)*L*.92,1.5+rr(-.2,.8)));add(new T.TubeGeometry(c,16,.022,6),polm);const I=new T.InstancedMesh(new T.SphereGeometry(1,8,6),polm,44),q=new T.Matrix4();for(let i=0;i<44;i++){const p=c.getPoint(.18+.82*i/43);q.makeScale(.052,.085,.052);q.setPosition(p.x+rr(-.07,.07),p.y+rr(-.04,.04),p.z+rr(-.06,.06));I.setMatrixAt(i,q)}I.castShadow=I.receiveShadow=true;root.add(I)}}
 // araliya and leaves in the corners
 sd=12;const lf=leafGeo(2.5,.62,.22,8),lf2=leafGeo(2.1,.55,.4,14);const L=(x,y,z,r,k=1,i=0)=>add(i?lf2:lf,mat.leaf,[x,y,z],[rr(-.15,.1),rr(-.25,.25),r],k);
 for(const s of[1,-1]){for(const [x,y,r,k]of[[4.9,-9.5,.55,1.1],[4.6,-9.6,.1,1.15],[3.8,-10,-.15,1.1],[3.0,-10.3,.45,1],[2.2,-10.4,1.0,.95],[5.2,-8.6,.2,1],[1.2,-10.7,.7,.9],[4.0,-9.8,1.0,1]])L(s*x,y,1.9,s*r,k,y<-10);
  for(const [x,y,k]of[[4.75,-9.35,1.32],[3.35,-9.95,1.18],[5.2,-7.95,.95],[2.1,-10.5,1.05],[4.1,-10.9,1.3],[.95,-10.95,.85],[4.05,-8.55,.72],[2.65,-9.3,.62]])arali(s*x,y,2.6+rr(0,.3),k,Math.round(x*7+y*-3),-.15,s*-.15);
  for(const [x,y,r,k]of[[5.2,10.9,2.3,1.1],[4.5,11.3,2.75,1.1],[3.4,11.5,1.9,1],[5.4,9.6,2.9,1],[2.6,11.7,1.6,.9]])L(s*x,y,1.6,s*r,k);for(const [x,y,k]of[[4.8,10.5,1.35],[3.5,11.0,1.05],[5.15,9.05,.9],[2.35,11.4,.8],[4.35,9.4,.62]])arali(s*x,y,2.2,k,Math.round(x*5+y),.2,s*-.2)}
}
const polm=M({color:'#f3dc9c',roughness:.55,envMapIntensity:.4});
const build={
 frame(){if(PO)return poruwa();H=23.16;alpha=false;const wall=add(new T.PlaneGeometry(14,26,1,1),paperMat('#7d9776',[4.2,5.2]),[0,0,-.55]);
  const P=ARCH();const sh=new T.Shape(P.map(p=>new T.Vector2(p[0],p[1])));const pg=new T.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false});add(pg,M({color:'#f0ead6',roughness:.85,bumpMap:grain,bumpScale:.5,envMapIntensity:.25}),[0,0,-.5]);
  swept(P,.21,mat.gold,.05);beads(swept(inner(P,.34),.07,mat.gold2,.0),150,.085,mat.gold,.06);swept(inner(P,.52),.045,mat.gold,-.05);swept(P.map(([x,y])=>[x*1.075,y>0?y+.3:y]),.07,mat.gold,-.1);
  for(const s of[1,-1])for(const [d,n]of[[1.5,34],[2.5,40]]){const c=new T.QuadraticBezierCurve3(new T.Vector3(s*3.2,4.7,.35),new T.Vector3(s*1.7,4.7-d*1.5,.5),new T.Vector3(0,6.7-d*.45,.35));beads(c,n,.085,mat.pearl)}
  add(new T.LatheGeometry([[0,.75],[.1,.55],[.28,.1],[.34,-.18],[.22,-.45],[0,-.55]].map(p=>new T.Vector2(...p)),28),mat.gold,[0,6.0,.4]);add(bead,mat.pearl,[0,5.25,.4],[0,0,0],.15);
  lantern(-4.05,2.5,1.0,.95);lantern(4.05,2.5,1.0,.95);
  sd=99;for(const s of[1,-1]){spray(s*4.6,8.6,.5,s*2.7+(s<0?0:0),3.4,9,1.1);spray(s*3.2,10.4,.5,s*1.15,3.2,9,1);spray(s*5,-4.6,.4,s*.12,3.8,10,1.15);spray(s*3.6,-7.4,.5,s*.25,3.1,9,1.1);spray(s*2.2,-9.2,.6,s*1.0,2.7,8,1);spray(s*4.9,5.9,.4,s*-2.9,2.6,8,.9);spray(s*1.2,-9.7,.5,s*.35,2.2,7,.9);
   rose(s*4.35,9.9,1.1,1.72,0,.25,s*-.25);rose(s*2.35,10.9,.9,1.2,1,.4,s*-.1);rose(s*5.15,7.75,.9,1.12,2,.1,s*-.35);rose(s*1.0,11.35,.8,.8,0,.4,0);rose(s*4.95,6.25,.8,.66,1,0,s*-.3);
   rose(s*4.0,-9.4,1.3,2.0,s>0?1:2,-.25,s*-.2);rose(s*1.55,-10.6,1.1,1.45,0,-.35,0);rose(s*5.1,-6.7,1,1.25,2,-.1,s*-.35);rose(s*2.7,-7.75,1.1,.82,1,-.2,0);rose(s*5.2,-4.7,.8,.74,0,0,s*-.3);rose(s*.35,-9.3,1,.62,2,-.3,0)}},
 ...Object.fromEntries('tblr'.split('').map(k=>['flap'+k,()=>{H=20.2;const hx=5.4,hy=10.1;const V={t:[[-hx,hy],[0,-.55],[hx,hy]],b:[[-hx,-hy],[0,.55],[hx,-hy]],l:[[-hx,hy],[.2,0],[-hx,-hy]],r:[[hx,hy],[-.2,0],[hx,-hy]]}[k];
  const s=new T.Shape(V.map(p=>new T.Vector2(...p)));const c=(PO?{t:'#5a0a1c',b:'#500818',l:'#430613',r:'#430613'}:{t:'#dfe3c6',b:'#d3d8b8',l:'#c2caa6',r:'#c2caa6'})[k];const g=new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false});const m=paperMat(c,[.21,.14]);add(g,m);
  for(let i=0;i<2;i++){const a=V[i],b=V[i+1];const cc=new T.LineCurve3(new T.Vector3(a[0],a[1],.12),new T.Vector3(b[0],b[1],.12));add(new T.TubeGeometry(cc,2,.10,12),mat.gold);const n=k==='t'||k==='b'?(k==='t'?[0,.42]:[0,-.42]):(k==='l'?[-.3,0]:[.3,0]);beads(new T.LineCurve3(new T.Vector3(a[0]+n[0],a[1]+n[1],.12),new T.Vector3(b[0]+n[0],b[1]+n[1],.12)),130,.05,mat.gold)}add(bead,mat.gold,[V[1][0],V[1][1],.12],[0,0,0],.1);
  if(k==='t'||k==='b'){const q=k==='t'?1:-1;for(const x of[1,-1]){sd=5;spray(x*4.4,q*9.3,.25,q>0?x*1.9:x*1.2,2.3,7,.75);spray(x*4.3,q*9.4,.25,q>0?x*1.45:x*1.65,3.1,8,.7);rose(x*4.55,q*9.35,.55,.98,1,q*.2,x*-.2);rose(x*3.0,q*9.65,.4,.62,2,q*.2,0);spiral(x*1.9,q*9.5,-x,-q,.62,1.5);spiral(x*.0,q*9.62,x,-q,.55,1.4);
    for(let i=0;i<4;i++)add(bead,mat.pearl,[x*(2.05-i*.17),q*(8.95-i*.13),.25],[0,0,0],.1-i*.014)}}}])),
 band(){H=1.9;ribbon(40,260,(u,v)=>{const x=(v-.5)*13,near=Math.exp(-((x/1.5)**2));return[x,u*lerp(.72,.55,near),.25+.05*Math.cos(u*9+Math.sin(x*.7))*(.25+near*1.5)+.05*Math.sin(x*1.3+u)]})},
 bow(){H=9.4;const f=+(Q.get('f')||0);bow(f);root.position.y=2.35},
 seal(){H=10.8;const n=160,g=sheet(n,40,(u,v)=>{const a=u*PI,edge=1+.035*Math.sin(a*3+1)+.025*Math.sin(a*7+.5)+.015*Math.sin(a*11);const r=v*4.7*(v>.85?edge:lerp(1,edge,ss(.6,.85,v)));let z=.25;z+=.62*ss(.70,.80,v)*(1-ss(.90,1,v)*1.55);const pr=v*4.7;const pt=Math.cos(a*16);z+=.20*Math.max(0,1-((pr-2.72)/(.42*(.55+.45*Math.abs(pt))))**2);return[Math.cos(a)*r,Math.sin(a)*r,z]});add(g,mat.wax);
  for(let i=0;i<16;i++){const a=i*PI/8;const p=add(leafGeo(.95,.24,.1,3),mat.gold,[Math.cos(a)*2.28,Math.sin(a)*2.28,.42],[0,0,a-PI/2]);const q=(i+.5)*PI/8;add(bead,mat.gold,[Math.cos(q)*3.1,Math.sin(q)*3.1,.45],[0,0,0],.09)}
  add(new T.TorusGeometry(2.12,.05,12,120),mat.gold,[0,0,.42])},
 garland(){H=3.4;sd=31;for(const s of[1,-1]){spray(s*1.1,0,.2,s*-1.45,3.6,10,.85);spray(s*.9,.1,.2,s*-1.2,2.3,7,.75);spray(s*.9,-.1,.2,s*-1.85,2.3,7,.75);rose(s*1.35,0,.5,.78,s>0?1:2,0,s*.2);rose(s*2.45,-.05,.35,.46,0,0,s*.2);for(let i=0;i<7;i++)add(bead,mat.pearl,[s*(3.2+i*.24),.12*Math.sin(i),.45],[0,0,0],.09-i*.006)}rose(0,.05,.8,1.12,0)},
 petal(){H=10.8;if(PO){add(araliGeo(5),mat.petal,[0,0,0],[.3,.3,.3],4.4);return}add(sheet(24,24,(u,v)=>{const k=Math.sin(PI*(.08+.84*v))**.6;return[u*3.3*k,(v-.5)*8.4,1.3*u*u+1.5*Math.sin(v*3)-.5*v*v]},(u,v)=>mixc(lin('#e6c79a'),lin('#fff7ea'),ss(0,.7,v))),mat.petal,[0,0,0],[.2,.35,.3])}
};
async function go(){if(Q.get('sheet')){const c=+Q.get('c'),I=await Promise.all([...Array(c)].map((_,i)=>new Promise(r=>{const m=new Image();m.onload=()=>r(m);m.src='/f/'+Q.get('sheet')+i+'.webp'})));const W0=I[0].width,H0=I[0].height,cv=document.createElement('canvas');cv.width=W0*4;cv.height=H0*Math.ceil(c/4);I.forEach((m,i)=>cv.getContext('2d').drawImage(m,i%4*W0,(i>>2)*H0));window.OUT=cv.toDataURL('image/webp',.84);window.DONE=1;return}build[SC]();px=+(Q.get('w')||1080);w=px;h=Math.round(px*H/W);
 const R=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(w,h);document.body.append(R.domElement);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;R.setClearColor(0,0);
 scene.environment=new T.PMREMGenerator(R).fromScene(envScene(),.02).texture;
 cam=new T.OrthographicCamera(-W/2,W/2,H/2,-H/2,.1,80);cam.position.set(0,0,40);
 const li=new T.DirectionalLight('#fff',1);li.castShadow=true;li.shadow.mapSize.set(2048,2048);const e=Math.hypot(W,H)/2+1;Object.assign(li.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:70});li.shadow.bias=-.0006;li.shadow.normalBias=.03;scene.add(li,li.target);
 const amb=new T.HemisphereLight('#fff6e6','#8a7a5e',.22);amb.position.set(0,1,.6);scene.add(amb);
 const rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType}),mk=()=>new T.WebGLRenderTarget(w,h,{type:T.FloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});let A=mk(),B=mk();
 const tri=new T.PlaneGeometry(2,2),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),vs='varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const acc=new T.ShaderMaterial({uniforms:{a:{value:null},b:{value:null}},vertexShader:vs,fragmentShader:'varying vec2 q;uniform sampler2D a,b;void main(){vec4 s=texture2D(b,q);gl_FragColor=texture2D(a,q)+vec4(min(s.rgb,vec3(6.))*1.,s.a);}',depthTest:false,blending:T.NoBlending});
 const out=new T.ShaderMaterial({uniforms:{a:{value:null},n:{value:1},ex:{value:+(Q.get('ex')||1)}},vertexShader:vs,fragmentShader:`varying vec2 q;uniform sampler2D a;uniform float n,ex;vec3 f(vec3 x){x*=ex;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec4 s=texture2D(a,q)/n;float al=clamp(s.a,0.,1.);vec3 c=al>0.?s.rgb/al:vec3(0);c=f(c*.72);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c*al,al);}`,depthTest:false,blending:T.NoBlending});
 const qs=new T.Scene(),qm=new T.Mesh(tri,acc);qs.add(qm);R.setRenderTarget(A);R.clear();
 const key=new T.Vector3(-.52,.62,.78).normalize();let c=0;const ha=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
 for(let i=0;i<N;i++){const a=ha(i+1,2),b=ha(i+1,3),k=i%5<2;const d=new T.Vector3();if(k){d.copy(key).add(new T.Vector3((a-.5)*.42,(b-.5)*.42,(ha(i+1,5)-.5)*.3)).normalize();li.color.set('#ffedd0');li.intensity=5.4}else{const r=Math.sqrt(a)*.985,p=b*2*PI;d.set(r*Math.cos(p),r*Math.sin(p),Math.sqrt(1-r*r));li.color.set('#f4f1ee');li.intensity=2.7}
  li.position.copy(d.multiplyScalar(35));cam.setViewOffset(w,h,ha(i+1,7)-.5,ha(i+1,11)-.5,w,h);R.setRenderTarget(rt);R.clear();R.render(scene,cam);acc.uniforms.a.value=A.texture;acc.uniforms.b.value=rt.texture;R.setRenderTarget(B);R.render(qs,qc);[A,B]=[B,A];c++;if(i%6===5){R.getContext().finish();await new Promise(r=>setTimeout(r,8))}}
 out.uniforms.a.value=A.texture;out.uniforms.n.value=c;qm.material=out;R.setRenderTarget(null);R.setClearColor(0,0);R.clear();R.render(qs,qc);
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const X=cv.getContext('2d');if(Q.get('sh')){X.shadowColor='rgba(38,42,22,.5)';X.shadowBlur=w*Q.get('sh')*.016;X.shadowOffsetY=w*Q.get('sh')*.007}X.drawImage(R.domElement,0,0);window.OUT=cv.toDataURL('image/webp',+(Q.get('q')||.86));window.DONE=1}
go().catch(e=>{window.DONE='ERR '+e.stack});
