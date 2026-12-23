/* Every hero in the gallery talks in their own voice. Tap again to hear something new. */
(function(){
const V={
 marigold:['Marigold','Hi, everyone! What would your hero do?','You don\'t have to do it all at once. It\'s okay to rest.','Progress, not perfection. I\'m proud of you.','Remember a time you were brave.'],
 wendy:['Wendy','Hi, everyone! Take a deep breath.','Let\'s slow down. One small step.','Good! Keep going. That counts.','Do it the Muscle Hero way!'],
 foxy:['Foxy Fax','Welcome back to the Paper Hero Club!','Tell me more about that. Let\'s give that feeling a name.','And how did that make you feel?','That took courage. To be continued!'],
 eric:['Eric the Bull','Hmph. You\'re late.','I saw that. It counts.','Not bad. Again.','Iron sharpens iron.','Don\'t make it weird.'],
 dot:['Dot the Sloth','Slow... your... roll.','Rest... is a rep.','Short ones... count.'],
 madden:['Coach Madden','What\'s the plan, Keech? Pick one thing. Finish it.','All right, team, bring it in! Hands in! Paper Heroes on three!','That\'s what I\'m talking about!'],
 gring:['Sergeant Gring','Attention! Is that a cape, soldier?','At ease, hero.','Outstanding work today.'],
 mice:['The Mice','Hi, everyone! Wow!','Muscle Hero! Yes!','One, two, three!']};
const ID={1:'foxy',2:'wendy',3:'marigold'},turn={};
/* the friends who were missing from the gallery */
const NEW=[['eric',-5.2,8.2,'ERIC THE BULL','#14a08d'],['dot',5.4,8.8,'DOT THE SLOTH','#bfe8d2'],['gring',4.6,5.4,'SGT. GRING','#4b6b2f'],['madden',11.6,4.4,'COACH MADDEN','#2457c8'],['mice',-13,.8,'THE MICE','#b4b4c2']];
if(window.DUNE&&DUNE.T)NEW.forEach(([k,x,z,name,col],j)=>{const i=4+j;ID[i]=k;const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
 g.fillStyle=col;g.beginPath();g.moveTo(150,330);g.lineTo(362,330);g.lineTo(392,470);g.lineTo(120,470);g.fill();g.strokeStyle='#fff';g.lineWidth=0;
 g.drawImage(DUNE.T.face(k).image,86,6,340,340);g.fillStyle='#ffd23f';g.beginPath();g.arc(256,402,34,0,7);g.fill();g.fillStyle='#b3131f';g.textAlign='center';g.font='bold 30px sans-serif';g.fillText('PH',256,413);
 g.font='bold 30px sans-serif';const w=g.measureText(name).width;g.fillStyle='rgba(255,255,255,.92)';g.fillRect(256-w/2-14,464,w+28,42);g.fillStyle='#222';g.fillText(name,256,496);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,side:THREE.DoubleSide}));m.position.set(x,1.25,z);S.add(m);
 const b=new THREE.Object3D();S.add(b);npcs.push({m,b,i,got:true,friend:true,met:false})});
const old=window.talk;window.talk=function(n){if(playing)return;const k=ID[n.i];if(k){const t=turn[k]||0,L=V[k],q=1+t%(L.length-1);turn[k]=t+1;SRC[n.i]='crew/'+k+q+'.mp3';LINES[n.i]=L[0]+': "'+L[q]+'"'}n.met=true;old(n)};
/* new friends say hello when you walk up, once */
setInterval(()=>{if(playing||window.GOLF&&GOLF.on||window.DUNE&&DUNE.on||document.getElementById('start').style.display!='none')return;for(const n of npcs)if(n.friend&&!n.met&&Math.hypot(n.m.position.x-C.position.x,n.m.position.z-C.position.z)<3.2){talk(n);break}},300);
})();
