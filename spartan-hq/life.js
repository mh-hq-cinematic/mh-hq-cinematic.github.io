/* Life at HQ: heroes with needs, a crew that wanders, a hero maker, and decorating.
   A story game, not therapy. Everything a visitor makes is saved only on their own device. */
const LIFE=(()=>{
const NEEDS=[['rest','Rest','#2f6fb5'],['courage','Courage','#b3131f'],['connection','Connection','#c2570c'],['training','Training','#2e6b2f']];
/* act: [button, {need: change}, what they say, voice clip or null] */
const HEROES={
 drop:{feel:'The Grump',col:'#7a4a8c',he:'He',start:{rest:62,courage:55,connection:18,training:80},
  low:{rest:'Eric is worn out, and The Grump does the talking.',courage:'Eric is not sure he did enough today. The Grump keeps bringing it up.',connection:'Eric misses his friends. The Grump tells him to act like he doesn\'t.',training:'Eric hasn\'t moved much. The Grump likes it that way.'},
  act:[['Sit with him',{connection:30},'Don\'t make it weird.','eric5'],['Give him some space',{rest:28},'Hmph. Thanks. Not too much space, though.',null],['Invite him to train',{training:26,connection:8,rest:-8},'Iron sharpens iron.','eric4'],['Tell him you see him trying',{courage:30},'I saw that. It counts.','eric2']]},
 lines:{feel:'The Worry Weed',col:'#6b7d2a',he:'She',start:{rest:20,courage:60,connection:72,training:52},
  low:{rest:'Marigold has been helping everyone else. The Worry Weed grows when she skips her own rest.',courage:'Marigold has an idea to share. The Worry Weed says to wait.',connection:'Marigold could use some company. The Worry Weed says not to bother anyone.',training:'Marigold wants some fresh air. The Worry Weed has a long list instead.'},
  act:[['Take a break together',{rest:32},'You don\'t have to do it all at once. It\'s okay to rest.','marigold2'],['Ask about a brave moment',{courage:30},'Remember a time you were brave.','marigold4'],['Water the flowers together',{connection:26,rest:6},'Progress, not perfection. I\'m proud of you.','marigold3'],['Walk a lap with her',{training:28,rest:-5},'Look how far we got, one step at a time!',null]]},
 book:{feel:'The Hurry-Up',col:'#c2570c',he:'She',start:{rest:74,courage:22,connection:50,training:44},
  low:{rest:'Dot needs a slow minute. The Hurry-Up keeps tapping its foot.',courage:'Dot wants to try something new. The Hurry-Up says she\'s too slow.',connection:'Dot would love a visitor. The Hurry-Up says everyone\'s too busy.',training:'Dot is ready for one small rep. The Hurry-Up wants a hundred.'},
  act:[['Rest on purpose',{rest:30},'Rest... is a rep.','dot2'],['Do one short rep',{training:28,courage:6},'Short ones... count.','dot3'],['Listen, and don\'t rush her',{connection:30},'Slow... your... roll.','dot1'],['Cheer for her own speed',{courage:32},'I got there... my way.',null]]}};
const MINE_ACT=[['Sit together quietly',{connection:28,rest:4},['That helped. Thanks for staying.','I like having you here.']],['Take a rest',{rest:30},['Ahh. Rest counts.','I can breathe again.']],['Try one brave thing',{courage:30,rest:-5},['I did it scared. I still did it.','One small step!']],['Do a few reps',{training:28,rest:-6},['Muscles on muscles!','That counts!']]];
const ITEMS=[['flowers','Flower bed',3],['lantern','Lantern',3],['tree','Paper tree',4],['bench','Bench',5],['flag','Hero flag',5],['tent','Rest tent',8],['pinwheel','Pinwheel',4,1],['balloons','Balloons',6,1],['flamingo','Lawn flamingo',7,1],['statue','Golden cashew',15,1]];
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
/* ---------- save file ---------- */
const KEY='mhHQlife1';let D={coins:3,needs:{},items:[],mine:null};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.needs)D=Object.assign(D,s)}catch(e){}
if(!Array.isArray(D.items))D.items=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const info=id=>id=='mine'?D.mine&&{feel:D.mine.feel,col:'#7a4a8c',mine:true,act:MINE_ACT}:HEROES[id];
const need=id=>{if(!D.needs[id])D.needs[id]=Object.assign({},id=='mine'?{rest:50,courage:34,connection:45,training:55}:HEROES[id].start);return D.needs[id]};
const lowest=id=>NEEDS.map(n=>n[0]).sort((a,b)=>need(id)[a]-need(id)[b])[0];
const size=id=>{const v=need(id)[lowest(id)];return v<35?1.25:v<60?.85:.5};
/* ---------- the card: mood, meters, ways to help ---------- */
const MINELOW={rest:'is worn out',courage:'needs some courage',connection:'could use some company',training:'wants to move a little'};
function mood(c){const i=info(c.id),l=lowest(c.id),v=need(c.id)[l];
 if(v>=60)return `${c.who} is doing well. ${i.feel} is still around, but it\'s small right now.`;
 return i.mine?`${c.who} ${MINELOW[l]}. ${i.feel} is ${v<35?'big':'around'} right now.`:i.low[l]}
function meters(id){return NEEDS.map(([k,n,col])=>{const v=Math.round(need(id)[k]);return `<div class="need"><span>${n}</span><div class="mt" role="meter" aria-label="${n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${v}%;background:${col}"></i></div></div>`}).join('')}
function block(c){if(c.guest)return LOBBY.block(c);const i=info(c.id);if(!i)return'';return `<div class="life"><p class="mood">${esc(mood(c))}</p><div class="needs">${meters(c.id)}</div><p class="reply" role="status"></p><h3 class="bang">How will you help?</h3><div class="row">${i.act.map((a,n)=>`<button data-act="${n}">${esc(a[0])}</button>`).join('')}</div></div>`}
const player=new Audio();let playing=null;
function wire(c,card){const i=info(c.id);hold=c.id;if(c.guest)return LOBBY.wire(c,card);if(!i)return;card.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const a=i.act[+b.dataset.act],n=need(c.id);let up=0;
  for(const k in a[1]){const was=n[k];n[k]=Math.max(12,Math.min(100,was+a[1][k]));if(a[1][k]>0)up+=n[k]-was}
  const got=up>=8;if(got)D.coins++;save();coins();window.REP&&REP('help-'+c.id);
  const line=up<8?'I\'m good on that one for now. Try something else?':i.mine?a[2][Math.random()*a[2].length|0]:a[2];
  card.querySelector('.reply').textContent='“'+line+'”'+(got?'  +1 paper coin':'');card.querySelector('.mood').textContent=mood(c);card.querySelector('.needs').innerHTML=meters(c.id);
  player.pause();if(up>=8&&a[3]){player.src='../spartan-course/crew/'+a[3]+'.mp3';player.play().catch(()=>{})}
  if(X){const w=walkers[c.id];if(w)w.hop=1;bubble(c.id,got?'❤️':'👍')}})}
/* ---------- panels ---------- */
let hold=null;
const dock=document.createElement('div');dock.id='dock';dock.innerHTML='<span id="coins" title="Paper coins"></span><button id="bMake" class="w">Make a hero</button><button id="bDeco" class="w">Decorate</button>';document.body.append(dock);
const pan=document.createElement('section');pan.id='lifePanel';pan.className='panel';pan.setAttribute('role','dialog');pan.setAttribute('aria-labelledby','lpName');document.body.append(pan);
const coins=()=>{$('coins').innerHTML='<b>'+D.coins+'</b> '+(D.coins==1?'coin':'coins')};
let from=null;
function show(html){HQUI.close();from=document.activeElement;pan.innerHTML=html;pan.classList.add('on');pan.scrollTop=0;pan.querySelector('[data-x]').onclick=hide}
function hide(){if(!pan.classList.contains('on'))return;pan.classList.remove('on');if(from&&from.isConnected)from.focus()}
addEventListener('keydown',e=>{if(e.key=='Escape')hide()});
const HEAD=(t)=>`<header><h2 class="bang" id="lpName">${t}</h2><button class="w" data-x>Close</button></header>`;
/* ---------- hero maker ---------- */
const SHAPES=['Hero','Bear','Cat','Robot'],SKIN=['#f1c9a5','#d9a06b','#a86f43','#6e4527'],CAPE=['#b3131f','#1d4fa8','#2e6b2f','#6a3fa0','#c2570c'];
/* how a hero gets around. Every hero can do every activity. */
const RIDES=['walk','crutch','push','power'],RIDE=['Walks','Crutches','Wheelchair','Power chair'];
const FEELS=[['Worry','The Worry Cloud'],['Anger','The Hothead'],['Sadness','The Rain Boot'],['Shyness','The Hide-Away'],['Frustration','The Knot'],['Something else','The Thing']];
function drawMine(g,m,x,y,s){g.save();g.translate(x,y);g.scale(s/256,s/256);const E=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},k=m.shape,sk=k=='Robot'?'#b9c2cc':k=='Bear'?'#8a5a34':k=='Cat'?'#e0a04c':m.skin;
 const sit=m.ride=='push'||m.ride=='power';if(sit)g.translate(0,-10);
 if(m.ride=='power'){g.fillStyle='#2b2e36';g.fillRect(76,120,104,96)}
 g.fillStyle=m.cape;g.beginPath();g.moveTo(84,140);g.lineTo(172,140);g.lineTo(sit?196:214,sit?214:250);g.lineTo(sit?60:42,sit?214:250);g.fill();
 if(!sit){g.fillStyle='#1d1d1d';g.fillRect(98,206,24,46);g.fillRect(134,206,24,46)}g.fillStyle='#ffd23f';g.beginPath();g.moveTo(80,142);g.lineTo(176,142);g.lineTo(164,214);g.lineTo(92,214);g.fill();
 if(m.ride=='push'){[-1,1].forEach(q=>{g.strokeStyle='#1d1d1d';g.lineWidth=9;g.fillStyle='#c9ced6';g.beginPath();g.ellipse(128+q*76,208,13,50,0,0,7);g.fill();g.stroke();g.strokeStyle='#8a919c';g.lineWidth=4;g.beginPath();g.ellipse(128+q*76,208,5,36,0,0,7);g.stroke()});g.fillStyle='#4a505b';g.fillRect(68,214,120,8)}
 if(m.ride=='power'){g.fillStyle=m.cape;g.fillRect(84,222,88,26);g.fillStyle='#1d1d1d';[-1,1].forEach(q=>g.fillRect(128+q*58-14,214,28,46));g.fillStyle='#8a919c';[-1,1].forEach(q=>g.fillRect(128+q*58-5,226,10,22))}
 if(sit){g.fillStyle='#2f3b57';g.fillRect(90,202,76,20);g.fillRect(96,216,26,30);g.fillRect(134,216,26,30);g.fillStyle='#1d1d1d';g.fillRect(90,242,34,13);g.fillRect(132,242,34,13)}
 if(m.ride=='power'){g.fillStyle='#2b2e36';[-1,1].forEach(q=>g.fillRect(128+q*68-15,196,30,12));g.fillRect(190,176,7,22);E(193,174,8,8,'#e63946')}
 if(m.ride=='crutch')[-1,1].forEach(q=>{g.strokeStyle='#33363d';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(128+q*76,146);g.lineTo(128+q*84,250);g.stroke();g.lineWidth=7;g.beginPath();g.ellipse(128+q*75,146,15,7,0,0,7);g.stroke();g.lineWidth=10;g.beginPath();g.moveTo(128+q*80,196);g.lineTo(128+q*62,198);g.stroke()});
 {const hx=m.ride=='push'?74:m.ride=='power'?66:m.ride=='crutch'?70:48,hy=m.ride=='push'?182:m.ride=='power'?190:m.ride=='crutch'?194:206;g.strokeStyle=sk;g.lineWidth=20;g.lineCap='round';[-1,1].forEach(q=>{g.beginPath();g.moveTo(128+q*46,154);g.lineTo(128+q*66,m.ride&&m.ride!='walk'?170:184);g.lineTo(128+q*hx,hy);g.stroke()})}
 E(128,176,20,20,'#b3131f');g.fillStyle='#fff';g.font='bold 24px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText((m.who||'H')[0].toUpperCase(),128,178);
 if(k=='Bear'){E(86,48,20,20,sk);E(170,48,20,20,sk);E(86,48,10,10,'#c99a6d');E(170,48,10,10,'#c99a6d')}
 if(k=='Cat'){g.fillStyle=sk;[[76,72,82,14,118,44],[180,72,174,14,138,44]].forEach(p=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.fill()})}
 if(k=='Robot'){g.fillStyle=sk;g.fillRect(74,36,108,100);g.fillRect(124,12,8,26);E(128,12,9,9,'#e63946')}else E(128,86,56,56,sk);
 if(k=='Bear')E(128,104,26,20,'#c99a6d');
 E(108,82,10,12,'#fff');E(148,82,10,12,'#fff');E(110,84,5,6,'#111');E(146,84,5,6,'#111');g.fillStyle=m.cape;g.fillRect(70,50,116,14);
 g.strokeStyle='#4a2413';g.lineWidth=5;g.beginPath();g.arc(128,98,20,.35,2.8);g.stroke();g.restore()}
const mineC=()=>D.mine&&{id:'mine',who:D.mine.who,job:'Your hero',does:`${D.mine.who} carries a feeling named ${D.mine.feel}. The feeling is not ${D.mine.who}. It's just visiting.`,draw:(g,x,y,s)=>drawMine(g,D.mine,x,y,s)};
function maker(){const m=Object.assign({who:'',shape:'Hero',skin:SKIN[1],cape:CAPE[0],ride:'walk',kind:'Worry',feel:''},D.mine||{});
 show(HEAD(D.mine?'Your hero':'Make a hero')+`<div class="maker"><canvas id="mk" width="320" height="320" role="img" aria-label="Your hero"></canvas><div><label>Hero name<input id="mWho" maxlength="16" autocomplete="off" value="${esc(m.who)}" placeholder="Captain Try-Again"></label>
 <fieldset><legend>Shape</legend><div class="row">${SHAPES.map(s=>`<button type="button" class="w" data-k="shape" data-v="${s}">${s}</button>`).join('')}</div></fieldset>
 <fieldset id="fSkin"><legend>Skin</legend><div class="row">${SKIN.map((s,i)=>`<button type="button" class="sw" data-k="skin" data-v="${s}" style="background:${s}" aria-label="Skin tone ${i+1}"></button>`).join('')}</div></fieldset>
 <fieldset><legend>Cape</legend><div class="row">${CAPE.map((s,i)=>`<button type="button" class="sw" data-k="cape" data-v="${s}" style="background:${s}" aria-label="${['Red','Blue','Green','Purple','Orange'][i]} cape"></button>`).join('')}</div></fieldset>
 <fieldset><legend>How does your hero get around?</legend><div class="row">${RIDES.map((r,i)=>`<button type="button" class="w" data-k="ride" data-v="${r}">${RIDE[i]}</button>`).join('')}</div></fieldset></div></div>
 <fieldset><legend>What feeling does your hero carry?</legend><div class="row">${FEELS.map(f=>`<button type="button" class="w" data-k="kind" data-v="${f[0]}">${f[0]}</button>`).join('')}</div></fieldset>
 <label>Give that feeling a name of its own<input id="mFeel" maxlength="20" autocomplete="off" value="${esc(m.feel)}"></label>
 <p class="err" role="alert"></p><div class="row"><button class="r" id="mGo">${D.mine?'Save changes':'Move in'}</button>${D.mine?'<button class="w" id="mDel">Say goodbye to this hero</button>':''}</div>
 <p class="fine">Your hero is saved only on this device. If you send an invite, it shares your hero\'s name and look, never the feeling. This is a story game, not therapy. If things feel heavy, talk with someone you trust. In the US you can call or text 988 any time.</p>`);
 const paint=()=>{const g=$('mk').getContext('2d');g.clearRect(0,0,320,320);drawMine(g,m,10,10,300);pan.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',m[b.dataset.k]==b.dataset.v));$('fSkin').style.display=m.shape=='Hero'?'':'none';$('mFeel').placeholder=FEELS.find(f=>f[0]==m.kind)[1]};
 pan.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{m[b.dataset.k]=b.dataset.v;paint()});$('mWho').oninput=e=>{m.who=e.target.value;pan.querySelector('.err').textContent='';paint()};$('mFeel').oninput=e=>m.feel=e.target.value;paint();
 $('mGo').onclick=()=>{m.who=m.who.trim();if(!m.who){pan.querySelector('.err').textContent='Give your hero a name first.';$('mWho').focus();return}m.feel=m.feel.trim()||FEELS.find(f=>f[0]==m.kind)[1];const fresh=!D.mine;D.mine=m;need('mine');if(fresh)D.coins+=2;save();coins();hide();addMine();TOWERS.fresh();HQUI.visit(mineC())};
 if($('mDel'))$('mDel').onclick=()=>{D.mine=null;delete D.needs.mine;save();dropMine();TOWERS.fresh();hide()}}
/* ---------- decorating ---------- */
function deco(fair){fair=fair===true;show(HEAD(fair?'Prize counter':'Decorate the HQ')+`<p>You have <b>${D.coins} paper ${D.coins==1?'coin':'coins'}</b>. ${fair?'Pick a prize for the main floor. You earn coins by helping heroes and playing games.':'You earn one each time you really help a hero.'} No real money here.</p><ul class="shop">${ITEMS.filter(i=>!fair||i[3]).map(([id,n,p])=>`<li><canvas width="120" height="120" data-i="${id}" aria-hidden="true"></canvas><b>${n}</b><button data-buy="${id}" ${D.coins<p?'disabled':''}>${p} coins</button></li>`).join('')}</ul><p>${D.items.length?'Tap something you placed to put it away and get your coins back.':'New things land in front of where you\'re standing.'}</p>`);
 pan.querySelectorAll('[data-i]').forEach(c=>icon(c.getContext('2d'),c.dataset.i));
 pan.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const it=ITEMS.find(i=>i[0]==b.dataset.buy);if(D.coins<it[2])return;if(D.items.length>=40){hide();say('The HQ is full! Put something away first.');return}if(!X){hide();say('Decorating needs the 3D floor.');return}
  const p=X.ahead();let {x,z}=p;for(let k=0;k<12&&(D.items.some(o=>Math.hypot(o.x-x,o.z-z)<1.8)||Object.values(walkers).some(w=>Math.hypot(w.m.position.x-x,w.m.position.z-z)<2.4));k++){const a=k*2.4;x=p.x+Math.cos(a)*(2.4+k*.3);z=p.z+Math.sin(a)*(2.4+k*.3)}
  const o={t:it[0],x:+x.toFixed(2),z:+z.toFixed(2)};D.coins-=it[2];D.items.push(o);save();coins();place(o);hide();say(it[1]+' placed!')})}
function icon(g,t){const F=(c,...r)=>{g.fillStyle=c;g.fillRect(...r)},O=(c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},T=(c,...p)=>{g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.fill()};
 if(t=='flowers'){F('#8a5a2b',14,84,92,20);[[30,'#e63946'],[60,'#ffc51f'],[90,'#8a5bff']].forEach(([x,c])=>{F('#2e6b2f',x-2,50,5,36);O(c,x,46,14);O('#fff8e6',x,46,5)})}
 if(t=='lantern'){F('#444',56,40,8,68);F('#1d1d1d',40,14,40,44);F('#ffc93c',46,20,28,32)}
 if(t=='tree'){F('#7a4f2c',53,74,14,36);T('#2e7d4f',60,8,16,58,104,58);T('#3a9561',60,32,10,86,110,86)}
 if(t=='bench'){F('#8a5a2b',12,38,96,12);F('#a5703a',12,62,96,14);F('#444',22,76,8,28);F('#444',90,76,8,28)}
 if(t=='flag'){F('#555',30,10,7,100);F('#b3131f',37,14,66,42);g.fillStyle='#ffd23f';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('MH',70,44)}
 if(t=='pinwheel'){F('#8a5a2b',57,56,6,56);[['#e63946',0],['#ffc51f',1],['#2f6fd0',2],['#2e9e4f',3]].forEach(([c,i])=>{g.save();g.translate(60,48);g.rotate(i*Math.PI/2);T(c,0,0,0,-40,28,-20);g.restore()});O('#fff',60,48,6)}
 if(t=='balloons'){[[36,40,'#e63946'],[62,28,'#ffc51f'],[86,42,'#2f6fd0']].forEach(([x,y,c])=>{g.strokeStyle='#777';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(60,110);g.stroke();O(c,x,y,19)})}
 if(t=='flamingo'){F('#777',50,76,4,36);F('#777',66,76,4,36);g.fillStyle='#ff6fa5';g.beginPath();g.ellipse(60,64,30,18,0,0,7);g.fill();g.strokeStyle='#ff6fa5';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(84,58);g.quadraticCurveTo(104,40,88,24);g.stroke();O('#ff6fa5',84,22,9);T('#1d1d1d',76,20,62,26,78,28)}
 if(t=='statue'){F('#8d98a3',28,88,64,20);g.lineCap='round';g.strokeStyle='#c98f00';g.lineWidth=32;g.beginPath();g.arc(60,46,24,.3,2.8);g.stroke();g.strokeStyle='#ffd23f';g.lineWidth=24;g.stroke()}
 if(t=='tent'){T('#1d4fa8',60,16,8,104,112,104);T('#fff8e6',60,48,42,104,78,104)}}
let sayT;function say(t){const s=$('tip'),was=s.textContent;s.textContent=t;clearTimeout(sayT);sayT=setTimeout(()=>{if(s.textContent==t)s.textContent=X?X.hint():was},3500)}
$('bMake').onclick=maker;$('bDeco').onclick=()=>deco();coins();
/* ---------- 3D: wandering, thought bubbles, feelings, furniture ---------- */
let X=null;const walkers={},blobs={},bubbles={};let mineMesh=null;
function place(o){const g=new THREE.Group(),{box,cyl,mesh,lam}=X;g.position.set(o.x,0,o.z);X.S.add(g);
 if(o.t=='flowers'){box(g,2,.3,.8,0x8a5a2b,0,.15,0);[[-.6,0xe63946],[0,0xffc51f],[.6,0x8a5bff]].forEach(([x,c])=>{cyl(g,.04,.7,0x2e6b2f,x,.6,0);mesh(new THREE.SphereGeometry(.22,12,8),lam(c),x,1,0,g)})}
 if(o.t=='lantern'){cyl(g,.07,2,0x444444,0,1,0);box(g,.55,.65,.55,0x1d1d1d,0,2.2,0);mesh(new THREE.BoxGeometry(.45,.45,.6),new THREE.MeshBasicMaterial({color:0xffc93c}),0,2.2,0,g);mesh(new THREE.BoxGeometry(.6,.45,.45),new THREE.MeshBasicMaterial({color:0xffc93c}),0,2.2,0,g)}
 if(o.t=='tree'){cyl(g,.22,1.2,0x7a4f2c,0,.6,0);mesh(new THREE.ConeGeometry(1.2,1.7,8),lam(0x3a9561),0,1.9,0,g);mesh(new THREE.ConeGeometry(.9,1.5,8),lam(0x2e7d4f),0,2.8,0,g)}
 if(o.t=='bench'){box(g,2.2,.14,.7,0xa5703a,0,.6,0);box(g,2.2,.6,.12,0x8a5a2b,0,1.05,-.32);[-.9,.9].forEach(x=>box(g,.14,.6,.6,0x444444,x,.3,0))}
 if(o.t=='flag'){cyl(g,.06,3.4,0x555555,0,1.7,0);const c=document.createElement('canvas');c.width=192;c.height=120;const k=c.getContext('2d');k.fillStyle='#b3131f';k.fillRect(0,0,192,120);k.fillStyle='#ffd23f';k.font='bold 72px sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText('MH',96,64);mesh(new THREE.PlaneGeometry(1.5,.94),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}),.8,2.85,0,g)}
 if(o.t=='pinwheel'){cyl(g,.05,1.8,0x8a5a2b,0,.9,0);[0xe63946,0xffc51f,0x2f6fd0,0x2e9e4f].forEach((c,i)=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(0,.8);s.lineTo(.55,.4);const m=mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}),0,1.8,.08,g);m.rotation.z=i*Math.PI/2});mesh(new THREE.SphereGeometry(.1,10,8),lam(0xffffff),0,1.8,.12,g)}
 if(o.t=='balloons'){[[-.45,2.1,0xe63946],[0,2.6,0xffc51f],[.45,2.2,0x2f6fd0]].forEach(([x,y,c])=>{cyl(g,.015,y,0x777777,x*.5,y/2,0).rotation.z=-x*.22;const b=mesh(new THREE.SphereGeometry(.38,14,12),lam(c),x,y+.25,0,g);b.scale.y=1.2});box(g,.3,.2,.3,0x8d98a3,0,.1,0)}
 if(o.t=='flamingo'){[-.12,.12].forEach(x=>cyl(g,.025,1,0x777777,x,.5,0));const b=mesh(new THREE.SphereGeometry(.42,14,12),lam(0xff6fa5),0,1.15,0,g);b.scale.set(1.25,.75,.7);const n=mesh(new THREE.TorusGeometry(.32,.085,8,16,Math.PI*1.1),lam(0xff6fa5),.5,1.6,0,g);n.rotation.z=-1.35;mesh(new THREE.SphereGeometry(.15,10,8),lam(0xff6fa5),.52,1.98,0,g);const k=mesh(new THREE.ConeGeometry(.08,.3,8),lam(0x1d1d1d),.74,1.92,0,g);k.rotation.z=-1.9}
 if(o.t=='statue'){box(g,1.4,.6,1,0x8d98a3,0,.3,0);const c=mesh(new THREE.TorusGeometry(.5,.24,12,24,Math.PI*1.05),lam(0xffc51f),0,1.35,0,g);c.rotation.z=Math.PI}
 if(o.t=='tent'){const m=mesh(new THREE.ConeGeometry(1.5,2.1,4),lam(0x1d4fa8),0,1.05,0,g);m.rotation.y=Math.PI/4;const d=mesh(new THREE.ConeGeometry(.45,1.15,3),lam(0xfff8e6),0,.58,.82,g);d.scale.z=.25}
 g.rotation.y=Math.atan2(-o.x,-o.z);g.traverse(q=>{if(q.isMesh){q.userData.item=o;X.taps.push(q)}});o._g=()=>g;Object.defineProperty(o,'_g',{enumerable:false})}
function tapItem(o){const it=ITEMS.find(i=>i[0]==o.t);show(HEAD(it[1])+`<p>You placed this one.</p><div class="row"><button id="away">Put it away, get ${it[2]} coins back</button></div>`);$('away').onclick=()=>{const g=o._g();X.S.remove(g);for(let i=X.taps.length;i--;)if(X.taps[i].userData.item===o)X.taps.splice(i,1);D.items=D.items.filter(q=>q!==o);D.coins+=it[2];save();coins();hide()}}
function tag(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.minFilter=THREE.LinearFilter;return new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.05,side:THREE.DoubleSide,depthWrite:false})}
function blob(id){if(blobs[id]){X.S.remove(blobs[id]);delete blobs[id]}const i=info(id);if(!i)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.75),tag(256,300,g=>{g.fillStyle=i.col;g.beginPath();for(let a=0;a<=40;a++){const q=a/40*Math.PI*2,r=(a%2?84:98);g.lineTo(128+Math.cos(q)*r,112+Math.sin(q)*r*.92)}g.fill();[-1,1].forEach(s=>{g.fillStyle='#fff';g.beginPath();g.arc(128+s*30,98,20,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(128+s*26,102,9,0,7);g.fill()});g.strokeStyle='#111';g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(128,164,24,3.6,5.8);g.stroke();
  g.fillStyle='#1d1d1d';g.fillRect(4,226,248,56);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let z=34;do g.font='bold '+z+'px sans-serif';while(g.measureText(i.feel).width>232&&--z>12);g.fillText(i.feel,128,255)}));X.S.add(m);blobs[id]=m;m.userData.k=.01}
function bubble(id,e){const w=walkers[id];if(!w)return;let b=bubbles[id];if(b)X.S.remove(b);b=new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.15),tag(160,160,g=>{g.fillStyle='#fff';g.strokeStyle='#1d1d1d';g.lineWidth=7;g.beginPath();g.arc(80,68,56,0,7);g.fill();g.stroke();[[58,132,10],[44,150,6]].forEach(p=>{g.beginPath();g.arc(...p,0,7);g.fill();g.stroke()});g.font='62px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(e,80,72)}));X.S.add(b);bubbles[id]=b;b.userData.t=5}
function join(id,m){X.S.attach(m);m.rotation.set(0,0,0);walkers[id]={m,home:m.position.clone(),path:[],wait:4+Math.random()*14,away:false,hop:0,y:m.position.y}}
function dropMine(){if(!mineMesh)return;X.S.remove(mineMesh);[X.taps,X.bills].forEach(l=>{const i=l.indexOf(mineMesh);if(i>=0)l.splice(i,1)});['mine'].forEach(k=>{if(blobs[k])X.S.remove(blobs[k]);if(bubbles[k])X.S.remove(bubbles[k]);delete blobs[k];delete bubbles[k];delete walkers[k]});mineMesh=null}
function addMine(){if(!X||!D.mine)return;dropMine();mineMesh=X.sprite(mineC(),2.35,3.12,3.1,6.6);join('mine',mineMesh);walkers.mine.wait=16;blob('mine')}
/* friends' heroes: they wander like the crew, but carry no meters or feelings here */
function bring(c,x,z){const m=X.sprite(c,2.35,3.12,x,z);join(c.id,m);walkers[c.id].wait=25+Math.random()*30}
function leave(id){const w=walkers[id];if(!w)return;X.S.remove(w.m);[X.taps,X.bills].forEach(l=>{const i=l.indexOf(w.m);if(i>=0)l.splice(i,1)});if(bubbles[id])X.S.remove(bubbles[id]);delete bubbles[id];delete walkers[id]}
function put(id,x,z){const w=walkers[id];if(!w)return;w.m.position.x=x;w.m.position.z=z;w.path=[];w.away=true;w.wait=90}
function cheer(id,e){const w=walkers[id];if(!X||!w)return;w.hop=1;bubble(id,e)}
function start(ctx){X=ctx;ctx.bills.slice().forEach(m=>{const c=m.userData.c;if(c.when)join(c.id,m)});Object.keys(HEROES).forEach(blob);addMine();D.items.forEach(place)}
/* walk to the inner ring, around it, then out again, so nobody cuts through a station */
function route(w,tx,tz){const p=w.m.position,R=8.6,a=Math.atan2(p.x,p.z),b=Math.atan2(tx,tz);let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));w.path=[];if(Math.hypot(tx-p.x,tz-p.z)<5){w.path.push([tx,tz]);return}const n=Math.max(1,Math.ceil(Math.abs(d)/.3));for(let i=0;i<=n;i++){const q=a+d*i/n;w.path.push([Math.sin(q)*R,Math.cos(q)*R])}w.path.push([tx,tz])}
const THINK=['💡','📝','🎬','💪','🎵','✂️','🥜','📦','🏃'],FEELB={rest:'😴',courage:'🫣',connection:'👋',training:'🏋️'};
/* is this spot clear of everyone standing, or heading, there? */
const clear=(id,p)=>!Object.keys(walkers).some(k=>{const v=walkers[k],e=v.path[v.path.length-1],q=e?{x:e[0],z:e[1]}:v.m.position;return k!=id&&Math.hypot(q.x-p.x,q.z-p.z)<2.3});
const find=(id,f)=>{for(let i=0;i<12;i++){const p=f();if(clear(id,p))return p}return null};
function plan(id,w){const others=Object.keys(walkers).filter(k=>k!=id&&!walkers[k].away&&!walkers[k].path.length);let t=null,e=THINK[Math.random()*THINK.length|0];const l=info(id)?lowest(id):null;if(l)e=FEELB[l];
 if(l=='rest'||(!l&&Math.random()<.35))t=find(id,()=>X.spot('fire',Math.random()*3.4+.2,3.1));else if(l=='training')t=find(id,()=>X.spot('bag',Math.random()*7-3.5,3.6));else if(others.length){const c=CREW.find(q=>q.id==others[Math.random()*others.length|0]);
  /* visitors stand at the open end of the row, never in front of someone */
  if(c){const x=(CREW.filter(q=>q.s==c.s).length-1)*1.375+2.45;t=find(id,()=>X.spot(c.s,c.s!='rope'&&Math.random()<.5?x:-x,2));if(t&&!l)e='💬'}}
 if(!t)return;route(w,t.x,t.z);w.away=true;bubble(id,e)}
let acc=0,still=false;
/* the rope climb borrows a hero: they hold still for the walk and go where the climb says */
function climb(id,c){const w=walkers[id];if(!w)return;if(!c){if(w.climb){w.climb=null;w.m.position.copy(w.home);w.path=[];w.away=false;w.wait=14}return}if(!w.climb){w.path=[];w.hop=0}w.climb=c}
function reward(id,up,c){if(info(id)){const n=need(id);for(const k in up)n[k]=Math.max(12,Math.min(100,n[k]+up[k]))}D.coins+=c;save();coins()}
function tick(dt,t,cam,planView,busy){if(!X)return;const talking=busy?hold:null;acc+=dt;if(acc>20){acc=0;['drop','lines','book','mine'].forEach(id=>{if(id==talking||id=='mine'&&!D.mine)return;const n=need(id);for(const k in n)n[k]=Math.max(24,n[k]-.8)});save()}
 const out=Object.values(walkers).filter(w=>w.away||w.path.length).length;
 for(const id in walkers){const w=walkers[id],p=w.m.position;if(w.climb)continue;if(id!=talking&&!X.calm&&!still){if(w.path.length){const[tx,tz]=w.path[0],dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz),s=1.9*dt;if(d<=s){p.x=tx;p.z=tz;w.path.shift();if(!w.path.length)w.wait=w.away?9+Math.random()*9:18+Math.random()*30}else{p.x+=dx/d*s;p.z+=dz/d*s}}
   else if((w.wait-=dt)<0){if(w.away){w.away=false;route(w,w.home.x,w.home.z)}else if(out<4){w.wait=10;plan(id,w)}else w.wait=6+Math.random()*10}}
  w.hop=Math.max(0,w.hop-dt*1.4);p.y=w.y+(w.path.length&&id!=talking?Math.abs(Math.sin(t/130))*.13:0)+(X.calm?0:Math.abs(Math.sin(w.hop*9))*w.hop*.7)}
 const rx=Math.cos(cam.yaw),rz=-Math.sin(cam.yaw),k=planView?1.5:1;
 for(const id in blobs){const b=blobs[id],w=walkers[id];if(!w)continue;const u=w.climb,s=size(id)*(u?1-.45*u.f:1);b.userData.k+=(s-b.userData.k)*Math.min(1,dt*3);const z=b.userData.k*k,p=w.m.position;b.scale.setScalar(z);b.visible=w.m.visible;const o=(1.3+.72*b.userData.k)*k*(u?.62:1);b.position.set(p.x+rx*o,.88*z+.1+(u?u.y+.7:0)+(X.calm?0:Math.sin(t/400)*.06),p.z+rz*o);b.quaternion.copy(w.m.quaternion)}
 for(const id in bubbles){const b=bubbles[id],w=walkers[id];if((b.userData.t-=dt)<0||!w){X.S.remove(b);delete bubbles[id];continue}const p=w.m.position;b.scale.setScalar(k);b.position.set(p.x+rx*.7*k,3.5*k,p.z+rz*.7*k);b.quaternion.copy(w.m.quaternion)}}
/* where someone is, when they are not at their own station */
function where(id){const w=walkers[id];if(!w||w.climb)return null;const p=w.m.position;return id=='mine'||id.startsWith('guest')||Math.hypot(p.x-w.home.x,p.z-w.home.z)>1.5?p:null}
return{prizes:()=>deco(true),show,HEAD,maker,drawMine,LOOK:{SHAPES,SKIN,CAPE,RIDES},bring,leave,put,cheer,climb,reward,freeze:v=>{still=v},feeling:id=>{const i=info(id);return i&&i.feel},big:id=>info(id)?size(id):0,mesh:id=>walkers[id]&&walkers[id].m,block,wire,start,tick,where,hide,tapItem,mine:mineC,has:id=>!!info(id),keep:id=>{hold=id;const w=walkers[id];if(w){w.path=[];w.wait=12}},_D:D}})();
