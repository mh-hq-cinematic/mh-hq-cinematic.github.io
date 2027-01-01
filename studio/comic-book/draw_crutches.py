import math
from playwright.sync_api import sync_playwright
W=lambda d,c,w,e='#1c1420',cap='round':f'<path d="{d}" fill="none" stroke="{e}" stroke-width="{w+7}" stroke-linecap="{cap}" stroke-linejoin="round" transform="translate(3,4)"/><path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="{cap}" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="{w*.22}" stroke-linecap="{cap}" stroke-linejoin="round" transform="translate({-w*.22},-1)"/>'
def spring(y,h,c='#ffc93c',n=5,r=27):
    s=''
    st=h/n
    s+=W(f'M0 {y-8}V{y+h+8}','#5b6275',9)
    for i in range(n):
        a=y+i*st
        s+=f'<path d="M{r} {a}Q0 {a-10} {-r} {a+st*.5}" fill="none" stroke="#a86a00" stroke-width="7" stroke-linecap="round"/>'
    for i in range(n):
        a=y+i*st
        s+=f'<path d="M{-r} {a+st*.5}Q0 {a+st*.5+14} {r} {a+st}" fill="none" stroke="#1c1420" stroke-width="16" stroke-linecap="round"/><path d="M{-r} {a+st*.5}Q0 {a+st*.5+14} {r} {a+st}" fill="none" stroke="{c}" stroke-width="10" stroke-linecap="round"/>'
    s+=W(f'M{-r} {y-8}H{r}','#8b93a8',12)+W(f'M{-r} {y+h+8}H{r}','#8b93a8',12)
    return s
def tip(y): return f'<path d="M-15 {y-30}H15L24 {y}Q0 {y+12} -24 {y}Z" fill="#1c1420" transform="translate(3,4)"/><path d="M-15 {y-30}H15L24 {y}Q0 {y+12} -24 {y}Z" fill="#3a3550" stroke="#1c1420" stroke-width="3"/><path d="M-19 {y-10}H19" stroke="#6c658a" stroke-width="4"/>'
def badge(y): return f'<circle cx="0" cy="{y}" r="23" fill="#1c1420"/><circle cy="{y}" r="20" fill="#ffc93c" stroke="#fff3c4" stroke-width="2"/><text y="{y+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#b3161f">MH</text>'
def tape(y,a,c): return f'<g transform="translate(0,{y}) rotate({a})"><rect x="-24" y="-11" width="48" height="22" rx="3" fill="{c}" stroke="#1c1420" stroke-width="3"/><path d="M-14 -9V9M-3 -9V9M8 -9V9" stroke="#1c1420" stroke-opacity=".22" stroke-width="2"/></g>'
def fore(c,c2,L,sp=True,extra=''):
    s=W(f'M0 190V{L-20}',c,20)+W('M0 195L-26 52',c,20)
    s+=W('M-2 190H70',c2,25)+''.join(f'<path d="M{x} 180V200" stroke="#1c1420" stroke-opacity=".3" stroke-width="3"/>' for x in(20,33,46,59))
    s+=W('M28 20Q-18 -2 -44 24Q-62 50 -34 68Q-6 82 24 66',c2,22)
    if sp:s+=f'{spring(L-170,105)}'
    else:
        s+=W(f'M0 {L-175}V{L-25}','#aeb6c9',14)+''.join(f'<circle cy="{L-165+i*24}" r="3.6" fill="#1c1420"/>' for i in range(5))
    return s+tip(L)+badge(270)+extra
def under(c,c2,L,extra='',sp=True):
    s=''.join(W(f'M{k*40} 30Q{k*46} 210 {k*9} 330',c,17) for k in(-1,1))
    s+=W('M-38 175H38',c2,24)+W(f'M0 322V{L-20}',c,20)
    s+=W('M-46 24Q0 46 46 24',c2,34)
    s+=spring(L-170,105) if sp else W(f'M0 {L-175}V{L-25}','#aeb6c9',14)+''.join(f'<circle cy="{L-165+i*24}" r="3.6" fill="#1c1420"/>' for i in range(5))
    return s+tip(L)+badge(322)+extra
patch=tape(375,-8,'#9ad1c0')+tape(225,7,'#f6a5b5')+'<path d="M0 410l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fff" stroke="#1c1420" stroke-width="2.5"/>'
star='<g transform="translate(-34,96) rotate(-10)"><path d="M0 -17l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc93c" stroke="#1c1420" stroke-width="3"/></g>'
D=[('The Long Hauler','Forearm + spring','Muscle-Hero-Crutch-Long-Hauler',fore('#d8232f','#1f4fb8',600),600,1),
('The Comeback Pair','Underarm + spring','Muscle-Hero-Crutch-Comeback-Pair',under('#2a62d6','#d8232f',640),640,1),
('The Second Wind','Refurbished + proud','Muscle-Hero-Crutch-Second-Wind',fore('#2c9c77','#7a4b2a',600,True,patch),600,1),
('The Tall Order','Forearm, no spring','Muscle-Hero-Crutch-Tall-Order',fore('#7a3fc0','#ff8a1f',700,False),700,1),
('The Sidekick','Youth size, no spring','Muscle-Hero-Crutch-Sidekick',under('#ff8a1f','#18a5c4',640,star,False),640,.7)]
defs='''<defs><filter id="cut" x="-40%" y="-10%" width="190%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="a"/><feFlood flood-color="#fffaf0"/><feComposite in2="a" operator="in" result="w"/><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 .1 0 0 0 0 .05 0 0 0 0 .1 .9 0 0 0 -.38" result="g"/><feComposite in="g" in2="a" operator="in" result="gr"/><feDropShadow in="w" dx="7" dy="10" stdDeviation="5" flood-color="#000" flood-opacity=".42" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="gr"/></feMerge></filter><filter id="p"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3"/><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .1 .35 0 0 0 -.12"/></filter></defs>'''
def pair(g,s=1):return f'<g transform="scale({s})"><g transform="translate(52,-14) rotate(5)" filter="url(#cut)"><g style="filter:brightness(.72)">{g}</g></g><g transform="translate(-42,0) rotate(-3)" filter="url(#cut)">{g}</g></g>'
font='font-family="Comic Relief"'
o=f'<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1230" viewBox="0 0 2000 1230" {font}>{defs}<rect width="2000" height="1230" fill="#f3dfb8"/><rect y="985" width="2000" height="245" fill="#c98f57"/><path d="M0 985H2000" stroke="#8a5a2f" stroke-width="6"/><rect width="2000" height="1230" filter="url(#p)"/><text x="1000" y="105" text-anchor="middle" font-size="76" font-weight="700" fill="#b3161f" stroke="#fffaf0" stroke-width="14" paint-order="stroke">Muscle Hero’s Crutch Corner</text>'
for i,(n,t,f,g,L,s) in enumerate(D):
    x=215+i*393
    o+=f'<ellipse cx="{x+8}" cy="1010" rx="{125*s}" ry="17" fill="#3a200c" opacity=".35"/><g transform="translate({x},{1003-L*s})">{pair(g,s)}</g><g transform="translate({x},1112) rotate({(-1.5,1.2)[i%2]})"><rect x="-178" y="-50" width="356" height="106" rx="10" fill="#1c1420" opacity=".4" transform="translate(5,7)"/><rect x="-178" y="-50" width="356" height="106" rx="10" fill="#fffaf0"/><text y="-3" text-anchor="middle" font-size="36" font-weight="700" fill="#1c1420">{n}</text><text y="36" text-anchor="middle" font-size="26" fill="#5b3a7a">{t}</text></g>'
o+='</svg>'
with sync_playwright() as p:
    b=p.chromium.launch()
    def shot(svg,w,h,f,tr=False):
        q=b.new_page(viewport={'width':w,'height':h});q.set_content(f'<style>body{{margin:0;background:transparent}}svg{{display:block}}</style>{svg}');q.wait_for_timeout(300);q.screenshot(path=f,omit_background=tr);q.close()
    shot(o,2000,1230,'Muscle-Hero-Crutch-Corner.png')
    for n,t,f,g,L,s in D:
        h=L+110
        shot(f'<svg xmlns="http://www.w3.org/2000/svg" width="800" height="{h*2}" viewBox="-190 -50 400 {h}" {font}>{defs}{pair(g)}</svg>',800,h*2,f+'.png',True)
