/* The Daily Rep: one small thing to do each day, as tolerated.
   There is no streak to lose. The stamp card waits, and a rest rep counts the same as any other.
   Saved only on the visitor's own device. No rep ever asks anyone to watch a video, visit an ad or spend money. */
const DAILY=(()=>{
const $=i=>document.getElementById(i),KEY='mhDaily1',SLOTS=7,PAY=3,FULL=10,LINK='https://muscleherohq.fit/spartan-hq/?rep';
let D={last:'',n:0,how:''};try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.n>=0)D=Object.assign(D,s)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const now=()=>new Date(),key=()=>{const d=now();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},num=()=>{const d=now();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const done=()=>D.last==key();
const who=id=>CREW.find(c=>c.id==id);
/* hidden golden cashew: where it is, and the clue */
const HIDE=[['fire',3.1,'Somewhere warm, next to a stack of good books.'],['bars',-3.1,'Swing on by. It\'s near the monkey bars.'],['mail',3.1,'A fox might mail it by mistake. Better hurry.'],['give',-3.1,'It rolled off to where good things grow.'],['spear',3.1,'Take aim! It landed near the targets.'],['start',-3.1,'Go back to where every race begins.'],['bag',3.1,'It\'s hiding by something heavy.'],['rope',-3.1,'Look down low, by the thing you climb up.']];
const REPS=[
 {k:'find',t:'Find the golden cashew'},
 {k:'help-drop',t:'Check on Eric',p:'Eric the Bull won\'t say he needs a friend. Visit him and pick one way to help.',b:'Go see Eric',go:()=>HQUI.visit(who('drop'))},
 {k:'lift',t:'Lift something with Coach Belle',p:'Pick any lift in the Weight Room and finish it. Learning one counts, too.',b:'Go to the gym',d3:1,go:()=>GYM.menu('hero')},
 {k:'knock',t:'Knock on a neighbor\'s door',p:'Paper Towers is full of friendly folks. Tap a lit window, knock and say hi.',b:'Go to Paper Towers',d3:1,go:()=>HQUI.goTo('homes')},
 {k:'rest',t:'Sit with Dot',p:'Dot the Sloth saved you a seat. Do nothing for 20 seconds. That\'s the whole rep.',b:'Sit down',go:()=>sit()},
 {k:'help-lines',t:'Give Marigold a hand',p:'Marigold helps everybody else. Today it\'s her turn. Pick one way to help.',b:'Go see Marigold',go:()=>HQUI.visit(who('lines'))},
 {k:'play',t:'Finish one obstacle',p:'Rope, bars, spear, sandbag or campfire. Slips are part of it, and there\'s no timer.',b:'Pick an obstacle',d3:1,go:()=>CLIMB.menu('hero')},
 {k:'find',t:'Find the golden cashew'},
 {k:'ask',t:'Ask for what you need',p:'Asking is a skill. Practice it in any shop on Main Street.',b:'Go to Main Street',d3:1,go:()=>HQUI.goTo('street')},
 {k:'help-book',t:'Visit Dot at her own speed',p:'Dot likes company that doesn\'t rush. Pick one way to help.',b:'Go see Dot',go:()=>HQUI.visit(who('book'))},
 {k:'fair',t:'Play one fair game',p:'Head to the edge of town and finish any game at the Paper Fair. Any score counts.',b:'Go to the fair',go:()=>FAIR.menu()},
 {k:'fish',t:'Fish, or just sit',p:'Head to the Trout Pond. Finish one round of fishing, or sit by the water for a bit. Catching nothing counts.',b:'Go to the pond',go:()=>POND.menu()},
 {k:'coaster',t:'Build a coaster',p:'Pick six pieces, then ride it or watch from the bench. Put in a Breather. You\'ve earned one.',b:'Start building',go:()=>COASTER.make()},
 {k:'wild',t:'Go see the herd',p:'Feed a zebra, raft the river, or fly over the whole town. Watching from the ground counts, too.',b:'Take me there',go:()=>WILD.menu()}];
const SAY=['One small rep. Then go brag about it.','You don\'t have to feel ready. I never do.','Slow still counts. Ask the sloth.','I came for the rep. I stayed for the snacks.','Do it scared. Do it sleepy. Do it your way.','My muscles have muscles, and even they take days off.','Nothing goes to waste. Not even a wobbly rep.'];
const BASE=20816/* Dec 29, 2026: the first Daily Rep */,mod=(a,n)=>((a%n)+n)%n;
let X=null,nut=null,tm=0;
const today=()=>{const i=num()-BASE;let r=REPS[mod(i,REPS.length)];if(r.k=='find'){const h=HIDE[mod(Math.floor(i/REPS.length)*2+(mod(i,REPS.length)?1:0),HIDE.length)];r=Object.assign({},r,{h,p:h[2],b:'Go look',d3:1,go:()=>{LIFE.hide();HQUI.goTo('lobby')}})}
 return r.d3&&!X?REPS[[1,5,9][mod(i,3)]]:r};
/* ---------- the stamp card ---------- */
const filled=()=>D.n&&D.n%SLOTS==0&&done()?SLOTS:D.n%SLOTS;
const card=()=>{const f=filled();return `<div class="stamps" role="img" aria-label="Stamp card: ${f} of ${SLOTS} stamps">${Array.from({length:SLOTS},(_,i)=>`<span${i<f?' class="on"':''}>${i<f?'✓':i==SLOTS-1?'+'+FULL:i+1}</span>`).join('')}</div>`};
const left=()=>{const f=filled(),m=SLOTS-f;return f==SLOTS?'Card full! That\'s '+FULL+' bonus coins. A new card starts with your next rep.':m==1?'One more stamp fills the card for '+FULL+' bonus coins.':m+' more stamps fill the card for '+FULL+' bonus coins.'};
function open(){clearInterval(tm);const r=today(),d=done(),say=SAY[mod(num()-BASE,SAY.length)];hideToast();
 LIFE.show(LIFE.HEAD('Daily Rep')+`<div class="rep"><img src="muscle-hero.png" alt="Muscle Hero" width="120" height="193"><div>${d?`<h3 class="bang">Done for today!</h3><p>${D.how=='rest'?'You rested on purpose. That\'s a real rep.':'You showed up. That\'s the hard part.'} Come back tomorrow for a new one.</p>`:`<h3 class="bang">${r.t}</h3><p>${r.p}</p>`}<p class="mood">“${say}”</p></div></div>
 <div class="row">${d?'<button class="r" data-dare>Challenge a friend</button>':`<button class="r" data-go>${r.b}</button>${r.k=='rest'?'':'<button class="w" data-rest>I need a rest rep</button>'}`}</div><p class="reply" role="status"></p>${card()}<p>${left()}${d?'':' Each rep pays '+PAY+' paper coins.'}</p><p class="fine">There's no streak to lose here. Miss a day or a month, and your card waits for you. Paper coins aren't real money. This is a game, not therapy or a training plan.</p>`);
 const p=$('lifePanel'),q=a=>p.querySelector(`[data-${a}]`);if(q('go')){q('go').onclick=()=>{window.MHC&&MHC('rep-go','Daily Rep opened: '+r.t);r.go();if(r.k=='find')hint(r.p)};q('go').focus({preventScroll:true})}if(q('rest'))q('rest').onclick=sit;if(q('dare'))q('dare').onclick=dare;
 window.MHC&&MHC('rep-open','Daily Rep card opened')}
let clue='';function hint(t){clue='Golden cashew clue: '+t}
async function dare(){const t='I did today\'s Daily Rep in Silo Mode. Your turn! It\'s free, and rest counts.',out=m=>{const e=$('lifePanel').querySelector('.reply');if(e)e.textContent=m};
 try{if(navigator.share){await navigator.share({title:'Silo Mode Daily Rep',text:t,url:LINK});out('Sent! Nice reaching out.')}else{await navigator.clipboard.writeText(t+' '+LINK);out('Copied! Paste it in a message.')}window.MHC&&MHC('rep-share','Daily Rep shared')}catch(e){if(e&&e.name!='AbortError')out('Here\'s the link to share: '+LINK)}}
/* ---------- the rest rep: twenty quiet seconds ---------- */
function sit(){LIFE.show(LIFE.HEAD('Rest rep')+`<div class="rep"><canvas id="rDot" width="256" height="256" role="img" aria-label="Dot the Sloth"></canvas><div><h3 class="bang" id="rSay" role="status">Get comfy. Nothing to do.</h3><p>Dot is sitting with you. Breathe however feels good.</p></div></div><div class="mt" aria-hidden="true"><i id="rBar" style="width:0;background:#0f7f72"></i></div><p class="fine">You can close this any time.</p>`);
 paintFace($('rDot').getContext('2d'),'dot');const t0=Date.now(),L=['Get comfy. Nothing to do.','Still nothing. You\'re great at this.','Rest... is a rep.','Almost... there. No... rush.'];let at=0;clearInterval(tm);
 tm=setInterval(()=>{const b=$('rBar'),p=$('lifePanel');if(!b||!p.classList.contains('on')){clearInterval(tm);return}const k=Math.min(1,(Date.now()-t0)/2e4);b.style.width=k*100+'%';const n=Math.min(3,k*4|0);if(n!=at){at=n;$('rSay').textContent=L[n]}if(k==1){clearInterval(tm);finish('rest',true)}},250)}
/* ---------- finishing ---------- */
function finish(how,show){if(done())return show&&open();if(clue&&X)$('tip').textContent='Tap a worker to meet them. Drag to look around.';clue='';D.last=key();D.n++;D.how=how;const full=D.n%SLOTS==0;save();LIFE.reward('daily',{},PAY+(full?FULL:0));window.MHC&&MHC('rep-done','Daily Rep done');mark();LIFE.cheer('drop','👍');show?open():toast(full)}
/* the rest of the game reports what just happened */
window.REP=k=>{if(!done()&&today().k==k)finish(k)};
const box=document.createElement('div');box.id='repToast';box.setAttribute('role','status');document.body.append(box);let tt=0;
function toast(full){box.innerHTML=`<b>Daily Rep done!</b><span>+${PAY+(full?FULL:0)} paper coins${full?'. Card full!':''}</span><button class="w">See my card</button>`;box.classList.add('on');box.querySelector('button').onclick=()=>{if(typeof GYM!='undefined')GYM.quit();CLIMB.stop(true);STREET.quit();TOWERS.quit();FAIR.quit();POND.quit();COASTER.quit();WILD.quit();BOARD.quit();GOLF.quit();WASH.quit();PEAK.quit();open()};clearTimeout(tt);tt=setTimeout(hideToast,9000)}
function hideToast(){box.classList.remove('on')}
const btn=document.createElement('button');btn.id='bRep';btn.onclick=open;document.body.append(btn);
function mark(){btn.textContent=done()?'Daily Rep ✓':'Daily Rep';btn.classList.toggle('did',done())}mark();document.addEventListener('visibilitychange',()=>{if(!document.hidden)mark()});
/* ---------- the golden cashew on the 3D floor ---------- */
function start(ctx){X=ctx;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.strokeStyle='#7a4a00';g.lineWidth=92;g.lineCap='round';const arc=()=>{g.beginPath();g.arc(128,104,62,.25,2.75);g.stroke()};arc();g.strokeStyle='#ffc51f';g.lineWidth=76;arc();g.strokeStyle='#ffe99a';g.lineWidth=14;g.beginPath();g.arc(128,104,78,1.5,2.5);g.stroke();
 [[-1,98],[1,158]].forEach(([q,x])=>{g.fillStyle='#fff';g.beginPath();g.arc(x,158,13,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(x+2,160,6,0,7);g.fill()});g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.arc(128,166,13,.3,2.8);g.stroke();
 nut=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,alphaTest:.1,side:THREE.DoubleSide}));nut.userData.rep=1;nut.visible=false;X.S.add(nut);X.taps.push(nut)}
let at='';function tick(t,mode,cam){if(!nut)return;const r=done()?null:today(),on=!!(r&&r.h&&mode=='walk');nut.visible=on;if(!on)return;if(clue&&$('tip').textContent!=clue)$('tip').textContent=clue;const k=r.h.join();if(k!=at){at=k;const p=X.spot(r.h[0],r.h[1],2.3);nut.position.set(p.x,.7,p.z)}nut.position.y=.72+(X.calm?0:Math.sin(t/380)*.1);nut.rotation.y=Math.atan2(cam.x-nut.position.x,cam.z-nut.position.z)}
function tap(){finish('find')}
addEventListener('load',()=>setTimeout(()=>{if(/[?&]rep(=|&|$)/.test(location.search))open()},450));
return{open,start,tick,tap,done,today,_D:D}})();
