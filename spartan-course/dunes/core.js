/* Hero Dunes, part 1: the desert, the driving and the missions. No drawing in here, so a robot can test it. */
(function(root){
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const N=720,HALF=6.5,GN=201,CELL=2.6,SPAN=(GN-1)*CELL,G=17;
/* pts: loop of road. jump/pad/mud: [how far round 0-1, side offset]. */
const WORLDS=[
{id:'paper',n:'Paper Dunes',d:'Wide, sunny and friendly',seed:3,amp:4.2,pts:[[0,150],[70,150],[135,115],[150,40],[95,5],[95,-55],[150,-100],[110,-155],[30,-150],[-10,-95],[-60,-60],[-70,-125],[-130,-140],[-165,-70],[-130,0],[-150,70],[-110,135],[-50,150]],
 jump:[[.075,0],[.30,-2.6],[.55,2.4],[.80,0]],pad:[[.17,0],[.43,2],[.68,-2],[.93,0]],mud:[[.24,3.4],[.62,-3.4]],box:[.12,.37,.60,.86]},
{id:'sunset',n:'Sunset Canyon',d:'Big hills and big jumps',seed:11,amp:6.4,pts:[[0,165],[80,160],[150,120],[165,45],[110,20],[45,50],[10,10],[55,-35],[130,-45],[165,-110],[105,-165],[25,-145],[-15,-85],[-75,-75],[-90,-140],[-155,-130],[-170,-55],[-110,-15],[-60,40],[-110,75],[-160,110],[-110,165]],
 jump:[[.06,0],[.20,2.4],[.41,0],[.57,-2.4],[.74,0],[.93,2]],pad:[[.03,0],[.28,-2],[.50,2],[.70,0],[.88,0]],mud:[[.34,3.2],[.65,-3.2],[.82,3.4]],box:[.10,.31,.53,.78]},
{id:'midnight',n:'Midnight Mesa',d:'Stars, lanterns and tight turns',seed:29,amp:5,pts:[[0,160],[65,170],[90,115],[145,120],[170,60],[120,20],[165,-30],[150,-100],[90,-90],[60,-150],[-5,-165],[-30,-105],[20,-55],[-25,-10],[-85,-45],[-95,-120],[-160,-110],[-165,-30],[-115,15],[-165,65],[-135,135],[-65,120]],
 jump:[[.09,0],[.25,0],[.47,2.2],[.66,-2.2],[.86,0]],pad:[[.04,2],[.21,0],[.40,0],[.60,2],[.79,-2]],mud:[[.14,-3.3],[.35,3.3],[.54,-3.3],[.73,3.3]],box:[.07,.29,.51,.76]}];
const cache={};
function makeWorld(k){if(cache[k])return cache[k];const d=WORLDS[k],n=d.pts.length,raw=[],w={k,d,L:0,X:new Float32Array(N),Z:new Float32Array(N),TX:new Float32Array(N),TZ:new Float32Array(N),Y:new Float32Array(N)};
const cr=(a,b,c,e,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-e)*t*t+(3*b-a-3*c+e)*t*t*t);
for(let i=0;i<n;i++){const p=[-1,0,1,2].map(j=>d.pts[(i+j+n)%n]);for(let s=0;s<60;s++){const t=s/60;raw.push([cr(p[0][0],p[1][0],p[2][0],p[3][0],t),cr(p[0][1],p[1][1],p[2][1],p[3][1],t)])}}
const cum=[0];for(let i=1;i<=raw.length;i++){const a=raw[i-1],b=raw[i%raw.length];cum.push(cum[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}w.L=cum[raw.length];
for(let i=0,j=0;i<N;i++){const s=i/N*w.L;while(cum[j+1]<s)j++;const t=(s-cum[j])/(cum[j+1]-cum[j]),a=raw[j],b=raw[(j+1)%raw.length];w.X[i]=lerp(a[0],b[0],t);w.Z[i]=lerp(a[1],b[1],t)}
for(let i=0;i<N;i++){const a=(i+N-2)%N,b=(i+2)%N,dx=w.X[b]-w.X[a],dz=w.Z[b]-w.Z[a],l=Math.hypot(dx,dz);w.TX[i]=dx/l;w.TZ[i]=dz/l}
const r=rng(d.seed),p=Array.from({length:8},()=>r()*6.28),A=d.amp,hb=(x,z)=>A*(Math.sin(x*.023+p[0])*Math.cos(z*.019+p[1])+.55*Math.sin(x*.041+z*.03+p[2])+.3*Math.sin(z*.07-x*.02+p[3])+.12*Math.sin(x*.13+p[4])*Math.sin(z*.12+p[5]));
let y=Array.from({length:N},(_,i)=>hb(w.X[i],w.Z[i]));for(let k=0;k<3;k++){const q=[];for(let i=0;i<N;i++){let s=0;for(let j=-9;j<=9;j++)s+=y[(i+j+N)%N];q.push(s/19)}y=q}w.Y.set(y);
w.H=new Float32Array(GN*GN);w.NI=new Int16Array(GN*GN);w.D=new Float32Array(GN*GN);
for(let gz=0;gz<GN;gz++)for(let gx=0;gx<GN;gx++){const x=gx*CELL-SPAN/2,z=gz*CELL-SPAN/2;let b=1e9,bi=0;for(let i=0;i<N;i+=6){const q=(w.X[i]-x)**2+(w.Z[i]-z)**2;if(q<b){b=q;bi=i}}for(let j=-6;j<=6;j++){const i=(bi+j+N)%N,q=(w.X[i]-x)**2+(w.Z[i]-z)**2;if(q<b){b=q;bi=i}}
const D=Math.sqrt(b),R=Math.hypot(x,z),o=gz*GN+gx;w.NI[o]=bi;w.D[o]=D;w.H[o]=lerp(w.Y[bi],hb(x,z),sst(HALF+3,HALF+20,D))+.7*Math.exp(-(((D-HALF-4)/2.2)**2))+(R>205?((R-205)/16)**2*2:0)}
w.terr=(x,z)=>{const fx=clamp((x+SPAN/2)/CELL,0,GN-1.001),fz=clamp((z+SPAN/2)/CELL,0,GN-1.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,o=j*GN+i,H=w.H;return u+v<1?H[o]+(H[o+1]-H[o])*u+(H[o+GN]-H[o])*v:H[o+GN+1]+(H[o+GN]-H[o+GN+1])*(1-u)+(H[o+1]-H[o+GN+1])*(1-v)};
w.near=(x,z)=>{const i=clamp(Math.round((x+SPAN/2)/CELL),0,GN-1),j=clamp(Math.round((z+SPAN/2)/CELL),0,GN-1);let bi=w.NI[j*GN+i],b=1e9,c=bi;for(let k=-5;k<=5;k++){const q=(bi+k+N)%N,e=(w.X[q]-x)**2+(w.Z[q]-z)**2;if(e<b){b=e;c=q}}const off=-(x-w.X[c])*w.TZ[c]+(z-w.Z[c])*w.TX[c];return{i:c,off,d:Math.sqrt(b)}};
w.at=(s,off)=>{let f=((s/w.L)%1+1)%1*N;const i=Math.floor(f)%N,j=(i+1)%N,t=f-Math.floor(f),tx=lerp(w.TX[i],w.TX[j],t),tz=lerp(w.TZ[i],w.TZ[j],t);return{x:lerp(w.X[i],w.X[j],t)-tz*(off||0),z:lerp(w.Z[i],w.Z[j],t)+tx*(off||0),a:Math.atan2(tx,tz),i}};
const spot=(q,o)=>{const e=w.at(q[0]*w.L,q[1]);return Object.assign({x:e.x,z:e.z,a:e.a,s:q[0]*w.L,off:q[1]},o)};
w.ramps=d.jump.map(q=>spot(q,{len:9,h:2.1,w:7}));w.ramps.forEach(q=>q.y=w.terr(q.x,q.z));w.pads=d.pad.map(q=>spot(q,{r:3}));w.muds=d.mud.map(q=>spot(q,{len:13,w:5.4}));
const loc=(q,x,z)=>{const s=Math.sin(q.a),c=Math.cos(q.a),dx=x-q.x,dz=z-q.z;return[dx*s+dz*c,-dx*c+dz*s]};w.loc=loc;
w.ground=(x,z)=>{let g=w.terr(x,z);for(const q of w.ramps){if(Math.abs(x-q.x)>14||Math.abs(z-q.z)>14)continue;const[u,v]=loc(q,x,z);if(u>0&&u<q.len&&Math.abs(v)<q.w/2)g=Math.max(g,g+q.h*u/q.len)}return g};
w.inMud=(x,z)=>w.muds.some(q=>{const[u,v]=loc(q,x,z);return Math.abs(u)<q.len/2&&Math.abs(v)<q.w/2});
w.curve=i=>{const a=(i+6)%N,b=(i+N-6)%N;return Math.abs(w.TX[b]*w.TZ[a]-w.TZ[b]*w.TX[a])/(12*w.L/N)};
return cache[k]=w}
const CLASS=[{n:'Chill',v:32,ai:.92,mean:0},{n:'Hero',v:43,ai:.94,mean:1},{n:'Rocket',v:54,ai:.87,mean:1.5}];
function newCar(w,s,off){const e=w.at(s,off);return{x:e.x,z:e.z,a:e.a,y:w.ground(e.x,e.z),vx:0,vz:0,vy:0,air:false,airT:0,st:0,turbo:0,slow:0,shield:0,giant:0,magnet:0,nitro:.34,drift:0,item:null,prog:s,li:e.i,pitch:0,roll:0,spd:0,off,far:0,imp:0,gy:0}}
function fall(w,c,dt,slopeV,ev){const g=w.ground(c.x,c.z);if(!c.air){const d=c.y-g;if(d>.16+Math.abs(c.spd)*.006){c.air=true;c.airT=0;c.vy=clamp(c.gv,-3,11)}else{c.y=g;c.gv=lerp(c.gv||0,slopeV,Math.min(1,dt*22))}}
if(c.air){c.vy-=G*dt;c.y+=c.vy*dt;c.airT+=dt;if(c.y<=g){c.y=g;c.air=false;c.imp=-c.vy+slopeV;ev&&ev('land',{t:c.airT,imp:c.imp});c.gv=slopeV}}}
function drive(w,c,inp,dt,cl,assist,ev){const s0=Math.sin(c.a),c0=Math.cos(c.a);let vf=c.vx*s0+c.vz*c0,vl=-c.vx*c0+c.vz*s0;const q=w.near(c.x,c.z);c.off=q.off;c.dist=q.d;const road=q.d<HALF+1,mud=!c.air&&w.inMud(c.x,c.z);c.road=road;c.mud=mud;
let steer=clamp(inp.steer||0,-1,1);let ease=0;if(assist&&q.d<HALF+(inp.steer?18:45)&&!inp.brake){const e=w.at(q.i/N*w.L+7+Math.abs(vf)*.5,clamp(q.off,-HALF,HALF)*.55);let da=Math.atan2(e.x-c.x,e.z-c.z)-c.a;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;const aw=inp.steer?assist:Math.max(assist,assist>.3?1:0);if(Math.abs(da)<(inp.steer?1.4:3.2)){steer=clamp(steer+clamp(-da*2.6,-1,1)*(1-Math.abs(steer)*.65)*aw,-1,1);ease=Math.min(.5,Math.max(0,Math.abs(da)-.12)*1.3)*aw}}
c.st+=(steer-c.st)*Math.min(1,dt*9);const S=c.st;
let vmax=cl.v*(c.giant>0?1.12:1)*(road||c.giant>0?1:.72)*(mud&&!(c.turbo>0)&&!(c.giant>0)?.5:1)*(1-.14*Math.abs(S))*(1-ease*(c.dist>HALF?1:.7));if(c.turbo>0)vmax=cl.v*(road?1.42:1.15);if(c.slow>0)vmax=Math.min(vmax,cl.v*.42);
if(!c.air){if(inp.brake)vf=vf>0?Math.max(0,vf-30*dt):Math.max(-9,vf-14*dt);else if(inp.gas){if(vf<vmax)vf=Math.min(vmax,vf+((c.turbo>0?52:24)*(1-Math.max(0,vf)/vmax)+(c.turbo>0?9:2.5))*dt);else vf-=(vf-vmax)*2*dt}else vf*=Math.exp(-.9*dt);
const h=1.2,sl=(w.ground(c.x+s0*h,c.z+c0*h)-w.ground(c.x-s0*h,c.z-c0*h))/(2*h);vf-=clamp(sl,-.5,.5)*6*dt}
const hard=Math.abs(inp.steer||0)>.8&&vf>cl.v*.6&&!c.air;if(hard)c.drift=Math.min(2,c.drift+dt);else if(c.drift>0){if(c.drift>.8&&vf>8){c.turbo=Math.max(c.turbo,.35+c.drift*.3);ev&&ev('drift')}c.drift=0}
const rate=S*(2.4-.75*Math.min(1,Math.abs(vf)/60))*Math.min(1,Math.abs(vf)/7)*(vf<0?-1:1)*(c.drift>.25?1.18:1)*(c.air?.35:1);c.a-=rate*dt;
vl*=Math.exp(-(c.air?.3:c.drift>.25?2.5:road?5.5:3.6)*dt);const s1=Math.sin(c.a),c1=Math.cos(c.a);const wx=s0*vf-c0*vl,wz=c0*vf+s0*vl;let nf=wx*s1+wz*c1,nl=-wx*c1+wz*s1;if(!c.air){const k=Math.min(1,dt*(c.drift>.25?1.2:3));nf+=(Math.sign(vf||1)*Math.hypot(wx,wz)-nf)*k*.6}c.vx=s1*nf-c1*nl;c.vz=c1*nf+s1*nl;c.sl=nl;
const ox=c.x,oz=c.z,oy=w.ground(ox,oz);c.x+=c.vx*dt;c.z+=c.vz*dt;const R=Math.hypot(c.x,c.z);if(R>236){c.x*=236/R;c.z*=236/R;const o=(c.vx*c.x+c.vz*c.z)/236;if(o>0){c.vx-=1.3*o*c.x/236;c.vz-=1.3*o*c.z/236}}
c.spd=nf;const ny=w.ground(c.x,c.z);let sv=(ny-oy)/dt;if(sv<-14)sv=c.gv||0;fall(w,c,dt,sv,ev);
c.turbo=Math.max(0,c.turbo-dt);c.slow=Math.max(0,c.slow-dt);c.shield=Math.max(0,c.shield-dt);c.giant=Math.max(0,c.giant-dt);c.magnet=Math.max(0,c.magnet-dt);
if(!c.air)for(const p of w.pads)if(Math.hypot(c.x-p.x,c.z-p.z)<p.r){if(c.turbo<.8)ev&&ev('pad');c.turbo=Math.max(c.turbo,1.1)}
track(w,c);tilt(w,c,dt)}
function track(w,c){const q=w.near(c.x,c.z);let di=q.i-c.li;if(di>N/2)di-=N;if(di<-N/2)di+=N;if(di>-34&&di<110&&q.d<45){c.prog+=di/N*w.L;c.li=q.i;c.far=0}else c.far++}
function tilt(w,c,dt){const s=Math.sin(c.a),k=Math.cos(c.a),h=1.3;let p=0,r=0;if(!c.air){p=Math.atan2(w.ground(c.x+s*h,c.z+k*h)-w.ground(c.x-s*h,c.z-k*h),2*h);r=Math.atan2(w.terr(c.x-k*h,c.z+s*h)-w.terr(c.x+k*h,c.z-s*h),2*h)}else p=clamp(c.vy*.03,-.35,.3);const f=Math.min(1,dt*(c.air?3:11));c.pitch+=(p-c.pitch)*f;c.roll+=(r-c.roll)*f}
/* ---------- missions ---------- */
const ALL=['foxy','eric','wendy','marigold','dot'];
const MISSIONS=[
{n:'Special Delivery',who:'foxy',w:0,k:'seq',t:88,brief:'Foxy has three letters. Pick each one up, then drive it to the glowing mailbox.',win:'Every letter made it. That took courage.',mk:w=>{const o=[];[[.10,14],[.24,-20],[.40,16],[.56,-18],[.70,15],[.86,-16]].forEach((q,i)=>o.push(T(w,q,i%2?'mail':'letter',i%2?'Drop it in the mailbox!':'Pick up letter '+(i/2+1)+' of 3')));return o}},
{n:'Mice on the Loose',who:'mice',w:0,k:'any',t:82,brief:'Ten scorecard mice are lost in the dunes. Drive close to scoop them up!',win:'All ten mice are safe. They gave you a 10. Tiny, but a 10.',mk:w=>[[.05,-10],[.14,13],[.22,-3],[.33,12],[.42,-14],[.52,3],[.62,14],[.71,-12],[.82,4],[.93,11]].map(q=>T(w,q,'mouse','Find the mice'))},
{n:'Beat the Bull',who:'eric',w:1,k:'duel',laps:2,brief:'Two laps, just you and Eric. He says he is not even trying.',win:'You beat the Bull! One hoof tap. That is respect.'},
{n:'Smash the Doubts',who:'dot',w:2,k:'any',t:98,brief:'Those gray clouds are Doubts. They say mean stuff. Drive right through all twelve!',win:'Twelve Doubts, gone. They were only paper.',mk:w=>[.05,.12,.20,.28,.37,.45,.53,.61,.70,.78,.87,.95].map((q,i)=>T(w,[q,i%3==0?0:i%3==1?4:-4],'doubt','Drive through the Doubts',DOUBT[i]))},
{n:'Water for Wendy',who:'wendy',w:1,k:'haul',laps:1,brief:'Wendy has thirsty flowers. Carry the water one lap. Big jumps and hard slides spill it!',win:'The flowers are saved. Consistency beats intensity.'},
{n:'Big Air',who:'madden',w:1,k:'air',goal:9,t:120,brief:'Coach wants hang time. Hit the ramps and spend 9 seconds in the air.',win:'That is what I am talking about! You were basically a kite.'},
{n:'Outrun the Storm',who:'gring',w:2,k:'storm',laps:2,brief:'A sandstorm is right behind you. Two laps. Move, move, move!',win:'Mission accomplished. Not one grain in your cape.'},
{n:'Bring Everybody Home',who:'marigold',w:0,k:'home',t:84,brief:'It is getting late. Pick up all four friends, then drive to the campfire.',win:'Everybody made it to the fire. Nobody gets left behind.',mk:w=>{const o=[['foxy',.18,-19],['wendy',.38,18],['dot',.60,-18],['marigold',.80,17]].map(q=>T(w,[q[1],q[2]],'friend','Pick up your friends',q[0]));o.push(T(w,[.985,-17],'fire','Head for the campfire!'));return o}}];
const DOUBT=[['TOO SLOW','RIGHT ON TIME'],["CAN'T",'WATCH ME'],['QUIT','KEEP PUSHING'],['NOT YOU','YES, ME'],['TOO LATE','JUST STARTING'],['TOO HARD','ONE STEP'],['GIVE UP','GET UP'],['WEIRD','ORIGINAL'],['ALONE','GOT A CREW'],['BROKEN','STILL BUILDING'],['NOBODY CARES','I CARE'],['NOT ENOUGH','THAT COUNTS!']];
function T(w,q,k,say,x){const e=w.at(q[0]*w.L,q[1]);return{x:e.x,z:e.z,y:w.ground(e.x,e.z),k,say,d:x,r:k=='doubt'?5:k=='mouse'?9.5:8.5,on:true,a:e.a,s:q[0]*w.L}}
/* ---------- one game ---------- */
function Game(o,ev){const mi=o.mode=='mission'?MISSIONS[o.m]:null,w=makeWorld(mi?mi.w:o.w||0),c0=CLASS[o.c==null?1:o.c],cl=Object.assign({},c0,{v:c0.v*(mi&&(mi.mk||mi.k=='haul')?.88:1)}),r=rng(o.seed||(Math.random()*1e9|0)),g={o,w,cl,mi,t:0,cd:o.mode=='cruise'?0:3.6,state:o.mode=='cruise'?'go':'count',me:null,rv:[],box:[],coin:[],trap:[],plane:[],tg:[],laps:mi?mi.laps||0:o.mode=='race'?o.laps||3:0,rank:1,water:100,air:0,left:mi&&mi.t?mi.t*(o.c==0?1.3:o.c==2?.88:1):0,storm:null,got:0,coins:0,warn:0,mean:7,best:0};
ev=ev||(()=>{});const race=o.mode=='race'||mi&&mi.k=='duel';
const who=race?(mi?['eric']:o.rivals||ALL):[];const grid=who.length;
g.me=newCar(w,race?-10-grid*3.2:-10,race?(grid%2?2.6:-2.6):0);g.me.prog=race?-10-grid*3.2:-10;
g.rank=grid+1;who.forEach((n,i)=>{const c=newCar(w,-10-i*3.2,i%2?-2.6:2.6);c.prog=-10-i*3.2;c.n=n;c.k=n=='dot'?.93:mi?1.0:1.01-i*.012;c.lane=c.off;c.lt=0;c.v=0;g.rv.push(c)});
w.d.box.forEach(q=>[-3.6,0,3.6].forEach(f=>{const e=w.at(q*w.L,f);g.box.push({x:e.x,z:e.z,y:w.ground(e.x,e.z),t:0})}));if(mi&&(mi.k=='haul'||mi.k=='air'))g.box=[];g.box.forEach(b=>b.y0=b.y);
const rc=rng(77);for(let k=0;k<9;k++){const s=(k+.35)/9,f=(rc()-.5)*7;for(let j=0;j<5;j++){const e=w.at(s*w.L+j*5,f+Math.sin(j*.8)*1.5);g.coin.push({x:e.x,z:e.z,y:w.ground(e.x,e.z),t:0})}}
if(mi&&mi.mk)g.tg=mi.mk(w);if(mi&&mi.k=='storm')g.storm={s:-105-(o.c||0)*30};
g.next=()=>{if(!g.tg.length)return null;if(mi.k=='seq')return g.tg.find(q=>q.on)||null;if(mi.k=='home'){const f=g.tg.filter(q=>q.on&&q.k=='friend');if(!f.length)return g.tg[g.tg.length-1];return f.reduce((a,b)=>dst(a)<dst(b)?a:b)}const f=g.tg.filter(q=>q.on);return f.length?f.reduce((a,b)=>dst(a)<dst(b)?a:b):null};
const dst=q=>Math.hypot(q.x-g.me.x,q.z-g.me.z);
const end=(ok,why)=>{if(g.state=='done')return;g.state='done';g.ok=ok;g.why=why||'';let st=ok?1:0;if(ok){if(mi){const f=mi.t?g.left/(mi.t*(o.c==0?1.3:o.c==2?.88:1)):0;if(mi.t)st=f>.3?3:f>.13?2:1;else if(mi.k=='haul')st=g.water>=80?3:g.water>=50?2:1;else if(mi.k=='storm')st=g.gap>90?3:g.gap>45?2:1;else if(mi.k=='duel'){const d=g.me.prog-g.rv[0].prog;st=d>60?3:d>18?2:1}}else st=g.rank==1?3:g.rank==2?2:g.rank==3?1:0}g.stars=st;ev('end',{ok,st})};
g.reset=()=>{const c=g.me,s=c.li/N*w.L,e=w.at(s,0);c.x=e.x;c.z=e.z;c.a=e.a;c.y=w.ground(e.x,e.z);c.vx=c.vz=c.vy=0;c.air=false;c.far=0;c.slow=0;c.drift=0};
g.boost=()=>{const c=g.me;if(g.state!='go'||c.nitro<.32||c.turbo>1.4)return false;c.nitro-=.33;c.turbo=Math.max(c.turbo,0)+1.7;c.slow=0;ev('boost');return true};
g.use=()=>{const c=g.me,k=c.item;if(!k||g.state!='go')return false;c.item=null;if(k=='cape'){c.turbo=2.6;c.slow=0}else if(k=='shield')c.shield=9;else if(k=='giant'){c.giant=7;c.slow=0}else if(k=='magnet')c.magnet=9;else if(k=='note'){g.trap.push({x:c.x-Math.sin(c.a)*4,z:c.z-Math.cos(c.a)*4,by:'me',t:45})}else if(k=='plane'){const a=g.rv.filter(q=>q.prog>c.prog).sort((p,q)=>p.prog-q.prog)[0]||g.rv.slice().sort((p,q)=>q.prog-p.prog)[0];if(a)g.plane.push({x:c.x,y:c.y+1.6,z:c.z,to:a,t:0,by:'me'})}ev('use',k);return true};
const zap=c=>{if(c.giant>0){ev('block',c);return}if(c.shield>0){c.shield=0;ev('block',c);return}if(c.turbo>.2&&c===g.me){ev('dodge');return}c.slow=1.5;if(c===g.me){c.vx*=.6;c.vz*=.6}ev('hit',c)};
g.step=(dt,inp)=>{const c=g.me;if(g.state=='count'){const b=Math.ceil(g.cd);g.cd-=dt;const a=Math.ceil(g.cd);if(a!=b&&a<=3)ev('count',a);if(g.cd<=0){g.state='go';ev('go')}else{tilt(w,c,dt);return}}
const live=g.state=='go';if(live)g.t+=dt;const as=(o.assist==null?.75:o.assist)*(mi&&mi.mk&&mi.k!='any'?.35:mi&&mi.k=='any'?.5:o.mode=='cruise'?.3:1);
let cd=cl;if(mi&&mi.mk&&live){const q=g.next();if(q){const x=(q.px||q.x)-c.x,z=(q.pz||q.z)-c.z,D=Math.hypot(x,z);let a=Math.atan2(x,z)-c.a;while(a>Math.PI)a-=6.2832;while(a<-Math.PI)a+=6.2832;if(D<38&&Math.abs(a)>.45)cd=Object.assign({},cl,{v:cl.v*(Math.abs(a)>1?.42:.62)})}}
drive(w,c,live?inp:{gas:false,brake:false,steer:0},dt,cd,live?as:1,(k,d)=>{if(k=='land'){if(d.t>.3){if(live){g.air+=d.t;c.nitro=Math.min(1,c.nitro+d.t*.12)}ev('land',d)}if(live&&mi&&mi.k=='haul'&&d.imp>7)g.water-=(d.imp-7)*1.3}else ev(k,d)});
if(live&&mi&&mi.k=='haul'){if(Math.abs(c.sl)>cl.v*.3)g.water-=8*dt;if(!c.road)g.water-=2.5*dt;if(g.water<=0){g.water=0;end(false,'The bucket is empty. Take the smooth side of the road next time.')}}
if(live&&c.far>150&&!c.air){if(g.laps||mi&&(mi.k=='duel'||mi.k=='storm')){g.reset();ev('lost')}else{c.li=w.near(c.x,c.z).i;c.far=0}}
/* rivals */
for(const q of g.rv){const fin=g.laps&&q.prog>=g.laps*w.L+30,i=((q.prog/w.L*N|0)%N+N)%N;let cv=0;for(let k=4;k<=20;k+=4)cv=Math.max(cv,w.curve((i+k)%N));const gap=c.prog-q.prog;let v=cl.v*cl.ai*q.k*(1-Math.min(.2,cv*5))*clamp(1+gap*.0011,.87,1.13);if(q.slow>0)v*=.42;if(q.turbo>0)v*=1.35;if(fin)v*=.5;q.slow=Math.max(0,q.slow-dt);q.turbo=Math.max(0,q.turbo-dt);
q.v+=clamp(v-q.v,-34*dt,17*dt);q.lt-=dt;if(q.lt<=0){q.lt=1.5+r()*2.5;q.want=(r()-.5)*8.6}
for(const p of g.rv.concat([c]))if(p!==q){const ds=p.prog-q.prog,po=p===c?c.off:q===p?0:p.lane;if(ds>-3&&ds<7&&Math.abs(po-q.lane)<2.3)q.want=clamp(po+(q.lane>=po?3.4:-3.4),-5,5)}
q.lane+=clamp(q.want-q.lane,-2.6*dt,2.6*dt);const os=q.prog;q.prog+=q.v*dt;const e=w.at(q.prog,q.lane),oy=w.ground(q.x,q.z);q.x=e.x;q.z=e.z;let da=e.a-q.a;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;q.a+=da*Math.min(1,dt*10);q.st=clamp(-da*3,-1,1);q.spd=q.v;let sv=(w.ground(q.x,q.z)-oy)/dt;if(sv<-14)sv=q.gv||0;fall(w,q,dt,sv);tilt(w,q,dt);
if(!q.air)for(const p of w.pads)if(Math.hypot(q.x-p.x,q.z-p.z)<p.r)q.turbo=.8;
const dx=c.x-q.x,dz=c.z-q.z,D=Math.hypot(dx,dz);if(c.giant>0&&D<4.4&&live){if(!(q.slow>0)){q.slow=1.8;q.lane=clamp(q.lane+(q.lane>=c.off?2.5:-2.5),-5.6,5.6);ev('hit',q)}}else if(D<2.5&&Math.abs(c.y-q.y)<1.6&&D>.01){const p=2.5-D,nx=dx/D,nz=dz/D;c.x+=nx*p*.7;c.z+=nz*p*.7;const vn=(c.vx-Math.sin(q.a)*q.v)*nx+(c.vz-Math.cos(q.a)*q.v)*nz;if(vn<0){c.vx-=vn*nx*.9;c.vz-=vn*nz*.9}const sd=Math.sign(-dx*-Math.cos(q.a)-dz*Math.sin(q.a))||1;q.lane=clamp(q.lane+sd*p*.5,-5.6,5.6);if((g.bt||0)<g.t-.4){g.bt=g.t;ev('bump')}}}
if(race){g.rank=1+g.rv.filter(q=>q.prog>c.prog).length}
if(live){/* pickups */for(const b of g.box){b.t=Math.max(0,b.t-dt);if(!b.t&&Math.hypot(b.x-c.x,b.z-c.z)<(c.giant>0?4.6:3.3)&&Math.abs(c.y-b.y)<4){b.t=3.5;ev('box',b);if(c.item){c.nitro=Math.min(1,c.nitro+.34);ev('fill')}else{const p=race?(g.rank<=1?['giant','shield','note','magnet','cape']:g.rank<=3?['plane','cape','giant','magnet','note']:['cape','giant','plane','cape','plane']):['cape','giant','magnet'];let k=p[r()*p.length|0];if(k==g.lastItem)k=p[(p.indexOf(k)+1)%p.length];g.lastItem=k;c.item=k;ev('item',k)}}}
for(const b of g.coin){b.t=Math.max(0,b.t-dt);if(!b.t&&c.magnet>0){const dx=c.x-b.x,dz=c.z-b.z,D=Math.hypot(dx,dz);if(D<20){if(b.ox==null){b.ox=b.x;b.oy=b.y;b.oz=b.z}const m=Math.min(1,75*dt/(D||1));b.x+=dx*m;b.z+=dz*m;b.y+=(c.y-b.y)*Math.min(1,dt*8)}}if(!b.t&&Math.hypot(b.x-c.x,b.z-c.z)<2.3&&Math.abs(c.y-b.y)<2.8){b.t=22;if(b.ox!=null){b.x=b.ox;b.y=b.oy;b.z=b.oz;b.ox=null}g.coins++;c.nitro=Math.min(1,c.nitro+.1);ev('coin')}}
for(const p of g.trap){p.t-=dt;for(const q of[c].concat(g.rv)){if(p.t<=0||p.by=='me'&&q===c&&p.t>43.5)continue;if(Math.hypot(p.x-q.x,p.z-q.z)<2&&!q.air){p.t=0;zap(q)}}}g.trap=g.trap.filter(p=>p.t>0);
for(const p of g.plane){p.t+=dt;const q=p.to,dx=q.x-p.x,dz=q.z-p.z,D=Math.hypot(dx,dz)||1,v=Math.max(30,Math.abs(q.spd)+17)*dt;p.a=Math.atan2(dx,dz);p.x+=dx/D*Math.min(v,D);p.z+=dz/D*Math.min(v,D);p.y+=(q.y+1.3+Math.min(5,D*.12)-p.y)*Math.min(1,dt*4);if(D<2.2){p.dead=1;zap(q)}else if(p.t>9)p.dead=1}g.plane=g.plane.filter(p=>!p.dead);
if(race&&cl.mean){g.mean-=dt*cl.mean;if(g.mean<=0){g.mean=9+r()*7;const f=g.rv.filter(q=>q.prog>c.prog+8&&q.prog<c.prog+80&&q.n!='dot'),b=g.rv.filter(q=>q.prog<c.prog-6&&q.prog>c.prog-60&&q.n!='dot');if(f.length&&r()<.6){const q=f[r()*f.length|0];g.trap.push({x:q.x,z:q.z,by:q.n,t:30});ev('drop',q)}else if(b.length){const q=b[r()*b.length|0];g.plane.push({x:q.x,y:q.y+1.6,z:q.z,to:c,t:0,by:q.n});ev('incoming',q)}}}
/* goals */
if(mi&&mi.mk){const nx=g.next();for(const q of g.tg){if(!q.on||(mi.k=='seq'||q.k=='fire')&&q!==nx)continue;if(q.k=='doubt'){q.sw=Math.sin(g.t*1.1+q.s)*2.4;q.px=q.x-Math.cos(q.a)*q.sw;q.pz=q.z+Math.sin(q.a)*q.sw}if(Math.hypot((q.px||q.x)-c.x,(q.pz||q.z)-c.z)<q.r&&c.y-q.y<6){q.on=false;g.got++;c.nitro=Math.min(1,c.nitro+.2);ev('got',q)}}if(!g.tg.some(q=>q.on))end(true)}
if(mi&&mi.t&&g.state=='go'){g.left-=dt;if(mi.k=='air'&&g.air>=mi.goal)end(true);else if(g.left<=0){g.left=0;end(false,'Out of time. Every rep counts. Go again?')}}
if(g.storm){const v=cl.v*(o.c==2?.70:o.c==1?.79:.86)*(1+Math.min(.1,g.t*.0011));g.storm.s+=v*dt;g.gap=c.prog-g.storm.s;if(g.gap>170)g.storm.s=c.prog-170;if(g.gap<0)end(false,'The storm caught you. Shake it off. Next play.')}
if(g.laps){const l=Math.floor(Math.max(0,c.prog)/w.L);if(l>(g.lap||0)){g.lap=l;ev('lap',l)}if(c.prog>=g.laps*w.L){if(race){end(mi?g.rank==1:true,mi?'Eric got there first. Iron sharpens iron. Run it back?':'')}else end(true)}}}};
return g}
/* robot driver, for testing */
function bot(g,skill){const c=g.me,w=g.w,t=g.next&&g.next();let x,z;const q=w.near(c.x,c.z),v=Math.abs(c.spd);const ahead=e=>w.at(q.i/N*w.L+e,g.mi&&g.mi.k=='haul'?q.off*0:0);if(t&&Math.hypot(t.x-c.x,t.z-c.z)<48){x=t.px||t.x;z=t.pz||t.z}else{let e=ahead(8+v*.55);x=e.x;z=e.z;if(g.mi&&g.mi.k=='haul')for(const p of w.ramps){const d=((p.s-q.i/N*w.L)%w.L+w.L)%w.L;if(d<45||d>w.L-10){const o=p.off>1?-5:p.off<-1?5:5.2;e=w.at(q.i/N*w.L+8+v*.55,o);x=e.x;z=e.z}}
if(g.mi&&g.mi.k=='air')for(const p of w.ramps){const d=((p.s-q.i/N*w.L)%w.L+w.L)%w.L;if(d<50){e=w.at(q.i/N*w.L+8+v*.5,p.off);x=e.x;z=e.z}}}
let da=Math.atan2(x-c.x,z-c.z)-c.a;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;const s=clamp(-da*2.6,-1,1)*(skill||1);if(c.nitro>.6&&Math.abs(da)<.15&&!(g.mi&&g.mi.k=='haul'))g.boost();if(c.item)g.use();return{steer:s,gas:!(Math.abs(da)>1.1&&v>14),brake:Math.abs(da)>1.5&&v>11}}
const api={WORLDS,MISSIONS,CLASS,makeWorld,Game,bot,N,HALF,GN,CELL,SPAN,clamp,lerp,rng};if(typeof module!='undefined')module.exports=api;else root.DUNECORE=api;
})(this);
