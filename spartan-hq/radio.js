/* The Radio: say where you want to go, and Sergeant Gring takes you there. On screen there are always a few ways to say it.
   Every phrase is also a button, and there is a box to type in, so nobody has to talk. It never marks anybody wrong.
   Speech is turned into words by the person's own device or browser. Nothing they say is saved, counted or sent to Kyle.
   To add a place: add a row to PLACES. Not in the rehab version. */
const RADIO=(()=>{
if(window.REHAB)return{open(){},quit(){},heard(){}};
const $=(s,r)=>(r||document).querySelector(s),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])),KEY='mhRadio1',SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let D={ok:false,slow:false,mute:false};try{D=Object.assign(D,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
/* id, name for the voice, other words for it, what the Sergeant says, then: his question, how to say yes, what yes does */
const PLACES=[
 ['fire','the campfire',['campfire','camp fire','fire','sit down','sit','rest','relax','breathe','calm'],'Campfire, coming up.','Want to sit by the fire?','I want to sit by the fire.',()=>CLIMB.pick('fire')],
 ['coaster','Build-a-Coaster',['build a coaster','roller coaster','rollercoaster','coaster'],'Coaster ahead. Hold on to your hat.','Want to see the ride?','Yes, show me the ride.',()=>COASTER.menu()],
 ['wild','the Wild Side',['wild side','wild','zebra','zebras','giraffe','giraffes','river','raft','rafting','log flume','flume','hang glider','hang gliding','fly','animals'],'Heading to the Wild Side. Watch for zebras.','Want to pick a ride?','Yes, I want to pick a ride.',()=>WILD.menu()],
 ['pond','the Trout Pond',['trout pond','pond','fishing','fish','trout','water'],'Trout Pond. Keep it quiet.','Want to fish, or just sit?','I want to fish, please.',()=>POND.menu(),'I just want to sit.',()=>POND.sit()],
 ['fair','the Paper Fair',['paper fair','fair','carnival','games','big wheel','ferris wheel'],'Paper Fair. The games are free.','Want to play one?','Yes, I want to play.',()=>FAIR.menu()],
 ['board','the Deal Board',['deal board','deals','deal','corkboard','cork board','offers','flyers','bulletin board'],'Deal Board, straight ahead. Those are ads, so look before you leap.','Want Muscle Hero to point one out?','Yes, show me the deals.',()=>BOARD.menu()],
 ['golf','Paper Pines',['paper pines','golf','golf course','golfing','mini golf','putt putt','putt-putt','putting','driving range','tee off'],'Paper Pines. Step into the balloon.','Want to play?','Yes, I want to play golf.',()=>GOLF.menu()],
 ['wash','Stand Tall Carwash',['stand tall carwash','stand tall car wash','stand tall','car wash','carwash','wash','sunflower field','sunflowers','sunflower','flowers'],'Stand Tall Carwash. Sunflowers are on the right.','Want to wash something muddy?','Yes, I want to wash something.',()=>WASH.menu(),'Show me the sunflowers.',()=>WASH.flowers()],
 ['peak2','One Breath',['one breath','first town','college town','bull and marigold'],'One Breath. Say one true thing.','Want to walk in?','Yes, take me to One Breath.',()=>PEAK.town(0)],
 ['peak','the Big Mountain',['big mountain','mountain','mountains','trail','trailhead','hike','hiking','camp','camping','campsite','tent','tents','next town','next towns','neighboring towns','towns'],'Big Mountain. Lace up, or roll out.','Want to go up?','Yes, I want to hike.',()=>PEAK.menu(),'I want to go camping.',()=>PEAK.camp()],
 ['wall','the Rock Wall',['rock wall','rock climbing'],'Rock Wall. Look up.','Want to climb it?','I want to try climbing.',()=>CLIMB.pick('wall')],
 ['club','Outgrown',['outgrown','night club','nightclub','club','dance','dancing','dj','music'],'Outgrown. I don\'t dance, but you go ahead.'],
 ['gym','the Weight Room',['weight room','gym','weights','lift weights','lifting','lift','exercise','work out','workout'],'Weight Room. Chalk up.','Want to pick a lift?','Yes, I want to pick a lift.',()=>GYM.menu()],
 ['street','Main Street',['main street','street','shops','shop','stores','store','town','downtown','bookshelf','books'],'Main Street. Mind the paving crew.'],
 ['homes','Paper Towers',['paper towers','apartments','apartment','towers','homes','houses','neighbors'],'Paper Towers. Knock before you go in.'],
 ['shields','the Shield Wall',['shield wall','shields','shield'],'Shield Wall. Stand tall.'],
 ['lobby','the Lobby',['lobby','middle','center','home','the beginning'],'Back to the Lobby.'],
 ['start','the Start Line',['start line','starting line','coach'],'Start Line. That\'s my post.'],
 ['drive','the Drive-In',['drive in','drive-in','movies','movie','theater','watch a video','video','videos','cartoon','cartoons'],'Drive-In. Save me some popcorn.','Want to watch something?','Yes, I want to watch something.',()=>DRIVE.open()],
 ['rope','the Rope Climb',['rope climb','rope'],'Rope Climb, straight ahead.','Want to climb it?','I want to try climbing.',()=>CLIMB.pick('rope')],
 ['bars','the Monkey Bars',['monkey bars','bars'],'Monkey Bars. Grip tight.','Want to swing across?','Yes, I want to try it.',()=>CLIMB.pick('bars')],
 ['spear','the Spear Throw',['spear throw','spear','spears','throw'],'Spear Throw. Stay behind the line.','Want to throw one?','Yes, I want to throw one.',()=>CLIMB.pick('spear')],
 ['bag','the Sandbag Carry',['sandbag carry','sandbag','sand bag','sandbags','carry'],'Sandbag Carry. Lift with your story.','Want to carry one?','Yes, I want to try it.',()=>CLIMB.pick('bag')],
 ['give','the Giving Garden',['giving garden','garden','flowers','donate','give'],'Giving Garden. Don\'t step on the flowers.'],
 ['mail','Foxy\'s Mailroom',['mailroom','mail room','mail','messages'],'Mailroom. Foxy already knows you\'re coming.'],
 ['cr','Crutch Corner',['crutch corner','crutches','crutch'],'Crutch Corner. It\'s an ad area, and there\'s a course to cross.','Want to cross the course?','I want to cross the course.',()=>CLIMB.pick('cr')],
 ['lg','the LiveGood area',['livegood','live good','creatine'],'LiveGood area. That one\'s an ad, just so you know.'],
 ['lw','the LifeWave area',['lifewave','life wave','patches','patch'],'LifeWave area. That one\'s an ad, just so you know.']].map(([id,n,w,go,q,yes,act,alt,act2])=>({id,n,w,go,q,yes,act,alt,act2}));
const P=id=>PLACES.find(p=>p.id==id),FOLK=CREW.filter(c=>!/^(tub|patch|pair)$/.test(c.id)).map(c=>({c,w:[c.who.toLowerCase().replace(/^the /,''),...{drop:['eric'],lines:['marigold'],book:['dot','sloth'],outreach:['foxy'],lookout:['sergeant','gring'],morning:['madden'],prep:['wendy'],fund:['moose','john'],orders:['pete'],cashews:['penny']}[c.id]||[]]}));
/* starters: short, clear ways to ask */
const TIPS=['Start with "I want" or "I need." That\'s all it takes.','Say who or what, then add "please" if you like.','"Can you help me?" is a complete sentence.','Not sure? Say "I\'m not sure." That\'s an answer.','You can say "slow down" anytime.','"No, thank you" is a full answer, too.'];
const ASKS=[['Take me to the campfire, please.','Show me the deals.','I\'m lost. Where am I?','I need a break.'],['Can you take me to the coaster?','I want to see the zebras.','I want to visit Dot.','What can I say?'],['I\'d like to go fishing, please.','Could you slow down?','Turn around.','Show me the map.'],['I want to go to Main Street.','Take me to the gym.','Who are you?','Can you say that again?']];
let set=0,tip=0,ask=null,rec=null,words='',quiet=0,limit=0,misses=0,lastSay='',on=false,tapped=false;
const hud=document.createElement('section');hud.id='radio';hud.setAttribute('aria-labelledby','raName');document.body.append(hud);
const btn=document.createElement('button');btn.id='bRadio';btn.innerHTML='<svg width="20" height="26" viewBox="0 0 20 26" aria-hidden="true"><path d="M4 1v8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="1.5" y="8" width="17" height="16.5" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6 13h8M6 17h8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>Talk';btn.setAttribute('aria-label','Talk on the radio');document.body.append(btn);
/* a finger can tap or hold: either way it counts when the finger lifts, so a long press never turns into selecting text */
function press(b,f){let x=0,y=0;b.addEventListener('touchstart',e=>{const t=e.changedTouches[0];x=t.clientX;y=t.clientY;b.classList.add('dn')},{passive:true});b.addEventListener('touchcancel',()=>b.classList.remove('dn'));
 b.addEventListener('touchend',e=>{b.classList.remove('dn');e.preventDefault();const t=e.changedTouches[0];if(Math.hypot(t.clientX-x,t.clientY-y)<60)f()});b.addEventListener('contextmenu',e=>e.preventDefault());b.onclick=f}
/* ---------- his voice: Kyle's crew clips where we have them, the device's own voice for the rest ---------- */
const clip=new Audio(),CLIP={'Attention! Is that a cape, soldier?':1,'At ease, hero.':2,'Outstanding work today.':3};let vo=null;
const pickV=()=>{try{const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));vo=v.find(x=>/en.US/i.test(x.lang)&&/(alex|aaron|fred|tom|evan|reed|guy|david|mark|male)/i.test(x.name)&&!/female/i.test(x.name))||v.find(x=>/en.US/i.test(x.lang))||v[0]||null}catch(e){}};
if(window.speechSynthesis){pickV();try{speechSynthesis.addEventListener('voiceschanged',pickV)}catch(e){}}
const hush=()=>{clip.pause();try{speechSynthesis.cancel()}catch(e){}};
function speak(t){hush();if(D.mute)return;const talk=x=>{try{if(!window.speechSynthesis||!x)return;const u=new SpeechSynthesisUtterance(x);u.lang='en-US';if(vo)u.voice=vo;u.rate=D.slow?.72:.98;u.pitch=.75;speechSynthesis.speak(u)}catch(e){}};
 const k=Object.keys(CLIP).find(c=>t.startsWith(c));if(k&&!D.slow){clip.src='../spartan-course/crew/gring'+CLIP[k]+'.mp3';clip.onended=()=>talk(t.slice(k.length).trim());clip.play().catch(()=>talk(t))}else talk(t)}
/* ---------- the panel ---------- */
function paint(line,chips,extra){on=true;lastSay=line;hud.classList.add('on');hud.classList.remove('live');btn.style.display='none';
 hud.innerHTML=`<header><canvas width="112" height="112" aria-hidden="true"></canvas><h2 class="bang" id="raName">Sergeant Gring</h2><button class="w" data-x>Close</button></header><p class="say" role="status">${esc(line)}</p>${extra||''}
 <h3>Try saying</h3><div class="chips">${chips.map(c=>`<button class="w" data-c>${esc(c)}</button>`).join('')}</div>
 <p class="tiny" data-tip>${esc(TIPS[tip++%TIPS.length])}</p>
 <div class="row">${SR?`<button class="r" data-t>${ask?'Answer':'Talk'}</button>`:''}<button class="w" data-m>More</button><button class="w" data-k>Type it</button><button class="w" data-v aria-pressed="${D.mute}">${D.mute?'Voice off':'Voice on'}</button></div><form hidden><label>Type what you'd say<input maxlength="90" autocomplete="off" enterkeyhint="send"></label><button>Send</button></form>${SR?'':'<p class="tiny">This browser can\'t listen, so tap a line or type one.</p>'}`;
 const g=$('canvas',hud).getContext('2d');portrait(g,CREW.find(c=>c.id=='lookout'),0,0,112);
 $('[data-x]',hud).onclick=()=>quit(true);hud.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>heard(b.textContent));
 const t=$('[data-t]',hud);if(t){press(t,listen);t.focus({preventScroll:true})}
 $('[data-m]',hud).onclick=()=>{const keep=ask;paint(lastSay,(keep?chips.slice(0,2):[]).concat(ASKS[++set%ASKS.length]).slice(0,5))};
 $('[data-k]',hud).onclick=()=>{const f=$('form',hud);f.hidden=!f.hidden;if(!f.hidden)$('input',f).focus()};
 $('[data-v]',hud).onclick=e=>{D.mute=!D.mute;save();if(D.mute)hush();e.target.textContent=D.mute?'Voice off':'Voice on';e.target.setAttribute('aria-pressed',D.mute)};
 $('form',hud).onsubmit=e=>{e.preventDefault();const v=$('input',hud).value.trim();if(v)heard(v)}}
const reply=(line,chips,extra)=>{paint(line,chips||ASKS[set++%ASKS.length],extra);speak(line)};
function open(go){window.MHC&&MHC('radio-open','Radio opened');ask=null;misses=0;if($('#lifePanel').classList.contains('on')||$('#card').classList.contains('on')||$('#roster').classList.contains('on'))HQUI.close();
 if(!D.ok&&SR){on=true;btn.style.display='none';hud.classList.add('on');hud.innerHTML=`<header><canvas width="112" height="112" aria-hidden="true"></canvas><h2 class="bang" id="raName">The Radio</h2><button class="w" data-x>Close</button></header><p class="say">Say where you want to go, and Sergeant Gring takes you there.</p><p class="tiny">When you press Talk, your device may send your voice to Apple, Google or another company to turn it into words. Kyle never gets it, and the game doesn't save it. You can also tap or type.</p><div class="row"><button class="r" data-ok>Got it, let's go</button></div>`;
  portrait($('canvas',hud).getContext('2d'),CREW.find(c=>c.id=='lookout'),0,0,112);$('[data-x]',hud).onclick=()=>quit(true);$('[data-ok]',hud).onclick=()=>{D.ok=true;save();hello()};$('[data-ok]',hud).focus({preventScroll:true});return}
 /* once they know how it works, the green button starts listening right away */
 if(go===true&&SR){paint('Where to, hero?',ASKS[set++%ASKS.length]);return listen()}hello()}
const hello=()=>reply('Attention! Is that a cape, soldier? Where to?',ASKS[set++%ASKS.length]);
function quit(back){stopRec(true);hush();ask=null;on=false;hud.classList.remove('on','live');hud.innerHTML='';btn.style.display='';if(back)btn.focus({preventScroll:true})}
/* ---------- listening: patient. It waits through long pauses and only stops after a real quiet spell ---------- */
const WAIT=4200;
function stopRec(drop){clearTimeout(quiet);clearTimeout(limit);if(!rec)return;const r=rec;if(drop){rec=null;r.onresult=r.onend=r.onerror=null;try{r.abort()}catch(e){}}else try{r.stop()}catch(e){finish()}}
function finish(){if(!rec)return;rec=null;clearTimeout(quiet);clearTimeout(limit);const w=words.trim();if(w)heard(w);else{misses++;reply(misses>1?'Still nothing on my end. No problem. You can tap a line instead.':'I didn\'t hear anything. Take your time, and try again when you\'re ready.',chipsNow())}}
let shown=[];const chipsNow=()=>ask?ask.chips:shown.length?shown:ASKS[set%ASKS.length];
function listen(){hush();stopRec(true);shown=[...hud.querySelectorAll('[data-c]')].map(b=>b.textContent);words='';let kept='';
 hud.classList.add('live');$('.say',hud).textContent='I\'m listening. Take your time.';$('[data-tip]',hud).innerHTML='<b class="got">&nbsp;</b>';
 $('.row',hud).innerHTML='<button class="r" data-d>I\'m done</button><button class="w" data-n>Cancel</button>';$('form',hud).hidden=true;press($('[data-d]',hud),()=>stopRec());$('[data-n]',hud).onclick=()=>{stopRec(true);paint(ask?ask.q:'No rush. Where to?',chipsNow())};$('[data-d]',hud).focus({preventScroll:true});
 let r;try{r=rec=new SR();r.lang='en-US';r.continuous=true;r.interimResults=true;r.maxAlternatives=1}catch(e){rec=null;return paint('My radio is acting up. Tap a line instead.',chipsNow())}
 const nudge=ms=>{clearTimeout(quiet);quiet=setTimeout(()=>stopRec(),ms)};
 r.onresult=e=>{if(rec!==r)return;let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript+' ';words=(kept+' '+t).trim();const g=$('.got',hud);if(g)g.textContent='"'+words+'"';nudge(D.slow?WAIT*1.5:WAIT*.6+(words.split(' ').length<2?1400:0))};
 r.onerror=e=>{if(rec!==r)return;const c=e.error;if(c=='no-speech'||c=='aborted')return;rec=null;clearTimeout(quiet);clearTimeout(limit);try{r.abort()}catch(x){}const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,inside=/FBAN|FBAV|Instagram|TikTok|musical_ly|Line\/|GSA\//.test(navigator.userAgent),svc=/service/.test(c);
  if(!/not-allowed|service/.test(c))return paint(c=='network'?'No signal out here. Tap a line instead.':'My radio is acting up. Tap a line instead.',chipsNow());
  const L=inside?['This page is open inside another app, and that app may block the microphone.','Open MuscleHeroHQ.fit in Safari or Chrome instead.']:ios?[svc?'Open Settings, then General, then Keyboard. Turn on Enable Dictation.':'In Safari, tap the small lines icon in the address bar. Find the website settings, and set Microphone to Allow.',svc?'Open this page in Safari.':'Still blocked? In Settings, General, Keyboard, turn on Enable Dictation.','Reload this page and press Talk. If it asks, tap Allow.']:['Tap the icon beside the web address and set Microphone to Allow.','Reload this page and press Talk.'];
  paint('My ears are blocked. Here\'s how to turn them on.',chipsNow(),`<ol class="fix">${L.map(x=>`<li>${x}</li>`).join('')}</ol><p class="tiny">You can still tap a line or type. (Code: ${esc(c)})</p>`)};
 /* some browsers hang up early: keep going until the quiet timer says so */
 let t0=Date.now(),tries=0;r.onend=()=>{if(rec!==r)return;if(!words&&Date.now()-t0<9000&&tries++<3){try{r.start();return}catch(e){}}finish()};
 limit=setTimeout(()=>stopRec(),30000);nudge(D.slow?14000:10000);try{r.start()}catch(e){rec=null;paint('My radio is acting up. Tap a line instead.',chipsNow())}}
/* ---------- making sense of it ---------- */
const clean=t=>' '+t.toLowerCase().replace(/[’‘]/g,'\'').replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim()+' ';
function near(a,b){if(a==b)return true;const m=Math.max(a.length,b.length),k=m>7?2:m>4?1:0;if(!k||a[0]!=b[0]||Math.abs(a.length-b.length)>k)return false;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:1));p=q}return p[b.length]<=k}
/* longest name wins; exact beats almost */
function find(t,list){const T=t.trim().split(' ');let best=null,s=0;list.forEach(o=>o.w.forEach(w=>{const W=w.split(/[ -]/);for(let i=0;i+W.length<=T.length;i++){let v=0;const hit=W.every((x,j)=>T[i+j]==x?(v+=2,true):near(T[i+j],x)?(v+=1,true):false);if(hit){v=v*100+w.length;if(v>s){s=v;best=o}}}}));return best&&{o:best,s}}
const has=(t,r)=>r.test(t);
function follow(p){if(!p.q){ask=null;return}const chips=[p.yes,p.alt,'Just looking, thank you.','Not right now.'].filter(Boolean);ask={q:p.q,chips,p}}
function visitP(p){quiet&&clearTimeout(quiet);HQUI.goTo(p.id);follow(p);reply(`${p.go}${p.q?' '+p.q:''}`,ask?ask.chips:['I\'m good here, thanks.','Where am I?','Take me somewhere calm.','Show me the map.'])}
function act(f,line){ask=null;quit();speak(line);f()}
function heard(raw){stopRec(true);if(!on)on=true;const t=clean(raw);misses=misses||0;
 /* someone may really need help. Never joke past this. */
 if(has(t,/ (kill (myself|me)|suicid\w*|want to die|wanna die|end my life|hurt(ing)? myself|harm(ing)? myself|don'?t want to (live|be alive)|better off dead) /)){ask=null;hush();return paint('I\'m only a game, but that matters, and you matter. Please talk to a real person right now. In the US, you can call or text 988 any time. If you\'re in danger, call 911 or your local emergency number.',['I\'m going to call someone.','Take me to the campfire.'],'<div class="row"><a class="b" href="tel:988">Call 988</a><a class="b w" href="sms:988">Text 988</a></div>')}
 if(has(t,/ (911|emergency|ambulance|i fell|i've fallen|i have fallen|can't breathe|cannot breathe|chest pain|having a (seizure|stroke)|i'?m bleeding|call (a|my) doctor) /)){ask=null;hush();return paint('I\'m only a game, so I can\'t call anyone for you. If this is real, please call 911 or your local emergency number, or get someone near you.',['I\'m okay. I was playing.','Take me to the Lobby.'],'<div class="row"><a class="b" href="tel:911">Call 911</a></div>')}
 const no=has(t,/ (no|nope|nah|not right now|not now|not yet|no thanks|no thank you|just looking|maybe later|don't want|do not want|i'm good) /),place=find(t,PLACES),who=find(t,FOLK),d=place&&(!who||place.s>=who.s)?place.o:null;
 /* golf by voice, once they're on the course */
 if(typeof GOLF!='undefined'&&GOLF.open&&!(d&&d.id!='golf')){const v=GOLF.voice(t);if(v){ask=null;return reply(v,GOLF.chips())}}
 /* answering his question */
 if(ask){const p=ask.p,same=!d||d==p;
  if(p.alt&&!has(t,/ (don't|not) /)&&has(t,/ (sit|just sit|rest|quiet) /))return act(p.act2,'Copy that. Take all the time you need.');
  if(no&&same){ask=null;return reply('Copy that. Look around as long as you like.',['Where am I?','Turn around.','Take me somewhere calm.','Show me the map.'])}
  if(same&&has(t,/ (yes|yeah|yep|yup|sure|okay|ok|please|let's|lets|go ahead|i want|i'd like|i would like|show me|try|do it|sounds good|on my way|ready) /))return act(p.act,'Copy that, hero. On my way.');
  if(has(t,/ (not sure|don't know|maybe|i guess) /))return reply('That\'s okay. "I\'m not sure" is a good answer. We can stay right here.',ask.chips)}
 if(has(t,/ (goodbye|good bye|bye|over and out|that's all|close the radio|i'm done|hang up) /)){speak('At ease, hero.');const s=lastSay;quit(true);return s}
 if(has(t,/ (stop|cancel|quit|leave|get me off|get off|let me off|exit) /)&&!d){dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));on=true;ask=null;return reply('Stopping. You\'re okay. Good call.',['I need a break.','Where am I?','Show me the map.','I\'m ready. Let\'s keep going.'])}
 if(has(t,/ (slow down|slower|too fast|slowly|slow) /)){D.slow=true;save();return reply('Copy. Slowing down. I\'ll talk slower and wait longer.',['Thank you.','You can speed up.','Take me to the pond, please.','Can you say that again?'])}
 if(has(t,/ (speed up|faster|too slow|normal speed) /)){D.slow=false;save();return reply('Copy. Back to normal speed.')}
 if(has(t,/ (be quiet|too loud|mute|stop talking|shh+|voice off) /)){D.mute=true;save();hush();return paint('Going quiet. I\'ll write instead.',['Voice on, please.','Take me to the pond.','Where am I?'])}
 if(has(t,/ (voice on|unmute|talk to me) /)){D.mute=false;save();return reply('Radio check. I\'m back.')}
 if(has(t,/ (say that again|say it again|repeat|what did you say|pardon|come again) /)){const c=ask?ask.chips:chipsNow(),l=lastSay;return reply(l,c)}
 if(has(t,/ (show|open|see|the|a) (me )?(the )?(map|floor plan) | (map|floor plan) /)){ask=null;HQUI.plan();return reply('Here\'s the whole map. Name a place, and I\'ll take you.')}
 if(has(t,/ (where am i|i'm lost|i am lost|lost|confused|which way|what is this place|what's this place) /)&&!(d&&has(t,/ (take|go|show|bring|find) /))){const p=P(HQUI.at&&HQUI.at());ask=null;return reply(p?`You're not lost. You're near ${p.n}. Want to go somewhere?`:'You\'re up above, looking at the whole map. Want to go somewhere?',['Take me to the Lobby, please.','Take me somewhere calm.','Show me the map.','I\'ll stay here, thanks.'])}
 if(d&&no&&!ask)return reply(`Copy. We'll skip ${d.n}. Where would you like to go?`);
 if(has(t,/ (somewhere calm|need a break|need to rest|take a break|tired|overwhelmed|too much|need a minute|need a moment) /)&&(!d||d.id=='fire')){ask=null;HQUI.goTo('fire');follow(P('fire'));return reply('Copy. Good call asking. Here\'s the campfire. Want to sit by the fire?',ask.chips)}
 if(who&&(!d)&&who.s>=200){const c=who.o.c;ask=null;if(c.id=='lookout')return reply('You\'re talking to him. I keep watch, and I give directions. Where to?');quit();speak(`Copy. Taking you to ${c.who}.`);return HQUI.visit(c)}
 if(d&&!/^(rest|give|home|carry|throw|middle|center|water)$/.test(t.trim()))return visitP(d);
 if(d)return visitP(d);
 if(no&&!d){ask=null;return reply('Copy that. No rush.',['Where am I?','Take me somewhere calm.','Show me the map.','What can I say?'])}
 const mv=has(t,/ (turn around|behind me|about face) /)?'around':has(t,/ (turn|look|go|face) (to the |to my )?left | left /)?'left':has(t,/ (turn|look|go|face) (to the |to my )?right(?! now) | right(?! now) /)?'right':has(t,/ (go |move |walk |roll |keep |step )?(forward|forwards|ahead|closer|straight|keep going|walk|onward) /)?'on':has(t,/ (back up|go back|backward|backwards|step back|reverse) /)?'back':'';
 if(mv){ask=null;HQUI.move&&HQUI.move(mv);return reply({around:'About face.',left:'Turning left.',right:'Turning right.',on:'Moving up.',back:'Backing up.'}[mv],['Keep going.',mv=='left'?'Turn right.':'Turn left.','Where am I?','Stop there, please.'])}
 if(has(t,/ (who are you|your name|who is this|who's this) /))return reply('Sergeant Gring, the Lookout. I keep watch, and I give directions. Where to?');
 if(has(t,/ (going to|gonna|will) call /))return reply('Good. That takes guts. I\'ll be right here.',['Take me to the campfire.','Take me to the pond.','I\'ll stay here, thanks.']);
 if(has(t,/ (thank you|thanks|thank) /)){ask=null;return reply('Outstanding work today. Anytime, hero.')}
 if(has(t,/ (what can i (say|do)|help|help me|how does this work|options|ideas|i need) /)){ask=null;return reply('Glad you asked. Name a place, and I\'ll take you there. Or say "slow down," "turn around" or "I need a break."',ASKS[set++%ASKS.length])}
 if(has(t,/ (hello|hi|hey|good morning|good evening|good afternoon) /))return reply('Good to hear you, hero. Where to?');
 if(has(t,/ (yes|yeah|okay|ok|ready|i'm good|i'm okay|let's go|stay here) /)){ask=null;return reply('Copy that. I\'m right here if you need me.')}
 misses++;reply(misses>1?'I missed it again. That\'s on me, not you. You can tap a line below.':'My paper ears missed that one. Could you try it another way?',ask?ask.chips:ASKS[set++%ASKS.length],`<p class="tiny">I heard: "${esc(raw.slice(0,90))}"</p>`)}
press(btn,()=>open(true));
addEventListener('keydown',e=>{if(e.key=='Escape'&&e.isTrusted&&on)quit(true)});document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();if(rec){stopRec(true);if(on)paint('Where to, hero?',chipsNow())}}});
addEventListener('load',()=>setTimeout(()=>{if(/[?&]radio(=|&|$)/.test(location.search))open()},900));
return{open,quit,heard,listen,PLACES,_:()=>({ask,on,D,listening:!!rec,words})}})();
