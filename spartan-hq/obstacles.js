/* The obstacles: pick a hero, work, rest, ask for help, finish.
   Nothing is timed: effort only changes when the visitor taps something. A miss or a slip is never a loss, and trying always earns a coin. */
const CLIMB=(()=>{
const WHO={
 hero:{line:'Do it the Muscle Hero way!',by:'Eric'},
 drop:{line:'Iron sharpens iron.',clip:'eric4',by:'Muscle Hero'},
 lines:{line:'Progress, not perfection. I\'m proud of you.',clip:'marigold3',by:'Eric'},
 book:{line:'Slow... your... roll.',clip:'dot1',by:'Marigold'},
 mine:{line:'I did it scared. I still did it.',by:'Muscle Hero'},
 guest:{line:'Glad you invited me!',by:'Muscle Hero'}};
const role=id=>WHO[id]||(/^guest\d/.test(id)?WHO.guest:null);
/* top: steps to finish. cost: effort each step uses. meter: name of the effort bar, or none */
const OB={
 rope:{n:'Rope Climb',ask:'Who\'s climbing?',top:10,cost:20,meter:'Grip',goal:'Height',go:'Pull!',rest:'Rest',help:'Ask for a boost',hi:'Hands on the rope. Let\'s climb.',up:['Up you go!','One hand, then the other.','Strong pull!','Look at you climb!','Keep breathing.'],tired:'Arms are getting tired. Rest is a rep.',slip:'Whoa! A little slip. Still on the rope.',floor:'Back on the mat. Dust off. That still counts.',back:2,calm:'Wrap your feet, breathe, shake it out.',boost:'gives a boost! Asking for help counts.',win:'Ding ding!',gain:{training:20,courage:18,connection:18}},
 bars:{n:'Monkey Bars',ask:'Who\'s swinging?',top:8,cost:22,meter:'Grip',goal:'Rungs',go:'Swing!',rest:'Hang and rest',help:'Ask for a spot',hi:'Eight rungs. One at a time.',up:['Next rung!','Reach and swing!','Smooth!','Hips do the work.','Got it!'],tired:'Hands are slipping. Take a breath.',slip:'Dropped to the mat. Hop back up one rung behind.',floor:'Feet on the mat. Everybody drops sometimes.',back:1,calm:'Loose shoulders. Shake out one hand, then the other.',boost:'holds your legs for two rungs. Asking for help counts.',win:'All the way across!',gain:{training:22,courage:16,connection:16}},
 spear:{n:'Spear Throw',ask:'Who\'s throwing?',top:3,cost:0,meter:'Focus',goal:'Hits',go:'Throw!',rest:'Take a breath',help:'Ask for a tip',hi:'Three hits to finish. Breathe before you throw.',up:['Thunk! Right in the hay!','Bullseye!','It stuck!'],calm:'Slow breath in, slow breath out. Focus goes up.',miss:['Into the grass! Everybody misses.','So close. Breathe and try again.','That one had a mind of its own.'],boost:'says, "Look where you want it to land."',win:'Three for three!',gain:{training:16,courage:24,connection:16}},
 bag:{n:'Sandbag Carry',ask:'Who\'s carrying?',top:8,cost:20,meter:'Energy',goal:'Steps',go:'Step!',rest:'Set it down',help:'Ask for a hand',hi:'Out and back. Slow is fine.',up:['One step.','Heavy, and you\'re still moving.','Hug the bag close.','Turn around at the bucket!','Almost home.'],tired:'That bag is getting heavy. You can set it down.',slip:'The bag won this round. Pick it back up.',floor:'The bag won this round. Pick it back up.',back:1,calm:'Bag down. Nobody said you had to carry it all at once.',boost:'takes one end. Some things are lighter with two.',win:'Bag delivered!',gain:{training:24,courage:12,connection:18}},
 wall:{n:'The Rock Wall',ask:'Who\'s climbing?',top:11,cost:19,meter:'Grip',goal:'Height',go:'Reach!',rest:'Shake it out',help:'Ask for a belay',hi:'Look for the next hold. There\'s always a next one.',up:['Got it! Next hold.','Push with your legs.','Reach... and stick!','Zigzag counts as up.','Look at that view!'],tired:'Fingers are tired. Shake them out. Rest is a rep.',slip:'Whoa! The rope caught you. One hold down.',floor:'Back on the mat. Every climber lands here.',back:1,calm:'Hang loose, breathe, look around the valley.',boost:'takes up the slack for two holds. Nobody climbs alone.',win:'Top of the wall!',gain:{training:22,courage:26,connection:18}},
 /* two buttons, one for each crutch. Every ground costs a different effort. A wobble never sends you back. */
 cr:{n:'The Four Grounds',ask:'Who\'s crossing?',top:12,two:true,meter:'Energy',goal:'Steps',rest:'Stand and rest',help:'Ask for company',note:'This is a pretend walk, not a test of real crutches.',hi:'Left, right, left, right. Find your rhythm.',
  ground:[{n:'Rock',cost:17,up:['Wobbly rock! Pick your spot.','Slow and sure on the rocks.','Off the rocks!']},{n:'Wood',cost:11,up:['Tap, tap. Bouncy boards.','Hear that rhythm?','Mind the gaps. Nice!']},{n:'Pavement',cost:8,up:['Smooth! Cruise a little.','Right down the yellow line.','That\'s a good groove.']},{n:'Grass',cost:14,up:['Soft and slow through the grass.','Grass grabs. You keep going.','Last step!']}],
  same:{L:'That was left again. Try right.',R:'That was right again. Try left.'},tired:'Getting tired? Stand and rest. Rest is a rep.',slip:'Wobble! You caught yourself. Breathe, then keep going.',calm:'Stand tall, breathe, look at the mountains.',boost:'walks beside you for two steps. Good company counts.',win:'All four grounds! Lefty and Righty go wild!',gain:{training:20,courage:20,connection:18}},
 fire:{n:'Campfire',ask:'Who needs a seat?',top:5,cost:0,goal:'Rest',go:'Breathe',help:'Invite a friend',hi:'Nothing to win here. Just sit.',up:['In through the nose...','...and out, nice and slow.','Listen to the fire crackle.','Shoulders down.','That\'s it. That\'s the whole job.'],boost:'pulls up a seat. Quiet company counts.',win:'Rest is a rep!',gain:{rest:30,connection:18,courage:8}}};
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
let X=null,G=null,A=null;const hud=document.createElement('section');hud.id='climb';hud.setAttribute('aria-labelledby','clName');document.body.append(hud);
/* small original sounds */
let ac=null;function tone(f,d,to,v){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v||.16,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const bell=()=>[1318,1760,2637].forEach((f,i)=>setTimeout(()=>tone(f,1.3,0,.14),i*70));
const clip=new Audio();
function crew(){return['hero','drop','lines','book'].map(X.person).concat(LIFE.mine()||[],LOBBY.list())}
function open(html){hud.innerHTML=html;hud.classList.add('on');document.body.classList.add('climbing');hud.querySelector('[data-x]').onclick=()=>stop()}
/* an obstacle was tapped: who goes? */
function pick(ob){if(!X)return;const o=OB[ob];HQUI.close();stop(true);X.go(ob);A={ob};open(`<header><h2 class="bang" id="clName">${o.ask}</h2><button class="w" data-x>Close</button></header><div class="row">${crew().map(c=>`<button data-c="${c.id}">${esc(c.who)}</button>`).join('')}</div><p>${LIFE.mine()?'':'Tap "Make a hero" up top and yours can play too. '}No timer. Rest as much as you need.${o.note?' '+o.note:''}</p>`);
 hud.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>start(b.dataset.c,ob));hud.querySelector('[data-c]').focus({preventScroll:true})}
/* a hero was picked: which obstacle? */
function menu(id){if(!X)return;const c=X.person(id);HQUI.close();stop(true);A={ob:null};open(`<header><h2 class="bang" id="clName">Train with ${esc(c.who)}</h2><button class="w" data-x>Close</button></header><div class="row">${Object.keys(OB).map(k=>`<button data-o="${k}">${OB[k].n}</button>`).join('')}</div>`);
 hud.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>start(id,b.dataset.o));hud.querySelector('[data-o]').focus({preventScroll:true})}
const bar=(k,n,max)=>`<div class="need"><span>${n}</span><div class="mt" role="meter" aria-label="${n}" aria-valuemin="0" aria-valuemax="${max}"><i data-${k} style="background:#0f7f72"></i></div></div>`;
function start(id,ob){if(!X)return;const o=OB[ob],c=X.person(id);if(!c)return;window.MHC&&MHC('play-'+ob,'Played: '+o.n);HQUI.close();stop(true);X.walk();const m=X.mesh(id);G={id,ob,o,c,m,home:m.position.clone(),h:0,show:0,grip:ob=='spear'?40:100,boost:true,slips:0,done:false,sway:0,ring:0,guest:null};LIFE.climb(id,{y:0,f:0});LIFE.freeze(true);
 if(ob=='bag')bagM.visible=true;if(ob=='spear')spears.forEach(q=>q.visible=false);
 const f=LIFE.feeling(id);open(`<header><h2 class="bang" id="clName">${o.n}</h2><button class="w" data-x>Stop</button></header><p class="say" role="status">${f?esc(f)+' came along, too. ':''}${o.hi}</p>${bar('h',o.goal,o.top)}${o.meter?bar('g',o.meter,100):''}<div class="row">${o.two?'<button class="r" data-a="L">Left</button><button class="r" data-a="R">Right</button>':`<button class="r" data-a="pull">${o.go}</button>`}${o.rest?`<button data-a="rest">${o.rest}</button>`:''}<button class="w" data-a="boost">${o.help}</button></div>`);
 hud.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a));bars();hud.querySelector('[data-a=pull],[data-a=L]').focus({preventScroll:true})}
const say=t=>{hud.querySelector('.say').textContent=t};
function bars(){const h=hud.querySelector('[data-h]'),g=hud.querySelector('[data-g]');h.style.width=G.h/G.o.top*100+'%';h.parentNode.setAttribute('aria-valuenow',G.h);if(g){g.style.width=G.grip+'%';g.style.background=G.grip<20?'#b3131f':G.grip<45?'#c2570c':'#2e6b2f';g.parentNode.setAttribute('aria-valuenow',G.grip)}const b=hud.querySelector('[data-a=boost]');if(b)b.disabled=!G.boost}
function act(a){if(!G||G.done||G.fly)return;const o=G.o,f=LIFE.feeling(G.id);
 if(a=='L'||a=='R'){const q=o.ground[Math.min(3,G.h/3|0)];if(a==G.side){G.sway=1;tone(300,.2,220,.1);say(o.same[a])}
  else if(G.grip<q.cost){G.slips++;G.grip=45;G.sway=1;tone(420,.35,170);say(o.slip)}
  else{G.side=a;G.h++;G.grip=Math.max(0,G.grip-q.cost);G.sway=.5;G.lift=1;const i=(G.h-1)/3|0;[()=>tone(150,.12,95,.24),()=>tone(330,.09,250,.2),()=>tone(523,.1,500,.12),()=>tone(210,.2,150,.1)][i]();const nx=o.ground[Math.min(3,G.h/3|0)];say(G.grip<nx.cost?o.tired:G.h==6&&f?'Halfway! '+f+' feels lighter already.':q.n+': '+q.up[(G.h-1)%3])}
  hud.querySelectorAll('[data-a=L],[data-a=R]').forEach(b=>b.classList.toggle('w',b.dataset.a==G.side))}
 if(a=='pull'&&G.ob=='spear'){throwIt();return}
 if(a=='pull'){if(G.grip<o.cost){G.slips++;G.h=Math.max(0,G.h-o.back);G.grip=50;G.sway=1;tone(420,.35,150);say(G.h?o.slip:o.floor)}
  else{G.h++;G.grip-=o.cost;G.sway=.5;if(G.ob=='fire')tone(G.h%2?262:220,.9,G.h%2?330:196,.09);else tone(240+G.h*38,.16,330+G.h*42);say(o.cost&&G.grip<o.cost?o.tired:G.h==Math.ceil(o.top/2)&&f?'Halfway! '+f+' feels lighter already.':o.up[(G.h-1)%o.up.length])}}
 if(a=='rest'){G.grip=Math.min(100,G.grip+(G.ob=='spear'?30:45));tone(330,.4,300,.09);say(G.grip>=100?(G.ob=='spear'?'Steady as a rock. Throw when you\'re ready.':'Fully rested. Ready when you are.'):o.calm)}
 if(a=='boost'&&G.boost){G.boost=false;if(G.ob=='spear')G.grip=100;else{G.h=Math.min(o.top,G.h+(G.ob=='fire'?1:2));G.grip=Math.min(100,G.grip+30)}G.sway=.6;tone(392,.18,520);setTimeout(()=>tone(523,.25,700),120);say(role(G.id).by+' '+o.boost)}
 G.down=a=='rest';bars();if(G.h>=o.top)win()}
/* focus is the chance of a hit, and a full breath makes it certain */
function throwIt(){const me=G,hit=Math.random()*100<G.grip||G.grip>=95;G.fly={t:0,hit,n:G.h,x:hit?[-2.6,0,2.6][G.h]:[-1.3,1.3][Math.random()*2|0]};tone(500,.3,200,.1);
 setTimeout(()=>{if(G!==me)return;G.fly=null;if(hit){spears[G.h].visible=true;G.h++;tone(140,.16,80,.3);say(G.o.up[G.h-1])}else{G.slips++;tone(180,.25,120,.1);say(G.o.miss[Math.random()*G.o.miss.length|0])}G.grip=40;bars();if(G.h>=G.o.top)win()},X.calm?250:750)}
function win(){const w=role(G.id),me=G,o=G.o,was=LIFE.big(G.id);G.done=true;G.ring=1;if(G.ob!='fire')setTimeout(bell,X.calm?0:350);LIFE.reward(G.id,o.gain,3);
 const f=LIFE.feeling(G.id),less=LIFE.big(G.id)<was;hud.querySelector('.row').innerHTML='<button data-again>Go again</button><button class="w" data-who>Pick someone else</button>';say(`${o.win} “${w.line}” ${f&&less?f+' is smaller now. ':''}+3 paper coins`);
 if(w.clip)setTimeout(()=>{if(G!==me)return;clip.src='../spartan-course/crew/'+w.clip+'.mp3';clip.play().catch(()=>{})},1100);
 if(G.ob=='rope'||G.ob=='wall')setTimeout(()=>{if(G===me)G.h=0},2600);hud.querySelector('[data-again]').onclick=()=>start(me.id,me.ob);hud.querySelector('[data-who]').onclick=()=>pick(me.ob);hud.querySelector('[data-again]').focus({preventScroll:true})}
function stop(quiet){const on=G||A,ob=G?G.ob:A&&A.ob;if(G){if(!G.done&&(G.h||G.slips))LIFE.reward(G.id,{training:6},1);G.m.position.copy(G.home);LIFE.climb(G.id,null);G=null}A=null;LIFE.freeze(false);clip.pause();hud.classList.remove('on');hud.innerHTML='';document.body.classList.remove('climbing');if(bagM)bagM.visible=false;if(flyM)flyM.visible=false;sticks.forEach(q=>q.visible=false);if(X)X.unhide();if(on&&!quiet&&ob)X.go(ob)}
addEventListener('keydown',e=>{if(e.key=='Escape'&&(G||A))stop();if(G&&G.o.two&&!e.repeat&&(e.key=='ArrowLeft'||e.key=='ArrowRight')){e.preventDefault();act(e.key=='ArrowLeft'?'L':'R')}});
/* the rope itself, beside the old frame, tall enough to feel like something */
let bellM=null;const RX=3.9,RZ=-1.1,H=9.2;
function build(g,k){const{box,cyl,mesh,lam}=k,parts=[];const p=cyl(g,.17,H,0x5d3a1a,RX+1.25,H/2,RZ);const arm=box(g,2,.24,.24,0x5d3a1a,RX+.45,H-.15,RZ);const br=box(g,.16,1.5,.16,0x5d3a1a,RX+.85,H-.75,RZ);br.rotation.z=-.75;
 const r=cyl(g,.08,H-.5,0xe8cf97,RX,(H-.5)/2+.25,RZ);for(let i=1;i<9;i++)parts.push(cyl(g,.14,.15,0xc9a45e,RX,i*.95,RZ));
 bellM=mesh(new THREE.ConeGeometry(.42,.6,16),lam(0xffc51f),RX-.45,H-.62,RZ,g);const kn=mesh(new THREE.SphereGeometry(.12,10,8),lam(0x8a5a00),0,-.33,0,bellM);
 const mat=cyl(g,1.15,.16,0x1d4fa8,RX,.26,RZ);parts.push(p,arm,br,r,bellM,kn,mat);return parts.filter(m=>m!==mat)}
/* everything a visitor can tap to start, plus the pieces that move */
let bagM=null,flyM=null,bellC=null;const spears=[],sticks=[];
function fit(id,g,k){if(!OB[id])return;const old=g.children.slice(k.from);old.forEach(m=>{if(m.isMesh&&!m.userData.c){m.userData.climb=id;k.taps.push(m)}});
 if(id=='bag'){bagM=k.cyl(g,.4,1.5,0xb89a63,0,3,0);bagM.rotation.z=Math.PI/2;bagM.visible=false}
 const spear=()=>{const q=new THREE.Group();k.cyl(q,.05,2.2,0x5a4632,0,0,0);k.cyl(q,.1,.35,0xb8bec6,0,1.2,0,0);q.visible=false;g.add(q);return q};
 if(id=='spear'){[-2.6,0,2.6].forEach(x=>{const q=spear();q.rotation.x=-Math.PI/2+.12;q.position.set(x+.1,1.1,-.75);spears.push(q)});flyM=spear()}
 if(id=='cr'){for(let i=0;i<2;i++){const q=new THREE.Group();k.cyl(q,.055,1.5,0x1d1f24,0,.8,0);k.cyl(q,.055,.6,0x1d1f24,0,1.82,-.05).rotation.x=-.17;k.cyl(q,.1,.14,0x33363d,0,.07,0);k.cyl(q,.055,.34,0x33363d,0,1.52,.14).rotation.x=Math.PI/2;const c=k.mesh(new THREE.TorusGeometry(.17,.045,8,18,5),new THREE.MeshLambertMaterial({color:0x33363d}),0,2.1,0,q);c.rotation.set(Math.PI/2,0,-1);k.cyl(q,.062,.13,0x1f5fbf,0,.42,0);q.visible=false;g.add(q);sticks.push(q)}
  k.cyl(g,.07,2.5,0x5d3a1a,4.35,1.35,2.1);k.box(g,.8,.1,.1,0x5d3a1a,4.05,2.55,2.1);bellC=k.mesh(new THREE.ConeGeometry(.24,.36,14),new THREE.MeshLambertMaterial({color:0xffc51f}),3.75,2.32,2.1,g)}
 /* a small sign that says you can play here */
 const c=document.createElement('canvas');c.width=512;c.height=256;const d=c.getContext('2d'),t=new THREE.CanvasTexture(c),draw=()=>{d.fillStyle='#1d1d1d';d.fillRect(0,0,512,256);d.fillStyle='#ffd23f';d.fillRect(12,12,488,232);d.fillStyle='#b3131f';d.textAlign='center';d.textBaseline='middle';d.font='118px Bangers,Impact,sans-serif';d.fillText(id=='fire'?'SIT HERE':'TRY IT!',256,96);d.fillStyle='#1d1d1d';d.font='700 46px system-ui,sans-serif';d.fillText('Tap to play',256,196);t.needsUpdate=true};draw();k.redraw.push(draw);
 const m=k.mesh(new THREE.PlaneGeometry(1.7,.85),new THREE.MeshBasicMaterial({map:t}),id=='rope'?-3.75:3.95,id=='rope'?1.3:3.55,.1,g);if(id=='cr')m.scale.setScalar(1.4);m.userData.climb=id;k.taps.push(m);const q=id=='rope'?1:3.2;k.cyl(g,.05,q,0x555555,id=='rope'?-3.75:3.95,q/2+.1,.05)}
/* one frame. Returns the camera to use, or null when nobody is on an obstacle. */
function step(dt,t){if(!G)return null;const s=X.calm?1:Math.min(1,dt*(G.done?2.6:5)),B=G.id=='hero'?1.95:1.72,wide=innerWidth/innerHeight>1.1;G.show+=(G.h-G.show)*s;G.sway=Math.max(0,G.sway-dt);G.ring=Math.max(0,G.ring-dt*.5);
 const f=G.show/G.o.top,at=(x,z,y)=>X.spot(G.ob,x,z).setY(y),sw=X.calm?0:Math.sin(t/90)*G.sway,hop=X.calm?0:Math.abs(Math.sin(t/110))*Math.min(1,G.sway*2)*.18;let y=0,x=0,z=0,cam;
 if(G.ob=='rope'){y=f*(H-4.1);x=RX;z=RZ+.3;if(bellM)bellM.rotation.z=X.calm?0:Math.sin(t/60)*G.ring*.6;const side=wide?1.9:0;cam={p:at(RX+side*.5+sw*.05,RZ+(wide?9.2:10.5),2.5+y*.8),l:at(RX+side,RZ,2.2+y*.86-(wide?0:1.7))}}
 else if(G.ob=='wall'){const b=LAND.bell;y=f*LAND.RISE;x=LAND.way(f);z=-.75-f*.42;if(b)b.rotation.z=X.calm?0:Math.sin(t/60)*G.ring*.6;cam={p:at(wide?1.6:x*.4,wide?9.6:11.5,2.9+y*.85),l:at(wide?1.9:x*.6,-1,2.3+y*.92-(wide?0:1.9))}}
 else if(G.ob=='bars'){x=-3+6*f;z=-1.15;y=.42-Math.abs(sw)*.12;const off=wide?1.7:0;cam={p:at(wide?.9:x*.75,wide?8.4:9.6,3.1),l:at(wide?off:x*.75,-1.6,wide?3:1.3)}}
 else if(G.ob=='spear'){x=-1.5;z=2.6;y=hop;if(G.fly&&flyM){G.fly.t+=dt;const q=Math.min(1,G.fly.t/.6);flyM.visible=true;flyM.position.set(-.9+(G.fly.x+.1+.9)*q,2.2-1.1*q+Math.sin(q*Math.PI)*1.3-(G.fly.hit?0:.9*q),2.2-(G.fly.hit?2.95:4.6)*q);flyM.rotation.set(-Math.PI/2+.5-q*.75,0,0)}else if(flyM)flyM.visible=false;cam={p:at(wide?.8:.2,wide?9.6:11.5,3.5),l:at(wide?1.6:0,-1.5,wide?1.7:.2)}}
 else if(G.ob=='bag'){const q=f<.5?f*2:2-f*2;x=-3.2+6.4*q;z=1.1;y=hop;if(bagM){const dn=G.down?1:0;bagM.position.y+=((dn?.62:3.35+hop)-bagM.position.y)*Math.min(1,dt*9);bagM.position.x=x;bagM.position.z=z+(dn?1:.25)};cam={p:at(wide?.9:x*.6,wide?9.4:10.6,3.2),l:at(wide?1.9:x*.6,0,wide?2.1:.6)}}
 else if(G.ob=='cr'){const gd=Math.min(3,G.show/3|0),lift=G.lift=Math.max(0,(G.lift||0)-dt*2.6);x=-2.75+5.7*f;z=3.35;y=.08+(X.calm?0:[.04,.2,.05,.03][gd]*Math.sin(lift*Math.PI));
  if(bellC)bellC.rotation.z=X.calm?0:Math.sin(t/60)*G.ring*.6;const wob=sw*(gd==0?.2:.1);sticks.forEach((q,i)=>{const s=i?1:-1,up=G.side==(i?'R':'L')&&!X.calm?Math.sin(lift*Math.PI)*.34:0;q.visible=G.id!='hero';q.position.set(x+s*.98+(up?.12:0),.24+up,z+.12);q.rotation.z=-s*.05+wob});x+=wob*.4;cam={p:at(x*.8+(wide?1.2:0),wide?12.4:13.4,wide?3.4:4.2),l:at(x*.8+(wide?2:0),1,wide?1.75:-2)}}
 else{x=.1;z=1.3;y=-.35;cam={p:at(wide?.6:0,8.2,2.5),l:at(wide?1.7:.4,0,wide?1.7:.3)}}
 const w=at(x,z,B+y);if(G.ob=='rope')w.x+=sw*.14;G.m.position.copy(w);LIFE.climb(G.id,{y,f});cam.m=G.m;cam.ob=G.ob;return cam}
return{init:x=>{X=x},build,fit,pick,menu,start,stop,step,act,can:id=>!!X&&!!role(id),get on(){return!!G},_G:()=>G}})();
