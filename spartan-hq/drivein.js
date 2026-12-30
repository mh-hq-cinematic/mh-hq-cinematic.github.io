/* The Drive-In: a big screen on the floor that opens real YouTube videos.
   To add a video: add [youtube id, title, who made it] to a channel. Check first that YouTube lets it play on other sites.
   Nothing loads from YouTube until a visitor opens the screen. */
const DRIVE=(()=>{
const CH=[
 {id:'club',n:'Paper Hero Club',note:'Made by Kyle Keech, brain injury survivor and adaptive athlete.',v:[
  ['list:UUJzLVEqQia5CciALEuGXlUw','Newest episodes','Always the latest from Kyle'],
  ['iBQtfAOQrT8','Rehab Staff: This Ride Is for You','Silo Mode for therapists and their clients'],
  ['16QHZwHhlt0','A Million Pieces','Ad: Crutches.com. Kyle may earn if you buy'],
  ['ouClo6VABCI','Stuck in Silo Mode','Full cartoon. Includes ads. Kyle may earn'],
  ['4buqsbTu6xM','Muscle Hero TV: The Commercial','Ad: LiveGood, LifeWave and crutches. Kyle may earn'],
  ['QgWS6WIv34M','Training Day','Ad: Kyle is a LiveGood + LifeWave member and may earn'],
  ['YNDK39YbGQI','Waiting by the Mailbox','Ad: Crutches.com. Kyle may earn if you buy'],
  ['Au2z-RVNGwM','Lefty and Righty Come to Town','Ad: Crutches.com. Kyle may earn if you buy'],
  ['zASmi_FOHcU','The Last Empty Shop','Starring Main Street. Sponsor: Charlestown Paving'],
  ['yePckNJzkps','Welcome to Silo Mode','Kyle says hello'],
  ['Grt8MedtOrI','Muscle Hero Gets Sucked Into His Own Video Game','Paper Hero Club'],
  ['-CBeKTvNTY8','Externalize It, Part 1: My Story','Paper Hero Club'],
  ['IT1XbdXQd1Y','Writing to Recover','Paper Hero Club'],
  ['z0iJkHUEd0s','Wake-Up Call: Call Back, Bobby!','Paper Hero Club']],
  more:['Subscribe on YouTube','https://www.youtube.com/@PaperHeroClubkp?sub_confirmation=1']},
 {id:'cashews',n:'Kyle\'s Cashews',note:'Kid heroes, big ideas and one very empty cashew jar.',v:[
  ['IQNbr0rNC6A','The Pothole That Burped','Sponsored by Charlestown Paving'],
  ['TPJHrkJaS_s','A Full Deck of Hope','With Dealers of Hope'],
  ['_3k25iyjYA8','The Snowman Who Shoveled Back','Episode 3'],
  ['LfDwSeZcKxc','The Pilot: Kids Build a Ramp','Episode 0']],
  more:['Put your business in a cartoon','../your-business/']},
 {id:'race',n:'Obstacle Racing',note:'Kyle races too. These videos belong to the people who made them. They don\'t sponsor this site.',v:[
  ['ckFs0WUE2xk','Adaptive athletes conquer a Spartan Race in Carbon County, PA','69 News WFMZ'],
  ['v4glyST3igw','Nothing Can Stop Misty Diaz','Spartan'],
  ['mrvlKuWuOHo','Adaptive athlete wins the Spartan Spirit Award','Spartan'],
  ['Sm37_0quMik','A young Spartan finishes his fourth race','Spartan']]},
 {id:'money',n:'Money Smarts',note:'ABLE accounts help people with disabilities save. New since January 2026: your disability can have started any time before age 46. Older videos may still say 26. This is general information, not financial advice.',v:[
  ['ro2fIwPb_IQ','Scared to Save? ABLE accounts explained','Kyle and the Cashew Jar'],
  ['skyOpXL0MLc','The Power-Up Button: PA ABLE gifts','Paper Hero Club'],
  ['i9DvhVCSwTA','Benefits of PA ABLE accounts','PA Treasury'],
  ['D72x-kxFFg8','Full PA ABLE details','PA Treasury'],
  ['0CcK8QNi_No','ABLE basics, for any state','ABLE National Resource Center']],
  more:['Go to paable.gov','https://paable.gov/']}];
const esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const pan=document.createElement('section');pan.id='drive';pan.className='panel';pan.setAttribute('role','dialog');pan.setAttribute('aria-labelledby','dName');document.body.append(pan);
let from=null,ch=CH[0],on=0;
const src=(v,auto)=>'https://www.youtube-nocookie.com/embed/'+(v[0].startsWith('list:')?'videoseries?list='+v[0].slice(5)+'&':v[0]+'?')+'playsinline=1&rel=0'+(auto?'&autoplay=1':'');
const thumb=v=>v[0].startsWith('list:')?'<span class="reel" aria-hidden="true">NEW</span>':`<img src="https://i.ytimg.com/vi/${v[0]}/mqdefault.jpg" alt="" width="128" height="72" loading="lazy">`;
function play(i,auto){on=i;const v=ch.v[i],f=document.createElement('iframe');f.src=src(v,auto);f.title=v[1];f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';pan.querySelector('.screen').replaceChildren(f);
 pan.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==i));
 const y=v[0].startsWith('list:')?'https://www.youtube.com/playlist?list='+v[0].slice(5):'https://www.youtube.com/watch?v='+v[0];pan.querySelector('.now').innerHTML=`<b>${esc(v[1])}</b> · ${esc(v[2])} · <a href="${y}" target="_blank" rel="noopener">Won't play? Open it on YouTube</a>`}
function tune(id){ch=CH.find(c=>c.id==id)||CH[0];pan.querySelectorAll('[data-ch]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ch==ch.id));
 pan.querySelector('.about').textContent=ch.note;pan.querySelector('.list').innerHTML=ch.v.map((v,i)=>`<li><button data-v="${i}">${thumb(v)}<span><b>${esc(v[1])}</b><i>${esc(v[2])}</i></span></button></li>`).join('');
 pan.querySelector('.more').innerHTML=ch.more?`<a class="b" href="${ch.more[1]}" ${/^http/.test(ch.more[1])?'target="_blank" rel="noopener"':''}>${esc(ch.more[0])}</a>`:'';
 pan.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{play(+b.dataset.v,true);pan.scrollTo({top:0})});play(0)}
function open(id){if(window.REHAB)return HQUI.visit(CREW.find(c=>c.id=='pop'));HQUI.close();from=document.activeElement;pan.innerHTML=`<header><h2 class="bang" id="dName">The Drive-In</h2><button class="w" data-x>Close</button></header><div class="screen"></div><p class="now" role="status"></p><div class="row chs" role="group" aria-label="Channels">${CH.map(c=>`<button class="w" data-ch="${c.id}">${esc(c.n)}</button>`).join('')}</div><p class="about"></p><ul class="list"></ul><div class="row more"></div>`;
 pan.classList.add('on');pan.scrollTop=0;pan.querySelector('[data-x]').onclick=hide;pan.querySelector('[data-x]').focus({preventScroll:true});pan.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>tune(b.dataset.ch));tune(id||'club')}
/* emptying the panel is what stops the sound */
function hide(){if(!pan.classList.contains('on'))return;pan.classList.remove('on');pan.innerHTML='';if(from&&from.isConnected)from.focus()}
addEventListener('keydown',e=>{if(e.key=='Escape')hide()});
/* what the big screen shows on the floor */
let slide=0;
function poster(g,w,h){if(window.REHAB){g.fillStyle='#10143c';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffd23f';g.font='110px Bangers,Impact,sans-serif';g.fillText('IF THIS WEEK',w/2,h*.32);g.fillText('WERE A MOVIE...',w/2,h*.55);g.fillStyle='#fff';g.font='700 46px system-ui,sans-serif';g.fillText('What would you call it?',w/2,h*.78);return}const c=CH[slide%CH.length];g.fillStyle='#10143c';g.fillRect(0,0,w,h);g.fillStyle='#fff8e6';for(let i=0;i<46;i++)g.fillRect((i*197)%w,(i*83)%(h*.8),4,4);
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffd23f';g.font='64px Bangers,Impact,sans-serif';g.fillText('NOW SHOWING',w/2,h*.11);let s=150;do g.font=s+'px Bangers,Impact,sans-serif';while(g.measureText(c.n).width>w*.88&&--s>40);g.fillStyle='#fff';g.fillText(c.n,w/2,h*.3);
 g.fillStyle='#b3131f';g.fillRect(w*.24,h*.44,w*.52,h*.15);g.fillStyle='#fff';g.font='700 50px system-ui,sans-serif';g.fillText('Tap to watch',w/2,h*.518)}
return{open,hide,poster,next:()=>slide++,channels:CH}})();
