/* Outgrown: Kyle's night club, out past the floor. Anybody can DJ, and the regulars are easy to talk to.
   All the music is made live from the notes in this file, so it is original and there is nothing to license.
   Sound only ever starts from a tap. The lights drift slowly on purpose: no flashing, no strobes. */
const CLUB=(()=>{
const A=Math.PI/STATIONS.length,R=48,DIR=[Math.sin(A),-Math.cos(A)],SIDE=[Math.cos(A),Math.sin(A)],BASE='https://muscleherohq.fit/invite/';
const site={id:'club',n:'Outgrown',a:A,c:'#7b2fbf',pos:null,back:[18.5,21],tilt:[.13,.02]};
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
/* ---------- the music: five parts, three flavors each, all in the same key so nothing can clash ---------- */
const PART=[['Beat',['House','Boom bap','Bounce'],'#e63946'],['Bass',['Pulse','Walk','Deep'],'#2b6fd6'],['Keys',['Stabs','Clouds','Ripples'],'#0f8a6d'],['Lead',['Hook','Question','Sparkle'],'#b3560a'],['Extra',['Claps','Shaker','Crowd hey'],'#a12d6b']];
const TEMPO=[['Slow',88],['Groove',106],['Fast',122]];
const ROOT=[45,41,48,43],CH=[[57,60,64],[57,60,65],[55,60,64],[55,59,62]],hz=n=>440*2**((n-69)/12);
const HOOK=[{0:69,3:72,6:76,10:74,12:72},{0:69,3:72,6:77,10:76,12:72},{0:67,3:72,6:76,10:79,12:76},{0:74,4:71,8:67,12:71}],
 ASK=[{0:76,2:76,4:74,6:72},{8:69,10:72,12:74},{0:76,2:76,4:79,6:76},{8:74,10:71,12:67}];
let ac=null,out=null,noise=null;
function rig(c){const g=c.createGain(),k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=6;g.connect(k).connect(c.destination);const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);let s=5;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=s/1073741823.5-1}return{g,b}}
function note(c,o,t,f,d,v,type,cut,att){const s=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter();s.type=type;s.frequency.value=f;l.type='lowpass';l.frequency.value=cut;att=att||.008;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.setValueAtTime(v,t+Math.max(att,d*.45));g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(l).connect(g).connect(o);s.start(t);s.stop(t+d+.03);return s}
function hiss(c,o,b,t,d,v,type,f,q){const s=c.createBufferSource(),g=c.createGain(),l=c.createBiquadFilter();s.buffer=b;l.type=type;l.frequency.value=f;l.Q.value=q||.8;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(l).connect(g).connect(o);s.start(t,(t*7)%.4);s.stop(t+d+.02);return l}
function kick(c,o,t,v){const s=note(c,o,t,140,.26,v,'sine',900,.002);s.frequency.setValueAtTime(140,t);s.frequency.exponentialRampToValueAtTime(46,t+.11)}
const snare=(c,o,b,t,v)=>{hiss(c,o,b,t,.17,v,'bandpass',1900,.7);note(c,o,t,190,.1,v*.5,'triangle',1200,.002)},hat=(c,o,b,t,v,d)=>hiss(c,o,b,t,d||.045,v,'highpass',7500);
/* one sixteenth note. mix = five numbers, 0 is off */
function play(c,o,b,t,step,mix,len){const s=step%16,bar=(step/16|0)%4,ch=CH[bar],r=ROOT[bar],[m0,m1,m2,m3,m4]=mix;
 if(m0==1){if(s%4==0)kick(c,o,t,.8);if(s%4==2)hat(c,o,b,t,.2,.07);if(s%8==4)snare(c,o,b,t,.22)}
 if(m0==2){if(s==0||s==7||s==10)kick(c,o,t,.85);if(s==4||s==12)snare(c,o,b,t,.42);if(s%2==0)hat(c,o,b,t+(s%4==2?len*.3:0),.14)}
 if(m0==3){if(s==0||s==6||s==11)kick(c,o,t,.85);if(s==8)snare(c,o,b,t,.45);if(s%2==0||bar==3&&s>11)hat(c,o,b,t,.12)}
 if(m1==1&&s%4==2)note(c,o,t,hz(r),len*1.7,.34,'sawtooth',420);
 if(m1==2){const w={0:0,3:0,6:12,8:7,11:12,14:7}[s];if(w!==undefined)note(c,o,t,hz(r+w-(w>7?0:0)),len*2,.3,'square',360)}
 if(m1==3&&(s==0||s==10))note(c,o,t,hz(r-(r>44?12:0)),len*(s?5:9),.5,'sine',300,.02);
 if(m2==1&&(s==3||s==6||s==11||s==14))ch.forEach(n=>note(c,o,t,hz(n+12),len*1.2,.075,'sawtooth',1700));
 if(m2==2&&s==0)ch.concat(ch[0]+12).forEach(n=>note(c,o,t,hz(n),len*16.5,.06,'sawtooth',900,len*3));
 if(m2==3&&s%2==0)note(c,o,t,hz([...ch,ch[0]+12][[0,1,2,3,2,1,2,3][s/2]]+12),len*2.4,.11,'triangle',2600);
 if(m3==1&&HOOK[bar][s])note(c,o,t,hz(HOOK[bar][s]),len*2.6,.15,'square',1900);
 if(m3==2&&ASK[bar][s])note(c,o,t,hz(ASK[bar][s]),len*1.9,.16,'sawtooth',2100);
 if(m3==3&&(s%8==1||s%8==4||s==14))note(c,o,t,hz(ch[(s+bar)%3]+24),len*4,.1,'sine',6000);
 if(m4==1&&(s==4||s==12))[0,.012,.026].forEach(q=>hiss(c,o,b,t+q,.11,.24,'bandpass',1300,1.1));
 if(m4==2)hat(c,o,b,t,s%4==2?.13:.06,.035);
 if(m4==3&&(s==4||bar%2&&s==12))[620,930,1180].forEach(f=>hiss(c,o,b,t,.2,.3,'bandpass',f,7))}
/* ---------- the deck ---------- */
const HOUSE={dj:'the house',code:'113101'};let S={mix:[1,1,3,1,0],tempo:1,on:false,step:0,next:0,drop:0,by:HOUSE.dj},timer=0,shown=[];
function load(code){S.mix=[0,1,2,3,4].map(i=>+code[i]);S.tempo=+code[5]}
const code=()=>S.mix.join('')+S.tempo,good=c=>/^[0-3]{5}[0-2]$/.test(c||'');
function pump(){if(!S.on)return;const len=60/TEMPO[S.tempo][1]/4;if(S.next<ac.currentTime-.2)S.next=ac.currentTime+.06;while(S.next<ac.currentTime+.22){const d=S.drop;
  /* a drop: four beats of build with no drums, then everything lands */
  if(d>0){if(d==16){const l=hiss(ac,out,noise,S.next,len*16,.16,'bandpass',500,1.2);l.frequency.setValueAtTime(400,S.next);l.frequency.exponentialRampToValueAtTime(7000,S.next+len*16)}if(d%2==0||d<5)hiss(ac,out,noise,S.next,.08,.1+.2*(1-d/16),'bandpass',1700,.8);play(ac,out,noise,S.next,S.step,[0,0,S.mix[2],0,0],len);if(--S.drop==0){S.step=-1;S.land=1}}
  else{if(S.land){S.land=0;kick(ac,out,S.next,1);hiss(ac,out,noise,S.next,1.3,.3,'highpass',3500)}play(ac,out,noise,S.next,S.step,S.mix,len)}
  shown.push([S.next,S.step]);S.step=(S.step+1+64)%64;S.next+=len}}
function music(on){if(on){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const r=rig(ac);out=r.g;noise=r.b;out.gain.value=0}if(ac.state!='running')ac.resume()}catch(e){return}if(!S.on){S.on=true;S.step=0;S.next=ac.currentTime+.08;shown=[];clearInterval(timer);timer=setInterval(pump,45)}}else{S.on=false;S.drop=0;clearInterval(timer);if(out)out.gain.setTargetAtTime(0,ac.currentTime,.12)}pill()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.on)music(false)});
/* ---------- the regulars ---------- */
const PAL=[
 {id:'wally',who:'Wally the Wallflower',job:'Loves music, hates small talk',face:'wally',at:[5.9,-3.6],
  talk:[['Oh! Hi. I mostly stand by the wall. It\'s a good wall.',[['It IS a good wall.','Ha! Finally, somebody gets it.'],['Mind if I stand here too?','Please do. It\'s easier with two.'],['I\'m nervous too.','Really? I thought it was only me.']]],
   ['So... what made you come out tonight?',[['I\'m practicing.','Me too! Practice looks just like this.'],['The music.','Same. I can feel it in my roots.'],['Honestly? No idea.','That might be my favorite answer.']]]],
  bye:'I\'m glad you came over. That was brave.'},
 {id:'step',who:'Two-Step',job:'Always dancing',face:'step',at:[-3,-.9],
  talk:[['Hey hey! Dance with me! Any way you move is the right way.',[['I only know one move.','One move, done with heart? That\'s a dance.'],['Can I dance sitting down?','Best dancers I know sit down. Shoulders count!'],['I\'d rather watch.','Watching is part of the party.']]],
   ['Quick! What song always gets you moving?',[['Something loud.','LOUD! I respect it.'],['Something slow.','Ooh. Slow is where the feelings live.'],['I\'ll play it at the booth.','Yes! Anybody can DJ here.']]]],
  bye:'You\'ve got rhythm, friend. Come back any time!'},
 {id:'roxy',who:'Roxy',job:'Owns the dance floor',look:{who:'Roxy',shape:'Hero',skin:'#a86f43',cape:'#6a3fa0',ride:'push'},at:[3.1,-1.9],
  talk:[['New face! Are you dancing or hiding?',[['Dancing!','Then get over here. There\'s room.'],['Hiding.','Fair. I hide on Tuesdays.'],['Still deciding.','Take your time. The beat isn\'t going anywhere.']]],
   ['Want to see my best spin?',[['Always!','Three-sixty! Nailed it.'],['Can you teach me?','Look where you want to go. The rest follows.'],['Spinning makes me dizzy.','Then you\'re the judge. Score me!']]]],
  bye:'You\'re good company. See you on the floor.'},
 {id:'fizz',who:'Fizz',job:'Juice and water, always free',face:'fizz',at:[-5.7,-2.6],
  talk:[['Welcome to Outgrown! What can I pour you?',[['Water, please.','Smart. Dancers drink water.'],['Surprise me.','One Rainbow Fizz, coming up!'],['Nothing, thanks.','Easy. "No, thanks" is a full sentence.']]],
   ['First time here? How\'s it feel?',[['A little loud.','The Quiet Corner is right outside. Use it any time.'],['Better than I expected.','That\'s how it usually goes.'],['Ask me later.','Deal. I\'m not going anywhere.']]]],
  bye:'Good talk! You just practiced meeting someone new.'},
 {id:'alyssa',who:'Alyssa',job:'Saves you a spot',face:'alyssa',at:[7.1,-1],
  talk:[['There you are! I saved you a spot.',[['You did? Thank you!','Of course. Nobody stands alone on my watch.'],['Is there room for my crutches?','Room for you, your crutches and a friend.'],['I might not stay long.','Ten minutes counts. I\'m just glad you came.']]],
   ['Okay, tell me one good thing from today.',[['I showed up here.','That\'s a great one. I\'m writing it down.'],['Still looking for it.','Then let\'s look together.'],['You go first!','Easy. You walked in and said hi.']]]],
  bye:'See you next time. Same spot!'}];
/* ---------- panels ---------- */
let X=null,DJ=null,met={},paid=false,busy=false;const hud=document.createElement('section');hud.id='club';hud.setAttribute('aria-labelledby','cbName');document.body.append(hud);
const pillB=document.createElement('button');pillB.id='clubStop';pillB.textContent='Stop music';pillB.onclick=()=>music(false);document.body.append(pillB);
let near=false;const pill=()=>pillB.classList.toggle('on',S.on&&near&&!busy);
function panel(html){busy=true;hud.innerHTML=html;hud.classList.add('on');document.body.classList.add('climbing');hud.querySelector('[data-x]').onclick=()=>quit();pill()}
function quit(){if(DJ){DJ.m.position.copy(DJ.home);LIFE.climb(DJ.id,null);DJ=null;LIFE.freeze(false)}busy=false;hud.classList.remove('on');hud.innerHTML='';document.body.classList.remove('climbing');pill()}
const say=t=>{const s=hud.querySelector('.say');if(s)s.textContent=t};
/* step in close: x and z are spots inside the club, turn is how far to look sideways */
function enter(x,z,turn,low){CLIMB.stop(true);quit();const tall=innerWidth/innerHeight<.8;X.stand('club',x+(tall||turn?0:1.5),z+(tall?1.6:0),turn||0,tall?low||-.36:-.02)}
function tap(k){if(k=='dj')booth();else if(k=='quiet')quiet();else if(k=='go')HQUI.goTo('club');else chat(PAL.find(p=>p.id==k))}
/* the front door: shown when somebody arrives with a set, or picks "What is this place?" */
function quiet(){enter(5.2,6.9,-1);music(false);panel(`<header><h2 class="bang" id="cbName">Quiet Corner</h2><button class="w" data-x>Close</button></header><p class="say" role="status">The music is off. Sit as long as you like. Stepping outside for a minute isn't leaving. It's how you stay.</p><div class="row"><button class="r" data-b>Breathe</button><button class="w" data-in>Back inside</button></div>`);let i=0;const T=['In through the nose...','...and out, nice and slow.','Shoulders down.','You came out tonight. That already counts.'];hud.querySelector('[data-b]').onclick=()=>say(T[i++%4]);hud.querySelector('[data-in]').onclick=()=>{quit();music(true)}}
function chat(p){enter(p.at[0],p.at[1]+4.6);window.MHC&&MHC('club-chat','Said hi at Outgrown');let i=0;const turn=()=>{const[q,a]=p.talk[i];panel(`<header><h2 class="bang" id="cbName">${esc(p.who)}</h2><button class="w" data-x>Slip away</button></header><p class="say" role="status">“${esc(q)}”</p><div class="row col">${a.map(([t],j)=>`<button data-j="${j}">${esc(t)}</button>`).join('')}</div><p class="tiny">No wrong answers. You can leave any time.</p>`);
  hud.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{hop[p.id]=1;const last=++i>=p.talk.length,first=last&&!met[p.id];if(first){met[p.id]=1;LIFE.reward('wally',{},2)}say('“'+a[+b.dataset.j][1]+'”'+(last?' “'+p.bye+'”'+(first?' +2 paper coins':''):''));const r=hud.querySelector('.row');r.className='row';r.innerHTML=last?'<button class="r" data-d>Nice talking to you</button>':'<button class="r" data-n>Keep talking</button>';const n=r.firstChild;n.onclick=last?quit:turn;n.focus({preventScroll:true});hud.querySelector('.tiny').textContent=last&&Object.keys(met).length==PAL.length?'You met everybody at Outgrown!':''});hud.querySelector('[data-j]').focus({preventScroll:true})};turn()}
const heroes=()=>['hero','drop','lines','book'].map(X.person).concat(LIFE.mine()||[],LOBBY.list());
function booth(){enter(0,3.6,0,-.24);const sets=[HOUSE,...KYLE_SETS,...(gift?[gift]:[])].filter(s=>good(s.code));panel(`<header><h2 class="bang" id="cbName">Who's on the decks?</h2><button class="w" data-x>Close</button></header><div class="row">${heroes().map(c=>`<button data-c="${c.id}">${esc(c.who)}</button>`).join('')}</div><p>Anybody can DJ. ${LIFE.mine()?'':'"Make a hero" up top and yours can, too.'}</p><p class="tiny">Or just listen:</p><div class="row">${sets.map((s,i)=>`<button class="w" data-s="${i}">Play ${esc(s.dj)}${s.dj==HOUSE.dj?' mix':'\'s set'}</button>`).join('')}</div>`);
 hud.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>deck(b.dataset.c));hud.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=sets[+b.dataset.s];load(s.code);S.by=s.dj;music(true);quit()});hud.querySelector('[data-c]').focus({preventScroll:true})}
function deck(id){const c=X.person(id),m=X.mesh(id);if(!c||!m)return;quit();window.MHC&&MHC('club-dj','DJed at Outgrown');DJ={id,m,home:m.position.clone()};LIFE.climb(id,{y:0,f:0});LIFE.freeze(true);S.by=c.who;music(true);
 panel(`<header><h2 class="bang" id="cbName">DJ ${esc(c.who)}</h2><button class="w" data-x>Done</button></header><p class="say" role="status">Tap a part to change it. Nothing can sound wrong together.</p><div class="pads">${PART.map((p,i)=>`<button data-p="${i}" style="--p:${p[2]}"><b>${p[0]}</b><span></span></button>`).join('')}<button data-t style="--p:#33363d"><b>Speed</b><span></span></button></div><div class="row"><button class="r" data-drop>DROP!</button><button data-mix>Surprise me</button><button class="w" data-share>Share my set</button></div>`);
 const draw=()=>{hud.querySelectorAll('[data-p]').forEach(b=>{const i=+b.dataset.p,v=S.mix[i];b.classList.toggle('off',!v);b.lastChild.textContent=v?PART[i][1][v-1]:'Off'});hud.querySelector('[data-t] span').textContent=TEMPO[S.tempo][0]};draw();
 hud.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const i=+b.dataset.p;S.mix[i]=(S.mix[i]+1)%4;draw();music(true);crowd=Math.min(1,crowd+.25);if(!S.mix.some(Boolean))say('Silence! Every DJ needs a pause. Tap a part to bring it back.');else say(['The crowd likes that.','Ooh, nice change.','Two-Step is feeling it.','Wally is tapping one leaf.'][Math.random()*4|0])});
 hud.querySelector('[data-t]').onclick=()=>{S.tempo=(S.tempo+1)%3;draw()};hud.querySelector('[data-mix]').onclick=()=>{S.mix=S.mix.map((_,i)=>i<2?1+Math.random()*3|0:Math.random()*4|0);draw();music(true);say('Fresh mix! Keep what you like, change what you don\'t.')};
 hud.querySelector('[data-drop]').onclick=()=>{music(true);if(S.drop)return;S.drop=16;say('Wait for it...');const l=60/TEMPO[S.tempo][1]*4000;setTimeout(()=>{if(!DJ)return;crowd=1;PAL.forEach(p=>hop[p.id]=1);const f=!paid;if(f){paid=true;LIFE.reward(DJ.id,{connection:14,courage:14},3)}say('BOOM! The whole floor is moving!'+(f?' +3 paper coins':''))},l+200)};
 hud.querySelector('[data-share]').onclick=()=>{const q=new URLSearchParams({dj:code(),by:LOBBY.tidy(c.who)}),u=BASE+'?'+q.toString().replace(/\+/g,'%20'),copy=()=>navigator.clipboard?navigator.clipboard.writeText(u).then(()=>say('Link copied! Paste it to a friend.')).catch(()=>say(u)):say(u);if(navigator.share)navigator.share({title:'Hear my set at Outgrown',text:'DJ '+LOBBY.tidy(c.who)+' made a set at Outgrown, the club in Silo Mode.',url:u}).then(()=>say('Set sent!')).catch(e=>{if(e&&e.name!='AbortError')copy()});else copy()};
 hud.querySelector('[data-drop]').focus({preventScroll:true})}
/* ---------- arriving with somebody's set ---------- */
let gift=null;{const q=new URLSearchParams(location.search);if(good(q.get('dj'))){gift={code:q.get('dj'),dj:q.get('by')||''};addEventListener('load',()=>setTimeout(()=>{gift.dj='DJ '+(LOBBY.tidy(gift.dj)||'A Paper Hero');history.replaceState(null,'',location.pathname);LIFE.show(LIFE.HEAD(esc(gift.dj)+' sent you a set!')+`<p>It's waiting at <b>Outgrown</b>, the night club in <b>Silo Mode</b>, a free paper world by Kyle Keech. Music starts when you tap.</p><div class="row"><button class="r" id="cbHear">Hear the set</button></div><p class="fine">No sign-up. All the music is made right here on your device.</p>`);$('cbHear').onclick=()=>{LIFE.hide();load(gift.code);S.by=gift.dj;music(true);HQUI.goTo('club')}},30))}}
/* ---------- the building ---------- */
let floorT=null,floorG=null,beams=[],ball=null,discs=[],crew=[],hop={},crowd=0,beat=0;
function build(k){const{S:W,box,cyl,mesh,lam,signs,taps,redraw,sprite,ramp}=k,g=new THREE.Group(),F='Bangers,Impact,sans-serif';g.position.set(DIR[0]*R,0,DIR[1]*R);g.rotation.y=-A;W.add(g);site.pos=g.position;
 const basic=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c},o)),tapOn=(m,v)=>{m.userData.club=v;taps.push(m);return m};
 const board=(p,w,h,W2,H2,x,y,z,paint,v)=>{const c=document.createElement('canvas');c.width=W2;c.height=H2;const d=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.anisotropy=8;const f=()=>{d.textAlign='center';d.textBaseline='middle';paint(d,W2,H2);t.needsUpdate=true};f();redraw.push(f);return tapOn(mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}),x,y,z,p),v)};
 /* trail with little lights */
 const len=R-32,tr=mesh(new THREE.PlaneGeometry(4.4,len+6),lam(0x6b5a86),DIR[0]*(29+len/2-3),.004,DIR[1]*(29+len/2-3));tr.rotation.set(-Math.PI/2,0,-A);
 for(let d=32.4,i=0;d<R-6;d+=1.9,i++)[-1,1].forEach(q=>mesh(new THREE.SphereGeometry(.16,10,8),basic([0xff5fb0,0x5fd0ff,0xffd23f][(i+(q>0))%3]),DIR[0]*d+SIDE[0]*q*2.4,.2,DIR[1]*d+SIDE[1]*q*2.4));
 {const p=new THREE.Group();p.position.set(DIR[0]*30.2+SIDE[0]*3.4,0,DIR[1]*30.2+SIDE[1]*3.4);p.rotation.y=-A;W.add(p);cyl(p,.09,2.5,0x3a2a55,0,1.25,-.1);signs.push(board(p,3,1,480,160,0,2.6,.05,(d,w,h)=>{d.fillStyle='#241539';d.fillRect(0,0,w,h);d.fillStyle='#ff8ad0';d.font='84px '+F;d.fillText('OUTGROWN',w/2,62);d.fillStyle='#fff';d.font='700 32px system-ui,sans-serif';d.fillText('Follow the lights',w/2,126)},'go'))}
 /* the shell: open at the front, so nobody ever feels shut in */
 const D=0x4a3480;cyl(g,13,.08,0x7c6bab,0,.02,-1).scale.z=.85;box(g,16.4,7.6,.3,D,0,3.8,-7.2);[-8.1,8.1].forEach(x=>box(g,.3,7.6,8.4,0x5b4199,x,3.8,-3.1));box(g,16.8,.3,8.9,0x2c1c4d,0,7.6,-3);
 box(g,16.8,2.5,.4,0x1d1230,0,8.9,1.3);
 board(g,11,2.2,1408,282,0,8.95,1.53,(d,w,h)=>{d.fillStyle='#1d1230';d.fillRect(0,0,w,h);d.font='210px '+F;d.lineJoin='round';d.lineWidth=22;d.strokeStyle='#7b2fbf';d.strokeText('OUTGROWN',w/2,h/2-18);d.fillStyle='#ffe3f5';d.fillText('OUTGROWN',w/2,h/2-18);d.fillStyle='#8fe3ff';d.font='700 44px system-ui,sans-serif';d.fillText('DANCE  •  DJ  •  SAY HI',w/2,h-34)},'dj');
 [-8.1,8.1].forEach(x=>cyl(g,.2,7.6,0xff5fb0,x,3.8,1.2));
 /* dance floor */
 {const c=document.createElement('canvas');c.width=192;c.height=160;floorG=c.getContext('2d');floorT=new THREE.CanvasTexture(c);const m=mesh(new THREE.PlaneGeometry(10.2,8.2),new THREE.MeshBasicMaterial({map:floorT}),0,.12,-.6,g);m.rotation.x=-Math.PI/2;box(g,10.5,.1,8.5,0x1d1230,0,.05,-.6);
  /* no steps anywhere: the door is level, and both edges have ramps */
  ramp(g,0,3.62,10.5,.125,1.6,0x9a86cc);ramp(g,0,9.3,5,.065,1.6,0x9a86cc);
  board(g,2.9,1.05,464,168,-9.9,2.5,4,(d,w,h)=>{d.fillStyle='#1d4fa8';d.fillRect(0,0,w,h);d.fillStyle='#fff';d.font='66px '+F;d.fillText('LEVEL ENTRANCE',w/2,60);d.font='700 32px system-ui,sans-serif';d.fillText('Walk in, roll in, dance in',w/2,124)},'go').rotation.y=.45;[-10.9,-8.9].forEach(x=>cyl(g,.06,2,0x33363d,x,1,3.9-(x+9.9)*.45));paintFloor(0,0)}
 /* the booth */
 const b=new THREE.Group();b.position.set(0,0,-5);b.scale.y=.66;g.add(b);tapOn(box(b,5,1.7,1.1,0x120b20,0,.85,0),'dj');box(b,5.2,.12,1.3,0xff5fb0,0,1.74,0);[-1.4,1.4].forEach(x=>{const p=cyl(b,.48,.08,0x16161a,x,1.84,.1),n=cyl(b,.17,.1,0xffd23f,x,1.85,.1);const dot=box(b,.12,.11,.12,0xffffff,x+.32,1.84,.1);discs.push({dot,x})});box(b,.9,.2,.6,0x33363d,0,1.88,.1);
 board(b,4.7,1.35,900,258,0,.88,.57,(d,w,h)=>{d.fillStyle='#120b20';d.fillRect(0,0,w,h);d.fillStyle='#ffd23f';d.font='140px '+F;d.fillText('DJ BOOTH',w/2,100);d.fillStyle='#fff';d.font='700 50px system-ui,sans-serif';d.fillText('Anybody can DJ. Tap me!',w/2,212)},'dj');
 [-4.1,4.1].forEach(x=>{box(g,1.7,3.6,1.3,0x15151b,x,1.8,-5.9);[[.8,.38],[1.9,.62],[3,.3]].forEach(([y,r])=>{const s=cyl(g,r,.1,0x3c3c48,x,y,-5.22);s.rotation.x=Math.PI/2;const q=cyl(g,r*.42,.12,0x8a5bff,x,y,-5.2);q.rotation.x=Math.PI/2})});
 /* juice bar */
 /* half the bar is low, so everybody can reach it */
 box(g,1.2,1.25,2.3,0x0f7f72,-6.9,.63,-4.4);box(g,1.45,.12,2.4,0xffe3a8,-6.9,1.3,-4.4);box(g,1,.8,2.2,0x0c6a5f,-7,.4,-2.1);box(g,1.45,.12,2.4,0xffe3a8,-6.9,.86,-2.05);[[0xff9f1c,-4.6],[0x5fd0ff,-3.9],[0xff5fb0,-1.8]].forEach(([c,z])=>cyl(g,.17,.5,c,-6.8,z>-3?1.17:1.6,z));board(g,2.9,.8,464,128,-6.3,4.6,-7,(d,w,h)=>{d.fillStyle='#0f7f72';d.fillRect(0,0,w,h);d.fillStyle='#fff';d.font='82px '+F;d.fillText('JUICE BAR',w/2,h/2+4)},'fizz');
 /* quiet corner, outside and off to the side */
 {const q=new THREE.Group();q.position.set(9.9,0,4.3);q.rotation.y=-.55;g.add(q);box(q,3,.3,1,0x8a5a2b,0,.65,0);box(q,3,.9,.2,0x8a5a2b,0,1.2,-.45);[-1.2,1.2].forEach(x=>box(q,.25,.6,.9,0x5d3a1a,x,.3,0));q.children.forEach(m=>tapOn(m,'quiet'));[-1.4,1.4].forEach(x=>cyl(q,.06,2.9,0x5d3a1a,x,1.45,-.6));board(q,3.1,1,496,160,0,3,-.5,(d,w,h)=>{d.fillStyle='#2e6b4f';d.fillRect(0,0,w,h);d.fillStyle='#fff';d.font='76px '+F;d.fillText('QUIET CORNER',w/2,58);d.font='700 32px system-ui,sans-serif';d.fillText('Step out any time',w/2,122)},'quiet')}
 /* mirror ball and slow beams */
 cyl(g,.03,1,0x888888,0,7,-1.2);ball=mesh(new THREE.IcosahedronGeometry(.62,2),new THREE.MeshLambertMaterial({color:0xdfe8ff,flatShading:true,emissive:0x333a55}),0,6.2,-1.2,g);
 [[-6,0xff5fb0],[-3.6,0x5fd0ff],[3.6,0xffd23f],[6,0x8a5bff]].forEach(([x,c],i)=>{const p=new THREE.Group();p.position.set(x,7.3,-1.6);g.add(p);const m=mesh(new THREE.ConeGeometry(1.15,7,20,1,true),basic(c,{transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}),0,-3.5,0,p);beams.push({p,m,i})});
 PAL.forEach(p=>{if(p.look)p.draw=(d,x,y,s)=>LIFE.drawMine(d,p.look,x,y,s);const m=sprite(p,2.1,2.79,p.at[0],p.at[1],g);m.userData.club=p.id;crew.push({m,p,x:p.at[0],y:m.position.y})});return site}
const GLOW=[[255,95,176],[95,208,255],[255,210,63],[138,91,255],[70,220,160]];
/* neighbours fade into each other over seconds, never a flash */
function paintFloor(t,amt){const g=floorG;for(let i=0;i<6;i++)for(let j=0;j<5;j++){const p=t+i*.7+j*1.1,a=Math.floor(p),f=p-a,k=f*f*(3-2*f),c=GLOW[((a%5)+5)%5],d=GLOW[(((a+1)%5)+5)%5],m=.5+amt*.3;g.fillStyle='rgb('+c.map((v,n)=>Math.round((v+(d[n]-v)*k)*m)).join()+')';g.fillRect(i*32+1,j*32+1,30,30)}floorT.needsUpdate=true}
let lastPaint=0;
function tick(dt,t,calm,cam,mode){if(!X||!site.pos)return;const d=Math.hypot(cam.x-site.pos.x,cam.z-site.pos.z),was=near;near=mode=='walk'&&d<30;if(near!=was)pill();
 if(S.on&&ac){if(mode=='plan'&&!busy){music(false)}else out.gain.setTargetAtTime(.62*Math.max(0,Math.min(1,(34-d)/16)),ac.currentTime,.15)}
 if(!near)return;while(shown.length>1&&shown[1][0]<=(ac?ac.currentTime:0))shown.shift();
 const bpm=TEMPO[S.tempo][1],ph=S.on&&shown.length?(shown[0][1]+Math.min(1,(ac.currentTime-shown[0][0])/(15/bpm)))/4:0;crowd=Math.max(S.on?.25:0,crowd-dt*.05);
 if(!calm){ball.rotation.y=t/2600;beams.forEach(b=>{b.p.rotation.z=Math.sin(t/3100+b.i*1.6)*.2;b.p.rotation.x=Math.cos(t/3700+b.i)*.18});if(t-lastPaint>90){lastPaint=t;paintFloor(t/2600,S.on?.6+crowd*.4:.1)}discs.forEach((q,i)=>{const a=S.on?t/420:0;q.dot.position.x=q.x+Math.cos(a)*.32;q.dot.position.z=.1+Math.sin(a)*.32})}
 crew.forEach(({m,p,x,y},i)=>{hop[p.id]=Math.max(0,(hop[p.id]||0)-dt*.8);const e=calm?0:(S.on?(p.id=='step'?.26:p.id=='roxy'?.05:.1)*(.6+crowd*.6):0)+hop[p.id]*.2,b=S.on?ph:t/500;m.position.y=y+Math.abs(Math.sin(b*Math.PI))*e;m.position.x=x+((p.id=='step'||p.id=='roxy')&&S.on&&!calm?Math.sin(b*Math.PI/2)*(p.id=='roxy'?-.6:.45):0)});
 if(DJ){const w=X.spot('club',0,-5.9);w.y=(DJ.id=='hero'?2:1.8)+(calm?0:Math.abs(Math.sin(ph*Math.PI))*.13);DJ.m.position.copy(w);LIFE.climb(DJ.id,{y:.6,f:0})}}
/* keep the forest off the trail and out of the club */
const clear=(x,z)=>{const d=x*DIR[0]+z*DIR[1],l=Math.abs(x*SIDE[0]+z*SIDE[1]);return!(d>0&&l<(d>36&&d<62?13:5)||d>=62&&d<80&&l<12)};
return{site,build,tick,tap,quit,clear,init:x=>X=x,trail:{dir:DIR,side:SIDE,end:R-1.5,mid:R-2,r:7.6},get open(){return busy},_S:S,_rig:rig,_play:play,_TEMPO:TEMPO,_code:code}})();
