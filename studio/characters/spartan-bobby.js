// Spartan Bobby: paper-cutout character. origin = feet center, ~720 tall at sc=1
window.spartanBobby=function(t,x,y,sc,o={}){
 const flex=o.flex??1, m=o.m||0, sx=o.flip?-1:1;
 const E=(d,f,e='#1b1b1b',w=0)=>`<path d="${d}" fill="#0d0d12" transform="translate(7,7)" opacity=".55"/><path d="${d}" fill="${f}" stroke="${e}" stroke-width="${w}"/>`;
 const skin='#E9B48C', skinD='#C98E66', beard='#B5562A', beardD='#8A3D1C';
 let s=`<g transform="translate(${x},${y}) scale(${sx*sc},${sc})">`;
 s+=`<ellipse cx="0" cy="6" rx="150" ry="22" fill="rgba(0,0,0,.18)"/>`;
 // legs + shoes
 s+=E('M-70,-300 L-20,-300 L-24,-30 L-72,-30 Z',skin)+E('M20,-300 L70,-300 L72,-30 L24,-30 Z',skin);
 s+=E('M-86,-36 L-14,-36 L-10,0 L-96,0 Z','#E63946')+E('M14,-36 L86,-36 L96,0 L10,0 Z','#E63946');
 s+=`<path d="M-92,-6 L-12,-6 M12,-6 L92,-6" stroke="#fff" stroke-width="8"/>`;
 // shorts
 s+=E('M-96,-420 L96,-420 L104,-270 L8,-270 L0,-300 L-8,-270 L-104,-270 Z','#22232B');
 // torso (sleeveless black tank, V taper)
 s+=E('M-150,-640 Q0,-670 150,-640 L110,-410 Q0,-395 -110,-410 Z','#16171D');
 // pecs hint
 s+=`<path d="M-90,-585 Q-45,-555 0,-585 Q45,-555 90,-585" stroke="#2c2e38" stroke-width="7" fill="none"/>`;
 // heart badge
 s+=`<g transform="translate(0,-520)"><circle r="58" fill="#fff" stroke="#E63946" stroke-width="8"/><circle r="44" fill="#16171D"/><path d="M0,22 C-40,-6 -30,-36 0,-18 C30,-36 40,-6 0,22 Z" fill="#E63946"/><text y="44" text-anchor="middle" font-family="Impact,Anton,sans-serif" font-size="16" fill="#fff" letter-spacing="2">HOPE</text></g>`;
 // arms: shoulders out, double biceps
 const arm=(d)=>{const f=flex;
  const sx0=d*135, sy0=-630;
  const ex=d*(270*f+175*(1-f)), ey=-650*f+(-470)*(1-f);
  const hx=d*(255*f+185*(1-f)), hy=-835*f+(-330)*(1-f);
  const pk=0.8+0.45*f;
  let a=`<path d="M${sx0},${sy0-30} L${ex},${ey-26} L${ex},${ey+26} L${sx0},${sy0+30} Z" fill="${skin}" stroke="${skinD}" stroke-width="5"/>`;
  const mx=(sx0+ex)/2, my=(sy0+ey)/2-14*f;
  a+=`<ellipse cx="${mx}" cy="${my}" rx="${62*pk}" ry="${40*pk}" fill="${skin}" stroke="${skinD}" stroke-width="5" transform="rotate(${Math.atan2(ey-sy0,ex-sx0)*180/Math.PI} ${mx} ${my})"/>`;
  a+=`<path d="M${ex-24},${ey} L${hx-22},${hy} L${hx+22},${hy} L${ex+24},${ey} Z" fill="${skin}" stroke="${skinD}" stroke-width="5"/>`;
  a+=`<circle cx="${ex}" cy="${ey}" r="26" fill="${skin}"/>`;
  if(d>0){const tx=(ex+hx)/2,ty=(ey+hy)/2; a+=`<path d="M${tx-10},${ty-30} q14,20 0,40 q-14,20 0,40" stroke="#3B4A6B" stroke-width="5" fill="none"/><circle cx="${tx+6}" cy="${ty-50}" r="8" fill="none" stroke="#3B4A6B" stroke-width="4"/>`;}
  const fy=hy+(f>0.5?-20:20);
  a+=`<rect x="${hx-26}" y="${f>0.5?hy+4:hy-30}" width="52" height="16" rx="6" fill="${d>0?'#555':'#E8C547'}"/>`;
  a+=`<circle cx="${hx}" cy="${fy}" r="32" fill="${skin}" stroke="${skinD}" stroke-width="5"/><path d="M${hx-18},${fy-8} h36 M${hx-18},${fy+6} h36" stroke="${skinD}" stroke-width="4"/>`;
  return a;};
 s+=arm(-1)+arm(1);
 // neck + head
 s+=`<rect x="-34" y="-700" width="68" height="70" rx="14" fill="${skinD}"/>`;
 s+=`<ellipse cx="8" cy="-772" rx="88" ry="98" fill="rgba(0,0,0,.35)"/><ellipse cx="0" cy="-780" rx="86" ry="96" fill="${skin}"/>`;
 // hair top + headband "9509"
 s+=`<path d="M-84,-800 C-86,-880 86,-880 84,-800 C60,-840 -60,-840 -84,-800 Z" fill="${beard}"/>`;
 s+=`<path d="M-90,-834 Q0,-856 90,-834 L90,-800 Q0,-820 -90,-800 Z" fill="#111"/><text x="0" y="-812" text-anchor="middle" font-family="Impact,Anton,sans-serif" font-size="26" fill="#fff" letter-spacing="3">9509</text>`;
 // beard
 s+=`<path d="M-84,-770 C-90,-690 -40,-660 0,-658 C40,-660 90,-690 84,-770 C70,-730 40,-722 0,-724 C-40,-722 -70,-730 -84,-770 Z" fill="${beard}" stroke="${beardD}" stroke-width="5"/>`;
 // mouth
 s+=m>0.06?`<ellipse cx="0" cy="-722" rx="20" ry="${5+m*14}" fill="#5A1420"/>`:`<path d="M-22,-724 Q0,-712 22,-724" stroke="#5A1420" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 s+=`<path d="M-30,-738 Q0,-748 30,-738" stroke="${beardD}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 // wraparound shades
 s+=`<defs><linearGradient id="bshade" x1="0" x2="1"><stop offset="0" stop-color="#FF4D2E"/><stop offset=".5" stop-color="#FFB703"/><stop offset="1" stop-color="#FF4D2E"/></linearGradient></defs>`;
 s+=`<path d="M-92,-800 Q0,-818 92,-800 L86,-770 Q50,-752 6,-772 L-6,-772 Q-50,-752 -86,-770 Z" fill="url(#bshade)" stroke="#111" stroke-width="6"/><path d="M-60,-796 L-30,-790" stroke="#fff" stroke-width="5" opacity=".7"/>`;
 s+=`</g>`; return s;};
