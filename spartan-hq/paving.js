/* The Charlestown Paving crew: a truck, a roller and two paper workers who pave the roads around campus.
   Visitors can ask them to go somewhere from the Charlestown shop on Main Street, or by tapping the crew. */
const PAVING=(()=>{
const ROADS=[['homes','Paper Towers',TOWERS],['gym','The Weight Room',GYM],['shields','The Shield Wall',WALL],['club','Outgrown',CLUB],['street','Main Street',STREET]].map(([id,n,M])=>({id,n,M})),D0=30;
let X=null,g=null,drum=null,men=[],cur=0,d=D0,wait=0,lit=[],busy=false;const hud=document.createElement('section');hud.id='paving';hud.setAttribute('aria-labelledby','pvName');document.body.append(hud);
const T=r=>r.M.trail;
function put(){const r=ROADS[cur],q=T(r);g.position.set(q.dir[0]*d,0,q.dir[1]*d);g.rotation.y=-Math.atan2(q.dir[0],-q.dir[1]);const L=Math.max(.1,d-D0-.4);r.s.scale.y=L/r.len;r.s.position.set(q.dir[0]*(D0+L/2-1),.022,q.dir[1]*(D0+L/2-1));r.t.repeat.y=L/5;r.s.visible=true}
function start(i){const r=ROADS[i];cur=i;d=D0+1;wait=0;put()}
function send(id){const i=ROADS.findIndex(r=>r.id==id);if(i<0)return;start(i);d=D0+4;put();LIFE.reward(LIFE.mine()?'mine':'hero',{connection:6,courage:6},0);watch('"You got it! Fresh road to '+ROADS[i].n+', coming right up."')}
function watch(say){const r=ROADS[cur],tall=innerWidth/innerHeight<.8,R=Math.hypot(r.M.site.pos.x,r.M.site.pos.z);X.stand(r.id,tall?-1.2:2.6,R-d+(tall?8.5:5.2),tall?.02:.2,tall?-.2:-.02);panel(say)}
function panel(say){busy=true;hud.innerHTML=`<header><h2 class="bang" id="pvName">The paving crew</h2><button class="w" data-x>Leave</button></header><p class="tiny">Sponsor: Charlestown Paving</p><p class="say" role="status">${say||'"Smooth roads are for everybody: wheels, crutches and feet. Where should we go next?"'}</p><div class="row">${ROADS.map((r,i)=>i==cur?'':`<button class="w" data-s="${r.id}">${r.n}</button>`).join('')}</div><div class="row"><a class="b" href="https://charlestownpaving.com" target="_blank" rel="noopener sponsored">Visit Charlestown Paving</a></div>`;
 hud.classList.add('on');document.body.classList.add('climbing');hud.querySelector('[data-x]').onclick=()=>quit();hud.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>send(b.dataset.s));hud.querySelector('[data-x]').focus({preventScroll:true})}
function quit(){if(!busy)return;busy=false;hud.classList.remove('on');hud.innerHTML='';document.body.classList.remove('climbing')}
function build({S,box,cyl,mesh,lam,taps,sprite}){
 const cv=document.createElement('canvas');cv.width=256;cv.height=320;const k=cv.getContext('2d');k.fillStyle='#2b2b30';k.fillRect(0,0,256,320);for(let i=0;i<900;i++){k.fillStyle=i%2?'#3a3a40':'#202024';k.fillRect(Math.random()*256,Math.random()*320,3,3)}k.fillStyle='#fff';k.fillRect(10,0,9,320);k.fillRect(237,0,9,320);k.fillStyle='#ffd23f';k.fillRect(120,60,16,170);
 ROADS.forEach(r=>{const q=T(r);r.len=Math.hypot(r.M.site.pos.x,r.M.site.pos.z)-6-D0;r.t=new THREE.CanvasTexture(cv);r.t.wrapT=THREE.RepeatWrapping;r.t.anisotropy=8;r.s=mesh(new THREE.PlaneGeometry(4.4,r.len),new THREE.MeshLambertMaterial({map:r.t}),0,.022,0);r.s.rotation.set(-Math.PI/2,0,-Math.atan2(q.dir[0],-q.dir[1]));r.s.visible=false});
 g=new THREE.Group();S.add(g);const at=(x,z)=>{const q=new THREE.Group();q.position.set(x,0,z);g.add(q);return q};
 /* the truck leads, -z is forward */
 const t=at(0,-6.6);box(t,2.1,.3,4.6,0x2b2e36,0,.75,0);box(t,2,1.35,1.4,0xee3124,0,1.55,-1.6);box(t,1.8,.62,.06,0xbfe0ff,0,1.8,-2.32);[-1,1].forEach(q=>box(t,.05,.6,.8,0xbfe0ff,q*1.01,1.8,-1.6));box(t,2.1,1.35,2.9,0xfffdf5,0,1.6,.75);box(t,1.8,.2,2.6,0x26262b,0,2.32,.75);[-1.5,.4,1.5].forEach(z=>[-1,1].forEach(q=>{const w=cyl(t,.48,.34,0x1d1d1d,q*.98,.48,z);w.rotation.z=Math.PI/2;const h=cyl(t,.2,.36,0xc9ced6,q*.98,.48,z);h.rotation.z=Math.PI/2}));
 const tx=new THREE.TextureLoader().load('sponsors/charlestown-paving.png');tx.anisotropy=8;const logo=(p,w,x,y,z,ry)=>{const m=mesh(new THREE.PlaneGeometry(w,w*410/780),new THREE.MeshBasicMaterial({map:tx,transparent:true}),x,y,z,p);m.rotation.y=ry;return m};
 logo(t,2.3,1.07,1.6,.75,Math.PI/2);logo(t,2.3,-1.07,1.6,.75,-Math.PI/2);logo(t,1.95,0,1.62,2.22,0);
 /* the roller follows */
 const r=at(0,-.2);box(r,1.5,.7,2.1,0xee3124,0,1.1,.2);box(r,1.3,.12,1.5,0x3f3f44,0,2.75,.35);[-.55,.55].forEach(x=>[-.3,1].forEach(z=>cyl(r,.05,1.35,0x3f3f44,x,2.08,z)));box(r,.7,.5,.2,0x2b2e36,0,1.7,.95);drum=[-1.05,1.25].map(z=>{const w=new THREE.Group();w.position.set(0,.62,z);r.add(w);const c=cyl(w,.62,1.9,0x8d98a3,0,0,0);c.rotation.z=Math.PI/2;[0,1,2].forEach(i=>{const b=box(w,1.92,.1,1.245,0x6d7782,0,0,0);b.rotation.x=i*Math.PI/3});return w});
 [[-2.7,2.4],[2.7,2.4],[-2.7,-9.4],[2.7,-9.4]].forEach(([x,z])=>{const c=at(x,z);mesh(new THREE.ConeGeometry(.26,.75,12),lam(0xff7a1a),0,.42,0,c);cyl(c,.17,.12,0xffffff,0,.42,0);box(c,.6,.06,.6,0xff7a1a,0,.05,0)});
 men=[sprite({id:'pv-rollie',who:'Rollie',job:'Paving crew',face:'rollie'},1.5,2,-1.75,1.9,g),sprite({id:'pv-cone',who:'Conerad',job:'Holds the line',face:'cone'},1.35,1.8,1.95,1.5,g)];
 g.traverse(o=>{if(o.isMesh){o.userData.paving=1;taps.push(o)}});start(0)}
function tick(dt,t,calm,cam){if(!g)return;if(calm){d=D0+ROADS[cur].len*.6;put()}else{if(wait>0){wait-=dt;if(wait<=0&&!busy)start((cur+1)%ROADS.length);else if(wait<=0)wait=.5}else if(!busy||d<D0+7){const v=dt*(busy?.8:1.5);d+=v;drum.forEach(w=>w.rotation.x-=v/.62);if(d>=D0+ROADS[cur].len-2)wait=4;put()}
  men.forEach((m,i)=>m.position.y=m.userData.y0===undefined?(m.userData.y0=m.position.y):m.userData.y0+Math.abs(Math.sin(t/210+i))*.06)}
 men.forEach(m=>{const p=m.getWorldPosition(new THREE.Vector3());m.rotation.y=Math.atan2(cam.x-p.x,cam.z-p.z)-g.rotation.y})}
return{build,tick,send,quit,bump:quit,ask:()=>watch(),init(x){X=x;this.x=x},ROADS,get open(){return busy}}})();
