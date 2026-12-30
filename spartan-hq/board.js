/* The Deal Board: a giant corkboard between Main Street and the Weight Room. Muscle Hero stands beside a flyer and stretches an arm out to point at it.
   The flyers live in ../deals/deals.js, shared with muscleherohq.fit/deals.
   Links:  ?board  opens it,  ?board=livegood  opens one flyer,  ?board=film  hides the buttons for filming (tap anywhere for the next flyer). */
const BOARD=(()=>{
const A=5*Math.PI/STATIONS.length,R=42,DIR=[Math.sin(A),-Math.cos(A)],SIDE=[Math.cos(A),Math.sin(A)],F='Bangers,Impact,sans-serif';
const site={id:'board',n:'The Deal Board',a:A,c:'#8a5a2b',pos:null,back:[13.5,20],tilt:[.12,.08]};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const none={site:null,build:()=>null,tick(){},cam:()=>null,menu(){},point(){},quit(){},bump(){},clear:()=>true,tap(){},init(){},trail:null,riding:false};
if(window.REHAB||typeof DEALS=='undefined')return none;
let X=null,busy=false,all=false,cur=-1,film=false,K=null,mh=null,arm=null,glove=null,post=null,first=true;const sheets=[];
const hud=document.createElement('section');hud.id='board';hud.setAttribute('aria-labelledby','boName');document.body.append(hud);
/* ---------- panel ---------- */
function panel(h){busy=true;hud.innerHTML=h;hud.classList.add('on');hud.scrollTop=0;if(X)X.walk();const x=hud.querySelector('[data-x]');if(x)x.onclick=leave}
const tally=(n,t)=>window.MHC&&MHC(n,t);
function menu(){HQUI.close();quit();all=true;tally('board-open','Deal Board opened');
 panel(`<header><h2 class="bang" id="boName">The Deal Board</h2><button class="w" data-x>Leave</button></header><p class="say">Tap a flyer, and Muscle Hero will point it out.</p><div class="col">${DEALS.map((d,i)=>`<button data-i="${i}" style="--p:${d.col}"><b>${esc(d.brand)}</b><small>${esc(d.big)}: ${esc(d.sub)}${DEALS.live(d)?' · Special on now':''}</small></button>`).join('')}</div><p class="tiny">Flyers marked "Ad" are brands Kyle uses. He may earn if you buy or join. You never have to buy anything to play.</p>`);
 hud.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>point(+b.dataset.i));hud.querySelector('[data-i]').focus({preventScroll:true})}
function point(i){i=(i+DEALS.length)%DEALS.length;if(!busy)HQUI.close();const d=DEALS[i],s=DEALS.live(d);cur=i;all=false;aim(i);tally('board-'+d.id,'Flyer opened: '+d.brand);
 panel(`<header><h2 class="bang" id="boName">${esc(d.brand)}</h2><button class="w" data-x>Leave</button></header><p class="say">${esc(d.say)}</p>${s?`<p class="spec"><b>${esc(s.t)}</b><br>Ends ${DEALS.day(s)}</p>`:''}<p style="font-weight:500">${esc(d.does)}</p>${d.code?`<p class="code">${esc(d.code)}</p>`:''}<div class="col go">${d.links.map(([t,u],j)=>`<a class="b${j?' w':''}" href="${u}" ${/^http/.test(u)?`target="_blank" rel="noopener${d.ad?' sponsored':''}"`:''}>${esc(t)}</a>`).join('')}</div><p class="tiny">${esc(d.fine)}</p><div class="row"><button class="w" data-p>Back</button><button data-n>Next flyer</button></div>`);
 hud.querySelectorAll('.go a').forEach(a=>a.addEventListener('click',()=>tally('board-link-'+d.id,'Flyer link followed: '+d.brand)));
 hud.querySelector('[data-p]').onclick=menu;hud.querySelector('[data-n]').onclick=()=>point(i+1);hud.querySelector('[data-n]').focus({preventScroll:true});if(film)hud.classList.remove('on')}
function quit(){cur=-1;all=false;first=true;if(!busy)return;busy=false;hud.classList.remove('on');hud.innerHTML='';document.body.classList.remove('climbing')}
function leave(){const was=!!X;quit();if(film){film=false;document.body.classList.remove('film')}if(was)X.stand('board',0,9.5,0,.1)}
/* ---------- the place ---------- */
/* where each flyer hangs: middle, width, height, up, lean */
const SPOT=[[-6.85,3.3,4.5,4.65,.02],[-3.1,3.3,4.5,4.5,-.025],[.65,3.3,4.5,4.68,.015],[4.2,2.8,3.4,5.15,-.03],[7.25,2.7,3.4,5.0,.03]],FACE=-1.8;
function fit(g,t,z,max,font){do g.font=z+'px '+(font||F);while(g.measureText(t).width>max&&--z>14)}
function flyer(g,w,h,d,im){const s=DEALS.live(d);g.fillStyle=d.open?'#fffdf4':'#fff';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';
 if(d.open){g.setLineDash([26,18]);g.lineWidth=8;g.strokeStyle=d.col;g.strokeRect(26,26,w-52,h-52);g.setLineDash([]);g.fillStyle=d.col;g.font='118px '+F;g.fillText('YOUR',w/2,h*.24);g.fillText('FLYER',w/2,h*.41);g.fillText('HERE',w/2,h*.58);g.fillStyle='#1d1d1d';fit(g,d.brand,42,w-90,'system-ui,sans-serif');g.font='800 '+g.font;g.fillText(d.brand,w/2,h*.76);fit(g,d.sub,34,w-90,'system-ui,sans-serif');g.fillText(d.sub,w/2,h*.86);return}
 g.fillStyle=d.col;g.fillRect(0,0,w,h*.125);g.fillStyle='#fff';fit(g,d.brand.toUpperCase(),78,w-50);g.fillText(d.brand.toUpperCase(),w/2,h*.074);
 const y0=h*.125,ph=h*(d.small?.4:.43);if(im){const q=d.id=='crutches'?Math.min(w/im.width,ph/im.height):Math.max(w/im.width,ph/im.height),iw=im.width*q,ih=im.height*q;g.save();g.beginPath();g.rect(0,y0,w,ph);g.clip();g.drawImage(im,(w-iw)/2,y0+(ph-ih)/2,iw,ih);g.restore()}else{g.fillStyle='#e9e2d0';g.fillRect(0,y0,w,ph)}
 let y=y0+ph;g.fillStyle='#ffd23f';g.fillRect(0,y,w,h*.15);g.fillStyle='#1d1d1d';fit(g,d.big,112,w-44);g.fillText(d.big,w/2,y+h*.078);y+=h*.15;
 g.fillStyle='#1d1d1d';fit(g,d.sub,46,w-60,'system-ui,sans-serif');g.font='800 '+g.font;fit2(g,d.sub,w-50);g.fillText(d.sub,w/2,y+h*.055);
 if(d.code){g.setLineDash([14,10]);g.lineWidth=6;g.strokeStyle='#1d1d1d';g.strokeRect(50,y+h*.105,w-100,h*.1);g.setLineDash([]);fit(g,'CODE: '+d.code,62,w-140);g.fillText('CODE: '+d.code,w/2,y+h*.158)}else if(!d.small){g.fillStyle='#4a4233';g.font='600 32px system-ui,sans-serif';g.fillText('Tap to see the terms',w/2,y+h*.15)}
 g.fillStyle='#1d1d1d';g.fillRect(0,h*.93,w,h*.07);g.fillStyle='#fff';const n=d.ad?'AD: KYLE MAY EARN':'KYLE\'S OWN SHOP';fit(g,n,34,w-40,'system-ui,sans-serif');g.font='800 '+g.font;g.fillText(n,w/2,h*.967);
 if(s){g.save();g.translate(w*.77,h*.25);g.rotate(.14);g.fillStyle='#b3131f';g.beginPath();for(let i=0;i<28;i++){const a=i/28*Math.PI*2,r=i%2?128:152;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.fillStyle='#ffd23f';g.font='54px '+F;g.fillText('SPECIAL',0,-46);g.fillStyle='#fff';g.font='38px '+F;g.fillText('ENDS',0,4);fit(g,DEALS.day(s).toUpperCase(),46,220);g.fillText(DEALS.day(s).toUpperCase(),0,52);g.restore()}}
function fit2(g,t,max){let z=parseInt(g.font.match(/(\d+)px/)[1]);while(g.measureText(t).width>max&&z-->14)g.font='800 '+z+'px system-ui,sans-serif'}
function build(k){const{S,box,cyl,mesh,lam,signs,taps,redraw,ramp}=k,g=new THREE.Group();g.position.set(DIR[0]*R,0,DIR[1]*R);g.rotation.y=-A;S.add(g);site.pos=g.position;K={g,mesh,lam};
 const T=(m,v)=>{m.traverse(o=>{if(o.isMesh){o.userData.board=v;taps.push(o)}});return m};
 const paper=(p,w,h,W,H,x,y,z,paint,v,clear)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const d=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.anisotropy=8;const f=()=>{d.clearRect(0,0,W,H);d.textAlign='center';d.textBaseline='middle';paint(d,W,H);t.needsUpdate=true};f();redraw.push(f);const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:!!clear,alphaTest:clear?.1:0,side:THREE.DoubleSide}),x,y,z,p);m.userData.f=f;if(v)T(m,v);return m};
 /* path and signpost */
 const len=R-32,tr=mesh(new THREE.PlaneGeometry(4.6,len+6),lam(0xd9b98a),DIR[0]*(26+len/2),.004,DIR[1]*(26+len/2));tr.rotation.set(-Math.PI/2,0,-A);
 {const p=post=new THREE.Group();p.position.set(DIR[0]*30.2+SIDE[0]*3.5,0,DIR[1]*30.2+SIDE[1]*3.5);p.rotation.y=-A;S.add(p);cyl(p,.09,2.5,0x5d3a1a,0,1.25,-.1);signs.push(paper(p,3,1,480,160,0,2.6,.05,(d,w,h)=>{d.fillStyle='#8a5a2b';d.fillRect(0,0,w,h);d.fillStyle='#ffd23f';d.font='80px '+F;d.fillText('DEAL BOARD',w/2,62);d.fillStyle='#fff';d.font='700 32px system-ui,sans-serif';d.fillText('See what\'s pinned',w/2,126)},'go'))}
 const yard=cyl(g,11,.08,0xe2c795,0,.02,2.6);yard.scale.z=.72;
 /* the corkboard */
 const cork=paper(g,18,6.5,2048,740,0,4.6,FACE,(d,w,h)=>{d.fillStyle='#c98f55';d.fillRect(0,0,w,h);let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<5200;i++){d.fillStyle=['#b87d44','#dba66c','#a96f39','#e3b47e'][r()*4|0];const z=2+r()*7;d.fillRect(r()*w,r()*h,z,z*.7)}},'menu');
 [[0,8.05,18.8,.5],[0,1.2,18.8,.5]].forEach(([x,y,w,h])=>T(box(g,w,h,.4,0x6b3f1d,x,y,FACE),'menu'));[-9.2,9.2].forEach(x=>{box(g,.5,7.3,.4,0x6b3f1d,x,4.62,FACE);box(g,.55,1.3,.55,0x4d2c13,x,.6,FACE)});T(box(g,18.4,6.9,.3,0x7a4a24,0,4.62,FACE-.2),'menu');[-5,5].forEach(x=>{const b=box(g,.35,6.5,.35,0x4d2c13,x,3,FACE-1.5);b.rotation.x=.36});
 /* the name on top, with lights */
 signs.push(paper(g,10.4,1.7,1300,212,0,9.35,FACE+.1,(d,w,h)=>{d.fillStyle='#1d1d1d';d.fillRect(0,0,w,h);d.fillStyle='#b3131f';d.fillRect(10,10,w-20,h-20);d.fillStyle='#ffd23f';d.font='150px '+F;d.fillText('THE DEAL BOARD',w/2,h/2+6)},'menu'),box(g,10.6,1.9,.2,0x1d1d1d,0,9.35,FACE-.05));
 for(let i=0;i<15;i++){const b=mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:i%2?0xfff3b0:0xffc51f}),-5.2+i*.743,10.35,FACE+.1,g);signs.push(b)}
 /* flyers */
 DEALS.forEach((d,i)=>{const q=SPOT[i];if(!q)return;const[x,w,h,y,l]=q,o=new THREE.Group();o.position.set(x,y+h/2+.02,FACE+.12);o.rotation.z=l;g.add(o);const W=640,H=Math.round(W*h/w);
  const sh=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:0x3b2410,transparent:true,opacity:.35}),.09,-h/2-.1,-.05,o);let im=null;const m=paper(o,w,h,W,H,0,-h/2-.02,0,(c)=>flyer(c,W,H,d,im),'f'+i);
  if(d.pic){const p=new Image();p.onload=()=>{im=p;m.userData.f()};p.src='../deals/'+d.pic}
  const pin=mesh(new THREE.SphereGeometry(.13,12,10),lam([0xe63946,0xffc51f,0x2f6fd0,0x34a853,0xff7fb0][i%5]),0,0,.1,o);sheets.push({o,l,i})});
 /* little notes from the neighbors */
 [[4.15,2.55,2.5,1.35,.05,'#fff3a6',['LOST: my left crutch','FOUND: behind Lefty']],[7.3,2.4,2.4,1.35,-.05,'#ffd0dd',['NAP CLUB','Meets whenever. - Dot']]].forEach(([x,y,w,h,r,c,t])=>{const m=paper(g,w,h,400,Math.round(400*h/w),x,y,FACE+.09,(d,W,H)=>{d.fillStyle=c;d.fillRect(0,0,W,H);d.fillStyle='#1d1d1d';fit(d,t[0],54,W-40);d.fillText(t[0],W/2,H*.4);fit(d,t[1],38,W-40);d.fillText(t[1],W/2,H*.7)},'menu');m.rotation.z=r;mesh(new THREE.SphereGeometry(.09,10,8),lam(0x2f6fd0),x,y+h/2-.12,FACE+.16,g)});
 /* Muscle Hero, his very long arm, and a white glove */
 {const c=document.createElement('canvas');c.width=638;c.height=1024;const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;const im=new Image();im.onload=()=>{c.getContext('2d').drawImage(im,0,0);t.needsUpdate=true};im.src='muscle-hero.png';mh=new THREE.Group();mh.position.set(-10.9,0,.7);g.add(mh);T(mesh(new THREE.PlaneGeometry(2.87,4.6),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.1,side:THREE.DoubleSide}),0,2.36,0,mh),'next');const s=mesh(new THREE.CircleGeometry(1,24),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.22}),0,.075,.05,mh);s.rotation.x=-Math.PI/2;s.scale.set(1.15,.4,1)}
 arm=mesh(new THREE.BufferGeometry(),lam(0xb9803f),0,0,0,g);arm.visible=false;arm.frustumCulled=false;
 glove=paper(g,1.15,.86,256,192,0,0,0,d=>{d.lineJoin=d.lineCap='round';d.strokeStyle='#1d1d1d';d.fillStyle='#fff';d.lineWidth=9;const rr=(x,y,w,h,r)=>{d.beginPath();d.moveTo(x+r,y);d.arcTo(x+w,y,x+w,y+h,r);d.arcTo(x+w,y+h,x,y+h,r);d.arcTo(x,y+h,x,y,r);d.arcTo(x,y,x+w,y,r);d.closePath();d.fill();d.stroke()};rr(108,52,136,38,19);rr(66,14,40,70,18);rr(52,46,92,112,30);rr(112,88,44,30,14);rr(110,114,40,28,13);rr(18,56,40,92,14)},'next',true);glove.visible=false;
 return site}
/* ---------- pointing ---------- */
let from=null,to=null,pt=1;
const spotFor=i=>{const[x,w,h,y]=SPOT[i];return{x:x-w/2-2.35,hx:x-w/2-.5,hy:DEALS[i].small?y-.35:y-.75}};
function aim(i){if(!K)return;const s=spotFor(i);from={x:mh.position.x};to=s;pt=calm?1:0;if(calm)mh.position.x=s.x;stretch(calm?1:0)}
function stretch(k){if(!to)return;const a=new THREE.Vector3(mh.position.x+.52,2.95,.74),e=new THREE.Vector3(to.hx,to.hy,FACE+.6),h=a.clone().lerp(e,k);arm.visible=glove.visible=k>.02;if(!arm.visible)return;const mid=a.clone().lerp(h,.5);mid.y-=.42*Math.sin(Math.PI*Math.min(1,k));mid.z+=.35;arm.geometry.dispose();arm.geometry=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,mid,h),20,.13,8);glove.position.copy(h);glove.position.x+=.22;glove.position.z+=.12;glove.rotation.z=.1}
function tick(dt,t){if(!K)return;post.visible=!busy;if(!calm)sheets.forEach(s=>{s.o.rotation.x=-.018+Math.sin(t/900+s.i*1.9)*.018;s.o.rotation.z=s.l+(s.i==cur?Math.sin(t/170)*.012:0)});
 if(cur>=0&&pt<1){pt=Math.min(1,pt+dt/1.15);const w=Math.min(1,pt/.55),e=w*w*(3-2*w);mh.position.x=from.x+(to.x-from.x)*e;mh.position.y=Math.abs(Math.sin(w*Math.PI*3))*.28*(w<1?1:0);const s=Math.max(0,(pt-.5)/.5);stretch(s<1?1-Math.pow(1-s,3)*Math.cos(s*7):1)}
 else if(cur>=0){mh.rotation.z=calm?0:Math.sin(t/600)*.012;if(!calm){glove.position.x=to.hx+.22+Math.sin(t/190)*.05}}
 else if(arm.visible){arm.visible=glove.visible=false}}
/* ---------- camera: him and the flyer, clear of the panel ---------- */
const cp={p:null,l:null};
function cam(dt){if(cur<0&&!all||!K){first=true;return null}const a=innerWidth/innerHeight,tall=a<.8,wide=cur<0,mx=wide?(tall?-3.6:-1.7):SPOT[cur][0]-1.55,f=Math.tan((tall?80:62)*Math.PI/360),need=wide?23.5:film?8.2:7.4;let d,dx=0,dy=0,y=wide?5:3.95;
 if(tall){d=Math.min(17,Math.max(5.4,need/2/(f*a)));if(!film)dy=-d*f*.42}else{const free=film?1:Math.max(.45,1-430/innerWidth);d=Math.min(23,Math.max(wide?11:film?7.3:6.4,need/2/(f*a*free)));if(!film)dx=d*f*a*(1-free)}
 const V=THREE.Vector3,yq=new THREE.Quaternion().setFromAxisAngle(new V(0,1,0),-A),p=new V(mx+dx,y+dy,FACE+d+1).applyQuaternion(yq).add(site.pos),l=new V(mx+dx,y+dy,FACE).applyQuaternion(yq).add(site.pos),k=calm?1:Math.min(1,dt*3.4);
 if(first||!cp.p){const c=X.cam;cp.p=c?c.position.clone():p.clone();cp.l=c?c.position.clone().add(c.getWorldDirection(new V()).multiplyScalar(d)):l.clone();first=false}
 cp.p.lerp(p,k);cp.l.lerp(l,k);const m=new THREE.Matrix4().lookAt(cp.p,cp.l,new V(0,1,0));return{p:cp.p,q:new THREE.Quaternion().setFromRotationMatrix(m)}}
/* ---------- filming: no buttons at all, tap anywhere for the next flyer, Escape or two fingers to stop ---------- */
function filming(){film=true;document.body.classList.add('film');HQUI.close();all=busy=true;if(X)X.walk();document.body.classList.add('film');const next=e=>{if(!film)return removeEventListener('pointerdown',next,true);e.stopPropagation();e.preventDefault();if(e.isPrimary===false)return leave();point(cur+1)};addEventListener('pointerdown',next,true)}
addEventListener('load',()=>setTimeout(()=>{const v=new URLSearchParams(location.search).get('board');if(v===null)return;const i=DEALS.findIndex(d=>d.id==v);if(X)HQUI.goTo('board');setTimeout(()=>v=='film'&&X?filming():i>=0?point(i):menu(),X?1500:0)},450));
const clear=(x,z)=>{const d=x*DIR[0]+z*DIR[1],l=Math.abs(x*SIDE[0]+z*SIDE[1]);return!(d>0&&l<(d>32&&d<48?13:5))};
const tap=v=>v=='go'?HQUI.goTo('board'):v=='next'?point(cur+1):v[0]=='f'?point(+v.slice(1)):menu();
return{site,build,tick,cam,menu,point,filming,quit,bump:quit,clear,tap,init:x=>X=x,trail:{dir:DIR,side:SIDE,end:R-4,mid:R-4.6,r:5},get riding(){return!!K&&(cur>=0||all)},get open(){return busy},_:()=>({cur,mh,film})}})();
