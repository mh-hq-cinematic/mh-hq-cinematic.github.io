/* The land past the floor: a ring of paper mountains, the Big Mountain, a trail and the Rock Wall.
   The Rock Wall's rules live in obstacles.js with the other obstacles. This file builds the place and says where visitors may walk. */
const LAND=(()=>{
const A=-Math.PI/STATIONS.length,R=43,H=11.4,RISE=7.7,DIR=[Math.sin(A),-Math.cos(A)],SIDE=[Math.cos(A),Math.sin(A)],PLAZA=8.5,TRAIL=2.6;
const site={id:'wall',n:'The Rock Wall',a:A,c:'#5b6470',pos:null,back:[17,17],tilt:[.2,.12]};
/* same random numbers every visit, so the valley never changes shape */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
/* the way up: left and right in long, lazy zigzags */
const way=f=>Math.sin(f*Math.PI*2.4)*1.45;
/* keep walkers on the floor, on a trail, or at the place a trail leads to: whichever is closest */
const TRAILS=[{dir:DIR,side:SIDE,end:R-7,mid:R-7,r:PLAZA-1},CLUB.trail,GYM.trail,WALL.trail,STREET.trail,TOWERS.trail,FAIR.trail,POND.trail,COASTER.trail,WILD.trail,GOLF.trail,WASH.trail,WASH.trail2,BOARD.trail].filter(Boolean);
function keep(P,floor){const x=P.x,z=P.z,r=Math.hypot(x,z);if(r<=floor)return;const o=[[x/r*floor,z/r*floor]];
 for(const q of TRAILS){const d=x*q.dir[0]+z*q.dir[1],l=x*q.side[0]+z*q.side[1],cx=q.dir[0]*q.mid,cz=q.dir[1]*q.mid,c=Math.hypot(x-cx,z-cz);if(c<=q.r||d>0&&d<=q.end&&Math.abs(l)<=TRAIL)return;
  const td=Math.min(q.end,Math.max(0,d)),tl=Math.max(-TRAIL,Math.min(TRAIL,l));o.push([q.dir[0]*td+q.side[0]*tl,q.dir[1]*td+q.side[1]*tl],[cx+(x-cx)/c*q.r,cz+(z-cz)/c*q.r])}
 const b=o.sort((a,b)=>Math.hypot(a[0]-x,a[1]-z)-Math.hypot(b[0]-x,b[1]-z))[0];P.x=b[0];P.z=b[1]}
let bell=null,clouds=[];
function build(k){const{S,box,cyl,mesh,lam,signs,redraw,ramp}=k,col=h=>new THREE.Color(h);
 /* one folded-paper mountain: a cone with every fold nudged, painted by height */
 function peak(x,z,r,h,paint,seg,snow){const rows=6,g=new THREE.ConeGeometry(r,h,seg,rows,true).toNonIndexed(),p=g.attributes.position,c=[],memo={};
  for(let i=0;i<p.count;i++){const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*50)||0).join(),t=(p.getY(i)+h/2)/h;if(!memo[key])memo[key]=t>.98?[0,0,0]:t<.02?[(rnd()-.5)*r*.2,0,(rnd()-.5)*r*.2]:[(rnd()-.5)*r*.24*(1.1-t),(rnd()-.5)*h*.09,(rnd()-.5)*r*.24*(1.1-t)];const m=memo[key];p.setXYZ(i,p.getX(i)+m[0],p.getY(i)+m[1],p.getZ(i)+m[2])}
  for(let i=0;i<p.count;i+=3){const t=((p.getY(i)+p.getY(i+1)+p.getY(i+2))/3+h/2)/h,q=t>snow?paint[2]:t>.24?paint[1]:paint[0],b=col(q).multiplyScalar(.93+rnd()*.12);for(let j=0;j<3;j++)c.push(b.r,b.g,b.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true,fog:false}),x,h/2-1,z)}
 const B=A-.13;
 for(let i=0;i<24;i++){const a=i/24*Math.PI*2+rnd()*.12,r=150+rnd()*12;peak(Math.sin(a)*r,-Math.cos(a)*r,30+rnd()*12,30+rnd()*20,[0x9db9e6,0x8ea9da,0xeef3ff],7,.72)}
 for(let i=0;i<19;i++){const a=B+.52+i/18*(Math.PI*2-1.04),r=104+rnd()*14;peak(Math.sin(a)*r,-Math.cos(a)*r,20+rnd()*10,17+rnd()*15,[0x7fae5c,i%3?0x7c8794:0x8c7f72,0xfdfdf8],8,.68)}
 /* the Big Mountain */
 const bx=Math.sin(B)*122,bz=-Math.cos(B)*122,bh=66;peak(bx,bz,50,bh,[0x6d9a50,0x6b7480,0xffffff],13,.6);peak(bx-34,bz+12,26,30,[0x7fae5c,0x7c8794,0xfdfdf8],9,.74);peak(bx+33,bz+10,24,25,[0x7fae5c,0x86796c,0xfdfdf8],9,.8);
 {const f=new THREE.MeshBasicMaterial({color:0x5a4632,fog:false}),r=new THREE.MeshBasicMaterial({color:0xb3131f,fog:false,side:THREE.DoubleSide});mesh(new THREE.CylinderGeometry(.35,.35,9,6),f,bx,bh+2.5,bz);const t=new THREE.BufferGeometry();t.setAttribute('position',new THREE.BufferAttribute(new Float32Array([0,0,0,0,-4.4,0,7.5,-2.2,0]),3));mesh(t,r,bx,bh+7,bz)}
 /* paper clouds */
 [[-46,34,.9],[30,43,1.15],[2,27,.7],[150,38,1],[215,33,.9],[95,36,1.1],[275,40,1]].forEach(([d,y,s])=>{const a=B+d*Math.PI/180,g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0xffffff,fog:false});[[0,0,5],[5,-1,3.8],[-5.2,-1,3.6],[9,-2,2.4]].forEach(([x,yy,r])=>{const c=mesh(new THREE.CircleGeometry(r,20),m,x,yy,0,g);c.scale.y=.72});g.position.set(Math.sin(a)*92,y,-Math.cos(a)*92);g.rotation.y=-a;g.scale.setScalar(s);S.add(g);clouds.push({g,a,y})});
 /* forest: one shape, many copies, so it stays light on a tablet */
 {const spots=[];while(spots.length<110){const a=rnd()*Math.PI*2,r=36+rnd()*46,x=Math.sin(a)*r,z=-Math.cos(a)*r,d=x*DIR[0]+z*DIR[1],l=Math.abs(x*SIDE[0]+z*SIDE[1]);if(d>0&&l<(d>30&&d<52?12:5)||d>0&&d>52&&l<13||!CLUB.clear(x,z)||!GYM.clear(x,z)||!WALL.clear(x,z)||!STREET.clear(x,z)||!TOWERS.clear(x,z)||!FAIR.clear(x,z)||!POND.clear(x,z)||!COASTER.clear(x,z)||!WILD.clear(x,z)||!BOARD.clear(x,z)||!GOLF.clear(x,z)||!WASH.clear(x,z))continue;spots.push([x,z,.8+rnd()*.9])}
  const q=new THREE.Object3D(),add=(geo,c,y)=>{const m=new THREE.InstancedMesh(geo,lam(c),spots.length);spots.forEach(([x,z,s],i)=>{q.position.set(x,y*s,z);q.scale.setScalar(s);q.rotation.y=i;q.updateMatrix();m.setMatrixAt(i,q.matrix)});m.frustumCulled=false;S.add(m)};add(new THREE.CylinderGeometry(.26,.32,1.6,6),0x7a4f2c,.8);add(new THREE.ConeGeometry(1.9,2.8,7),0x3a9561,2.7);add(new THREE.ConeGeometry(1.4,2.4,7),0x2e7d4f,4.3)}
 /* the trail */
 const len=R-34,tr=mesh(new THREE.PlaneGeometry(4.4,len+8),lam(0xd9b98a),DIR[0]*(28+len/2),.004,DIR[1]*(28+len/2));tr.rotation.set(-Math.PI/2,0,-A);
 for(let d=32.4;d<R-10;d+=2.6)[-1,1].forEach(q=>{const s=.34+rnd()*.3,m=mesh(new THREE.DodecahedronGeometry(s,0),lam(0x9aa0a8),DIR[0]*d+SIDE[0]*q*2.7,s*.5,DIR[1]*d+SIDE[1]*q*2.7);m.rotation.set(d,d*2,0)});
 const board=(p,w,h,W,HH,x,y,z,paint)=>{const c=document.createElement('canvas');c.width=W;c.height=HH;const g=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.anisotropy=8;const d=()=>{g.textAlign='center';g.textBaseline='middle';paint(g,W,HH);t.needsUpdate=true};d();redraw.push(d);const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}),x,y,z,p);const b=box(p,w+.12,h+.12,.1,0x1d1d1d,x,y,z-.07);signs.push(m,b);return m};
 const F='Bangers,Impact,sans-serif';
 {const g=new THREE.Group();g.position.set(DIR[0]*30.2+SIDE[0]*-3.4,0,DIR[1]*30.2+SIDE[1]*-3.4);g.rotation.y=-A;S.add(g);cyl(g,.09,2.5,0x5d3a1a,0,1.25,-.1);const m=board(g,3,1,480,160,0,2.6,.05,(k,W,h)=>{k.fillStyle='#8a5a2b';k.fillRect(0,0,W,h);k.fillStyle='#ffd23f';k.font='84px '+F;k.fillText('ROCK WALL',W/2,62);k.fillStyle='#fff';k.font='700 32px system-ui,sans-serif';k.fillText('Follow the trail',W/2,126)});m.userData.climb='wall';k.taps.push(m)}
 /* the Rock Wall */
 const g=new THREE.Group();g.position.set(DIR[0]*R,0,DIR[1]*R);g.rotation.y=-A;S.add(g);site.pos=g.position;
 const pad=cyl(g,PLAZA+1,.1,0xc9a878,0,.03,4.5);pad.scale.z=.82;ramp(g,0,11.8,4.4,.085,1.5,0xc9a878);const from=g.children.length;
 {const w=8,geo=new THREE.PlaneGeometry(w,H,7,10).toNonIndexed(),p=geo.attributes.position,memo={},c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),kk=x.toFixed(2)+y.toFixed(2);if(memo[kk]===undefined)memo[kk]=[(rnd()-.5)*.5*(Math.abs(x)>3.9?2:1),(rnd()-.5)*.4,(rnd()-.5)*.55];const m=memo[kk];p.setXYZ(i,x*(1.12-(y+H/2)/H*.3)+m[0],y+(y<-H/2+.1?0:m[1]),m[2]-(y+H/2)/H*.5)}
  for(let i=0;i<p.count;i+=3){const b=col([0x7d8792,0x8a939d,0x737c88,0x929086][rnd()*4|0]);for(let j=0;j<3;j++)c.push(b.r,b.g,b.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(c,3));geo.computeVertexNormals();mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}),0,H/2,-1.5,g)}
 {const b=mesh(new THREE.CylinderGeometry(3.1,4.6,H,8),new THREE.MeshLambertMaterial({color:0x6b7480,flatShading:true}),0,H/2-.1,-4,g);b.scale.z=.55}
 const HC=[0xe63946,0xffc51f,0x2b8fd6,0x34a853,0xff7fb0];
 for(let i=0;i<=11;i++){const f=i/11,s=i%2?1:-1,m=mesh(new THREE.DodecahedronGeometry(.25,0),lam(HC[i%5]),way(f)+s*.72,f*RISE+2.5,-1.22-f*.42,g);m.scale.z=.7;m.rotation.z=i}
 for(let i=0;i<16;i++){const y=.7+rnd()*(H-2.2),x=(rnd()-.5)*6.4;const m=mesh(new THREE.DodecahedronGeometry(.15+rnd()*.12,0),lam(HC[i%5]),x,y,-1.28-y/H*.45,g);m.rotation.z=i*2}
 box(g,.2,1.7,.2,0x5d3a1a,2.5,H+.5,-1.9);const arm=box(g,1.7,.18,.18,0x5d3a1a,2.05,H+1.25,-1.6);arm.rotation.y=-.35;bell=mesh(new THREE.ConeGeometry(.42,.6,16),lam(0xffc51f),1.6,H+.8,-1.35,g);
 cyl(g,3.4,.22,0x1d4fa8,0,.16,0).scale.z=.5;
 [[-5.6,-.6,1.5],[-6.9,1.1,1],[6.2,-1.4,1.7],[7.4,.7,.9],[5.2,-3.4,2.2],[-5.6,-3.6,2.4]].forEach(([x,z,s])=>{const m=mesh(new THREE.DodecahedronGeometry(s,0),new THREE.MeshLambertMaterial({color:0x8b929c,flatShading:true}),x,s*.55,z,g);m.rotation.set(x,z,s)});
 const t=board(g,5.2,1.3,832,208,-1.75,H+1.15,-1.7,(k,W,h)=>{k.fillStyle='#1d1d1d';k.fillRect(0,0,W,h);k.fillStyle='#b3131f';k.fillRect(10,10,W-20,h-20);k.fillStyle='#ffd23f';k.font='130px '+F;k.fillText('THE ROCK WALL',W/2,h/2+4)});
 CLIMB.fit('wall',g,{from,box,cyl,mesh,taps:k.taps,redraw});return site}
function tick(t,calm){if(!calm)clouds.forEach((c,i)=>c.g.position.y=c.y+Math.sin(t/4000+i*1.7)*.8)}
return{site,build,keep,tick,way,RISE,get bell(){return bell}}})();
