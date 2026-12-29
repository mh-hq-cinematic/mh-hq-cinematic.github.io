/* Spartan Course HQ: a floor plan you can walk through. */
(()=>{
const $=i=>document.getElementById(i),HERO={id:'hero',who:'Muscle Hero',img:'muscle-hero.png',job:'Head of the Course',does:'Runs the whole floor. Kyle makes the calls; the crew handles the repeat work so his energy goes into the stories.'};
const PHONE={id:'phone',who:'The Phone Desk',job:'Opening later',does:'This desk is empty for now. One day a crew member here could handle phone calls.'};
const byId=Object.fromEntries(CREW.map(c=>[c.id,c])),st=Object.fromEntries(STATIONS.map(s=>[s.id,s]));
const person=id=>id=='mine'?LIFE.mine():LOBBY.who(id)||WALL.who(id)||byId[id];
let last={};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- panels: these work even without 3D ---------- */
const tally=(n,t)=>window.MHC&&MHC(n,t),isSign=c=>/^(sp|h)-/.test(c.id),signName=c=>c.open?'Open spot':c.who;
const esc=t=>t.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const voice=new Audio(),turn={};let back=null;
function close(){TOUR.bump();STREET.bump();TOWERS.bump();PAVING.bump();FAIR.bump();$('card').classList.remove('on');$('roster').classList.remove('on');LIFE.hide();DRIVE.hide();voice.pause();if(back&&back.isConnected)back.focus();back=null}
function openCard(c){if(!$('card').classList.contains('on')&&!$('roster').classList.contains('on'))back=document.activeElement;$('roster').classList.remove('on');LIFE.hide();voice.pause();
 const life=LIFE.has(c.id),n=c.when&&CLOCK.next(c),l=last[c.id],to=(c.to||[]).map(i=>byId[i]),card=$('card');
 card.innerHTML=`<div class="top"><canvas width="184" height="184" aria-hidden="true"></canvas><div><h2 class="bang" id="cName">${esc(c.who)}</h2><p class="job">${esc(c.job)}${c.s?' · '+esc(st[c.s].n):''}</p>${c.s&&SPONSORS[c.s]?`<p class="job" style="font-weight:500">Station sponsor: ${esc(SPONSORS[c.s].who)}</p>`:''}</div></div>${LIFE.block(c)}<p id="quote"></p>${life&&c.when?'<h3 class="bang shelf">On the job</h3>':''}<p>${esc(c.does)}</p>`+
 (n?`<dl><dt>Next run</dt><dd>${CLOCK.say(n)} ET</dd>${l?`<dt>Last run</dt><dd>${CLOCK.say(new Date(l))} ET</dd>`:''}</dl>`:'')+
 (c.groups||[]).map(q=>`<div class="cause"><h3 class="bang">${esc(q.h)}</h3><p>${esc(q.p)}</p><div class="row">${q.links.map(([t,u],i)=>`<a class="b${i?' w':''}" href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join('')}</div></div>`).join('')+
 (c.pics?`<h3 class="bang shelf">Take a closer look <span>swipe →</span></h3><div class="pics">${c.pics.items.map(([f,t,a])=>`<a href="${c.pics.url}" target="_blank" rel="noopener sponsored"><img src="../crutches/${f}.jpg" alt="${esc(a)}" width="900" height="900" loading="lazy">${esc(t)}</a>`).join('')}</div>`:'')+(c.tip?`<p><b>${esc(c.tip)}</b></p>`:'')+(c.fine?`<p class="fine">${esc(c.fine)}</p>`:'')+`<div class="row">${c.screen?DRIVE.channels.map(q=>`<button data-tv="${q.id}">${esc(q.n)}</button>`).join(''):''}${c.v&&!life?'<button id="talk">Hear them talk</button>':''}${to.map(t=>`<button class="w" data-go="${t.id}">Hands work to ${esc(t.who)}</button>`).join('')}${(c.links||[]).map(([t,u,rel],i)=>`<a class="b${i?' w':''}" href="${u}" ${/^http/.test(u)?'target="_blank"':''} rel="${rel}">${esc(t)}</a>`).join('')}${c.id=='hero'?'<a class="b" href="../spartan-course/">Play the Spartan Course</a>':''}${c.play&&CLIMB.can('hero')?`<button id="goPlay">${esc(c.play[1])}</button>`:''}${CLIMB.can(c.id)?`<button id="goClimb">${c.guest?'Play an obstacle together':'Train on an obstacle'}</button><button id="goGym">Lift at the gym</button>`:''}${c.guest?LOBBY.extra(c):''}${c.pal?'<button id="goWall">Get my own hero in here</button>':''}${c.id=='hero'?'<button id="goLobby">Invite a friend</button>':''}<button class="w" id="shut">Close</button></div>`+(c.shelf?`<h3 class="bang shelf">More on the shelf</h3><p>${esc(c.shelf.note)}</p><div class="row">${c.shelf.items.map(([t,u])=>`<a class="b w" href="${u}" target="_blank" rel="noopener sponsored">${esc(t)}</a>`).join('')}</div>`:'');
 if(c.img||c.face||c.draw)portrait(card.querySelector('canvas').getContext('2d'),c,0,0,184);else card.querySelector('canvas').remove();
 card.classList.add('on');card.scrollTop=0;$('shut').onclick=close;$('shut').focus({preventScroll:true});
 if(c.pics){tally('area-crutches','Crutch Corner opened');card.querySelectorAll('.pics a,a.b[rel~=sponsored]').forEach(a=>a.addEventListener('click',()=>tally('link-crutches','Crutches.com link followed')))}
 if(isSign(c)){tally('sign-'+c.id,'Sign tapped: '+signName(c));card.querySelectorAll('a.b').forEach(a=>a.addEventListener('click',()=>tally('link-'+c.id,'Sign link followed: '+signName(c))))}
 LIFE.wire(c,card);if($('goLobby'))$('goLobby').onclick=LOBBY.open;if($('goWall'))$('goWall').onclick=WALL.join;if($('goGym'))$('goGym').onclick=()=>GYM.menu(c.id);if($('goPlay'))$('goPlay').onclick=()=>CLIMB.pick(c.play[0]);if($('goClimb'))$('goClimb').onclick=()=>CLIMB.menu(c.id);card.querySelectorAll('[data-tv]').forEach(b=>b.onclick=()=>DRIVE.open(b.dataset.tv));
 if(c.v&&!life)$('talk').onclick=()=>{const i=(turn[c.id]||0)%c.v[1].length;turn[c.id]=i+1;voice.src='../spartan-course/crew/'+c.v[0]+(i+1)+'.mp3';voice.play().catch(()=>{});$('quote').textContent='“'+c.v[1][i]+'”'};
 card.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>visit(person(b.dataset.go)))}
function openRoster(){back=document.activeElement;$('card').classList.remove('on');LIFE.hide();const r=$('roster');
 r.innerHTML=`<header><h2 class="bang" id="rName">The crew</h2><button id="shut2" class="w">Close</button></header><p>Eric, Marigold and Dot each carry a feeling. Tap them to help.</p>${LIFE.mine()?`<ul><li><button data-go="mine"><b>${esc(LIFE.mine().who)}</b><span>Your hero</span><em>Visit</em></button></li></ul>`:''}<h3 class="bang">The Lobby</h3><ul>${LOBBY.list().map(c=>`<li><button data-go="${c.id}"><b>${esc(c.who)}</b><span>Visiting friend</span><em>Visit</em></button></li>`).join('')}<li><button id="rInvite"><b>Invite a friend</b><span>Send your hero to visit</span><em>Open</em></button></li></ul><p id="fail">The 3D floor couldn't load here, but the whole crew is listed below.</p>`+`<h3 class="bang" style="--c:#c2185b">The Paper Fair: Free games</h3><ul>${Object.entries(FAIR.GAMES).map(([k,o])=>`<li><button data-fair="${k}"><b>${esc(o.n)}</b><span>${esc(o.by)}</span><em>Play</em></button></li>`).join('')}</ul>`+STATIONS.map(s=>`<h3 class="bang" style="--c:${s.c}">${esc(s.n)}: ${esc(s.dept)}</h3>${s.ad?'<p>Ad. Kyle is a member and may earn if you buy or join through his links.</p>':''}${SPONSORS[s.id]?`<p>Sponsored by <a href="${SPONSORS[s.id].links[0][1]}" target="_blank" rel="noopener sponsored">${esc(SPONSORS[s.id].who)}</a></p>`:''}<ul>${CREW.filter(c=>c.s==s.id).map(c=>`<li><button data-go="${c.id}"><b>${esc(c.who)}</b><span>${esc(c.job)}</span><em>${c.when?'Next: '+CLOCK.say(CLOCK.next(c)):c.tag||'Learn or join'}</em></button></li>`).join('')}</ul>`).join('')+
 `<div class="support"><h3 class="bang">Support the Author</h3><p>Kyle Keech is a brain injury survivor and adaptive athlete who builds all of this from an iPad. Tips keep the scissors cutting.</p><div class="row"><a class="b" href="https://venmo.com/u/Kyle-keech-3" target="_blank" rel="noopener">Tip on Venmo</a><button id="rWall">Get my hero on the Shield Wall</button><a class="b w" href="../your-business/">Sponsor a station</a><a class="b w" href="../">Back to MuscleHeroHQ.fit</a></div><figure class="qr"><img src="../img/venmo-qr.webp" width="760" height="760" loading="lazy" alt="Venmo QR code for Kyle Keech, @Kyle-Keech-3"><figcaption>Or scan with your phone: <b>@Kyle-Keech-3</b></figcaption></figure></div>${window.MHCNOTE?`<p class="fine">${MHCNOTE}</p>`:''}`;
 r.classList.add('on');r.scrollTop=0;$('shut2').onclick=close;$('rInvite').onclick=LOBBY.open;$('rWall').onclick=WALL.join;r.querySelectorAll('[data-fair]').forEach(b=>b.onclick=()=>FAIR.play(b.dataset.fair));$('shut2').focus({preventScroll:true});r.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>visit(person(b.dataset.go)))}
$('list').onclick=()=>$('roster').classList.contains('on')?close():openRoster();
addEventListener('keydown',e=>{if(e.key=='Escape'){CLUB.quit();GYM.quit();STREET.quit();TOWERS.quit();PAVING.quit();FAIR.quit();TOUR.quit();close()}});
let visit=c=>openCard(c),refresh=()=>{},goTo=()=>openRoster();window.HQUI={close,visit:c=>visit(c),goTo:id=>goTo(id),stand(){},plan(){}};
fetch('crew.json?d='+Math.floor(Date.now()/36e5)).then(r=>r.json()).then(j=>{/* old times are hidden rather than shown as if they were current */if(Date.now()-new Date(j.updated)<3*864e5)last=j.last||{};refresh()}).catch(()=>{});
/* ---------- 3D ---------- */
let R;try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({antialias:true})}catch(e){document.body.classList.add('no3d');openRoster();return}
R.setPixelRatio(Math.min(devicePixelRatio,2));document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x87b6ff);const C=new THREE.PerspectiveCamera(62,1,.1,200);
S.add(new THREE.HemisphereLight(0xffffff,0x8a7a55,.72));const sun=new THREE.DirectionalLight(0xffffff,.32);sun.position.set(12,24,10);S.add(sun);
const lam=c=>new THREE.MeshLambertMaterial({color:c});
function mesh(geo,mat,x,y,z,p){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);(p||S).add(m);return m}
const box=(p,w,h,d,c,x,y,z)=>mesh(new THREE.BoxGeometry(w,h,d),lam(c),x,y,z,p),cyl=(p,r,h,c,x,y,z,r2)=>mesh(new THREE.CylinderGeometry(r2===undefined?r:r2,r,h,16),lam(c),x,y,z,p);
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
function fit(g,t,size,max,font){do g.font=size+'px '+(font||'Bangers,Impact,sans-serif');while(g.measureText(t).width>max&&--size>12)}
const redraw=[];
const RAD=19.8,FLOOR=31.6;
/* ground: the same checker floor as the course */
{const[c,g]=canvas(512,512);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#e9d8a6':'#dcc88f';g.fillRect(i*64,j*64,64,64)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5.5,5.5);t.anisotropy=8;
 const f=mesh(new THREE.CircleGeometry(FLOOR,64),new THREE.MeshLambertMaterial({map:t}),0,0,0);f.rotation.x=-Math.PI/2;const gr=mesh(new THREE.CircleGeometry(170,64),lam(0x9cc56e),0,-.06,0);gr.rotation.x=-Math.PI/2}
C.far=420;S.fog=new THREE.Fog(0x87b6ff,60,130);
const taps=[],bills=[],spots={},signs=[];
function sprite(c,w,h,x,z,p,small){const[cv,g]=canvas(512,680),t=new THREE.CanvasTexture(cv);t.minFilter=THREE.LinearFilter;
 const col=c.s?st[c.s].c:'#b3131f';const plate=()=>{g.clearRect(0,500,512,180);g.fillStyle='#1d1d1d';g.fillRect(6,504,500,170);g.fillStyle=col;g.fillRect(14,512,484,84);g.fillStyle='#fff8e6';g.fillRect(14,596,484,70);
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';fit(g,c.who,64,460);g.fillText(c.who,256,557);const s=c.when?'Next: '+CLOCK.say(CLOCK.next(c)):c.job;g.fillStyle='#1d1d1d';fit(g,s,38,460,'system-ui,sans-serif');g.font='700 '+g.font;fit(g,s,36,440,'system-ui,sans-serif');g.fillText(s,256,633);t.needsUpdate=true};
 portrait(g,c,16,8,480,()=>t.needsUpdate=true);plate();redraw.push(plate);
 const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.05,side:THREE.DoubleSide}),x,h/2+.12,z,p);m.userData.c=c;taps.push(m);bills.push(m);return m}
/* a gentle ramp, one up for every twelve along where there is room. z is the high end; it runs down toward the middle of the floor. */
function ramp(p,x,z,w,rise,run,c){const a=w/2,g=new THREE.BufferGeometry(),P=[[-a,rise,0],[a,rise,0],[-a,.012,run],[a,.012,run],[-a,0,0],[a,0,0]],v=[];[[0,2,1],[1,2,3],[0,4,2],[1,3,5]].forEach(t=>t.forEach(i=>v.push(...P[i])));g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(v),3));g.computeVertexNormals();const m=mesh(g,new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}),x,0,z,p);[-1,1].forEach(q=>{const s=box(p,.12,.05,Math.hypot(rise,run),0xffd23f,x+q*(a-.06),rise/2+.03,z+run/2);s.rotation.x=Math.atan(rise/run)});return m}
/* middle: the crest and Muscle Hero */
cyl(S,3.1,.24,0x7a0f12,0,.12,0);cyl(S,2.7,.1,0xc9a227,0,.28,0);
const hero=sprite(HERO,2.7,3.6,0,0);hero.position.y=2.1;
const flames=[];
const PROP={
 start(g){box(g,.25,4.2,.25,0x555555,-3.4,2.1,-1.8);box(g,.25,4.2,.25,0x555555,3.4,2.1,-1.8);for(let i=0;i<14;i++)for(let j=0;j<2;j++)box(g,.5,.5,.06,(i+j)%2?0xffffff:0x1d1d1d,-3.25+i*.5,.02,-.9+j*.5).rotation.x=-Math.PI/2},
 rope(g){box(g,7,.28,.28,0x5d3a1a,0,4.3,-2);[-3.4,3.4].forEach(x=>box(g,.28,4.3,.28,0x5d3a1a,x,2.15,-2));[-2.1,-.7,.7,2.1].forEach(x=>{cyl(g,.07,3.9,0xe8cf97,x,2.3,-2);cyl(g,.15,.18,0xc9a45e,x,.5,-2)});signs.push(...CLIMB.build(g,{box,cyl,mesh,lam}))},
 bars(g){[-3.4,3.4].forEach(x=>[-2.8,-1.5].forEach(z=>cyl(g,.1,3.7,0x2f6f9f,x,1.85,z)));[-2.8,-1.5].forEach(z=>{const b=cyl(g,.08,6.8,0x2f6f9f,0,3.7,z);b.rotation.z=Math.PI/2});for(let i=0;i<9;i++){const b=cyl(g,.06,1.3,0xffd23f,-3+i*.75,3.7,-2.15);b.rotation.x=Math.PI/2}},
 spear(g){[-2.6,0,2.6].forEach(x=>{box(g,1.7,1.7,.9,0xd4b04c,x,.95,-2.2);[[.62,0xe63946],[.42,0xffffff],[.2,0xe63946]].forEach(([r,c],i)=>mesh(new THREE.CircleGeometry(r,24),lam(c),x,1.05,-1.74+i*.012,g));const s=cyl(g,.045,2,0x5a4632,x+.12,1.35,-1);s.rotation.x=Math.PI/2-.25})},
 bag(g){[[-1.6,0],[0,0],[1.6,0],[-.8,1],[.8,1],[0,2]].forEach(([x,y])=>{const b=cyl(g,.42,1.4,y%2?0xb89a63:0xa5854d,x,.5+y*.72,-2.1);b.rotation.z=Math.PI/2});[-3,3].forEach(x=>cyl(g,.34,.7,0xff7f11,x,.4,-1.7,.44))},
 fire(g){for(let i=0;i<5;i++){const b=cyl(g,.14,1.7,0x5d3a1a,0,.32,-1.9);b.rotation.set(Math.PI/2-.2,0,i*Math.PI/2.5);b.position.set(1.5,.32,-.4)}[[0,1.5,.55,0xff4500],[.3,1.1,.36,0xff9d1c],[-.3,1.05,.36,0xffc93c]].forEach(([x,h,r,c])=>flames.push(mesh(new THREE.ConeGeometry(r,h,10),new THREE.MeshBasicMaterial({color:c}),x+1.5,.4+h/2,-.4+(x?.25:0),g)));
  [[-2.9,0x1d4fa8],[2.9,0x2e6b2f]].forEach(([x,c])=>[0,1,2,3].forEach(i=>box(g,1.2-.08*i,.24,.85,[c,0xe63946,0xffd23f,0x6a3fa0][i],x+(i%2)*.08,.24+i*.25,-1.9)))},
 lg(g){box(g,5.6,.16,.9,0x5d3a1a,0,1.5,-2.2);box(g,5.6,.16,.9,0x5d3a1a,0,2.9,-2.2);[-2.75,2.75].forEach(x=>box(g,.16,3.6,.9,0x5d3a1a,x,1.8,-2.2));[-2.1,-1.25,1.25,2.1].forEach(x=>[1.58,2.98].forEach(y=>{cyl(g,.3,.68,0xfbf7ea,x,y+.34,-2.15);cyl(g,.33,.17,0x1b2233,x,y+.76,-2.15);cyl(g,.31,.2,0xe2611c,x,y+.25,-2.15)}));/* tap a dumbbell and it takes you to the gym */
  [-3.2,3.2].forEach(x=>{const gy=m=>{m.userData.gym='curl';taps.push(m);return m},b=gy(cyl(g,.08,1.3,0x9aa0a8,x,.5,-.6));b.rotation.z=Math.PI/2;[-.5,.5].forEach(o=>{const w=gy(cyl(g,.38,.26,0x26262c,x+o,.5,-.6));w.rotation.z=Math.PI/2})})},
 lw(g){box(g,5.8,3,.16,0xfff8e6,0,2.2,-2.3);box(g,6.1,.16,.24,0x5d3a1a,0,3.75,-2.3);[-2.9,2.9].forEach(x=>box(g,.16,3.8,.24,0x5d3a1a,x,1.9,-2.3));for(let i=0;i<6;i++)for(let j=0;j<3;j++){if(i>1&&i<4)continue;const x=-2.4+i*.96,y=1.3+j*.9;mesh(new THREE.CircleGeometry(.33,24),lam(0xd9b98a),x,y,-2.2,g);mesh(new THREE.CircleGeometry(.27,24),lam(0xf3dcb8),x,y,-2.19,g)}},
 drive(g){box(g,8.6,5,.2,0x1d1d1d,0,4.5,-3.1);[-3.6,3.6].forEach(x=>box(g,.3,2.2,.3,0x555555,x,1.1,-3.1));const[c,k]=canvas(1024,576),t=new THREE.CanvasTexture(c);t.anisotropy=8;const d=()=>{DRIVE.poster(k,1024,576);t.needsUpdate=true};d();redraw.push(d);if(!calm)setInterval(()=>{if(!document.hidden){DRIVE.next();d()}},5e3);
  const m=mesh(new THREE.PlaneGeometry(8.2,4.61),new THREE.MeshBasicMaterial({map:t}),0,4.5,-2.98,g);m.userData.open=1;taps.push(m);
  /* cars parked for the show, noses to the screen */
  [[-2.9,.7,0xb3131f],[2.9,.7,0x1d8a7d],[-1.1,-1.2,0xffc51f],[1.4,-1.2,0xc2570c]].forEach(([x,z,q])=>{const b=new THREE.Group();b.position.set(x,.2,z);g.add(b);box(b,1.25,.42,2,q,0,.42,0);box(b,1.05,.38,.95,0xcfe3ff,0,.8,.1);box(b,1.1,.08,1,q,0,1.02,.1);[-.62,.62].forEach(i=>[-.6,.6].forEach(j=>{const w=cyl(b,.24,.14,0x222226,i,.24,j);w.rotation.z=Math.PI/2}));[-.4,.4].forEach(i=>box(b,.2,.12,.04,0xff4d4d,i,.5,1.01))})},
 give(g){[[-2.75,'IM ABLE','FOUNDATION',[0xe63946,0xffc51f,0x3b6fe0]],[2.75,'DEALERS','OF HOPE USA',[0xff7fb0,0x8a5bff,0xffa62b]]].forEach(([x,a,b,cs])=>{box(g,3.1,.4,1.1,0x7a4a24,x,.35,-1.5);box(g,2.9,.08,.9,0x4a2d17,x,.57,-1.5);
   for(let i=0;i<6;i++){const fx=x-1.2+i*.48,fz=-1.5+(i%2?.24:-.2),h=.75+(i*7%3)*.16;cyl(g,.035,h,0x2e7d3a,fx,.6+h/2,fz);for(let p=0;p<5;p++){const q=p*1.257;mesh(new THREE.SphereGeometry(.105,8,6),lam(cs[i%3]),fx+Math.cos(q)*.14,.6+h+Math.sin(q)*.14,fz,g)}mesh(new THREE.SphereGeometry(.09,8,6),lam(0xfff3c4),fx,.6+h,fz+.07,g)}
   const[c,k]=canvas(512,300);k.fillStyle='#1d1d1d';k.fillRect(0,0,512,300);k.fillStyle='#fff8e6';k.fillRect(12,12,488,276);k.textAlign='center';k.textBaseline='middle';const t=new THREE.CanvasTexture(c),d=()=>{k.fillStyle='#fff8e6';k.fillRect(12,12,488,276);k.fillStyle='#a12d6b';fit(k,a,96,440);k.fillText(a,256,82);k.fillStyle='#1d1d1d';fit(k,b,60,440);k.fillText(b,256,158);k.font='700 34px system-ui,sans-serif';k.fillText('Tap to give directly',256,236);t.needsUpdate=true};d();redraw.push(d);
   const m=mesh(new THREE.PlaneGeometry(2.7,1.58),new THREE.MeshBasicMaterial({map:t}),x,3.05,-2.3,g);m.userData.c=CREW.find(q=>q.id=='sprout');taps.push(m);[-1.1,1.1].forEach(o=>box(g,.12,2.4,.12,0x7a4a24,x+o,1.2,-2.4));signs.push(m,box(g,2.8,1.68,.08,0x7a4a24,x,3.05,-2.36))})},
 /* Crutch Corner: two photo boards, a pair on stands, and the kinds of ground crutches meet */
 cr(g){/* their logo on top of the sign; swap crutches/logo-sign.jpg when the holiday version goes */{const t=new THREE.TextureLoader().load('../crutches/logo-sign.jpg');t.minFilter=THREE.LinearFilter;t.anisotropy=8;signs.push(mesh(new THREE.PlaneGeometry(4.4,1.17),new THREE.MeshBasicMaterial({map:t}),0,6.76,-1.88,g),box(g,4.54,1.3,.1,0x1d1d1d,0,6.76,-1.96))}[[-2.35,'../crutches/hero.jpg',1],[2.35,'../crutches/trail.jpg',0]].forEach(([x,src,brand])=>{const[c,k]=canvas(640,512),t=new THREE.CanvasTexture(c);t.anisotropy=8;let a=null,b=null;const d=()=>{k.fillStyle='#fff';k.fillRect(0,0,640,512);if(a)brand?k.drawImage(a,170,120,300,300):k.drawImage(a,0,130,900,640,0,0,640,430);if(b){const h=390*b.height/b.width;k.drawImage(b,125,6,390,h)}k.fillStyle='#1f5fbf';k.fillRect(0,430,640,82);k.fillStyle='#fff';k.textAlign='center';k.textBaseline='middle';fit(k,brand?'TAP TO SEE THEM':'OUT ON THE TRAIL',58,600);k.fillText(brand?'TAP TO SEE THEM':'OUT ON THE TRAIL',320,473);t.needsUpdate=true};d();redraw.push(d);const im=(u,f)=>{const i=new Image();i.onload=()=>{f(i);d()};i.src=u};im(src,i=>a=i);if(brand)im('../crutches/logo.jpg',i=>b=i);
   const m=mesh(new THREE.PlaneGeometry(3.3,2.64),new THREE.MeshBasicMaterial({map:t}),x,3.02,-2.2,g);m.userData.c=CREW.find(q=>q.id=='pair');taps.push(m);[-1.3,1.3].forEach(o=>box(g,.12,1.9,.12,0x1d1d1d,x+o,.95,-2.3));signs.push(m,box(g,3.42,2.76,.08,0x1d1d1d,x,3.02,-2.26))});
  [-1].forEach(q=>{const u=new THREE.Group();u.position.set(q*3.75,.2,.1);u.rotation.y=q*-.35;g.add(u);cyl(u,.62,.16,0x1f5fbf,0,.08,0);[-.32,.32].forEach(x=>{const K=0x1d1f24;cyl(u,.055,1.75,K,x,1.05,0);const up=cyl(u,.055,.75,K,x,2.24,-.1);up.rotation.x=-.27;const h=cyl(u,.06,.42,0x33363d,x,1.86,.2);h.rotation.x=Math.PI/2;const cf=mesh(new THREE.TorusGeometry(.2,.05,8,20,5),lam(0x33363d),x,2.6,-.02,u);cf.rotation.set(Math.PI/2,0,-1);cyl(u,.066,.14,0x1f5fbf,x,.55,0);cyl(u,.1,.12,0x33363d,x,.2,0)})});
  [[-1.95,0x9aa0a8],[-.65,0xc98d55],[.65,0x55585f],[1.95,0x7fae5c]].forEach(([x,c],i)=>{box(g,1.2,.06,.95,c,x,.22,3.35);if(!i)[[-.3,.1],[.2,-.2],[.35,.25]].forEach(([a,b])=>mesh(new THREE.DodecahedronGeometry(.13,0),lam(0x7d848d),x+a,.28,3.35+b,g));if(i==1)[-.3,0,.3].forEach(o=>box(g,1.2,.07,.03,0x8a5a2b,x,.225,3.35+o));if(i==2)box(g,.7,.07,.08,0xffd23f,x,.225,3.35);if(i==3)for(let n=0;n<9;n++)mesh(new THREE.ConeGeometry(.04,.22,4),lam(0x2e7d4f),x-.45+n%3*.42,.34,3.05+(n/3|0)*.3,g)})},
 mail(g){box(g,3.4,1.05,.9,0x6a3fa0,-1.6,.6,-2.1);box(g,3.6,.12,1.05,0xffd23f,-1.6,1.18,-2.1);[[-2.4,0],[-1.6,.12],[-.9,0]].forEach(([x,y])=>box(g,.6,.05,.4,0xffffff,x,1.28+y,-2.1).rotation.y=x);
  box(g,.15,1,.15,0x555555,-3.7,.5,-1.2);box(g,.55,.55,.9,0xb3131f,-3.7,1.2,-1.2)}};
/* a sponsor's logo board, always marked as a sponsor; Kyle's own boards say so too */
function sponsorSign(sp,g){const[c,k]=canvas(1024,640),t=new THREE.CanvasTexture(c);t.anisotropy=8;k.fillStyle='#1d1d1d';k.fillRect(0,0,1024,640);k.fillStyle='#fff';k.fillRect(14,14,996,520);k.fillStyle='#fff';k.textAlign='center';k.textBaseline='middle';k.font='700 64px system-ui,sans-serif';k.fillText(sp.tag||'STATION SPONSOR',512,588);
 if(!sp.img){const d=()=>{k.fillStyle=sp.col;k.fillRect(14,14,996,520);k.textAlign='center';k.textBaseline='middle';k.fillStyle='#ffd23f';fit(k,sp.t[0],190,900);k.fillText(sp.t[0],512,130);fit(k,sp.t[1],190,900);k.fillText(sp.t[1],512,300);k.fillStyle='#fff';fit(k,sp.t[2],80,900);k.fillText(sp.t[2],512,446);t.needsUpdate=true};d();redraw.push(d)}
 const im=new Image();im.onload=()=>{const q=Math.min(920/im.width,460/im.height),w=im.width*q,h=im.height*q;k.drawImage(im,512-w/2,274-h/2,w,h);t.needsUpdate=true};if(sp.img)im.src=sp.img;
 const m=mesh(new THREE.PlaneGeometry(3.6,2.25),new THREE.MeshBasicMaterial({map:t}),2.7,5.45,-1.88,g);m.userData.c=sp;taps.push(m);signs.push(m)}
/* stations around the ring */
const ang=i=>i*Math.PI*2/STATIONS.length;
STATIONS.forEach((s,i)=>{const a=ang(i),g=new THREE.Group();g.position.set(Math.sin(a)*RAD,0,-Math.cos(a)*RAD);g.rotation.y=-a;S.add(g);s.pos=g.position;s.a=a;
 const pad=cyl(g,5.1,.16,s.c,0,.08,0);pad.material.color.lerp(new THREE.Color(0xffffff),.25);cyl(g,4.75,.04,0xfff3d0,0,.17,0);ramp(g,0,4.6,2.8,.195,2.35,s.c);
 /* painted lane to the middle */
 const lane=mesh(new THREE.PlaneGeometry(1.5,RAD-8),lam(s.c),Math.sin(a)*(RAD-1.8)/2,.015,-Math.cos(a)*(RAD-1.8)/2);lane.material.transparent=true;lane.material.opacity=.45;lane.rotation.set(-Math.PI/2,0,-a);
 const sp=SPONSORS[s.id],bd=sp||HOUSE[s.id];if(sp&&sp.road){const[c,k]=canvas(256,1024);k.fillStyle='#3b3b40';k.fillRect(0,0,256,1024);for(let i=0;i<900;i++){k.fillStyle=i%2?'#4a4a50':'#303035';k.fillRect(Math.random()*256,Math.random()*1024,3,3)}k.fillStyle='#fff';k.fillRect(10,0,8,1024);k.fillRect(238,0,8,1024);k.fillStyle='#ffd23f';for(let y=30;y<1024;y+=150)k.fillRect(121,y,14,85);
  /* the pothole that burped, patched and napping */
  k.fillStyle='#232327';k.beginPath();k.ellipse(66,420,40,44,0,0,7);k.fill();k.strokeStyle='#fff';k.lineWidth=6;k.lineCap='round';[50,82].forEach(x=>{k.beginPath();k.arc(x,408,10,.2,2.9);k.stroke()});k.beginPath();k.arc(66,428,13,.3,2.8);k.stroke();
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;lane.material=new THREE.MeshLambertMaterial({map:t});lane.scale.x=1.7}
 const from=g.children.length;PROP[s.id](g);CLIMB.fit(s.id,g,{from,box,cyl,mesh,taps,redraw});
 const[c,k]=canvas(1024,256);const draw=()=>{k.fillStyle='#1d1d1d';k.fillRect(0,0,1024,256);k.fillStyle=s.c;k.fillRect(12,12,1000,232);k.textAlign='center';k.textBaseline='middle';k.fillStyle='#ffd23f';fit(k,s.n.toUpperCase(),124,940);k.fillText(s.n.toUpperCase(),512,s.ad?80:100);k.fillStyle='#fff';fit(k,s.dept,62,900);k.fillText(s.dept,512,s.ad?170:195);if(s.ad){k.fillStyle='#fff8e6';k.fillRect(12,206,1000,38);k.fillStyle='#1d1d1d';k.font='700 32px system-ui,sans-serif';k.fillText(s.ad,512,226)}t.needsUpdate=true};const t=new THREE.CanvasTexture(c);draw();redraw.push(draw);
 const face=mesh(new THREE.PlaneGeometry(6,1.5),new THREE.MeshBasicMaterial({map:t}),bd?-1.85:0,5.3,-1.9,g);const bk=box(g,6.1,1.6,.1,0x1d1d1d,bd?-1.85:0,5.3,-1.97);if(bd){face.scale.x=bk.scale.x=.86;sponsorSign(bd,g)}if(s.id=='drive')[face,bk].forEach(o=>{o.position.y=7.75;o.position.z-=1.1;o.scale.set(.92,.8,1)});signs.push(face,bk,...(s.id=='drive'?[]:[-2.6,2.6]).map(x=>box(g,.14,4.6,.14,0x555555,x,2.3,-3)));
 const list=CREW.filter(c=>c.s==s.id),w=2.35;list.forEach((c,j)=>{const x=s.id=='mail'?-1.5:s.id=='drive'?0:s.id=='fire'?-1.7:(j-(list.length-1)/2)*2.75;sprite(c,w,w*680/512,x,1.3-(list.length==3&&j!=1?.25:0),g);
  const v=new THREE.Vector3(x,0,1.3).applyAxisAngle(new THREE.Vector3(0,1,0),-a).add(g.position);spots[c.id]=v});
 if(s.id=='mail'){const b=new THREE.Group();b.position.set(2.1,.15,.2);g.add(b);box(b,1.7,.15,1.5,0x8d8d95,0,3.1,0);box(b,1.7,3.1,.08,0xa9a9b2,0,1.55,-.7);[-.8,.8].forEach(x=>box(b,.08,3.1,1.4,0xa9a9b2,x,1.55,0));box(b,.5,.7,.2,0x55555e,0,1.6,-.55);
  const[q,h]=canvas(512,160);h.fillStyle='#1d1d1d';h.fillRect(0,0,512,160);h.fillStyle='#fff';h.textAlign='center';h.textBaseline='middle';fit(h,'PHONE DESK',74,480);h.fillText('PHONE DESK',256,52);h.fillStyle='#ffd23f';fit(h,'Opening later',48,480);h.fillText('Opening later',256,118);const m=mesh(new THREE.PlaneGeometry(1.7,.53),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(q)}),0,2.75,.77,b);
  b.traverse(o=>{if(o.isMesh){o.userData.c=PHONE;taps.push(o)}})}
 const b=document.createElement('button');b.style.setProperty('--c',s.c);b.innerHTML=`<b>${esc(s.n)}</b><span>${s.tag?esc(s.tag):s.ad?'Ad: learn or join':'<i>'+list.length+(list.length==1?' worker':' workers')+'</i>'}</span>${sp?`<span class="sp">Sponsor: ${esc(sp.who)}</span>`:''}`;b.setAttribute('aria-label',`Go to ${s.n}, ${s.dept}`);b.onclick=()=>go(s);$('labels').append(b);s.btn=b});
/* mountains, trail and Rock Wall, out past the floor */
st.wall=LAND.build({S,box,cyl,mesh,lam,signs,taps,redraw,ramp});
{const b=document.createElement('button');b.style.setProperty('--c',st.wall.c);b.innerHTML='<b>Rock Wall</b><span>Try it!</span>';b.setAttribute('aria-label','Go to the Rock Wall');b.onclick=()=>go(st.wall);$('labels').append(b);st.wall.btn=b}
/* Outgrown, down the other trail */
st.club=CLUB.build({S,box,cyl,mesh,lam,signs,taps,redraw,sprite,ramp});
{const b=document.createElement('button');b.style.setProperty('--c',st.club.c);b.innerHTML='<b>Outgrown</b><span>Dance and DJ</span>';b.setAttribute('aria-label','Go to Outgrown, the night club');b.onclick=()=>go(st.club);$('labels').append(b);st.club.btn=b}
/* the gym on the edge of town */
st.gym=GYM.build({S,box,cyl,mesh,lam,signs,taps,redraw,sprite,ramp});
{const b=document.createElement('button');b.style.setProperty('--c',st.gym.c);b.innerHTML='<b>The Weight Room</b><span>Learn and lift</span>';b.setAttribute('aria-label','Go to the Weight Room, the gym');b.onclick=()=>go(st.gym);$('labels').append(b);st.gym.btn=b}
/* Paper Towers */
st.homes=TOWERS.build({S,box,cyl,mesh,lam,signs,taps,redraw,ramp});
{const b=document.createElement('button');b.style.setProperty('--c',st.homes.c);b.innerHTML='<b>Paper Towers</b><span>Knock, say hi</span>';b.setAttribute('aria-label','Go to Paper Towers, the apartments');b.onclick=()=>go(st.homes);$('labels').append(b);st.homes.btn=b}
/* Main Street */
st.street=STREET.build({S,box,cyl,mesh,lam,signs,taps,redraw,sprite,ramp});
{const b=document.createElement('button');b.style.setProperty('--c',st.street.c);b.innerHTML='<b>Main Street</b><span>Shops and hellos</span>';b.setAttribute('aria-label','Go to Main Street, the shops');b.onclick=()=>go(st.street);$('labels').append(b);st.street.btn=b}
/* the Paper Fair, out on the edge of town */
st.fair=FAIR.build({S,box,cyl,mesh,lam,signs,taps,redraw,sprite,ramp});
{const b=document.createElement('button');b.style.setProperty('--c',st.fair.c);b.innerHTML='<b>Paper Fair</b><span>Free games</span>';b.setAttribute('aria-label','Go to the Paper Fair');b.onclick=()=>go(st.fair);$('labels').append(b);st.fair.btn=b}
/* the Shield Wall, for monthly friends */
st.shields=WALL.build({S,box,cyl,mesh,lam,signs,taps,redraw,ramp});
PAVING.build({S,box,cyl,mesh,lam,taps,sprite});
{const b=document.createElement('button');b.style.setProperty('--c',st.shields.c);b.innerHTML='<b>Shield Wall</b><span>Meet our friends</span>';b.setAttribute('aria-label','Go to the Shield Wall');b.onclick=()=>go(st.shields);$('labels').append(b);st.shields.btn=b}
/* the Lobby fills the middle */
LOBBY.build({S,box,cyl,mesh,signs,taps,redraw,ramp});
{const b=document.createElement('button');b.style.setProperty('--c','#b3131f');b.innerHTML='<b>The Lobby</b><span></span>';b.onclick=()=>goTo('lobby',LOBBY.open);$('labels').append(b);LOBBY.label(b.lastChild);LOBBY.btn=b}
/* paper planes fly between workers who really pass work along */
const planes=[];CREW.forEach(c=>(c.to||[]).forEach(to=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([0,0,.6,-.42,.1,-.45,0,0,-.35, 0,0,.6,0,0,-.35,.42,.1,-.45, 0,0,.6,0,-.2,-.35,0,0,-.35]),3));g.computeVertexNormals();
 const m=mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}),0,0,0);m.scale.setScalar(1.5);planes.push({m,a:spots[c.id],b:spots[to],k:planes.length*.23})}));
/* ---------- getting around ---------- */
let mode='plan',yaw=0,pitch=0,mv={x:0,y:0},keys={},trip=null;const P=new THREE.Vector3(0,1.7,8),planPos=new THREE.Vector3(),planLook=new THREE.Vector3(0,0,1);
/* station names sit on the outside edge so they never cover the crew */
const lab=(s,o)=>s.pos.z>6?o.set(s.pos.x*1.05,0,s.pos.z+5.6):o.set(s.pos.x*1.12,4.2,s.pos.z-3.4);
const planQ=new THREE.Quaternion(),eul=new THREE.Euler(0,0,0,'YXZ');
function size(){C.aspect=innerWidth/innerHeight;C.fov=C.aspect<.8?80:62;C.updateProjectionMatrix();R.setSize(innerWidth,innerHeight);
 /* back the camera up until every station fits */
 const cam=C.clone();for(let d=20;d<120;d+=1){C.aspect<.8?planPos.set(0,d*.97,d*.24+1):planPos.set(0,d*.84,d*.54+1);cam.position.copy(planPos);cam.lookAt(planLook);cam.updateMatrixWorld();const mx=innerWidth<620?58:80,ok=STATIONS.every(s=>{const v=lab(s,new THREE.Vector3()).project(cam),w=new THREE.Vector3(s.pos.x,0,s.pos.z+5).project(cam),x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2;return x>mx&&x<innerWidth-mx&&y>158&&Math.max(y+26,(1-w.y)*innerHeight/2)<innerHeight-72});if(ok)break}
 cam.position.copy(planPos);cam.lookAt(planLook);planQ.copy(cam.quaternion);if(mode=='plan'&&!trip){C.position.copy(planPos);C.quaternion.copy(planQ)}}
function fly(pos,q,then){if(calm){C.position.copy(pos);C.quaternion.copy(q);trip=null;then&&then();return}trip={a:C.position.clone(),b:pos.clone(),qa:C.quaternion.clone(),qb:q.clone(),t:0,then}}
function setMode(m){mode=m;document.body.className=m;$('plan').textContent=m=='plan'?'Walk the floor':'Floor plan';$('tip').textContent=m=='plan'?'Tap a station to visit the crew.':'Tap a worker to meet them. Drag to look around.'}
function walkTo(x,z,y,then,tilt){if(CLIMB.on)CLIMB.stop(true);CLUB.quit();GYM.quit();FAIR.quit();close();setMode('walk');P.set(x,1.7,z);yaw=y;pitch=tilt===undefined?.05:tilt;mv={x:0,y:0};eul.set(pitch,yaw,0);fly(P,new THREE.Quaternion().setFromEuler(eul),then)}
function go(s,then){const d=s.back?Math.hypot(s.pos.x,s.pos.z)-s.back[C.aspect<.8?1:0]+3:RAD-(C.aspect<.8?11.6:7);walkTo(Math.sin(s.a)*d,-Math.cos(s.a)*d,-s.a,then,s.tilt&&s.tilt[C.aspect<.8?1:0])}
visit=c=>{const w=LIFE.where(c.id);if(w){LIFE.keep(c.id);const r=Math.hypot(w.x,w.z)||1,tall=C.aspect<.8,back=tall?8:5,q=r>back+3.9?(r-back)/r:0;let x=w.x*q,z=w.z*q;if(!q){x=w.x+w.x/r*back;z=w.z+w.z/r*back}walkTo(x,z,Math.atan2(x-w.x,z-w.z),()=>openCard(c),tall?-.36:.05);return}LIFE.keep(c.id);home(c)};
goTo=(id,then)=>st[id]?go(st[id],then):walkTo(0,12.5,0,then);
const home=c=>c.s?go(st[c.s],()=>openCard(c)):openCard(c);
$('plan').onclick=()=>{CLIMB.stop(true);CLUB.quit();GYM.quit();FAIR.quit();close();if(mode=='plan')walkTo(0,12.5,0);else{setMode('plan');fly(planPos,planQ)}};
const joy=$('joy'),knob=$('knob');let jid=null,lid=null,lx,ly,moved=0;
const jset=e=>{const r=joy.getBoundingClientRect();let x=e.clientX-r.left-65,y=e.clientY-r.top-65;const l=Math.hypot(x,y);if(l>50){x*=50/l;y*=50/l}knob.style.transform=`translate(${x}px,${y}px)`;mv={x:x/50,y:y/50}};
const jend=()=>{jid=null;mv={x:0,y:0};knob.style.transform=''};
joy.onpointerdown=e=>{jid=e.pointerId;joy.setPointerCapture(jid);jset(e)};joy.onpointermove=e=>{if(e.pointerId===jid)jset(e)};joy.onpointerup=joy.onpointercancel=jend;
const cv=R.domElement;cv.onpointerdown=e=>{if(lid!==null)return;lid=e.pointerId;cv.setPointerCapture(lid);lx=e.clientX;ly=e.clientY;moved=0;if($('card').classList.contains('on')||$('lifePanel').classList.contains('on')){close();moved=99}};
cv.onpointermove=e=>{if(e.pointerId!==lid)return;const dx=e.clientX-lx,dy=e.clientY-ly;moved+=Math.abs(dx)+Math.abs(dy);if(mode=='walk'&&!trip&&moved>8){yaw+=dx*.005;pitch=Math.max(-.9,Math.min(.9,pitch+dy*.004))}lx=e.clientX;ly=e.clientY};
const ray=new THREE.Raycaster();
cv.onpointerup=e=>{if(e.pointerId!==lid)return;lid=null;if(moved>10||trip)return;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},C);const h=ray.intersectObjects(taps).find(q=>!q.object.userData.rep||q.object.visible);if(h){const u=h.object.userData;u.rep?DAILY.tap():u.fair?FAIR.tap(u.fair):u.paving?PAVING.ask():u.homes!==undefined?TOWERS.tap(u.homes):u.street!==undefined?STREET.tap(u.street):u.wall?WALL.tap(u.wall):u.gym?GYM.tap(u.gym):u.club?CLUB.tap(u.club):u.lobby?LOBBY.open():u.climb?CLIMB.pick(u.climb):u.open?DRIVE.open():u.item?LIFE.tapItem(u.item):visit(u.c)}};cv.onpointercancel=()=>lid=null;
addEventListener('keydown',e=>{if(/INPUT/.test(e.target.tagName)||e.target.closest&&e.target.closest('.panel'))return;keys[e.key.toLowerCase()]=1;if(/^Arrow/.test(e.key))e.preventDefault()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);addEventListener('blur',()=>keys={});
addEventListener('resize',size);
refresh=()=>redraw.forEach(f=>f());setInterval(refresh,6e4);if(document.fonts)document.fonts.load('40px Bangers').then(refresh).catch(()=>{});
const v=new THREE.Vector3(),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;let was=performance.now();const cl=new THREE.Vector3();
function step(t){const dt=Math.min(.05,(t-was)/1000);was=t;
 if(trip){trip.t+=dt/1.1;const k=ease(Math.min(1,trip.t));C.position.lerpVectors(trip.a,trip.b,k);C.quaternion.copy(trip.qa).slerp(trip.qb,k);if(trip.t>=1){const f=trip.then;trip=null;f&&f()}}
 else if(mode=='walk'&&!CLIMB.on&&!FAIR.riding){let f=-mv.y,s=mv.x;if(keys.w||keys.arrowup)f=1;if(keys.s||keys.arrowdown)f=-1;if(keys.a)s=-1;if(keys.d)s=1;if(keys.arrowleft)yaw+=dt*1.8;if(keys.arrowright)yaw-=dt*1.8;
  P.x+=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*6*dt;P.z+=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*6*dt;LAND.keep(P,FLOOR-1);let r=Math.hypot(P.x,P.z);if(r<3.8){r=r||1;P.x*=3.8/r;P.z*=3.8/r}
  eul.set(pitch,yaw,0);C.quaternion.setFromEuler(eul);C.position.copy(P)}
 {const k=CLIMB.step(dt,t);if(k){const e=calm?1:Math.min(1,dt*3.2);trip=null;C.position.lerp(k.p,e);cl.lerp(k.l,e);C.lookAt(cl);bills.forEach(b=>{const c=b.userData.c;if(b!==k.m)b.visible=!(c&&c.s==k.ob&&k.ob!='rope'&&k.ob!='fire'&&k.ob!='cr')&&b.getWorldPosition(v).distanceTo(C.position)>5})}else{C.getWorldDirection(v);cl.copy(C.position).addScaledVector(v,8)}}
 {const k=FAIR.cam(dt);if(k){trip=null;C.position.lerp(k.p,calm?1:Math.min(1,dt*4));cl.lerp(k.l,calm?1:Math.min(1,dt*3));C.lookAt(cl)}}
 C.updateMatrixWorld();
 {const p=mode=='plan'&&!trip;signs.forEach(o=>o.visible=!p);bills.forEach(b=>b.scale.setScalar(p?1.45:1))}
 bills.forEach(b=>{if(mode=='plan'&&!trip)b.quaternion.copy(b.parent===S?C.quaternion:b.parent.quaternion.clone().invert().multiply(C.quaternion));else{b.getWorldPosition(v);b.rotation.set(0,Math.atan2(C.position.x-v.x,C.position.z-v.z)-(b.parent===S?0:b.parent.rotation.y),0)}});
 if(!calm)flames.forEach((f,i)=>f.scale.y=1+Math.sin(t/110+i*2)*.16);
 CLUB.tick(dt,t,calm,C.position,mode);DAILY.tick(t,trip&&mode=='plan'?'plan':mode,C.position);LAND.tick(t,calm);LIFE.tick(dt,t,{yaw:mode=='plan'&&!trip?0:Math.atan2(-C.getWorldDirection(v).x,-v.z)},mode=='plan'&&!trip,$('card').classList.contains('on'));GYM.tick(dt,t,calm,C.position);STREET.tick(dt,calm);FAIR.tick(dt,t,calm);PAVING.tick(dt,t,calm,C.position);
 planes.forEach(p=>{const k=calm?.5:(t/7000+p.k)%1;v.lerpVectors(p.a,p.b,k);v.y=4+Math.sin(k*Math.PI)*3;p.m.position.copy(v);p.m.visible=v.distanceTo(C.position)>6;p.m.lookAt(p.b.x,4+Math.sin(Math.min(1,k+.05)*Math.PI)*3-k,p.b.z)});
 const show=mode=='plan'&&!trip;$('labels').style.display=show?'':'none';if(show){const L=STATIONS.map(s=>{lab(s,v).project(C);return{s,x:(v.x+1)*innerWidth/2,y:(1-v.y)*innerHeight/2,w:s.btn.offsetWidth/2+2,h:s.btn.offsetHeight/2+2}});[[LOBBY.btn,0,0,3.6],[st.wall.btn,st.wall.pos.x,2,st.wall.pos.z],[st.club.btn,st.club.pos.x,2,st.club.pos.z],[st.gym.btn,st.gym.pos.x,2,st.gym.pos.z],[st.shields.btn,st.shields.pos.x,2,st.shields.pos.z],[st.street.btn,st.street.pos.x,2,st.street.pos.z],[st.homes.btn,st.homes.pos.x,2,st.homes.pos.z],[st.fair.btn,st.fair.pos.x*.63,0,st.fair.pos.z*.63]].forEach(([btn,x,y,z])=>{v.set(x,y,z).project(C);L.push({s:{btn},x:(v.x+1)*innerWidth/2,y:Math.max(146,(1-v.y)*innerHeight/2),w:btn.offsetWidth/2+2,h:btn.offsetHeight/2+2})});
  /* nudge station names apart so none covers another */
  for(let n=0;n<14;n++){for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){const a=L[i],b=L[j],ox=a.w+b.w-Math.abs(a.x-b.x),oy=a.h+b.h-Math.abs(a.y-b.y);if(ox>0&&oy>0){if(ox<oy){const k=(a.x<b.x?-1:1)*ox/2;a.x+=k;b.x-=k}else{const k=(a.y<b.y?-1:1)*oy/2;a.y+=k;b.y-=k}}}L.forEach(a=>a.x=Math.min(innerWidth-a.w-2,Math.max(a.w+2,a.x)));L.forEach(a=>a.y=Math.min(innerHeight-(innerWidth<620?148:84),Math.max(a.h+118,a.y)))}
  L.forEach(a=>a.s.btn.style.transform=`translate(${a.x}px,${a.y}px) translate(-50%,-50%)`)}
 R.render(S,C)}
LIFE.start({S,taps,bills,sprite,box,cyl,mesh,lam,calm,hint:()=>mode=='plan'?'Tap a station to visit the crew.':'Tap a worker to meet them. Drag to look around.',
 spot:(id,x,z)=>new THREE.Vector3(x,0,z).applyAxisAngle(new THREE.Vector3(0,1,0),-st[id].a).add(st[id].pos),
 ahead:()=>{if(mode=='plan'){const a=Math.random()*7;return{x:Math.sin(a)*25.5,z:Math.cos(a)*25.5}}const d=C.getWorldDirection(new THREE.Vector3());let x=P.x+d.x*4.5,z=P.z+d.z*4.5,r=Math.hypot(x,z)||1,k=r<5?5/r:r>28?28/r:1;return{x:x*k,z:z*k}}});
{const ctx={calm,go:id=>go(st[id]),walk:()=>{if(mode!='walk')setMode('walk');document.body.classList.add('climbing')},stand:(id,x,z,turn,tilt)=>{const w=new THREE.Vector3(x,0,z).applyAxisAngle(new THREE.Vector3(0,1,0),-st[id].a).add(st[id].pos);walkTo(w.x,w.z,-st[id].a+turn,null,tilt)},spot:(id,x,z)=>new THREE.Vector3(x,0,z).applyAxisAngle(new THREE.Vector3(0,1,0),-st[id].a).add(st[id].pos),person:id=>id=='hero'?HERO:person(id),mesh:id=>id=='hero'?hero:LIFE.mesh(id),unhide:()=>bills.forEach(b=>b.visible=true)};CLIMB.init(ctx);CLUB.init(ctx);GYM.init(ctx);STREET.init(ctx);TOWERS.init(ctx);PAVING.init(ctx);FAIR.init(ctx);HQUI.stand=(id,x,z,tilt)=>ctx.stand(id,x,z,0,tilt);HQUI.plan=()=>{CLIMB.stop(true);CLUB.quit();GYM.quit();FAIR.quit();close();if(mode!='plan'){setMode('plan');fly(planPos,planQ)}}}
LOBBY.start({spot:(id,x,z)=>new THREE.Vector3(x,0,z).applyAxisAngle(new THREE.Vector3(0,1,0),-st[id].a).add(st[id].pos)});
WALL.start();
DAILY.start({S,taps,calm,spot:(id,x,z)=>new THREE.Vector3(x,0,z).applyAxisAngle(new THREE.Vector3(0,1,0),-st[id].a).add(st[id].pos)});
setMode('plan');size();window.HQ={step,go:i=>go(STATIONS[i]),visit:i=>visit(person(i))};
(function loop(t){if(!window.HQ_STOP)requestAnimationFrame(loop);step(t||performance.now())})();
})();
