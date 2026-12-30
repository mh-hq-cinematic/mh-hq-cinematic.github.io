/* The Deal Board. One list feeds both the corkboard in Silo Mode and the page at muscleherohq.fit/deals
   To pin a brand's special on a flyer, add:  special:{t:'Free shipping on two tubs',ends:'2027-01-31'}
   Every special needs a real last day. It takes itself down at the end of that day, Eastern time.
   Only pin a special after seeing it on the brand's own site, email or member account. */
const DEALS=[
 {id:'crutches',brand:'Crutches.com',ad:true,col:'#1f5fbf',big:'10% OFF',sub:'In-Motion crutch sets',code:'MUSCLEHERO',pic:'crutches.jpg',alt:'A pair of black in-Motion Pro forearm crutches, crossed',
  say:'"There\'s a spring in every one. Point me at a hill!"',
  does:'Use code MUSCLEHERO at checkout for 10% off In-Motion crutch sets. One use per customer.',
  fine:'Ad. Kyle may earn if you buy. Ask your doctor or PT which crutches and size fit you.',
  links:[['Get 10% off crutches','https://crutches.com/MUSCLEHERO']]},
 {id:'livegood',brand:'LiveGood',ad:true,col:'#1f7a4d',big:'MEMBER PRICE',sub:'Creatine + HMB',pic:'creatine.jpg',alt:'Kyle holding his tub of LiveGood Creatine + HMB',
  say:'"One scoop. Then I go argue with a sandbag."',
  does:'This is the tub Kyle uses in his Spartan training. Members pay a lower price. It was $19.95 when we checked on December 30, 2026.',
  fine:'Ad. Kyle is a member and may earn if you buy or join. Membership has its own fee, so check the current cost first. No promises about results or income. Not medical advice: ask your doctor before you start anything new.',
  links:[['See the creatine','https://livegood.com/creatineHMB?enroller=kylekeech1'],['Get the member price','https://livegood.com/membership?enroller=kylekeech1']]},
 {id:'lifewave',brand:'LifeWave',ad:true,col:'#20618f',big:'MEMBER PRICE',sub:'X39 patches',pic:'x39.jpg',alt:'Kyle holding a pack of LifeWave X39 patches',
  say:'"It\'s a sticker for grown-ups. I wear mine to train."',
  does:'Kyle wears these as part of his training routine, and he buys them at the member price.',
  fine:'Ad. Kyle is a member and may earn if you buy or join. The lower price can come with a monthly order or a fee, so check the terms first. The research is still early. No promises about results or income. Not medical advice: ask your doctor before you start anything new.',
  links:[['See the X39 patches','https://www.lifewave.com/2380234/store/product/39000.022.009'],['Get the member price','https://www.lifewave.com/2380234']]},
 {id:'merch',brand:'Paper Hero Shop',small:true,col:'#b3131f',big:'NEW TEE + CAP',sub:'$4 of each goes to IM ABLE',pic:'merch.jpg',alt:'The Kyle and Muscle Hero tee and cap',
  say:'"I\'m on a shirt! Please don\'t iron me."',
  does:'Kyle\'s own shop. $4 from each Kyle and Muscle Hero tee or cap goes to IM ABLE Foundation.',
  fine:'Kyle\'s own merch. He earns from every sale.',
  links:[['See the tee','https://paperheroclub-shop.fourthwall.com/products/kyle-and-muscle-hero-tee-muscle-hero-hq-x-im-able'],['See the cap','https://paperheroclub-shop.fourthwall.com/products/kyle-and-muscle-hero-cap-muscle-hero-hq-x-im-able']]},
 {id:'open',brand:'Local business?',small:true,open:true,col:'#5b5548',big:'YOUR FLYER HERE',sub:'Ask Kyle about this spot',
  say:'"This one\'s blank. Blank Bill says it\'s his best work."',
  does:'Do you run a local business with a good offer? Kyle can pin your flyer here, and Muscle Hero can point at it.',
  fine:'Every paid flyer is marked as a sponsor. This is a new world, so we can\'t promise a number of visitors.',
  links:[['Ask Kyle about a flyer','/your-business/?spot=board#ask']]}];
/* a special that is still running today, or null */
DEALS.live=d=>{const s=d.special;if(!s||!/^\d{4}-\d\d-\d\d$/.test(s.ends||''))return null;return new Date().toLocaleDateString('en-CA',{timeZone:'America/New_York'})<=s.ends?s:null};
DEALS.day=s=>new Date(s.ends+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric'});
