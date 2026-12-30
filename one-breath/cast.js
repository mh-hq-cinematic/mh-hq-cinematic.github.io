/* Paper Bull and paper Marigold, drawn fresh so they can blink and talk. Each is drawn twice: once as a thick cream edge, once in color. */
const CAST=(()=>{
const edge=s=>s.replace(/class="[^"]*"/g,'').replace(/fill="[^"]*"/g,'fill="#fff4da"').replace(/stroke="[^"]*"/g,'').replace(/stroke-width="[^"]*"/g,'').replace(/<(path|ellipse|circle|rect)/g,'<$1 stroke="#fff4da" stroke-width="16" stroke-linejoin="round"');
const both=(vb,body,head,face)=>`<svg viewBox="${vb}" aria-hidden="true"><g class="ed">${edge(body)}</g><g class="hd"><g class="ed">${edge(head)}</g></g><g>${body}</g><g class="hd">${head}${face}</g></svg>`;
/* ---- Bull: teal scrubs, red gloves, big belly ---- */
const bullBody=`<path d="M98 392 L88 516 L146 516 L152 404 Z" fill="#1c7d7a"/><path d="M202 392 L212 516 L154 516 L148 404 Z" fill="#23918c"/>
<path d="M84 512 q32 -12 64 4 l0 22 l-70 0 z" fill="#3b2417"/><path d="M216 512 q-32 -12 -64 4 l0 22 l70 0 z" fill="#3b2417"/>
<path d="M66 226 C22 250 14 318 30 366 L70 356 C66 318 74 288 92 268 Z" fill="#23918c"/><path d="M234 226 C278 250 286 318 270 366 L230 356 C234 318 226 288 208 268 Z" fill="#1c7d7a"/>
<path d="M66 224 C100 196 200 196 234 224 C262 296 256 372 228 414 C186 438 114 438 72 414 C44 372 38 296 66 224 Z" fill="#c43a2e"/>
<path d="M66 224 C80 212 96 206 112 203 C96 270 96 350 110 428 C96 426 82 420 72 414 C44 372 38 296 66 224 Z" fill="#23918c"/><path d="M234 224 C220 212 204 206 188 203 C204 270 204 350 190 428 C204 426 218 420 228 414 C256 372 262 296 234 224 Z" fill="#1c7d7a"/>
<ellipse cx="50" cy="388" rx="36" ry="39" fill="#d7332a"/><ellipse cx="250" cy="388" rx="36" ry="39" fill="#d7332a"/><rect x="26" y="344" width="48" height="16" rx="5" fill="#f2e4c4"/><rect x="226" y="344" width="48" height="16" rx="5" fill="#f2e4c4"/>
<ellipse cx="72" cy="374" rx="13" ry="17" fill="#e85a4c"/><ellipse cx="228" cy="374" rx="13" ry="17" fill="#e85a4c"/>
<rect x="208" y="262" width="24" height="24" rx="5" fill="#fff4da"/><path d="M217 266h6v5h5v6h-5v5h-6v-5h-5v-6h5z" fill="#d7332a"/>`;
const bullHead=`<path d="M92 74 C52 78 32 52 38 16 C50 38 72 46 108 44 Z" fill="#f0dfb6"/><path d="M208 74 C248 78 268 52 262 16 C250 38 228 46 192 44 Z" fill="#f0dfb6"/>
<path d="M88 96 C56 82 34 92 28 108 C48 122 70 122 90 116 Z" fill="#6b4226"/><path d="M212 96 C244 82 266 92 272 108 C252 122 230 122 210 116 Z" fill="#6b4226"/>
<path d="M150 34 C204 34 222 78 216 126 C212 182 190 220 150 222 C110 220 88 182 84 126 C78 78 96 34 150 34 Z" fill="#7a4c2c"/><path d="M118 42 C130 20 144 32 150 18 C156 32 172 20 182 42 C172 62 128 62 118 42 Z" fill="#4c2d19"/>
<ellipse cx="150" cy="172" rx="58" ry="43" fill="#e0b58c"/>`;
const bullFace=`<ellipse cx="132" cy="158" rx="7" ry="5" fill="#5a3420"/><ellipse cx="168" cy="158" rx="7" ry="5" fill="#5a3420"/>
<g class="ey"><ellipse cx="124" cy="108" rx="14" ry="16" fill="#fff"/><ellipse cx="176" cy="108" rx="14" ry="16" fill="#fff"/><circle cx="123" cy="110" r="7.5" fill="#2a1a10"/><circle cx="173" cy="110" r="7.5" fill="#2a1a10"/><circle cx="120" cy="107" r="2.4" fill="#fff"/><circle cx="170" cy="107" r="2.4" fill="#fff"/></g>
<path d="M106 86 q18 -9 34 2 M194 86 q-18 -9 -34 2" fill="none" stroke="#3b2214" stroke-width="8" stroke-linecap="round"/>
<path class="sm" d="M124 186 q26 18 52 0" fill="none" stroke="#5a3420" stroke-width="6" stroke-linecap="round"/><ellipse class="mo" cx="150" cy="191" rx="19" ry="12" fill="#5c1d1a"/>`;
/* ---- Marigold: marigold crown, orange dress, watering can ---- */
const bloom=(x,y,r,a)=>{let s='';for(let i=0;i<8;i++){const t=i*Math.PI/4;s+=`<circle cx="${(x+Math.cos(t)*r*.62).toFixed(1)}" cy="${(y+Math.sin(t)*r*.62).toFixed(1)}" r="${(r*.44).toFixed(1)}" fill="${a?'#f7941d':'#ffb52e'}"/>`}return s+`<circle cx="${x}" cy="${y}" r="${(r*.5).toFixed(1)}" fill="${a?'#ffcb45':'#ec6a1a'}"/>`};
const mariBody=`<path d="M112 440 L108 512 L138 512 L140 440 Z" fill="#eab188"/><path d="M188 440 L192 512 L162 512 L160 440 Z" fill="#eab188"/><path d="M138 506 l0 30 l-48 0 q0 -26 20 -30 z" fill="#6b3b1f"/><path d="M162 506 l0 30 l48 0 q0 -26 -20 -30 z" fill="#6b3b1f"/>
<path d="M104 246 C78 268 62 306 56 350 L78 358 C88 322 102 300 120 286 Z" fill="#f0bb93"/><path d="M196 246 C232 262 254 250 262 206 L240 198 C232 226 216 232 190 230 Z" fill="#f0bb93"/><ellipse cx="253" cy="192" rx="16" ry="18" fill="#f0bb93"/>
<path d="M106 236 C130 224 170 224 194 236 C196 268 192 296 186 312 C212 356 232 404 244 452 C190 474 110 474 56 452 C68 404 88 356 114 312 C108 296 104 268 106 236 Z" fill="#f7941d"/><path d="M114 312 C138 320 162 320 186 312 L189 324 C162 333 138 333 111 324 Z" fill="#c8551b"/>
<path d="M132 330 L112 464 M168 330 L188 464 M150 332 L150 468" stroke="#dd7a12" stroke-width="4" fill="none"/>
<path d="M36 356 h52 l-5 62 h-42 z" fill="#4c7a4a"/><path d="M38 380 L2 362 L8 352 L40 366 Z" fill="#3f683e"/><path d="M40 356 q22 -34 44 0" fill="none" stroke="#3f683e" stroke-width="8"/>`+bloom(62,388,13,1);
const mariHair=`<path d="M150 40 C88 36 66 84 72 134 C76 178 48 200 62 248 C72 284 108 278 114 246 L186 246 C192 278 228 284 238 248 C252 200 224 178 228 134 C234 84 212 36 150 40 Z" fill="#f2c14e"/>`;
const mariHead=mariHair+`<rect x="136" y="204" width="28" height="34" fill="#e2a47c"/><path d="M150 62 C196 62 210 100 206 142 C202 186 178 216 150 216 C122 216 98 186 94 142 C90 100 104 62 150 62 Z" fill="#f6c7a1"/><path d="M92 132 C90 88 112 62 152 66 C128 82 112 104 104 134 Z" fill="#f7d06a"/><path d="M208 132 C210 88 190 62 150 66 C176 82 190 104 197 134 Z" fill="#f7d06a"/>`+bloom(84,78,21,0)+bloom(112,54,22,1)+bloom(150,44,24,0)+bloom(188,54,22,1)+bloom(216,78,21,0);
const mariFace=`<ellipse cx="112" cy="166" rx="12" ry="8" fill="#f0a184"/><ellipse cx="188" cy="166" rx="12" ry="8" fill="#f0a184"/>
<g class="ey"><ellipse cx="127" cy="138" rx="14" ry="17" fill="#fff"/><ellipse cx="173" cy="138" rx="14" ry="17" fill="#fff"/><circle cx="125" cy="140" r="8" fill="#3d86b8"/><circle cx="170" cy="140" r="8" fill="#3d86b8"/><circle cx="125" cy="140" r="4" fill="#16202a"/><circle cx="170" cy="140" r="4" fill="#16202a"/><circle cx="122" cy="136" r="2.4" fill="#fff"/><circle cx="167" cy="136" r="2.4" fill="#fff"/></g>
<path d="M112 114 q14 -8 27 -1 M188 114 q-14 -8 -27 -1" fill="none" stroke="#a9762a" stroke-width="5" stroke-linecap="round"/><path d="M146 160 q5 5 9 0" fill="none" stroke="#cf8f6c" stroke-width="4" stroke-linecap="round"/>
<path class="sm" d="M130 180 q20 15 40 0" fill="none" stroke="#a8483c" stroke-width="5" stroke-linecap="round"/><ellipse class="mo" cx="150" cy="184" rx="14" ry="10" fill="#8c2f2c"/>`;
return{bull:both('-10 -4 320 552',bullBody,bullHead,bullFace),mari:both('-14 6 300 542',mariBody,mariHead,mariFace)}})();
