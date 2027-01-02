/* Welcome screen and guided tour. Each stop has a big-picture view and a close-up.
   WELCOME.clip (crew-data.js): Kyle's hello video. TOUR_VOICE: a folder holding 1.mp3, 2.mp3 ... one per stop. Both can stay empty. */
const TOUR=(()=>{
const $=i=>document.getElementById(i);
/* t: title, s: words on screen, go: place, near: [x,z] close-up spot at that place */
const STOPS=[
 {t:'The big picture',s:'This is all of Silo Mode. Every sign is a place you can visit. Walk it, roll it or crutch it. Every door is level or has a ramp.',go:'plan'},
 {t:'The Lobby',s:'The middle of the world. Make your own hero, then send a friend a link. Your hero goes along to say hi.',go:'lobby'},
 {t:'Meet the crew',s:'Foxy Fax and the paper crew each have a job here. Tap anybody to meet them. Some carry a feeling, and you can help.',go:'mail',near:[-1.5,4.9]},
 {t:'Play the obstacles',s:'Climb the rope, swing the bars, throw the spear, carry the sandbag. There\'s no timer, and rest is part of the game.',go:'rope',near:[0,4.4]},
 {t:'The Drive-In',s:'Watch my episodes, real adaptive racers, and plain talk about money and ABLE accounts.',go:'drive',near:[0,4.6]},
 {t:'The Campfire',s:'Feeling loud inside? Sit here. Breathe slow. Pull up one of my books.',go:'fire',near:[-1,4.4]},
 {t:'What I use',s:'Crutch Corner, LiveGood and LifeWave show what I train with. These are ads. I may earn if you buy or join.',go:'cr',near:[0,4.6]},
 {t:'The Giving Garden',s:'Two groups I believe in, IM ABLE and Dealers of Hope. Your gift goes straight to them, not to me.',go:'give',near:[0,4.6]},
 {t:'The Rock Wall',s:'Follow the trail out to the mountains and start climbing. There\'s always a next hold.',go:'wall'},
 {t:'Outgrown',s:'My night club. Anybody can DJ. Practice saying hi, or find the Quiet Corner. That counts, too.',go:'club'},
 {t:'The Weight Room',s:'Learn eleven lifts with Coach Belle, from a seated deadlift to pulling a car. Every lift has a wheelchair way.',go:'gym'},
 {t:'Main Street',s:'Peek in the shops, see my books and shirts, and practice asking for what you need. Stop by The Art Shop to see how your own shop could look here.',go:'street'},
 {t:'Paper Towers',s:'The apartments. Tap a window to see who\'s home, then knock and say hi. Make a hero, and one of these is yours.',go:'homes'},
 {t:'The Paper Fair',s:'Out on the edge of town. Toss a cashew, bop The Stuck, beat Eric\'s claw and ride the Big Wheel. It\'s all free, and there\'s no gambling.',go:'fair'},
 {t:'The Trout Pond',s:'I grew up trout fishing. Start with a bobber, work up to a fly rod, or just sit. The dock is level all the way out.',go:'pond'},
 {t:'Build-a-Coaster',s:'Pick the hills, the loops and the Breathers, then ride what you made. My life has had some drops, too. It comes back up.',go:'coaster'},
 {t:'The Wild Side',s:'Zebras, giraffes, a river to raft, a log flume and a hang glider. I love it when a chair or a pair of crutches gets to fly.',go:'wild'},
 {t:'Paper Pines',s:'Take the balloon up to my golf course. You pick the angle and the power, and it\'s hard on purpose. Keep at it and watch your scores.',go:'golf'},
 {t:'The Deal Board',s:'My giant corkboard. These are brands I use, and I may earn if you buy. Tap a flyer and I\'ll point at it with a very long arm.',go:'board'},
 {t:'Our first sponsor',s:'Charlestown Paving paved this path. Your local business can have a sign here, too.',go:'bars',near:[1.4,5.6,.3]},
 {t:'The Shield Wall',s:'For $5 or $10 a month, your own hero moves in and gets a shield here. Playing is always free.',go:'shields'}];
let i=0,on=false,me=false,near=false,play=false,tm=0;const voice=new Audio();
const hud=document.createElement('section');hud.id='tour';hud.setAttribute('aria-labelledby','toName');document.body.append(hud);
const invited=/[?&](h|at|dj|rep|fair|pond|coaster|wild|board|radio|golf|street|carwash|sunflowers|mountain|camp|towns|onebreath|stop)(=|&|$)/.test(location.search);
/* ---------- welcome ---------- */
const NEWS=[['pond','The Trout Pond'],['golf','Paper Pines golf'],['wild','The Wild Side'],['coaster','Build-a-Coaster'],['fair','The Paper Fair'],['street','Main Street']];
function welcome(){if(window.REHAB)return REHAB.open();const c=WELCOME.clip;LIFE.show(LIFE.HEAD('Welcome to Silo Mode')+`<div class="${c?'clip':''}">${c?`<video id="toClip" controls playsinline preload="metadata" ${WELCOME.poster?`poster="${WELCOME.poster}"`:''} src="${c}" aria-label="Kyle says welcome"></video>`:''}<div class="hello">${c?'':'<img src="muscle-hero.png" alt="Muscle Hero">'}<div>${c?'<p class="big">Press play, and I\'ll say hello!</p>':'<p><b>Hey, I\'m Kyle.</b> This is my own little paper world, and you\'re invited. I\'m a brain injury survivor and an adaptive athlete, and I build all of it from an iPad.</p>'}<p>Play a game, meet the crew or just look around. It's free, there's no sign-up, and every hero belongs here.</p>${c?'':'</div></div>'}<div class="row"><button class="r" id="toGo">Take the tour</button><button id="toRep">Today's Daily Rep</button><button id="toFree">Just explore</button><button class="w" id="toHelp">Support the game</button></div>
 <details class="wn" style="margin:12px 0 0"><summary style="font-weight:700;padding:10px 0;cursor:pointer">What's new to do here</summary><div class="row">${NEWS.map((n,j)=>`<button class="w" data-wn="${j}">${n[1]}</button>`).join('')}</div></details>
 <p class="fine">Special thanks to Charlestown Paving, our first sponsor.</p>${c?'</div></div>':''}</div>`);
 if(c){const v=$('toClip'),p=$('lifePanel');p.classList.add('wide');const m=new MutationObserver(()=>{if(!p.classList.contains('on')||!v.isConnected){v.pause();p.classList.remove('wide');m.disconnect()}});m.observe(p,{attributes:true,attributeFilter:['class'],childList:true})}
 $('toGo').onclick=()=>begin();$('toFree').onclick=LIFE.hide;$('toRep').onclick=DAILY.open;$('toHelp').onclick=()=>WALL.join();document.querySelectorAll('[data-wn]').forEach(b=>b.onclick=()=>{LIFE.hide();HQUI.goTo(NEWS[b.dataset.wn][0])});$('toGo').focus({preventScroll:true});window.MHC&&MHC('welcome','Welcome shown')}
/* ---------- the tour ---------- */
function begin(n){LIFE.hide();on=true;i=n||0;play=false;window.MHC&&MHC('tour-start','Tour started');draw()}
function cam(){const s=STOPS[i];me=true;if(near&&s.near)HQUI.stand(s.go,s.near[0]+(innerWidth>900?.9:0),s.near[1],(innerWidth/innerHeight<.8?-.3:0)+(s.near[2]||0));else if(s.go=='plan')HQUI.plan();else HQUI.goTo(s.go);me=false;document.body.classList.add('climbing')}
function draw(){const s=STOPS[i],last=i==STOPS.length-1;near=false;cam();
 hud.innerHTML=`<header><h2 class="bang" id="toName">${s.t}</h2><button class="w" data-x>End tour</button></header><p class="tiny">Stop ${i+1} of ${STOPS.length}</p><p class="say" role="status">${s.s}</p><div class="row"><button class="w" data-b ${i?'':'disabled'}>Back</button>${s.near?'<button class="w" data-z aria-pressed="false">Zoom in</button>':''}<button class="r" data-n>${last?'Finish':'Next'}</button></div><div class="row"><button class="w" data-p aria-pressed="${play}">${play?'Pause':'Play it for me'}</button>${last?'<button data-w>Join the Shield Wall</button>':''}</div>`;
 hud.classList.add('on');const q=a=>hud.querySelector(`[data-${a}]`);q('x').onclick=()=>quit();q('b').onclick=()=>{i--;draw()};q('n').onclick=next;if(q('z'))q('z').onclick=()=>zoom(!near);if(q('w'))q('w').onclick=()=>WALL.join();
 q('p').onclick=()=>{play=!play;q('p').textContent=play?'Pause':'Play it for me';q('p').setAttribute('aria-pressed',play);play?run():hush()};q('n').focus({preventScroll:true});if(play)run()}
function zoom(v){near=v;cam();const z=hud.querySelector('[data-z]');if(z){z.textContent=v?'Zoom out':'Zoom in';z.setAttribute('aria-pressed',v)}}
function next(){if(i<STOPS.length-1){i++;draw()}else finish()}
function finish(){quit();window.MHC&&MHC('tour-done','Tour finished');LIFE.show(LIFE.HEAD('That\'s the tour!')+`<p>Thanks for walking it with me. What sounds good?</p><div class="row"><button class="r" id="toMake">Make my own hero</button><button id="toInv">Invite a friend</button><button id="toWall">Support the game</button><button class="w" id="toEnd">Just explore</button></div><p class="fine">You can take the tour again anytime. Look for the Tour button on the floor plan.</p>`);$('toMake').onclick=LIFE.maker;$('toInv').onclick=LOBBY.open;$('toWall').onclick=()=>WALL.join();$('toEnd').onclick=LIFE.hide}
/* hands-free: long enough to read each stop, with the close-up halfway */
function run(){hush();const s=STOPS[i],ms=Math.max(6500,s.s.split(' ').length*400);const half=()=>{if(s.near)zoom(true)};
 if(TOUR_VOICE){voice.src=TOUR_VOICE+(i+1)+'.mp3';voice.onended=()=>{tm=setTimeout(step,900)};tm=setTimeout(half,3200);voice.play().catch(()=>{tm=setTimeout(step,ms)});return}
 tm=setTimeout(()=>{half();tm=setTimeout(step,ms*.5)},ms*.5)}
function step(){if(!on||!play)return;if(i<STOPS.length-1)next();else finish()}
function hush(){clearTimeout(tm);voice.pause()}
function quit(){if(!on)return;on=false;play=false;hush();hud.classList.remove('on');hud.innerHTML='';document.body.classList.remove('climbing')}
/* anything else that opens or moves ends the tour, so two panels never fight */
const bump=()=>{if(on&&!me)quit()};
{const b=document.createElement('button');b.id='bTour';b.className='r';b.textContent=window.REHAB?'Start here':'Welcome & tour';b.onclick=welcome;document.body.append(b)}
addEventListener('load',()=>setTimeout(()=>{/* Kyle wants his hello every time the game opens; friends with an invite see their invite instead */if(!invited&&!document.body.classList.contains('no3d'))welcome()},400));
return{begin,quit,bump,welcome,STOPS,get on(){return on},get at(){return i}}})();
