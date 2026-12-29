/* The Shield Wall: monthly friends of Silo Mode get their own hero here, for every visitor to see.
   Friends live in FRIENDS (crew-data.js). A shield shows a hero name and look, never a full name or an amount. */
const WALL=(()=>{
const A=-7*Math.PI/STATIONS.length,R=48,DIR=[Math.sin(A),-Math.cos(A)],SIDE=[Math.cos(A),Math.sin(A)],SPOTS=25,ROWS=[8,9,8],VENMO='https://venmo.com/u/Kyle-keech-3';
const site={id:'shields',n:'The Shield Wall',a:A,c:'#8a6a12',pos:null,back:[13,18],tilt:[.12,.06]};
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const pals=FRIENDS.map(LOBBY._read).filter(Boolean).map((g,i)=>({id:'pal'+i,pal:g,who:g.who,job:'Friend of Silo Mode',does:`${g.who} helps keep this world open and free for everybody. That earns a shield on the Shield Wall.`,draw:(k,x,y,s)=>LIFE.drawMine(k,g,x,y,s)}));
const open=()=>Math.max(0,SPOTS-pals.length),who=id=>pals.find(p=>p.id==id);
/* ---------- how to join ---------- */
function join(){if(window.REHAB)return REHAB.ask();const code=LOBBY._mine(),m=LIFE._D.mine,note='Silo hero '+code;
 LIFE.show(LIFE.HEAD('Join the Shield Wall')+`<p><b>For $5 or $10 a month, your own hero moves into Silo Mode.</b> You get a shield on this wall and an apartment in Paper Towers, and your hero takes turns walking the floor where every visitor can meet them.</p>
 <ol class="steps"><li><b>Make your hero.</b> ${m?`${esc(m.who)} is ready!`:'Pick a look, a name and how they get around.'}<div class="row"><button class="${m?'w':'r'}" id="wlMake">${m?'Change my hero':'Make my hero'}</button></div></li>
 <li><b>Copy your hero's note.</b> ${m?`<span class="note">${esc(note)}</span>`:'It tells Kyle what your hero looks like. Make a hero first.'}${m?'<div class="row"><button id="wlCopy">Copy the note</button></div>':''}</li>
 <li><b>Send it on Venmo.</b> Pay $5 or $10, paste the note, and set it to repeat <b>Monthly</b>.<div class="row"><a class="b" href="${VENMO}" target="_blank" rel="noopener">Open Venmo</a></div><figure class="qr"><img src="../img/venmo-qr.webp" width="760" height="760" alt="Venmo QR code for Kyle Keech, @Kyle-Keech-3"><figcaption>On a computer or tablet? Scan this with your phone. You should see <b>Kyle Keech, @Kyle-Keech-3</b>.</figcaption></figure></li></ol>
 <p class="reply" role="status" id="wlSay"></p>
 <p>Kyle adds each hero himself after it comes in, so give it a few days. You can stop anytime in Venmo.</p>
 <p class="fine">Playing is always free. Your payment helps pay for Kyle's work on the game, so it isn't a charity gift or an investment. Everyone can see the hero's name, and a Venmo note can be public, so use a hero name and not your full name.</p>
 <div class="row"><a class="b w" href="../#join">See every rank</a><a class="b w" href="../your-business/#silo">I have a business</a></div>`);
 window.MHC&&MHC('wall-open','Shield Wall opened');$('wlMake').onclick=LIFE.maker;const v=$('lifePanel').querySelector('a[href*=venmo]');v.addEventListener('click',()=>window.MHC&&MHC('wall-venmo','Venmo opened from the Shield Wall'));
 if($('wlCopy'))$('wlCopy').onclick=()=>{const say=t=>{if($('wlSay'))$('wlSay').textContent=t},old=()=>{const t=document.createElement('textarea');t.value=note;$('lifePanel').append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();say(ok?'Copied! Now paste it into Venmo.':'Press and hold the note to copy it.')};navigator.clipboard?navigator.clipboard.writeText(note).then(()=>say('Copied! Now paste it into Venmo.')).catch(old):old()}}
/* ---------- the place ---------- */
function build(k){const{S,box,cyl,mesh,lam,signs,taps,redraw,ramp}=k,g=new THREE.Group(),F='Bangers,Impact,sans-serif';g.position.set(DIR[0]*R,0,DIR[1]*R);g.rotation.y=-A;S.add(g);site.pos=g.position;
 const plane=(p,w,h,W,H,x,y,z,paint,data,clear)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const d=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.anisotropy=4;const f=()=>{d.clearRect(0,0,W,H);d.textAlign='center';d.textBaseline='middle';paint(d,W,H);t.needsUpdate=true};f();redraw.push(f);const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:!!clear,alphaTest:clear?.1:0}),x,y,z,p);Object.assign(m.userData,data);taps.push(m);return m};
 const len=R-32,tr=mesh(new THREE.PlaneGeometry(4.4,len+6),lam(0xd8c9a0),DIR[0]*(26+len/2),.004,DIR[1]*(26+len/2));tr.rotation.set(-Math.PI/2,0,-A);
 {const p=new THREE.Group();p.position.set(DIR[0]*30.2+SIDE[0]*3.4,0,DIR[1]*30.2+SIDE[1]*3.4);p.rotation.y=-A;S.add(p);cyl(p,.09,2.5,0x5d3a1a,0,1.25,-.1);signs.push(plane(p,3,1,480,160,0,2.6,.05,(d,w,h)=>{d.fillStyle='#8a6a12';d.fillRect(0,0,w,h);d.fillStyle='#fff';d.font='80px '+F;d.fillText('SHIELD WALL',w/2,62);d.font='700 32px system-ui,sans-serif';d.fillText('Meet our friends',w/2,126)},{wall:'go'}))}
 const yard=cyl(g,11.5,.08,0xd8c9a0,0,.02,2);yard.scale.z=.8;ramp(g,0,10.7,5,.065,1.3,0xd8c9a0);
 box(g,16.6,6.6,.5,0x9c8f78,0,3.3,-3.4);for(let i=0;i<9;i++)box(g,1.2,.7,.6,0x857963,-7.6+i*1.9,6.9,-3.4);[-8.5,8.5].forEach(x=>{cyl(g,.75,7.4,0x857963,x,3.7,-3.4);mesh(new THREE.ConeGeometry(1,1.5,12),lam(0xb3131f),x,8.15,-3.4,g)});
 plane(g,9,1.5,1152,192,0,8.15,-3.05,(d,w,h)=>{d.fillStyle='#b3131f';d.fillRect(0,0,w,h);d.fillStyle='#ffd23f';d.font='118px '+F;d.fillText('THE SHIELD WALL',w/2,76);d.fillStyle='#fff';d.font='700 40px system-ui,sans-serif';d.fillText(pals.length?`${pals.length} ${pals.length==1?'friend':'friends'} standing together`:window.REHAB?'Everybody gets one':'Friends who keep Silo Mode free',w/2,160)},{wall:'join'});
 const shield=(d,f,s)=>{d.beginPath();d.moveTo(100,8);d.quadraticCurveTo(140,30,190,28);d.quadraticCurveTo(196,150,100,226);d.quadraticCurveTo(4,150,10,28);d.quadraticCurveTo(60,30,100,8);d.fillStyle=f;d.fill();d.lineWidth=9;d.strokeStyle=s;d.stroke()};
 let i=0;ROWS.forEach((n,r)=>{for(let j=0;j<n;j++,i++){const c=pals[i];plane(g,1.62,1.9,200,234,(j-(n-1)/2)*1.76,5.5-r*2,-3.1,d=>{if(c){shield(d,'#b3131f','#ffd23f');LIFE.drawMine(d,c.pal,48,22,104);d.fillStyle='#1d1d1d';d.fillRect(10,132,180,36);d.fillStyle='#fff';let z=30;do d.font=`${z}px ${F}`;while(d.measureText(c.who).width>168&&--z>12);d.fillText(c.who,100,152)}else{shield(d,'#cfc4ab','#6d6350');d.fillStyle='#4a4233';d.font='34px '+F;d.fillText('YOUR',100,78);d.fillText('HERO',100,112);d.fillText('HERE',100,146)}},c?{c}:{wall:'join'},true)}});
 return site}
/* a few friends are out on the floor each visit, so the crowd stays fun and light on a tablet */
function start(){pals.map(p=>[Math.random(),p]).sort((a,b)=>a[0]-b[0]).slice(0,4).forEach(([,p],i)=>{const a=(45+i*90)*Math.PI/180;LIFE.bring(p,Math.sin(a)*9.5,Math.cos(a)*9.5)})}
const clear=(x,z)=>{const d=x*DIR[0]+z*DIR[1],l=Math.abs(x*SIDE[0]+z*SIDE[1]);return!(d>0&&l<(d>35&&d<56?13:5))};
return{site,build,start,join,who,pals,open,clear,tap:v=>v=='go'?HQUI.goTo('shields'):join(),trail:{dir:DIR,side:SIDE,end:R,mid:R-2.5,r:8}}})();
