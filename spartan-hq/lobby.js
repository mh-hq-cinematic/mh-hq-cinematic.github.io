/* The Lobby: the middle of the floor, where friends' heroes gather.
   An invite is just a link. It carries a hero's name, look and meeting spot. It never carries the feeling, and nothing is stored on a server.
   This is a hello, not live play: a friend's hero here is a paper copy. */
const LOBBY=(()=>{
const KEY='mhLobby1',MAX=6,BASE='https://muscleherohq.fit/invite/',$=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const MEET={lobby:['The Lobby','in the Lobby'],drive:['The Drive-In','at the Drive-In'],rope:['Rope Climb','at the Rope Climb'],fire:['Campfire','by the Campfire'],wall:['The Rock Wall','at the Rock Wall'],club:['Outgrown','at Outgrown, the club'],gym:['The Weight Room','at the Weight Room, the gym'],street:['Main Street','on Main Street'],homes:['Paper Towers','at Paper Towers, the apartments'],fair:['The Paper Fair','at the Paper Fair'],pond:['The Trout Pond','at the Trout Pond'],coaster:['Build-a-Coaster','at the Build-a-Coaster'],wild:['The Wild Side','on the Wild Side'],cr:['Crutch Corner','at Crutch Corner']};
/* where friends stand: angle around Muscle Hero, in degrees from the front */
const SEAT=[-32,-60,60,-88,88,-116].map(d=>[Math.sin(d*Math.PI/180)*5.4,Math.cos(d*Math.PI/180)*5.4]);
const NEAR={drive:[2.7,2.2],rope:[-3.8,2],fire:[2.4,3.1],wall:[-2.6,3.4],club:[-2.2,1.4],gym:[-2.6,2],street:[0,2.6],homes:[-2.4,2],fair:[-1.6,7.6],pond:[-1.7,6.4],coaster:[-3.4,13.5],wild:[-3.4,20.5],cr:[-3.4,3]};
let L=[],X=null,meet='lobby';try{const s=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(s))L=s.map(g=>read(g.code)).filter(Boolean).slice(0,MAX)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(L.map(g=>({code:g.code}))))}catch(e){}};
/* ---------- the code in a link: three digits for the look, "~" and a digit for how they get around, then the name ---------- */
function tidy(t){return String(t||'').normalize('NFC').replace(/[^\p{L}\p{N} .,'’!&-]/gu,'').replace(/\s+/g,' ').trim().slice(0,16).trim()}
function read(code){const m=/^([0-3])([0-3])([0-4])(?:~([0-3]))?(.*)$/s.exec(String(code||'').slice(0,80));if(!m)return null;const who=tidy(m[5])||'A Paper Hero',r=+m[4]||0,{SHAPES,SKIN,CAPE,RIDES}=LIFE.LOOK;return{code:m[1]+m[2]+m[3]+(r?'~'+r:'')+who,who,ride:RIDES[r],shape:SHAPES[+m[1]],skin:SKIN[+m[2]],cape:CAPE[+m[3]]}}
function mine(){const m=LIFE._D.mine;if(!m)return'';const{SHAPES,SKIN,CAPE,RIDES}=LIFE.LOOK,n=(a,v)=>Math.max(0,a.indexOf(v)),who=tidy(m.who);return''+n(SHAPES,m.shape)+n(SKIN,m.skin)+n(CAPE,m.cape)+(n(RIDES,m.ride)?'~'+n(RIDES,m.ride):'')+who}
function link(){const q=new URLSearchParams(),c=mine();if(c)q.set('h',c);if(meet!='lobby')q.set('at',meet);const s=q.toString().replace(/\+/g,'%20');return BASE+(s?'?'+s:'')}
/* ---------- friends as people on the floor ---------- */
const card=(g,i)=>({id:'guest'+i,guest:g,who:g.who,job:'Visiting friend',does:`${g.who} came with an invite. This is a paper copy of your friend's hero, so you're not playing live together yet.`,draw:(k,x,y,s)=>LIFE.drawMine(k,g,x,y,s)});
const list=()=>L.map(card),who=id=>list().find(c=>c.id==id);
function seat(){if(!X)return;for(let i=0;i<MAX;i++)LIFE.leave('guest'+i);list().forEach((c,i)=>LIFE.bring(c,SEAT[i][0],SEAT[i][1]));label()}
function add(g){const old=L.findIndex(q=>q.who.toLowerCase()==g.who.toLowerCase());if(old>=0)L[old]=g;else{L.push(g);if(L.length>MAX)L.shift()}save();seat();return card(g,L.indexOf(g))}
const HI=[['Wave','👋',g=>`${g.who} waves back!`],['High five','🖐️',()=>'Smack! Good one.'],['Cheer them on','📣',g=>`${g.who} stands a little taller.`]],paid={};
function block(c){return `<div class="life"><p class="reply" role="status"></p><div class="row">${HI.map((h,i)=>`<button data-hi="${i}">${h[0]}</button>`).join('')}</div></div>`}
function extra(c){return `<button data-back>Send an invite back</button><button class="w" data-bye>Say goodbye</button>`}
function wire(c,el){el.querySelectorAll('[data-hi]').forEach(b=>b.onclick=()=>{const h=HI[+b.dataset.hi],k=c.guest.code,first=!paid[k];if(first){paid[k]=1;LIFE.reward(c.id,{},1)}el.querySelector('.reply').textContent=h[2](c.guest)+(first?'  +1 paper coin':'');LIFE.cheer(c.id,h[1])});
 el.querySelector('[data-back]').onclick=open;el.querySelector('[data-bye]').onclick=()=>{L=L.filter(g=>g!==c.guest);save();HQUI.close();seat()}}
/* ---------- the Lobby panel ---------- */
function open(){if(window.REHAB)return REHAB.open();const m=LIFE._D.mine;LIFE.show(LIFE.HEAD('The Lobby')+`<p>${m?`Send a link and <b>${esc(m.who)}</b> goes with it. Your friend can walk around, play, and send their own hero back.`:'Send a friend a link to come walk around. Make a hero first, and your hero goes with it.'}</p>${m?'':'<div class="row"><button class="r" id="lbMake">Make a hero first</button></div>'}
 <fieldset><legend>Where should they meet you?</legend><div class="row">${Object.keys(MEET).map(k=>`<button type="button" class="w" data-m="${k}">${MEET[k][0]}</button>`).join('')}</div></fieldset>
 <div class="ways">${navigator.share?'<div><button class="r" id="lbSend">Send to a friend</button><p>Private. Pick Messenger, a text or email.</p></div>':''}<div><a class="b fb" id="lbFb" target="_blank" rel="noopener">Post on Facebook</a><p>Public. You choose who sees the post.</p></div><div><button id="lbCopy">Copy the link</button><p>Paste it anywhere you like.</p></div></div>
 <p class="reply" role="status" id="lbSay"></p>
 ${L.length?`<h3 class="bang">Friends in your Lobby</h3><ul class="pals">${list().map(c=>`<li><canvas width="120" height="120" aria-hidden="true"></canvas><b>${esc(c.who)}</b><button class="w" data-pal="${c.id}">Visit</button></li>`).join('')}</ul>`:'<p><b>No visitors yet.</b> When a friend sends you their link, open it on this device and their hero moves in here.</p>'}
 <p class="fine">This is a hello, not live play yet. The link shares your hero's name, look and meeting spot. It never shares the feeling your hero carries. Anyone who has the link can open it, so use a hero name and not your full name.</p>`);
 const p=$('lifePanel'),set=()=>{p.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==meet));$('lbFb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link())};
 p.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{meet=b.dataset.m;set()});set();const say=t=>$('lbSay').textContent=t;
 if($('lbMake'))$('lbMake').onclick=LIFE.maker;
 if($('lbSend'))$('lbSend').onclick=()=>navigator.share({title:'Come visit Silo Mode',text:(m?tidy(m.who)+' is':'I\'m')+' waiting for you '+MEET[meet][1]+' in Silo Mode, a free paper world.',url:link()}).then(()=>{if($('lbSay'))say('Invite sent. Nice reaching out!');window.MHC&&MHC('invite-sent','Invite sent')}).catch(e=>{if(e&&e.name!='AbortError'&&$('lbSay'))say('Sharing didn\'t open. Try Copy the link.')});
 $('lbCopy').onclick=()=>{const u=link(),old=()=>{const t=document.createElement('textarea');t.value=u;p.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();say(ok?'Link copied!':u)};navigator.clipboard?navigator.clipboard.writeText(u).then(()=>say('Link copied!')).catch(old):old()};
 p.querySelectorAll('.pals canvas').forEach((c,i)=>LIFE.drawMine(c.getContext('2d'),L[i],0,0,120));p.querySelectorAll('[data-pal]').forEach(b=>b.onclick=()=>HQUI.visit(who(b.dataset.pal)))}
/* ---------- arriving with an invite ---------- */
function arrive(){const q=new URLSearchParams(location.search);if(!q.has('h')&&!q.has('at'))return;const g=q.has('h')?read(q.get('h')):null,at=Object.prototype.hasOwnProperty.call(MEET,q.get('at'))?q.get('at'):'lobby';history.replaceState(null,'',location.pathname);
 if(g&&g.code==mine()){LIFE.show(LIFE.HEAD('This is your invite')+`<p>It works! Send it to a friend, and they'll see <b>${esc(g.who)}</b> waiting ${MEET[at][1]}.</p><div class="row"><button class="r" id="lbOpen">Send it to a friend</button></div>`);$('lbOpen').onclick=open;return}
 window.MHC&&MHC('invite-opened','Invite opened');const c=g&&add(g);LIFE.show(LIFE.HEAD(c?esc(c.who)+' invited you!':'You\'re invited!')+`<div class="hello">${c?'<canvas width="300" height="300" aria-hidden="true"></canvas>':''}<div><p>Welcome to <b>Silo Mode</b>, a free paper world by Kyle Keech. ${c?`Your friend's hero is waiting ${MEET[at][1]}.`:`Your friend wants to meet ${MEET[at][1]}.`}</p><div class="row"><button class="r" id="lbGo">${c?'Go say hi':'Let\'s go'}</button>${LIFE._D.mine?'':'<button id="lbMine">Make my own hero</button>'}</div></div></div><p class="fine">No sign-up. Whatever you make stays on this device. You see a paper copy of your friend's hero, so you're not playing live together yet.</p>`);
 if(c)LIFE.drawMine($('lifePanel').querySelector('canvas').getContext('2d'),g,0,0,300);if(X&&c&&NEAR[at]){const v=X.spot(at,...NEAR[at]);LIFE.put(c.id,v.x,v.z)}
 $('lbGo').onclick=()=>{LIFE.hide();if(c)HQUI.visit(c);else HQUI.goTo(at)};if($('lbMine'))$('lbMine').onclick=LIFE.maker}
/* ---------- the 3D bits: a sign, a welcome mat and two couches ---------- */
let tag=null;function label(){if(tag)tag.textContent=L.length?L.length+(L.length==1?' friend here':' friends here'):'Invite a friend'}
function build(k){const{S,box,cyl,mesh,signs,taps,redraw,ramp}=k,plane=(w,h,W,H,paint)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.anisotropy=8;const d=()=>{g.textAlign='center';g.textBaseline='middle';paint(g,W,H);t.needsUpdate=true};d();redraw.push(d);const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}),0,0,0);m.userData.lobby=1;taps.push(m);return m};
 const face=(g,W,H)=>{g.fillStyle='#1d1d1d';g.fillRect(0,0,W,H);g.fillStyle='#b3131f';g.fillRect(12,12,W-24,H-24);g.fillStyle='#ffd23f';g.font='150px Bangers,Impact,sans-serif';g.fillText('THE LOBBY',W/2,106);g.fillStyle='#fff';g.font='700 56px system-ui,sans-serif';g.fillText('Tap to invite a friend',W/2,212)};
 [1,-1].forEach(q=>{const m=plane(5.6,1.5,1024,274,face);m.position.set(0,5.35,-1.1+q*.07);m.rotation.y=q>0?0:Math.PI;signs.push(m)});signs.push(box(S,5.7,1.6,.1,0x1d1d1d,0,5.35,-1.1),...[-2.7,2.7].map(x=>cyl(S,.09,6,0xc9a227,x,3,-1.1)));
 const mat=plane(3.2,1.3,640,260,(g,W,H)=>{g.fillStyle='#5d3a1a';g.fillRect(0,0,W,H);g.strokeStyle='#ffd23f';g.lineWidth=10;g.strokeRect(18,18,W-36,H-36);g.fillStyle='#fff8e6';g.font='130px Bangers,Impact,sans-serif';g.fillText('WELCOME',W/2,H/2+6)});/* the mat lies on a gentle ramp, so everybody comes in the same way */
 ramp(S,0,2.75,4.2,.33,4.2,0x7a0f12);mat.rotation.x=-Math.PI/2+Math.atan(.33/4.2);mat.position.set(0,.2,4.75);
 [-1,1].forEach(q=>{const g=new THREE.Group(),a=q*2.55;g.position.set(Math.sin(a)*5.7,0,Math.cos(a)*5.7);g.rotation.y=a+Math.PI;S.add(g);const c=q<0?0x1d4fa8:0x0f7f72;box(g,2.6,.5,1,c,0,.4,0);box(g,2.6,.8,.3,c,0,.95,-.4);[-1.3,1.3].forEach(x=>box(g,.28,.85,1,c,x,.5,0))})}
function start(k){X=k;seat()}
{const b=document.createElement('button');b.id='bInvite';b.className='r';b.textContent='Invite';b.setAttribute('aria-label','Invite a friend');b.onclick=()=>open();$('dock').append(b)}
addEventListener('load',()=>setTimeout(arrive,0));
return{_mine:mine,tidy,open,list,who,block,extra,wire,build,start,label:e=>{tag=e;label()},_link:link,_read:read}})();
