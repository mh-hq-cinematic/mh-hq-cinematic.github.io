/* Stand Tall Carwash and its sunflower field, just past the Deal Board. Kyle's idea, Jan 1, 2027.
   Free. No losing, no timer. Pick something muddy, scrub if you want to, and it comes out clean either way.
   The name is made up. A real car wash only gets named here after its owner says yes. */
const WASH=(()=>{
const A=4.5*Math.PI/STATIONS.length,R=65,DIR=[Math.sin(A),-Math.cos(A)],SIDE=[Math.cos(A),Math.sin(A)],KEY='mhWash1',F='Bangers,Impact,sans-serif',WX=-4,FX=12.5;
const site={id:'wash',n:'Stand Tall Carwash',a:A,c:'#0b6aa8',pos:null,back:[20,26],tilt:[.1,.06]},field={id:'field',n:'The Sunflower Field',a:A,c:'#7a5200',pos:null};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let D={day:'',sun:'',plants:[],n:0};try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.plants))D=Object.assign(D,s)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}},today=()=>new Date().toDateString(),rnd=(a,b)=>a+Math.random()*(b-a),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
let X=null,K=null,G=null,busy=false,run=null,shot=null;const hud=document.createElement('section');hud.id='wash';hud.setAttribute('aria-labelledby','waName');document.body.append(hud);
/* ---------- sounds, all made here ---------- */
let ac=null;const snd=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();return ac};
function tone(f,d,to,v,type){try{const a=snd(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v||.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d)}catch(e){}}
let air=null;function airOn(f,v){try{const a=snd();if(!air){const b=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();s.buffer=b;s.loop=true;q.type='bandpass';q.Q.value=.6;g.gain.value=0;s.connect(q).connect(g).connect(a.destination);s.start();air={s,q,g}}air.q.frequency.setTargetAtTime(f,a.currentTime,.15);air.g.gain.setTargetAtTime(v,a.currentTime,.15)}catch(e){}}
function airOff(){if(air){try{air.s.stop()}catch(e){}air=null}}
const pop=()=>tone(rnd(420,640),.09,rnd(800,1100),.07),cheer=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.4,0,.08,'triangle'),i*95));
/* ---------- what can go through ---------- */
const RIDES={buggy:{n:'The dune buggy',s:'It went through every puddle on purpose',say:'“I may have found some mud. All of it, actually.”'},chair:{n:'The power chair',s:'Wheels deserve a spa day, too',say:'“Roll in, roll out, look good doing it.”'},crutch:{n:'My crutches',s:'They ride on the little cart',say:'“These two did all the work today. They go first.”'}};
/* seconds, then where along the tunnel: in, soap, scrub, rinse, dry, out */
const PATH=[[0,8.4],[1.6,3.6],[3.4,2.2],[5,-.4],[10.5,-.9],[12,-3.6],[14,-4.2],[15.2,-6.4],[19,-6.9],[20.8,-12]],END=22.4;
const where=t=>{for(let i=1;i<PATH.length;i++)if(t<PATH[i][0]){const a=PATH[i-1],b=PATH[i],k=(t-a[0])/(b[0]-a[0]),e=k*k*(3-2*k);return a[1]+(b[1]-a[1])*e}return PATH[PATH.length-1][1]};
const STEP=[[0,'Rolling in. Windows up!'],[2.2,'Soap! So much soap.'],[4.6,'Scrub time. Tap the button to help!'],[11,'Rinse. Hold your nose.'],[14.6,'The dryer. Watch the cape!'],[19.2,'Look at that shine!']];
/* ---------- panel ---------- */
function panel(html){busy=true;hud.innerHTML=html;hud.classList.add('on');hud.scrollTop=0;document.body.classList.add('climbing');const x=hud.querySelector('[data-x]');if(x){x.onclick=()=>quit();x.focus({preventScroll:true})}hud.querySelectorAll('[data-ride]').forEach(b=>b.onclick=()=>wash(b.dataset.ride));hud.querySelectorAll('[data-field]').forEach(b=>b.onclick=flowers);hud.querySelectorAll('[data-menu]').forEach(b=>b.onclick=menu)}
const head=t=>`<header><h2 class="bang" id="waName">${t}</h2><button class="w" data-x>Leave</button></header>`;
function menu(){stop();X.stand('wash',innerWidth/innerHeight<.8?WX+2:WX+4.5,15.5,innerWidth/innerHeight<.8?.1:.12,innerWidth/innerHeight<.8?-.12:.04);window.MHC&&MHC('wash','Stand Tall Carwash opened');
 panel(head('Stand Tall Carwash')+`<p class="say">What's muddy today?</p><div class="col">${Object.entries(RIDES).map(([k,o])=>`<button class="w" data-ride="${k}"><b>${o.n}</b><small>${o.s}</small></button>`).join('')}</div><div class="row"><button data-field>Visit the sunflowers</button></div><p class="tiny">Free. You can't get it wrong, and it always comes out clean.</p>`)}
function wash(k){stop();if(!G)return;dress(k);run={k,t:0,n:0,boost:0,step:-1};X.walk();airOn(500,.012);
 panel(head('Stand Tall Carwash')+`<p class="say" role="status">${esc(RIDES[k].say)}</p><div class="row"><button data-scrub style="flex:1;font-size:24px;min-height:64px">Scrub!</button></div><p class="tiny"><span data-n>0</span> spots scrubbed by you. The brushes get the rest.</p>`);
 const b=hud.querySelector('[data-scrub]');b.onclick=scrub;b.focus({preventScroll:true})}
function scrub(){if(!run)return;run.boost=Math.min(3,run.boost+1);const left=mud.filter(m=>m.visible);if(left.length){left[Math.random()*left.length|0].visible=false;run.n++;pop();const e=hud.querySelector('[data-n]');if(e)e.textContent=run.n}else tone(900,.12,1400,.05)}
function done(){const k=run.k,n=run.n,first=D.day!=today();airOff();cheer();if(first){D.day=today();LIFE.reward(LIFE.mine()?'mine':'hero',{courage:8,rest:8},1)}D.n++;save();run.over=true;
 panel(head('All clean!')+`<p class="say" role="status">“Muddy means you went somewhere. Now stand tall, sit tall or roll tall. They all count.”</p><p class="tiny">${n?`You scrubbed ${n} spot${n==1?'':'s'} yourself.`:'You let the brushes do it. Resting is allowed.'}${first?' <b>+1 paper coin.</b>':''}</p><div class="row"><button data-menu>Wash something else</button><button class="w" data-field>Visit the sunflowers</button></div>`)}
/* ---------- the field ---------- */
const COL={gold:['Gold',0xffc51f],red:['Red',0xb8401c],cream:['Cream',0xfff0b8]};
function flowers(say){stop();const tall=innerWidth/innerHeight<.8;X.stand('wash',FX,tall?10.5:9.6,tall?0:-.16,tall?-.16:.02);const can=D.sun!=today();window.MHC&&MHC('sunflowers','Sunflower field opened');
 panel(head('The Sunflower Field')+`<p class="say" role="status">${typeof say=='string'?say:'Marigold: “They turn to face the light. Nobody has to tell them how.”'}</p><div class="row"><button data-photo>Take a picture</button><button class="w" data-sit>Just look</button></div>${can?`<p class="tiny"><b>Plant one.</b> Think of somebody, then pick a color.</p><div class="row">${Object.entries(COL).map(([k,o])=>`<button class="w" data-c="${k}">${o[0]}</button>`).join('')}</div>`:`<p class="tiny">${window.REHAB?'One flower per visit.':'You planted one today. Come back tomorrow for another.'}</p>`}<p class="tiny">${D.plants.length?`${D.plants.length} of these ${D.plants.length==1?'is':'are'} yours, up front. `:''}${window.REHAB?'Nothing is saved. They go away when the page reloads.':'Yours are saved on this device only.'}</p><div class="row"><button class="w" data-menu>Go to the car wash</button></div>`);
 hud.querySelector('[data-photo]').onclick=photo;hud.querySelector('[data-sit]').onclick=()=>{close();X.stand('wash',FX,5.2,0,.02)};
 hud.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{D.sun=today();D.plants=D.plants.concat(b.dataset.c).slice(-24);save();mine();LIFE.reward(LIFE.mine()?'mine':'hero',{connection:10},1);[392,523,659].forEach((f,i)=>setTimeout(()=>tone(f,.3,0,.08,'triangle'),i*120));flowers('Marigold: “Planted! Somebody just got a little more sunshine.” +1 paper coin')})}
/* stand the visitor's hero beside Marigold, take one clean picture, then frame it like a postcard */
function photo(){const me=LIFE.mine()||X.person('hero');shot={t:0};X.walk();G.pal.visible=true;const c=G.palC,g=c.getContext('2d');g.clearRect(0,0,512,512);const go=()=>{G.palT.needsUpdate=true;if(shot&&!shot.go)shot.go=1};X.portrait(g,me,0,0,512,go);setTimeout(go,900);
 panel(head('Say sunflower!')+`<p class="say" role="status">Hold still...</p>`)}
function frame(url){const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),W=1080,H=1080,ih=850,k=Math.max((W-80)/im.width,ih/im.height),sw=(W-80)/k,sh=ih/k,g=c.getContext('2d');c.width=W;c.height=H;g.fillStyle='#fff8e6';g.fillRect(0,0,W,H);g.drawImage(im,(im.width-sw)/2,(im.height-sh)*.5,sw,sh,40,40,W-80,ih);g.strokeStyle='#1d1d1d';g.lineWidth=8;g.strokeRect(40,40,W-80,ih);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#b3131f';g.font='84px '+F;g.fillText('I STOPPED FOR THE SUNFLOWERS',W/2,952,W-90);g.fillStyle='#1d1d1d';g.font='700 34px system-ui,sans-serif';g.fillText(window.REHAB?'Silo Mode':'Silo Mode · MuscleHeroHQ.fit',W/2,1028);
  c.toBlob(b=>{if(!b)return flowers();const u=URL.createObjectURL(b),fl=new File([b],'sunflowers.jpg',{type:'image/jpeg'}),can=!window.REHAB&&navigator.canShare&&navigator.canShare({files:[fl]});shot=null;G.pal.visible=false;
   panel(head('Got it!')+`<img src="${u}" alt="Your picture in the sunflower field, next to Marigold" style="display:block;width:100%;height:auto;border-radius:8px;margin:8px 0"><div class="row">${can?'<button data-share>Share my picture</button>':''}<button class="w" data-field>Back to the field</button></div><p class="tiny">To keep it, press and hold the picture.</p>`);
   const s=hud.querySelector('[data-share]');if(s)s.onclick=()=>navigator.share({files:[fl],text:'I stopped for the sunflowers in Silo Mode. https://muscleherohq.fit/spartan-hq/?sunflowers'}).catch(()=>{})},'image/jpeg',.9)};im.src=url}
function stop(){run=null;shot=null;airOff();if(G){G.pal.visible=false;park()}}
function close(){busy=false;hud.classList.remove('on');hud.innerHTML='';document.body.classList.remove('climbing')}
function quit(){if(!busy&&!run&&!shot)return;const r=run||shot;stop();close();if(r)HQUI.goTo('wash')}
/* ---------- building it ---------- */
let mud=[],foam=[],rain=[],brushes=[],sways=[],fans=[],tube=[],own=[],posts=[];
function dress(k){Object.entries(G.ride).forEach(([n,m])=>m.visible=n==k);G.car.visible=true;G.cape.scale.set(1,1,1);mud.forEach(m=>m.visible=true);foam.forEach(m=>m.visible=false);if(!G.faced){G.faced=1;const g=G.headC.getContext('2d');X.portrait(g,X.person('hero'),-620,-30,1750,()=>G.headT.needsUpdate=true)}G.rider.visible=k!='crutch'}
function park(){if(!G)return;dressed();G.car.position.set(WX,0,8.4);G.car.rotation.y=0}
function dressed(){Object.entries(G.ride).forEach(([n,m])=>m.visible=n=='buggy');G.rider.visible=false;mud.forEach(m=>m.visible=true);foam.forEach(m=>m.visible=false);rain.forEach(m=>m.visible=false);G.cape.scale.set(1,1,1)}
function build(k){K=k;const{S,box,cyl,mesh,lam,signs,taps,redraw,sprite}=k,g=new THREE.Group();g.position.set(DIR[0]*R,0,DIR[1]*R);g.rotation.y=-A;S.add(g);site.pos=g.position;field.pos=new THREE.Vector3(FX,0,0).applyAxisAngle(new THREE.Vector3(0,1,0),-A).add(g.position);
 const at=(x,y,z,p)=>{const q=new THREE.Group();q.position.set(x,y,z);(p||g).add(q);return q},tapOn=(o,v)=>{o.traverse(m=>{if(m.isMesh){m.userData.wash=v;taps.push(m)}});return o};
 const board=(p,w,h,W,H,x,y,z,v,paint)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const d=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.anisotropy=8;const f=()=>{d.textAlign='center';d.textBaseline='middle';paint(d,W,H);t.needsUpdate=true};f();redraw.push(f);const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}),x,y,z,p);m.userData.wash=v;taps.push(m);return m};
 const pick=(a)=>a[Math.random()*a.length|0];
 /* the road in and its sign */
 {const len=R-38,r=mesh(new THREE.PlaneGeometry(4.4,len),lam(0x55585f),DIR[0]*(30+len/2),.006,DIR[1]*(30+len/2));r.rotation.set(-Math.PI/2,0,-A);for(let d=32.5;d<R-10;d+=2.6){const m=mesh(new THREE.PlaneGeometry(.18,1.3),lam(0xffd23f),DIR[0]*d,.014,DIR[1]*d);m.rotation.set(-Math.PI/2,0,-A)}
  const p=new THREE.Group();p.position.set(DIR[0]*30.2+SIDE[0]*-3.3,0,DIR[1]*30.2+SIDE[1]*-3.3);p.rotation.y=-A;S.add(p);cyl(p,.09,2.5,0x33363d,0,1.25,-.1);signs.push(board(p,3,1,480,160,0,2.6,.05,'go',(d,w,h)=>{d.fillStyle='#0b6aa8';d.fillRect(0,0,w,h);d.fillStyle='#ffd23f';d.font='66px '+F;d.fillText('STAND TALL CARWASH',w/2,62,w-24);d.fillStyle='#fff';d.font='700 32px system-ui,sans-serif';d.fillText('and sunflowers',w/2,126)}))}
 /* flat ground everywhere, so wheels roll right through */
 box(g,11.4,.05,28,0xcfd3d6,WX,.02,-1.5);box(g,4.2,.04,27,0x6a6e75,WX,.04,-1.6);box(g,9,.05,4,0xd9b98a,4.6,.03,10.2);
 /* the tunnel: see-through on purpose */
 const W=5.4,L0=4.4,L1=-8.2,H=4.3,mid=(L0+L1)/2,len=L0-L1,glass=new THREE.MeshLambertMaterial({color:0xbfe6ff,transparent:true,opacity:.22,depthWrite:false});
 [-1,1].forEach(q=>{const x=WX+q*W/2;box(g,.18,.7,len,0x0b6aa8,x,.35,mid);box(g,.22,.1,len,0xffd23f,x,.72,mid);mesh(new THREE.BoxGeometry(.05,H-1,len),glass,x,H/2+.25,mid,g);[L0,1.25,-1.9,-5.05,L1].forEach(z=>{const m=box(g,.24,H,.24,0xf4f4ee,x,H/2,z);if(q>0)posts.push(m)})});
 box(g,W+.9,.26,len+.9,0x0b6aa8,WX,H+.1,mid);box(g,W+1,.12,len+1,0xffd23f,WX,H-.05,mid);
 [L0,L1].forEach(z=>{box(g,W+.6,1,.3,0x0b6aa8,WX,H+.45,z)});
 const big=board(g,8.6,2.1,1376,336,WX,H+2.05,L0+.3,'menu',(d,w,h)=>{d.fillStyle='#0b6aa8';d.fillRect(0,0,w,h);d.strokeStyle='#ffd23f';d.lineWidth=16;d.strokeRect(14,14,w-28,h-28);d.fillStyle='#fff';d.font='168px '+F;d.fillText('STAND TALL',w/2,128,w-80);d.fillStyle='#ffd23f';d.font='104px '+F;d.fillText('CARWASH',w/2,256)});signs.push(big,box(g,8.8,2.3,.16,0x1d1d1d,WX,H+2.05,L0+.18));
 signs.push(board(g,W-.5,.62,768,96,WX,H+.45,L0+.17,'menu',(d,w,h)=>{d.fillStyle='#0b6aa8';d.fillRect(0,0,w,h);d.fillStyle='#fff';d.font='64px '+F;d.fillText('MUD IS PROOF YOU WENT SOMEWHERE',w/2,h/2+4,w-20)}));
 /* soap curtain */
 for(let i=0;i<13;i++){const m=box(g,.26,2.5,.05,[0xff7fb0,0x8fd0ff,0xfff0b8][i%3],WX-2.1+i*.35,H-1.45,3);sways.push({m,k:i*.5,a:.16,ax:'x'})}
 /* giant brushes: two that stand, one that rolls */
 const brush=(x,y,z,c,lie)=>{const b=at(x,y,z);const geo=new THREE.CylinderGeometry(.1,.1,lie?4.2:3.1,8);mesh(geo,lam(0xdddddd),0,0,0,b);const n=lie?13:10;for(let i=0;i<n;i++)for(let j=0;j<10;j++){const a=j/10*6.283+i*.3,m=mesh(new THREE.BoxGeometry(.62,.16,.1),lam((i+j)%2?c:0xffd23f),Math.cos(a)*.42,(i-(n-1)/2)*(lie?.31:.3),-Math.sin(a)*.42,b);m.rotation.y=a}if(lie)b.rotation.z=Math.PI/2;brushes.push({b,lie,x,y});return b};
 brush(WX-2,1.75,-.6,0xe63946);brush(WX+2,1.75,-.6,0xe63946);brush(WX,3.25,-.6,0x2b8fd6,true);
 /* rinse arch and dryer */
 [-1,1].forEach(q=>cyl(g,.07,3.6,0x9aa0a8,WX+q*2.2,1.9,-3.8));box(g,4.5,.12,.12,0x9aa0a8,WX,3.65,-3.8);
 const wg=new THREE.BoxGeometry(.04,.3,.04),wm=new THREE.MeshBasicMaterial({color:0xd8f2ff});for(let i=0;i<70;i++){const m=mesh(wg,wm,0,0,0,g);m.visible=false;rain.push(m)}
 [-1.3,0,1.3].forEach(x=>{const f=at(WX+x,3.7,-6.9);cyl(f,.55,.5,0x33363d,0,0,0);const b=at(0,-.27,0,f);[0,1,2].forEach(i=>{const m=box(b,.95,.04,.18,0xffd23f,0,0,0);m.rotation.y=i*Math.PI/3});fans.push(b)});
 /* what gets washed. Everything faces -z */
 const car=at(WX,0,8.4),buggy=at(0,0,0,car),chair=at(0,0,0,car),cart=at(0,0,0,car);const wheel=(p,x,z,r,w)=>{const m=mesh(new THREE.CylinderGeometry(r,r,w,18),lam(0x26262b),x,r,z,p);m.rotation.z=Math.PI/2;const h=mesh(new THREE.CylinderGeometry(r*.5,r*.5,w+.03,10),lam(0xffd23f),x,r,z,p);h.rotation.z=Math.PI/2;return m};
 {box(buggy,1.5,.34,2.7,0xe8743b,0,.72,0);box(buggy,1.2,.3,.8,0xe8743b,0,.98,-.95);box(buggy,.9,.8,.14,0x26262b,0,1.15,.62);[[-.95,-1,.46],[.95,-1,.46],[-.98,.95,.56],[.98,.95,.56]].forEach(([x,z,r])=>wheel(buggy,x,z,r,.4));[-.66,.66].forEach(x=>{box(buggy,.08,1.35,.08,0x1d4fa8,x,1.55,.7);box(buggy,.08,.08,1.5,0x1d4fa8,x,2.2,0);const m=box(buggy,.08,1.2,.08,0x1d4fa8,x,1.6,-.75);m.rotation.x=.25});box(buggy,1.4,.08,.08,0x1d4fa8,0,2.2,.7);[-.42,.42].forEach(x=>{const m=mesh(new THREE.SphereGeometry(.14,10,8),new THREE.MeshBasicMaterial({color:0xfff6c8}),x,1,-1.36,buggy)})}
 {box(chair,.95,.34,1.15,0x1d4fa8,0,.5,.05);box(chair,.9,.16,.85,0x26262b,0,.78,.05);box(chair,.9,1,.14,0x26262b,0,1.3,.52);[-.52,.52].forEach(x=>box(chair,.12,.1,.7,0x26262b,x,1.14,.1));cyl(chair,.03,.2,0xe63946,.52,1.28,-.2);box(chair,.7,.07,.4,0x9aa0a8,0,.24,-.75);[[-.56,.3,.38],[.56,.3,.38],[-.46,-.52,.2],[.46,-.52,.2]].forEach(([x,z,r])=>wheel(chair,x,z,r,.18));cyl(chair,.02,1.3,0xffffff,-.44,2,.6);const f=box(chair,.5,.3,.02,0xffd23f,-.2,2.5,.6)}
 {box(cart,1.5,.16,2.1,0xb3131f,0,.5,0);[[-.7,-.75,.28],[.7,-.75,.28],[-.7,.75,.28],[.7,.75,.28]].forEach(([x,z,r])=>wheel(cart,x,z,r,.2));[-.34,.34].forEach((x,i)=>{const q=at(x,.6,0,cart);q.rotation.z=i?-.1:.1;cyl(q,.05,2.1,i?0x2a62d6:0xd8232f,0,1.05,0);box(q,.09,.09,.45,0x26262b,0,1.35,-.18);const r=mesh(new THREE.TorusGeometry(.2,.055,8,16,4.6),lam(0x26262b),0,2.2,-.06,q);r.rotation.x=Math.PI/2;cyl(q,.09,.14,0x1d1d1d,0,.02,0);for(let j=0;j<4;j++){const s=mesh(new THREE.TorusGeometry(.1,.025,6,12),lam(0xffc93c),0,.22+j*.09,0,q);s.rotation.x=Math.PI/2}[-1,1].forEach(e=>{const y=1.75;mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),e*.05,y,-.05,q)})})}
 /* Muscle Hero rides along: paper head, blue tee, big cape */
 const rider=at(0,0,0,car),headC=document.createElement('canvas');headC.width=headC.height=512;const headT=new THREE.CanvasTexture(headC);
 box(rider,.72,.8,.34,0x2e6fd8,0,1.28,.25);[-1,1].forEach(q=>{const a=box(rider,.2,.66,.2,0xf2c9a0,q*.46,1.3,-.02);a.rotation.x=.8});mesh(new THREE.CircleGeometry(.17,18),lam(0xffc93c),0,1.4,.425,rider);const cape=at(0,1.62,.44,rider);{const m=mesh(new THREE.SphereGeometry(.5,14,10),lam(0xe63946),0,-.5,.08,cape);m.scale.set(.8,1.05,.16)}
 const hd=mesh(new THREE.PlaneGeometry(1.5,1.5),new THREE.MeshBasicMaterial({map:headT,transparent:true,alphaTest:.05,side:THREE.DoubleSide}),0,2.25,.2,rider);rider.visible=false;
 /* mud and foam live on the car, whatever it is */
 const mg=new THREE.SphereGeometry(.2,8,6),mm=lam(0x6b4423),fm=new THREE.MeshLambertMaterial({color:0xffffff});
 for(let i=0;i<22;i++){const q=i%2?1:-1,m=mesh(mg,mm,i<16?q*rnd(.5,.82):rnd(-.6,.6),rnd(.35,1.2),i<16?rnd(-1.1,1.1):pick([-1.1,1.05]),car);m.scale.set(rnd(.5,1),rnd(.6,1.3),rnd(.7,1.5));mud.push(m)}
 for(let i=0;i<46;i++){const m=mesh(mg,fm,rnd(-.95,.95),rnd(.4,1.75),rnd(-1.3,1.2),car);m.userData.s=rnd(.6,1.5);m.visible=false;foam.push(m)}
 tapOn(buggy,'menu');tapOn(cart,'menu');
 /* the dancing tube man out front. He flops, then he stands tall. */
 const tb=at(WX-5,0,7.4);cyl(tb,.5,.5,0x33363d,0,.25,0);for(let i=0;i<7;i++){const s=at(0,0,0,tb);mesh(new THREE.CylinderGeometry(.3-i*.012,.31-i*.012,.68,12),lam(0xe63946),0,0,0,s);if(i==4)[-1,1].forEach(q=>{const a=at(q*.28,.1,0,s);a.userData.q=q;mesh(new THREE.CylinderGeometry(.09,.12,1.3,8),lam(0xe63946),0,.6,0,a);s.userData.arms=(s.userData.arms||[]).concat(a)});if(i==6){const c=document.createElement('canvas');c.width=c.height=128;const d=c.getContext('2d');d.fillStyle='#e63946';d.fillRect(0,0,128,128);d.fillStyle='#fff';[40,88].forEach(x=>{d.beginPath();d.arc(x,46,17,0,7);d.fill()});d.fillStyle='#111';[42,86].forEach(x=>{d.beginPath();d.arc(x,49,8,0,7);d.fill()});d.strokeStyle='#111';d.lineWidth=8;d.beginPath();d.arc(64,72,28,.2,2.94);d.stroke();mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}),0,.02,.27,s)}tube.push(s)}tapOn(tb,'menu');
 /* ---- sunflowers ---- one shape, many copies, so it stays light on a tablet */
 const dirt=box(g,18.5,.06,17,0x8a6238,FX,.01,-1.2);box(g,3,.05,17.6,0xe2c79a,FX,.045,-1);box(g,6.4,.05,4,0xe2c79a,FX,.05,-.6);
 const petal=(()=>{const s=new THREE.Shape();for(let i=0;i<=28;i++){const a=i/28*6.2832,r=i%2?.5:.33;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return new THREE.ShapeGeometry(s)})(),leaf=(()=>{const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.24,.2,.55,.06);s.quadraticCurveTo(.26,-.12,0,0);return new THREE.ShapeGeometry(s)})();
 const spots=[];for(let r=0;r<13;r++)for(let c=0;c<15;c++){const x=FX-8.6+c*1.23+rnd(-.3,.3),z=6.4-r*1.2+rnd(-.28,.28);if(Math.abs(x-FX)<1.75||Math.abs(x-FX)<3.5&&Math.abs(z+.6)<2.5||Math.abs(x-FX)>8.9)continue;spots.push([x,z,rnd(.85,1.25)*(z>3?.8:1),rnd(-.35,.35)])}
 const o=new THREE.Object3D(),GR=4;for(let q=0;q<GR;q++){const mySpots=spots.filter((_,i)=>i%GR==q),h=at(0,0,0),inst=(geo,mat,put)=>{const m=new THREE.InstancedMesh(geo,mat,mySpots.length);mySpots.forEach((p,i)=>{o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1);put(p,i);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;h.add(m);return m};
  inst(new THREE.CylinderGeometry(.045,.06,1.75,6),lam(0x4f8a2f),([x,z,s])=>{o.position.set(x,.87*s,z);o.scale.set(1,s,1)});
  [0,1].forEach(w=>inst(leaf,new THREE.MeshLambertMaterial({color:0x5fa03a,side:THREE.DoubleSide}),([x,z,s,a])=>{o.position.set(x,(.7+w*.35)*s,z);o.rotation.set(-.5,w*Math.PI+a,0);o.scale.setScalar(s)}));
  inst(petal,new THREE.MeshBasicMaterial({color:0xffc21a,side:THREE.DoubleSide}),([x,z,s,a])=>{o.position.set(x,1.78*s,z+.07);o.rotation.set(-.12,a,a*3);o.scale.setScalar(s)});
  inst(new THREE.SphereGeometry(.2,10,8),lam(0x5a3418),([x,z,s,a])=>{o.position.set(x,1.78*s,z+.08);o.rotation.set(-.12,a,0);o.scale.set(s,s,s*.35)});
  sways.push({m:h,k:q*1.6,a:.012,ax:'z'})}
 /* a low fence with a wide gate, a bench with room for a chair, and the sign */
 [-1,1].forEach(q=>{for(let i=0;i<5;i++)box(g,.1,.7,.1,0xfffaf0,FX+q*(2.3+i*1.7),.35,7.7);box(g,6.9,.08,.05,0xfffaf0,FX+q*5.7,.56,7.7);box(g,6.9,.08,.05,0xfffaf0,FX+q*5.7,.3,7.7)});
 box(g,1.6,.1,.5,0x8a5a2b,FX-2,.5,-2.3);box(g,1.6,.5,.08,0x8a5a2b,FX-2,.85,-2.55);[-.65,.65].forEach(x=>box(g,.1,.46,.4,0x33363d,FX-2+x,.24,-2.3));
 [-2.2,2.2].forEach(x=>cyl(g,.09,3.5,0x5d3a1a,FX+x,1.75,7.75));signs.push(board(g,5,1.05,960,200,FX,3.55,7.82,'field',(d,w,h)=>{d.fillStyle='#7a5200';d.fillRect(0,0,w,h);d.strokeStyle='#ffd23f';d.lineWidth=10;d.strokeRect(9,9,w-18,h-18);d.fillStyle='#ffd23f';d.font='112px '+F;d.fillText('THE SUNFLOWER FIELD',w/2,78,w-60);d.fillStyle='#fff';d.font='700 40px system-ui,sans-serif';d.fillText('Stop and look. Nobody\'s rushing you.',w/2,158,w-60)}),box(g,5.1,1.15,.08,0x1d1d1d,FX,3.55,7.76));
 const mc=CREW.find(c=>/marigold/.test(c.img||''));let mari=null;if(mc){mari=sprite({id:'sunmari',who:'Marigold',img:mc.img,job:'Keeper of the sunflowers'},1.9,1.9*680/512,FX+.95,-.6,g);mari.userData.wash='field'}
 const palC=document.createElement('canvas');palC.width=palC.height=512;const palT=new THREE.CanvasTexture(palC),pal=mesh(new THREE.PlaneGeometry(2.1,2.1),new THREE.MeshBasicMaterial({map:palT,transparent:true,alphaTest:.05,side:THREE.DoubleSide}),FX-.95,1.15,-.45,g);pal.visible=false;
 tapOn(dirt,'field');
 G={g,car,hd,ride:{buggy,chair,crutch:cart},rider,cape,headC,headT,pal,palC,palT,petal};dressed();mine();return site}
/* the ones this visitor planted, in a row by the path */
function mine(){if(!G)return;own.forEach(m=>G.g.remove(m));own=D.plants.map((k,i)=>{const q=new THREE.Group(),c=(COL[k]||COL.gold)[1],s=i%2?1:-1,r=i>>1;q.position.set(FX+s*(1.66+.0*r),0,6.6-r*.95);if(Math.abs(q.position.z+.6)<2.4)q.position.x=FX+s*3.3;K.cyl(q,.05,1.5,0x3f7f2a,0,.75,0);K.mesh(G.petal,new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}),0,1.6,.08,q);const m=K.mesh(new THREE.SphereGeometry(.2,10,8),K.lam(0x4a2a12),0,1.6,.09,q);m.scale.z=.35;G.g.add(q);return q})}
/* ---------- every frame ---------- */
function tick(dt,t,still){if(!G)return;const s=t/1000;still=still||calm;
 sways.forEach(w=>w.m.rotation[w.ax]=still?0:Math.sin(s*1.3+w.k)*w.a);
 {const up=run||still?1:cl(.5+Math.sin(s*.9)*1.1);let x=0,y=.8,a=0;tube.forEach((m,i)=>{a+=still?0:(Math.sin(s*3.4-i*.7)*.13+Math.sin(s*1.9+i)*.1)*(1.25-up)+Math.sin(s*5-i)*.02;m.position.set(x,y,0);m.rotation.z=a;x-=Math.sin(a)*.62;y+=Math.cos(a)*.62;(m.userData.arms||[]).forEach(r=>{r.rotation.z=-r.userData.q*(.5+.5*up*-.6+.5)+(still?0:Math.sin(s*6+r.userData.q)*.35)})})}
 const on=run&&!run.over,T=on?run.t:0,spin=on&&T>4.4&&T<11.2?6+run.boost*3:still?0:.5;brushes.forEach((b,i)=>{b.b.rotation[b.lie?'x':'y']+=dt*spin*(i%2?-1:1);if(!b.lie){const q=on&&T>4.6&&T<11?1:0,x=b.x+(WX-b.x)*q*.42;b.b.position.x+=(x-b.b.position.x)*Math.min(1,dt*3)}else{const y=on&&T>4.6&&T<11?2.75:3.25;b.b.position.y+=(y-b.b.position.y)*Math.min(1,dt*3)}});
 const blow=on&&T>14.4&&T<19.4;fans.forEach(f=>f.rotation.y+=dt*(blow?26:still?0:1.2));
 posts.forEach(m=>m.visible=!run);if(!run)return;
 if(!run.over)run.t+=dt;run.boost=Math.max(0,run.boost-dt*1.6);const z=where(run.t);G.car.position.z=z;G.car.position.y=still?0:on&&T>4.8&&T<10.6?Math.abs(Math.sin(s*9))*.05:0;
 const st=STEP.filter(q=>run.t>=q[0]).length-1;if(st!=run.step&&!run.over){run.step=st;const e=hud.querySelector('.say');if(e&&st>0&&STEP[st][1])e.textContent=st==4&&run.k=='crutch'?'The dryer. Hang on, you two!':STEP[st][1];[[500,.012],[900,.03],[700,.05],[2600,.07],[420,.09],[400,.01]][st]&&airOn(...[[500,.012],[900,.03],[700,.05],[2600,.07],[420,.09],[400,.01]][st])}
 const fo=cl((run.t-2.4)/2.2)-cl((run.t-11.6)/2);foam.forEach((m,i)=>{const v=cl(fo*1.5-i/foam.length*.5);m.visible=v>.02;m.scale.setScalar(v*m.userData.s*(1+(still?0:Math.sin(s*3+i)*.08)))});
 if(run.t>5&&!run.over){const keep=Math.ceil(mud.length*(1-cl((run.t-5)/7.4)));const left=mud.filter(m=>m.visible);if(left.length>keep)left[0].visible=false}
 const wet=run.t>11.2&&run.t<14.6;rain.forEach(m=>{if(!wet){m.visible=false;return}if(!m.visible||m.position.y<.1){m.visible=true;m.position.set(WX+rnd(-2,2),rnd(still?.3:2.6,3.6),-3.8+rnd(-.9,.9))}if(!still)m.position.y-=dt*9});
 const puff=blow?cl((run.t-14.8)/1.6):cl(1-(run.t-19.4)/.7)*(run.t>19.4?1:0);G.cape.scale.set(1+puff*1.9,1+puff*1.1,1+puff*9+(blow&&!still?Math.sin(s*30)*.25:0));G.cape.position.y=1.62+puff*.55;G.hd.scale.x=run.t>19.7?-1:1;
 if(run.t>=END&&!run.over)done()}
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
/* ---------- the camera rides beside the car, or stands still for the picture ---------- */
const V=typeof THREE!='undefined',cp=V&&new THREE.Vector3(),ct=V&&new THREE.Vector3(),Y=V&&new THREE.Vector3(0,1,0),cm=V&&new THREE.Matrix4(),cq=V&&new THREE.Quaternion();let first=true;
function cam(dt){if(!run&&!shot){first=true;return null}let p,l;const tall=innerWidth/innerHeight<.8;
 if(shot){p=new THREE.Vector3(FX,tall?1.9:1.75,tall?6.4:4.3);l=new THREE.Vector3(FX,tall?.7:1.45,-.6);first=true}
 else{const t=run.t,z=where(t),e=cl((t-18.4)/2.6),k=tall?1.45:1,ox=tall?0:-.9;const a=.95+e*1.5+(t<5?(1-cl(t/3.5))*-.55:0),d=(5.6+e*.4)*k;p=new THREE.Vector3(WX+Math.sin(a)*d,2.3+e*.1,z+Math.cos(a)*d);l=new THREE.Vector3(WX+(tall?0:Math.cos(a)*1.3),tall?.2:1.35,z-(tall?0:Math.sin(a)*1.3))}
 if(first){cp.copy(p);ct.copy(l);first=false}else{const s=Math.min(1,dt*3.4);cp.lerp(p,s);ct.lerp(l,s)}
 const wp=cp.clone().applyAxisAngle(Y,-A).add(site.pos),wl=ct.clone().applyAxisAngle(Y,-A).add(site.pos);cm.lookAt(wp,wl,Y);cq.setFromRotationMatrix(cm);
 if(shot){shot.t+=dt;if(shot.go&&shot.t>2.4&&!shot.done){shot.done=1;const say=hud.querySelector('.say');tone(1800,.05,900,.12,'square');setTimeout(()=>{if(shot)frame(X.snap())},0);if(say)say.textContent='Click!'}}
 return{p:wp,q:cq}}
const clear=(x,z)=>{const d=x*DIR[0]+z*DIR[1],l=x*SIDE[0]+z*SIDE[1];return!(d>28&&d<52&&Math.abs(l)<4.5||d>=50&&d<82&&l>-11&&l<24)};
/* direct links: ?carwash and ?sunflowers */
addEventListener('load',()=>setTimeout(()=>{const q=new URLSearchParams(location.search);if(!X)return;if(q.has('carwash')){HQUI.goTo('wash');setTimeout(menu,1500)}else if(q.has('sunflowers')){HQUI.goTo('wash');setTimeout(flowers,1500)}},450));
const tap=v=>v=='go'?HQUI.goTo('wash'):v=='field'?flowers():menu();
const c2=[DIR[0]*(R+2)+SIDE[0]*FX,DIR[1]*(R+2)+SIDE[1]*FX];
return{site,field,build,tick,cam,menu,wash,flowers,photo,quit,bump:()=>{if(run||shot)stop();if(busy)close()},clear,tap,init:x=>X=x,trail:{dir:DIR,side:SIDE,end:R-7,mid:R-9,r:6.5},trail2:(()=>{const r=Math.hypot(...c2),d=[c2[0]/r,c2[1]/r];return{dir:d,side:[-d[1],d[0]],end:0,mid:r+4,r:11.5}})(),get riding(){return!!(run||shot)},get open(){return busy},_:()=>({run,shot,G,set:t=>{if(run)run.t=t}})}})();
