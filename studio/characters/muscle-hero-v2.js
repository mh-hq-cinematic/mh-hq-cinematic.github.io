// Muscle Hero v2 look (Dec 2, 2026): barrel chest (A, everyday) or hero vest (C, race/boot camp days).
// Load AFTER parts.js + helpers.js, then call useMHv2('A') or useMHv2('C').
function useMHv2(outfit){
 let src=mh.toString();
 src=src.replace(/s\+=P\('M-82,-400 L82,-400 L68,-205 L-68,-205 Z','#2E6FD8','#163E8C'\)\+`[^`]*`;/,"s+=MHV2.torso();");
 src=src.replace(/s\+=`<circle cx="3" cy="-317" r="34" fill="#0B1220"\/>.*?<\/text>`;/,"s+=MHV2.badge();");
 src=src.split('[-84,-384]').join('[-MHV2.sw,-384]').split('[84,-384]').join('[MHV2.sw,-384]').split('[-112,-298]').join('[-MHV2.sw-28,-298]').split('[112,-298]').join('[MHV2.sw+28,-298]').split('[-122,-222]').join('[-MHV2.sw-38,-222]').split('[122,-222]').join('[MHV2.sw+38,-222]').split('crutch(-110,-300').join('crutch(-MHV2.sw-26,-300').split('crutch(118,-300').join('crutch(MHV2.sw+34,-300').split('heart(-96,-345').join('heart(-MHV2.sw-12,-345');
 src=src.replace("const el=[112,-298];","const el=[MHV2.sw+28,-298];");
 const pecs=(c,e)=>`<path d="M-104,-372 Q-60,-392 -6,-372 Q-2,-320 -20,-300 Q-70,-288 -104,-312 Z" fill="${c}" stroke="${e}" stroke-width="5"/><path d="M104,-372 Q60,-392 6,-372 Q2,-320 20,-300 Q70,-288 104,-312 Z" fill="${c}" stroke="${e}" stroke-width="5"/><path d="M-90,-360 Q-56,-376 -20,-362" stroke="#fff" stroke-width="6" fill="none" opacity=".35"/><path d="M20,-362 Q56,-376 90,-360" stroke="#fff" stroke-width="6" fill="none" opacity=".35"/>`;
 const abs=c=>{let s='';for(let r=0;r<3;r++)for(const x of [-22,22]) s+=`<rect x="${x-17}" y="${-286+r*26}" width="34" height="20" rx="8" fill="${c}"/>`;return s;};
 const O={
  A:{sw:128,torso:()=>P('M-130,-404 L130,-404 L118,-330 L66,-205 L-66,-205 L-118,-330 Z','#2E6FD8','#163E8C')+pecs('#3A7CE6','#163E8C')+abs('rgba(0,0,0,.12)')+`<path d="M-120,-396 L-96,-396 L-60,-214 L-72,-214 Z" fill="rgba(255,255,255,.16)"/>`,
     badge:()=>`<circle cx="4" cy="-326" r="44" fill="#0B1220"/><circle cx="0" cy="-330" r="44" fill="#FFC93C"/><text x="0" y="-314" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="44" fill="#E63946">MH</text>`},
  C:{sw:126,torso:()=>P('M-126,-404 L126,-404 L116,-330 L64,-205 L-64,-205 L-116,-330 Z','#14213D','#0A1020')+pecs('#F2C9A0','#B98A62')+`<path d="M-40,-404 L0,-300 L40,-404 Z" fill="#F2C9A0"/>`+P('M-128,-406 L-30,-406 L0,-300 L-10,-290 L-66,-205 L-116,-330 Z','#3A4A2E','#1E2818')+P('M128,-406 L30,-406 L0,-300 L10,-290 L66,-205 L116,-330 Z','#3A4A2E','#1E2818')+`<path d="M-30,-406 L0,-300 L30,-406" stroke="#FFC93C" stroke-width="8" fill="none"/><path d="M-128,-406 L-116,-330 L-66,-205 M128,-406 L116,-330 L66,-205" stroke="#FFC93C" stroke-width="6" fill="none"/>`+abs('rgba(255,255,255,.08)'),
     badge:()=>`<g transform="translate(-70,-352) rotate(-6)"><rect x="-26" y="-20" width="52" height="40" rx="6" fill="#FFC93C" stroke="#7A5A10" stroke-width="4"/><text y="10" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="26" fill="#E63946">MH</text></g>`}};
 window.MHV2=O[outfit||'A'];
 window.mh=eval('('+src+')');
 // face sits lower on the chest (no neck)
 window.mhKyle=function(t,x,y,sc){ WX=0; const m=mouth(t,'mh'); const pulse=1+m*0.04;
  return `<g transform="translate(${x},${y}) scale(${sc})">`+mh(t).replace(/^<g transform="translate\(0,850\)">/,'<g>')+`<g transform="translate(0,${-500+Math.sin(t*3)*2}) scale(${pulse})">`+face(A.kyle,0,0,172,214)+`</g></g>`;};
}
