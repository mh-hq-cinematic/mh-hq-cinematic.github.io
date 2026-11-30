const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const lerp=(a,b,f)=>a+(b-a)*f;
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
function P(d,fill,edge,dx=7,dy=7){return (edge?`<path d="${d}" fill="${edge}" transform="translate(${dx},${dy})"/>`:'')+`<path d="${d}" fill="${fill}"/>`;}
function limb(a,b,w,col,edge){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)*180/Math.PI;
 const r=`<rect x="${-w/2}" y="${-w/2}" width="${L+w}" height="${w}" rx="${w*0.35}"`;
 return `<g transform="translate(${a[0]},${a[1]}) rotate(${ang})">${r} fill="${edge}" transform="translate(6,6)"/>${r} fill="${col}"/><rect x="${-w/2+6}" y="${-w/2+5}" width="${Math.max(0,L+w-12)}" height="${w*0.2}" rx="3" fill="rgba(255,255,255,.25)"/></g>`;}
const EV=TL.ev;
function cur(t){let r=null;for(const e of EV){if(['mh','mg','theo','dot','foxy'].includes(e.k)&&t>=e.t0&&t<e.t1)r=e;}return r;}
function ev(k,i=0){return EV.filter(e=>e.k==k)[i];}
function mhE(n){return EV.find(e=>e.k=='mh'&&e.n==n);}
function mouth(t,k){for(const e of EV){if(e.k==k&&t>=e.t0&&t<e.t1&&e.env){return e.env[Math.floor((t-e.t0)*24)]||0;}}return 0;}
function inE(t,e,pre=0,post=0){return e&&t>=e.t0-pre&&t<e.t1+post;}
function shadow(x,y,rx){return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*0.16}" fill="rgba(60,30,10,.28)"/>`;}
function star(x,y,r,c){let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;p+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1);}return `<path d="${p}Z" fill="${c}"/>`;}
function heart(x,y,s,c,o=1){return `<path transform="translate(${x},${y}) scale(${s})" d="M0,-6 c-4,-8 -15,-6 -12,3 c2,5 12,12 12,12 c0,0 10,-7 12,-12 c3,-9 -8,-11 -12,-3 z" fill="${c}" opacity="${o}"/>`;}
function bullHead(t,e){
 const tap=(t>e.t0+1.4&&t<e.t0+1.7)?-18:0;
 let s=`<path d="M-120,150 L120,150 L100,40 L-100,40 Z" fill="#2A9D8F"/>`;
 s+=`<path d="M-70,-60 C-130,-70 -150,-120 -130,-150 C-115,-110 -90,-95 -55,-90 Z" fill="#FFF3E0" stroke="#3D1F14" stroke-width="5"/><path d="M70,-60 C130,-70 150,-120 130,-150 C115,-110 90,-95 55,-90 Z" fill="#FFF3E0" stroke="#3D1F14" stroke-width="5"/>`;
 s+=`<ellipse cx="6" cy="-10" rx="88" ry="82" fill="#4E2E1C"/><ellipse cx="0" cy="-16" rx="86" ry="80" fill="#8B5A3C"/><ellipse cx="0" cy="30" rx="54" ry="34" fill="#E8B394"/><circle cx="-16" cy="30" r="6" fill="#3D1F14"/><circle cx="16" cy="30" r="6" fill="#3D1F14"/>`;
 s+=`<circle cx="-30" cy="-30" r="9" fill="#14213D"/><circle cx="30" cy="-30" r="9" fill="#14213D"/><path d="M-50,-52 L-16,-44 M16,-44 L50,-52" stroke="#2B1A10" stroke-width="7" stroke-linecap="round"/>`;
 s+=`<g transform="translate(120,${110+tap})"><rect x="-26" y="-50" width="52" height="70" rx="12" fill="#8B5A3C" stroke="#4E2E1C" stroke-width="5"/><rect x="-28" y="10" width="56" height="26" rx="8" fill="#2B1A10"/></g>`;
 return s;
}
function mh(t){
 const ws=walkState(t),x=ws.x,walking=ws.walking;
 const m=mouth(t,'mh'); const ce=cur(t); const talking=ce&&ce.k=='mh';
 const ph=ws.ph;
 const bob=walking?Math.abs(Math.sin(ph))*-10:(talking?Math.sin(t*7)*3*Math.min(1,m*2):Math.sin(t*1.6)*2);
 const wave=waveAt(t);
 const sleepy=0;
 const helmet=false;
 const ga=talking&&!wave?Math.sin(t*3.7)*14*Math.min(1,m*2+0.2):0;
 let s=`<g transform="translate(${x},${850})">`+shadow(0,6,170);
 const tipL=walking?Math.sin(ph)*34:0, tipR=walking?-Math.sin(ph)*34:0;
 const fL=walking?Math.max(0,-Math.sin(ph))*14:0, fR=walking?Math.max(0,Math.sin(ph))*14:0;
 s+=`<g transform="translate(0,${bob})">`;
 // cape
 const fl=Math.sin(t*3)*8+(walking?10:0);
 s+=P(`M-74,-392 C-120,-300 -140,-200 ${-150-fl},-110 L${150+fl*0.6},-110 C140,-200 120,-300 74,-392 Z`,'#E63946','#A4161A');
 // far crutch (left side)
 s+=crutch(-110,-300,-150+tipL,-bob, '#7F8899');
 // legs
 s+=limb([-24,-215],[-30+tipR*0.3,-110-fL],50,'#353A52','#1B1E2E')+limb([-30+tipR*0.3,-110-fL],[-32+tipR*0.5,-14-fL],44,'#353A52','#1B1E2E');
 s+=limb([24,-215],[30+tipL*0.3,-110-fR],50,'#454B68','#1B1E2E')+limb([30+tipL*0.3,-110-fR],[32+tipL*0.5,-14-fR],44,'#454B68','#1B1E2E');
 s+=`<rect x="${-70+tipR*0.5}" y="${-24-fL}" width="72" height="28" rx="10" fill="#111"/><rect x="${-4+tipL*0.5}" y="${-24-fR}" width="72" height="28" rx="10" fill="#151515"/><rect x="${-62+tipR*0.5}" y="${-4-fL}" width="60" height="6" fill="#fff"/><rect x="${4+tipL*0.5}" y="${-4-fR}" width="60" height="6" fill="#fff"/>`;
 // torso
 s+=P('M-82,-400 L82,-400 L68,-205 L-68,-205 Z','#2E6FD8','#163E8C')+`<path d="M-70,-392 L-48,-392 L-44,-214 L-58,-214 Z" fill="rgba(255,255,255,.18)"/>`;
 s+=`<rect x="-70" y="-222" width="140" height="22" fill="#1B1E2E"/>`;
 s+=`<circle cx="3" cy="-317" r="34" fill="#0B1220"/><circle cx="0" cy="-320" r="34" fill="#FFC93C"/><text x="0" y="-307" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="34" fill="#E63946">MH</text>`;
 // far arm
 s+=limb([-84,-384],[-112,-298],40,'#D9AE86','#A87A55')+limb([-112,-298],[-122,-222],36,'#D9AE86','#A87A55');
 s+=heart(-96,-345,1.1,'#E63946');
 // near arm + crutch (gestures / wave)
 const el=[112,-298];
 const pt=pointAt(t); let rot=wave?-120*wave+Math.sin(t*12)*12*wave:(pt>0.01?-78*pt+Math.sin(t*2.3)*3*pt:-ga);
 s+=limb([84,-384],el,40,'#F2C9A0','#B98A62');
 s+=`<g transform="rotate(${rot} ${el[0]} ${el[1]})">`+limb(el,[122,-222],36,'#F2C9A0','#B98A62')+crutch(118,-300,150+tipR,-bob-(rot?0:0),'#9AA5B8',rot!=0)+`</g>`;
 // head
 const hy=-480;
 s+=`<g transform="translate(0,${hy}) rotate(${talking?Math.sin(t*3.1)*2:0})">`;
 s+=`<rect x="-74" y="-80" width="148" height="152" rx="40" fill="#B98A62" transform="translate(8,8)"/><rect x="-74" y="-80" width="148" height="152" rx="40" fill="#F2C9A0"/>`;
 s+=`<path d="M-74,-40 Q-72,-102 0,-104 Q72,-102 74,-40 Z" fill="#5A3A22"/>`;
 if(helmet){const hp=ease((t-l10.t0-0.6)/0.4);
  s+=`<g transform="translate(0,${-60*(1-hp)})" opacity="${hp}"><path d="M-88,-24 Q-86,-128 0,-130 Q86,-128 88,-24 Z" fill="#A4161A" transform="translate(6,6)"/><path d="M-88,-24 Q-86,-128 0,-130 Q86,-128 88,-24 Z" fill="#E63946"/><rect x="-92" y="-32" width="184" height="14" rx="7" fill="#C1121F"/>${star(-44,-74,14,'#FFC93C')}${star(44,-80,12,'#FFC93C')}<circle cx="0" cy="-92" r="20" fill="#FFC93C"/><text x="0" y="-84" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="20" fill="#E63946">MH</text><path d="M-80,-24 L-66,40 M80,-24 L66,40" stroke="#333" stroke-width="5"/></g>`;
 } else s+=`<path d="M-76,-44 Q0,-74 76,-44 L76,-20 Q0,-50 -76,-20 Z" fill="#E63946"/><path d="M72,-38 L${124+Math.sin(t*4)*6},-58 L114,-26 Z" fill="#E63946"/><path d="M72,-28 L${126+Math.sin(t*4+1)*6},-8 L100,0 Z" fill="#C1121F"/>`;
 if(sleepy) s+=`<path d="M-36,2 h20 M16,2 h20" stroke="#14213D" stroke-width="6" stroke-linecap="round"/>`;
 else s+=`<circle cx="-26" cy="2" r="8" fill="#14213D"/><circle cx="26" cy="2" r="8" fill="#14213D"/><circle cx="-23" cy="-1" r="2.5" fill="#fff"/><circle cx="29" cy="-1" r="2.5" fill="#fff"/>`;
 s+=`<path d="M-40,-22 L-14,-20 M14,-20 L40,-22" stroke="#3a2412" stroke-width="6" stroke-linecap="round"/>`;
 s+= m>0.05?`<ellipse cx="0" cy="38" rx="${16+m*6}" ry="${3+m*15}" fill="#5B1A1A"/>`:`<path d="M-18,34 Q0,48 18,34" stroke="#5B1A1A" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 s+=`<circle cx="-46" cy="26" r="10" fill="#F4A3A3" opacity=".5"/><circle cx="46" cy="26" r="10" fill="#F4A3A3" opacity=".5"/>`;
 s+=`</g></g>`;
 if(sleepy){for(let i=0;i<3;i++){const p=((t*0.6)+i/3)%1; s+=`<text x="${70+p*60}" y="${-560-p*140}" font-family="Impact,Arial Black,sans-serif" font-size="${34+i*10}" fill="#3E6FB0" opacity="${1-p}">Z</text>`;}}
 s+=`</g>`;
 return s;
}
function crutch(cx,cy,tx,ty,col,lift){
 // cuff at (cx,cy) on forearm, grip near hand, tip at (tx, 0 + ty)
 const tipY=lift?-10:ty+(-0);
 const dx=tx-cx, dy=(lift?120:(-0-cy+ty));
 const tX=lift?cx+30:tx, tY=lift?cy+300:ty;
 return `<g stroke-linecap="round"><line x1="${cx}" y1="${cy}" x2="${tX}" y2="${tY}" stroke="#2B2D42" stroke-width="16"/><line x1="${cx}" y1="${cy}" x2="${tX}" y2="${tY}" stroke="${col}" stroke-width="9"/></g><path d="M${cx-22},${cy-8} a22,22 0 0,1 44,0" stroke="#2B2D42" stroke-width="9" fill="none"/><rect x="${cx+(tX-cx)*0.27-16}" y="${cy+(tY-cy)*0.27-6}" width="34" height="14" rx="6" fill="#2B2D42"/><rect x="${tX-9}" y="${tY-14}" width="18" height="16" rx="5" fill="#222"/>`;
}
function mouse(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="30" rx="60" ry="70" fill="#A7A9B4"/><circle cx="-46" cy="-30" r="30" fill="#A7A9B4"/><circle cx="46" cy="-30" r="30" fill="#A7A9B4"/><circle cx="-46" cy="-30" r="16" fill="#F4B6C2"/><circle cx="46" cy="-30" r="16" fill="#F4B6C2"/><ellipse cx="0" cy="0" rx="46" ry="42" fill="#BFC1CA"/><circle cx="-16" cy="-6" r="6" fill="#111"/><circle cx="16" cy="-6" r="6" fill="#111"/><circle cx="0" cy="12" r="7" fill="#F48FA6"/></g>`;}
function foxy(x,y,sc,m=0){return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-80,-60 L-50,-150 L-10,-80 Z" fill="#E07A2E"/><path d="M80,-60 L50,-150 L10,-80 Z" fill="#E07A2E"/><path d="M-62,-80 L-50,-130 L-28,-88 Z" fill="#3B2314"/><path d="M62,-80 L50,-130 L28,-88 Z" fill="#3B2314"/><ellipse cx="6" cy="6" rx="100" ry="86" fill="#8A3F10"/><ellipse rx="100" ry="86" fill="#E07A2E"/><path d="M-100,0 C-60,40 -20,70 0,80 C20,70 60,40 100,0 C80,70 40,90 0,92 C-40,90 -80,70 -100,0 Z" fill="#FFF3E6"/><circle cx="-36" cy="-14" r="10" fill="#1d1d2b"/><circle cx="36" cy="-14" r="10" fill="#1d1d2b"/><ellipse cx="0" cy="30" rx="14" ry="10" fill="#1d1d2b"/>${m>0.05?`<ellipse cx="0" cy="56" rx="16" ry="${3+m*12}" fill="#7A1F2B"/>`:''}<path d="M-130,120 L130,120 L100,60 L-100,60 Z" fill="#3E6FB0"/></g>`;}
function mhEndHead(){return `<rect x="-74" y="-80" width="148" height="152" rx="40" fill="#B98A62" transform="translate(8,8)"/><rect x="-74" y="-80" width="148" height="152" rx="40" fill="#F2C9A0"/><path d="M-88,-24 Q-86,-128 0,-130 Q86,-128 88,-24 Z" fill="#E63946"/>${star(-44,-74,14,'#FFC93C')}${star(44,-80,12,'#FFC93C')}<circle cx="-26" cy="2" r="8" fill="#14213D"/><circle cx="26" cy="2" r="8" fill="#14213D"/><path d="M-22,30 Q0,52 22,30" stroke="#5B1A1A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-160,120 L160,120 L130,300 L-130,300 Z" fill="#2E6FD8"/><circle cx="0" cy="190" r="40" fill="#FFC93C"/><text x="0" y="204" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="40" fill="#E63946">MH</text>`;}