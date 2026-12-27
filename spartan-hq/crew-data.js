/* Who works at Spartan Course HQ. To add a worker: add a row to CREW and give it a station.
   when: [minute, [hours], [days 0=Sun] or null for every day], times are Eastern unless tz is UTC. */
const STATIONS=[
 {id:'start',n:'Start Line',dept:'Planning',c:'#b3131f'},
 {id:'drive',n:'The Drive-In',dept:'Movies and money smarts',c:'#2b3a8f',tag:'Watch a video'},
 {id:'rope',n:'Rope Climb',dept:'Daily Shows',c:'#0f7f72'},
 {id:'bars',n:'Monkey Bars',dept:'Scripts',c:'#c2570c'},
 {id:'spear',n:'Spear Throw',dept:'Promotion',c:'#1d4fa8'},
 {id:'bag',n:'Sandbag Carry',dept:'Money',c:'#2e6b2f'},
 {id:'give',n:'Giving Garden',dept:'Gifts go straight to them',c:'#a12d6b',tag:'Two good causes'},
 {id:'fire',n:'Campfire',dept:'Books',c:'#8a3d12'},
 {id:'mail',n:'Foxy\'s Mailroom',dept:'Messages',c:'#6a3fa0'},
 /* member areas: ad is the notice painted on the station, and it must stay on */
 {id:'lg',n:'LiveGood',dept:'Kyle\'s training scoop',c:'#1f7a4d',ad:'AD: KYLE IS A MEMBER AND MAY EARN'},
 {id:'lw',n:'LifeWave',dept:'Kyle\'s training patch',c:'#20618f',ad:'AD: KYLE IS A MEMBER AND MAY EARN'}];
const CREW=[
 {id:'morning',s:'start',who:'Coach Madden',face:'madden',job:'Morning Coach',does:'Picks up to three small steps for Kyle each morning, always as tolerated. Unfinished projects come first.',when:[42,[7],null],v:['madden',['What\'s the plan, Keech? Pick one thing. Finish it.','All right, team, bring it in! Hands in! Paper Heroes on three!','That\'s what I\'m talking about!']]},
 {id:'lookout',s:'start',who:'Sergeant Gring',face:'gring',job:'The Lookout',does:'Checks in through the day and flags anything Kyle should know about.',when:[25,[0,12,18],null],tz:'UTC',v:['gring',['Attention! Is that a cape, soldier?','At ease, hero.','Outstanding work today.']]},
 {id:'drop',s:'rope',who:'Eric the Bull',face:'eric',job:'Daily Drop Builder',does:'Builds a new Muscle Hero cartoon each night, plus a Short, and lines them up for the next day.',when:[23,[18],null],to:['clips'],v:['eric',['Hmph. You\'re late.','I saw that. It counts.','Not bad. Again.','Iron sharpens iron.','Don\'t make it weird.']]},
 {id:'brain',s:'rope',who:'The Mice',face:'mice',job:'Brain Breaks Crew',does:'Makes the Brain Breaks kids\' episodes and gets the next one ready.',when:[33,[9],null],to:['drop'],v:['mice',['Hi, everyone! Wow!','Muscle Hero! Yes!','One, two, three!']]},
 {id:'cashews',s:'bars',who:'Penny Pinch',img:'../cashews/penny.webp',job:'Kyle\'s Cashews Writer',does:'Writes the next Kyle\'s Cashews episode, with sets, cast and script.',when:[41,[13],[1]]},
 {id:'lines',s:'bars',who:'Marigold',img:'../spartan-course/marigold.png',job:'Friendship Scripts',does:'Writes two new "Every Obstacle Needs a Friend" episodes, twice a week.',when:[41,[11],[2,5]],to:['drop','satpromo'],v:['marigold',['Hi, everyone! What would your hero do?','You don\'t have to do it all at once. It\'s okay to rest.','Progress, not perfection. I\'m proud of you.','Remember a time you were brave.']]},
 {id:'prep',s:'bars',who:'Bendy Wendy',img:'../spartan-course/wendy.png',job:'Sunday Episode Prep',does:'Stretches one big idea into a full episode plan every Sunday.',when:[40,[8],[0]],v:['wendy',['Hi, everyone! Take a deep breath.','Let\'s slow down. One small step.','Good! Keep going. That counts.','Do it the Muscle Hero way!']]},
 {id:'clips',s:'spear',who:'Bullet',img:'../cashews/bullet.webp',job:'Clip Cutter',does:'Finds the best moments in new videos and turns them into short clips.',when:[13,[14],null]},
 {id:'short',s:'spear',who:'Little Muscle',img:'../cashews/muscle.webp',job:'Wednesday Short',does:'Makes one fresh Muscle Hero motivation Short every week.',when:[17,[16],[3]]},
 {id:'satpromo',s:'spear',who:'Spec',img:'../cashews/spec.webp',job:'Toolkit Promoter',does:'Writes one ready-to-post message about the Paper Hero Toolkit each Saturday.',when:[53,[12],[6]]},
 {id:'shop',s:'bag',who:'The Cashew Jar',img:'../cashews/jar.webp',job:'Shop Manager',does:'Checks the merch shop each morning and suggests one small push.',when:[41,[9],null]},
 {id:'orders',s:'bag',who:'Parcel Pete',face:'pete',job:'Toolkit Delivery',does:'Gets Paper Hero Toolkit orders to the people who bought them.',when:[47,[19],null]},
 {id:'fund',s:'bag',who:'John the Moose',face:'moose',job:'Scorekeeper',does:'Updates the progress bars on the Book & Goal page every night.',when:[17,[20],null]},
 {id:'book',s:'fire',who:'Dot the Sloth',face:'dot',job:'Chapter Writer',does:'Slowly, slowly writes the next chapter of "Listen, Bump in the Night" each Monday.',when:[17,[13],[1]],v:['dot',['Slow... your... roll.','Rest... is a rep.','Short ones... count.']]},
 {id:'outreach',s:'mail',who:'Foxy Fax',img:'../spartan-course/foxy.png',job:'Messages & Outreach',does:'Shares the free Externalize It session with one hand-picked group each weekday.',when:[42,[13],[1,2,3,4,5]],v:['foxy',['Welcome back to the Paper Hero Club!','Tell me more about that. Let\'s give that feeling a name.','And how did that make you feel?','That took courage. To be continued!']]},
 {id:'pop',s:'drive',who:'Pop the Popcorn',face:'pop',job:'Movie Host',tag:'Watch a video',screen:true,does:'Pull up, get comfy and pick a channel: Paper Hero Club, Kyle\'s Cashews, Obstacle Racing or Money Smarts.'},
 /* giving: never mix this with the ad stations, and never give coins or prizes for a gift */
 {id:'sprout',s:'give',who:'Sprout',face:'sprout',job:'Garden Keeper',tag:'Two good causes',does:'Two groups Kyle believes in grow here. Every button opens that group\'s own website, so your gift goes straight to them.',
  groups:[{h:'IM ABLE Foundation',p:'They give grants for adaptive equipment and run fitness programs, so people with disabilities can get moving. Kyle trains and rides with them, and he serves on their fundraising committee. Based in Wyomissing, PA.',links:[['Give to IM ABLE','https://imablefoundation.org/donate/'],['Learn more','https://imablefoundation.org/']]},
   {h:'Dealers of Hope USA',p:'They help people in tough battles rise up through obstacle races and big climbs. Their form starts on "Monthly," so switch it to "One-Time" if you want to give once. Based in Austell, GA.',links:[['Give to Dealers of Hope','https://www.dealersofhopeusa.org/donate'],['Learn more','https://www.dealersofhopeusa.org']]}],
  fine:'Kyle never handles this money and isn\'t paid for sharing these links. Tips to Kyle are separate. For receipts or tax questions, ask each group.'},
 {id:'tub',s:'lg',who:'The Tub',face:'tub',job:'Learn or join',does:'Kyle uses LiveGood Creatine + HMB as part of his Spartan training, and he buys it at the member price. Look around first. If it fits you, you can join his team here.',
  /* store shelf: product names only, no claims. Kyle's own pick is the Creatine + HMB above. */
  shelf:{note:'Kyle uses the Creatine + HMB. LiveGood also sells:',items:[['Whey protein','https://livegood.com/wheyProteinIsolate?enroller=kylekeech1'],['Plant-based protein','https://livegood.com/completePlantBasedProtein?enroller=kylekeech1'],['Hydration Amplifier','https://livegood.com/hydrationAmplifier?enroller=kylekeech1'],['Organic coffee','https://livegood.com/organicCoffee?enroller=kylekeech1'],['Pet multivitamin','https://livegood.com/petMultiVitamin?enroller=kylekeech1'],['The whole store','https://livegood.com/shop?enroller=kylekeech1']]},
  fine:'Ad. Kyle is a LiveGood member and may earn if you buy or join through his links. Membership has its own fee, so check the current cost on LiveGood first. No promises about results or income. Not medical advice: ask your doctor before you start anything new.',
  links:[['Read the research, graded honestly','../blueprint/#science',''],['See the creatine','https://livegood.com/creatineHMB?enroller=kylekeech1','noopener sponsored'],['Join Kyle\'s LiveGood team','https://livegood.com/membership?enroller=kylekeech1','noopener sponsored'],['Ask Kyle a question first','../blueprint/#roster','']]},
 {id:'patch',s:'lw',who:'The Patch',face:'patch',job:'Learn or join',does:'Kyle wears LifeWave X39 patches as part of his training routine, and he buys them at the member price. Look around first. If it fits you, you can join his team here.',
  shelf:{note:'Kyle wears the X39. LifeWave sells more:',items:[['Browse the LifeWave store','https://www.lifewave.com/2380234']]},
  fine:'Ad. Kyle is a LifeWave member and may earn if you buy or join through his links. The lower price can come with a monthly order or a fee, so check the terms on LifeWave first. The research is still early. No promises about results or income. Not medical advice: ask your doctor before you start anything new.',
  links:[['Read the research, graded honestly','../blueprint/#science',''],['See the X39 patches','https://www.lifewave.com/2380234/store/product/39000.022.009','noopener sponsored'],['Join Kyle\'s LifeWave team','https://www.lifewave.com/2380234','noopener sponsored'],['Ask Kyle a question first','../blueprint/#roster','']]}];
/* Station sponsors. Add one line per sponsor; the key is the station id above.
   road:true paves the path to that station. Only add a sponsor after they have seen it and said yes. */
const SPONSORS={
 bars:{id:'sp-bars',who:'Charlestown Paving',job:'Station sponsor',img:'sponsors/charlestown-paving.png',road:true,does:'Charlestown Paving is Paper Hero Club\'s very first sponsor. They made the Kyle\'s Cashews episode "The Pothole That Burped" possible, so of course their path is paved. Then Kyle passed their $100 along to Dealers of Hope and added a little extra.',links:[['Visit Charlestown Paving','https://charlestownpaving.com','noopener sponsored'],['Watch their episode','https://www.youtube.com/watch?v=IQNbr0rNC6A','noopener'],['See the gift: A Full Deck of Hope','https://www.youtube.com/watch?v=TPJHrkJaS_s','noopener']]}};
