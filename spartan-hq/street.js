/* Main Street: five little shops outside the floor. Doors open, shopkeepers say hi, and every shop is a safe place to practice asking for something.
   A real business gets a shop only after it says yes: add it to SHOPS (crew-data.js) in place of an open one. */
const STREET=(()=>{
const A=3*Math.PI/STATIONS.length,R=56,DIR=[Math.sin(A),-Math.cos(A)],SIDE=[Math.cos(A),Math.sin(A)],W0=4.9,KEY='mhStreet1';
const site={id:'street',n:'Main Street',a:A,c:'#a8501c',pos:null,back:[19.5,20],tilt:[.12,.02]};
const esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
/* practice lines: what the hero says, what the shopkeeper says back */
const ASK=[['"Hi! How\'s your day?"','"Better now that you asked! Thanks for coming in."'],
 ['"Could you hand me that? I can\'t reach it."','"Of course! Asking is faster than climbing."'],
 ['"Can I have a minute to think?"','"Take all the time you want. Nobody\'s rushing you."'],
 ['"Could you say that again, slower?"','"Happy to. I talk fast when I\'m excited!"'],
 ['"No, thank you. I\'m just looking."','"No problem at all. Look as long as you like."'],
 ['"Is there a quieter spot in here?"','"Right by the window. I\'ll turn the music down, too."']];
let X=null,busy=false,cur=-1,shops=[],done={};try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&typeof d=='object')done=d}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}};
const hud=document.createElement('section');hud.id='street';hud.setAttribute('aria-labelledby','stName');document.body.append(hud);
let ac=null;function bell(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();[1319,1760].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.13;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.09,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.7);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.72)})}catch(e){}}
const px=i=>(i-(SHOPS.length-1)/2)*W0;
function enter(i){const s=SHOPS[i];if(!X||!s)return;const tall=innerWidth/innerHeight<.8;X.stand('street',px(i)+(tall?0:1.2),tall?5.4:3.2,0,tall?-.26:.03);cur=i;bell();window.MHC&&MHC('shop-'+s.id,'Shop visited: '+s.n);
 busy=true;hud.innerHTML=`<header><h2 class="bang" id="stName">${esc(s.n)}</h2><button class="w" data-x>Leave</button></header><p class="tiny">${esc(s.tag)}</p>${s.img?`<img src="${s.img}" alt="${esc(s.who)}, drawn as a paper artist" style="display:block;height:150px;margin:8px auto 0">`:''}<p class="say" role="status">${esc(s.hi)}</p>${(s.art||[]).map(a=>`<figure style="margin:12px 0 0"><img src="${a.src}" alt="${esc(a.t)}, art by ${esc(s.who)}" loading="lazy" style="display:block;width:100%;height:auto;border:5px solid #c9a227;border-radius:6px"><figcaption style="font-weight:700;margin:6px 0">${esc(a.t)}</figcaption>${a.url?`<a class="b" href="${a.url}" target="_blank" rel="noopener">${esc(a.b||'See this piece')}</a>`:''}</figure>`).join('')}<div class="row">${s.links.map(([t,u],n)=>`<a class="b${n?' w':''}" href="${u}" ${/^http/.test(u)?'target="_blank" rel="noopener"':''}>${esc(t)}</a>`).join('')}</div><p class="tiny">${s.crew?'<b>Send the crew.</b> Ask for a fresh road to:':s.ask.length?'<b>Practice asking.</b> There are no wrong answers in here.':''}</p>${s.crew?`<div class="row">${PAVING.ROADS.map(r=>`<button class="w" data-pv="${r.id}">${esc(r.n)}</button>`).join('')}</div>`:''}<div class="col">${s.ask.map(n=>`<button class="w" data-a="${n}">${esc(ASK[n][0])}</button>`).join('')}</div>`;
 hud.classList.add('on');hud.scrollTop=0;document.body.classList.add('climbing');hud.querySelector('[data-x]').onclick=()=>{quit();HQUI.goTo('street')};
 hud.querySelectorAll('a.b').forEach(a=>a.addEventListener('click',()=>window.MHC&&MHC('shoplink-'+s.id,'Shop link followed: '+s.n)));
 hud.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{quit();PAVING.send(b.dataset.pv)});
 hud.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const n=b.dataset.a,k=s.id+n,f=!done[k];if(f){done[k]=1;save();LIFE.reward(LIFE.mine()?'mine':'hero',{connection:8,courage:8},1)}hud.querySelector('.say').textContent=ASK[n][1]+(f?'  You asked! +1 paper coin':'');b.setAttribute('aria-pressed','true');window.REP&&REP('ask')});hud.querySelector('[data-x]').focus({preventScroll:true})}
function quit(){if(!busy)return;busy=false;cur=-1;hud.classList.remove('on');hud.innerHTML='';document.body.classList.remove('climbing')}
const FR=[[40,60,330,430],[410,60,330,250],[410,350,330,250]];
function drawArt(d,W,H,im){d.fillStyle='#efe4cd';d.fillRect(0,0,W,H);d.fillStyle='#a5754a';d.fillRect(0,H-46,W,46);FR.forEach(([x,y,w,h],j)=>{d.fillStyle='#00000026';d.fillRect(x+9,y+11,w,h);d.fillStyle='#c9a227';d.fillRect(x,y,w,h);d.fillStyle='#8a6a12';d.fillRect(x+14,y+14,w-28,h-28);const X=x+20,Y=y+20,A=w-40,B=h-40,m=im[j];d.fillStyle='#fffaf0';d.fillRect(X,Y,A,B);if(m){const k=Math.min(A/m.width,B/m.height);d.drawImage(m,X+(A-m.width*k)/2,Y+(B-m.height*k)/2,m.width*k,m.height*k)}else{d.fillStyle='#b9b3a5';d.font=(j?64:78)+'px Bangers,Impact,sans-serif';d.fillText('ART',X+A/2,Y+B/2-(j?30:38));d.fillText('SOON',X+A/2,Y+B/2+(j?36:46))}})}
function build(k){const{S,box,cyl,mesh,lam,signs,taps,redraw,sprite,ramp}=k,g=new THREE.Group(),F='Bangers,Impact,sans-serif';g.position.set(DIR[0]*R,0,DIR[1]*R);g.rotation.y=-A;S.add(g);site.pos=g.position;
 const at=(x,y,z,p)=>{const q=new THREE.Group();q.position.set(x,y,z);(p||g).add(q);return q},tapOn=(m,v)=>{m.traverse(o=>{if(o.isMesh){o.userData.street=v;taps.push(o)}});return m};
 const board=(p,w,h,W,H,x,y,z,paint,v)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const d=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.anisotropy=8;const f=()=>{d.textAlign='center';d.textBaseline='middle';paint(d,W,H);t.needsUpdate=true};f();redraw.push(f);const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}),x,y,z,p);m.userData.street=v;taps.push(m);return m},fit=(d,t,s,w)=>{do d.font=`${s}px ${F}`;while(d.measureText(t).width>w&&--s>12);return t};
 /* the road into town, then the street itself */
 const len=R-32,rd=mesh(new THREE.PlaneGeometry(4.4,len+2),lam(0x55585f),DIR[0]*(27+len/2),.004,DIR[1]*(27+len/2));rd.rotation.set(-Math.PI/2,0,-A);for(let d=32.5;d<R-9;d+=2.6){const m=mesh(new THREE.PlaneGeometry(.18,1.3),lam(0xffd23f),DIR[0]*d,.012,DIR[1]*d);m.rotation.set(-Math.PI/2,0,-A)}
 {const p=new THREE.Group();p.position.set(DIR[0]*30.2+SIDE[0]*3.4,0,DIR[1]*30.2+SIDE[1]*3.4);p.rotation.y=-A;S.add(p);cyl(p,.09,2.5,0x33363d,0,1.25,-.1);signs.push(board(p,3,1,480,160,0,2.6,.05,(d,w,h)=>{d.fillStyle='#a8501c';d.fillRect(0,0,w,h);d.fillStyle='#ffd23f';d.font='86px '+F;d.fillText('MAIN STREET',w/2,62);d.fillStyle='#fff';d.font='700 32px system-ui,sans-serif';d.fillText('Shops and hellos',w/2,126)},'go'))}
 const L=SHOPS.length*W0;box(g,L+5,.05,9,0xd9d2c3,0,.03,.6);box(g,L+5,.03,4.4,0x55585f,0,.05,2.7);for(let x=-L/2-1;x<L/2+2;x+=2.4)box(g,1.2,.03,.16,0xffd23f,x,.062,2.7);
 /* a crosswalk level with the sidewalk: no curbs anywhere */
 for(let i=0;i<6;i++)box(g,2.6,.03,.42,0xffffff,0,.068,.85+i*.74);
 shops=SHOPS.map((s,i)=>{const x=px(i),h=s.h,q=at(x,0,-5),w=W0-.25;
  box(q,w,h,4,s.col,0,h/2,0);box(q,w+.2,.28,4.2,s.trim,0,h+.1,0);for(let j=0;j<(s.up||0);j++)box(q,.8,1,.08,0xcfe3ff,(j-(s.up-1)/2)*1.4,h-.95,2.02);
  /* window, display and a wide door with no step */
  box(q,2.15,1.9,.08,0x2b2e36,-1.1,1.45,2.0);box(q,1.95,1.7,.1,s.open?0x9aa3ad:0xcfe3ff,-1.1,1.45,2.02);
  if(s.open)board(q,1.8,.8,360,160,-1.1,1.5,2.09,(d,W,H)=>{d.fillStyle='#ffd23f';d.fillRect(0,0,W,H);d.fillStyle='#b3131f';d.font='70px '+F;d.fillText('OPEN SPOT',W/2,56);d.fillStyle='#1d1d1d';d.font='700 30px system-ui,sans-serif';d.fillText('Tap to ask',W/2,122)},i);
  else s.show.forEach((c,j)=>{const b=s.kind=='books'?box(q,.24,.62+.1*(j%3),.3,c,-1.72+j*.25,.98+.05*(j%3),2.2):s.kind=='tees'?box(q,.5,.62,.08,c,-1.72+j*.62,1.5,2.16):box(q,.5,.34,.08,c,-1.72+j*.62,1.5,2.16);if(s.kind=='tees')box(q,.78,.2,.08,c,-1.72+j*.62,1.72,2.15)});
  /* an art shop: three gold frames in the window, filled as the art comes in */
  if(s.art){const im=[],show=s.art.slice(0,3);board(q,1.95,1.7,780,680,-1.1,1.45,2.09,(d,W,H)=>drawArt(d,W,H,im),i);const f=redraw[redraw.length-1];show.forEach((a,j)=>{const m=new Image();m.onload=()=>{im[j]=m;f()};m.src=a.src})}
  if(s.logo){box(q,2.02,1.12,.06,0xffffff,-1.1,1.5,2.08);const t=new THREE.TextureLoader().load(s.logo);t.anisotropy=8;mesh(new THREE.PlaneGeometry(1.9,1),new THREE.MeshBasicMaterial({map:t,transparent:true}),-1.1,1.5,2.13,q)}
  if(!s.open)box(q,1.95,.1,.4,s.trim,-1.1,.62,2.2);
  box(q,1.7,2.55,.08,0x2b2e36,1.15,1.3,2.0);box(q,1.5,2.4,.05,0xffe9a8,1.15,1.22,2.03);const door=at(.4,0,2.08,q),dm=box(door,1.5,2.35,.08,s.door,.75,1.2,0);box(door,.9,1,.03,0xcfe3ff,.75,1.55,.05);mesh(new THREE.SphereGeometry(.07,10,8),lam(0xffd23f),1.32,1.1,.1,door);
  for(let j=0;j<8;j++){const a=box(q,w/8,.06,1.15,j%2?0xfff8e6:s.trim,-w/2+w/16+j*w/8,2.95,2.5);a.rotation.x=.42}
  board(q,w-.3,.86,576,112,0,3.75,2.07,(d,W,H)=>{d.fillStyle=s.sign;d.fillRect(0,0,W,H);d.strokeStyle='#ffd23f';d.lineWidth=6;d.strokeRect(6,6,W-12,H-12);d.fillStyle='#fff';d.fillText(fit(d,s.n.toUpperCase(),78,W-50),W/2,H/2+4)},i);
  tapOn(q,i);const m=sprite({id:'st-'+s.id,who:s.who,job:s.job,face:s.face,img:s.img},1.55,2.06,x+(s.logo||s.art?.62:s.open?-.85:-.55),-1.55,g);m.userData.street=i;return{door,k:0}});
 /* lamps, benches with room for a chair beside them, trees */
 [-1,1].forEach(q=>[1,2].forEach(n=>{const x=q*(n*W0-W0/2);cyl(g,.07,3.6,0x2b2e36,x,1.8,5.2);mesh(new THREE.SphereGeometry(.24,12,10),new THREE.MeshBasicMaterial({color:0xfff0b8}),x,3.7,5.2,g)}));
 [-1,1].forEach(q=>{const x=q*W0*1.95;box(g,1.7,.1,.5,0x8a5a2b,x,.55,5.5);box(g,1.7,.5,.08,0x8a5a2b,x,.9,5.76);[-.7,.7].forEach(o=>box(g,.1,.5,.4,0x33363d,x+o,.28,5.5));cyl(g,.16,1.4,0x7a4f2c,q*(L/2+1.7),.7,-1.4);mesh(new THREE.ConeGeometry(1.1,2.2,8),lam(0x3a9561),q*(L/2+1.7),2.3,-1.4,g)});
 /* the arch you come in under */
 [-3.2,3.2].forEach(x=>cyl(g,.12,4.6,0x2b2e36,x,2.3,7.2));const ar=[board(g,6.6,1.1,1056,176,0,4.7,7.27,(d,w,h)=>{d.fillStyle='#a8501c';d.fillRect(0,0,w,h);d.strokeStyle='#ffd23f';d.lineWidth=10;d.strokeRect(9,9,w-18,h-18);d.fillStyle='#fff';d.font='120px '+F;d.fillText('MAIN STREET',w/2,h/2+6)},'go'),box(g,6.7,1.2,.1,0x1d1d1d,0,4.7,7.2)];signs.push(...ar);return site}
function tick(dt,calm){shops.forEach((s,i)=>{const t=i==cur?1:0;s.k+=(t-s.k)*(calm?1:Math.min(1,dt*4));s.door.rotation.y=-1.75*s.k})}
const clear=(x,z)=>{const d=x*DIR[0]+z*DIR[1],l=Math.abs(x*SIDE[0]+z*SIDE[1]);return!(d>0&&l<(d>40&&d<68?18:5)||d>=68&&d<84&&l<14)};
/* a direct link: ?street stands you in front of the shops, ?street=open2 walks you up to that shop */
addEventListener('load',()=>setTimeout(()=>{const v=new URLSearchParams(location.search).get('street');if(v===null||!X)return;const i=SHOPS.findIndex(s=>s.id==v);HQUI.goTo('street');if(i>=0)setTimeout(()=>enter(i),2600)},450));
return{site,build,tick,enter,quit,bump:quit,clear,tap:v=>v=='go'?HQUI.goTo('street'):enter(v),init:x=>X=x,trail:{dir:DIR,side:SIDE,end:R-6,mid:R-9,r:12.4},get open(){return busy},ASK,drawArt}})();
