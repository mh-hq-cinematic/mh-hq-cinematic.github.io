import json,subprocess,numpy as np,wave
W=json.load(open('words.json'))
txt="""Hey kids, I'm Muscle Hero. Biggest muscles in the room.|Okay, story time. A long time ago, I bumped my head really hard.|My brain is the boss of my whole body. And the boss got hurt.|Yep, after that, I got tired. Like fall-asleep-in-the-middle-of-a-sentence tired.|Sometimes my words came out wrong. I'd say "pass the shoe" when I meant "pass the juice."|That's Dot. Dot's my recovery coach. Dot has never been in a hurry. Ever.|Dot taught me brain breaks. When my head feels too full, I stop. I breathe. I rest.|Let's try one together. Breathe in… two, three. And out… two, three.|Here's a big rule. If you bump your head, tell a grown-up right away, even if you feel fine.|And wear your helmet. Mine matches my cape. Yours can have stickers.|Healing takes time. Slow is still moving forward.|You're stronger than you think. Do it the Muscle Hero way!""".split('|')
L=[(1.29,8.24),(10.71,19.90),(22.32,30.38),(32.42,43.78),(45.64,56.50),(58.40,69.64),(71.79,84.62),(86.66,98.08),(100.15,111.82),(116.94,125.76),(127.32,133.78),(135.77,140.94)]
def env(path):
  w=wave.open(path);n=w.getnframes();a=np.frombuffer(w.readframes(n),np.int16).astype(float)/32768;sr=w.getframerate()
  hop=sr//24;r=[float(np.sqrt(np.mean(a[i:i+hop]**2))) for i in range(0,len(a),hop)]
  m=max(r) or 1;return [round(min(1,(x/m)*1.6) if x/m>0.08 else 0,2) for x in r],len(a)/sr
def mapper(s,e):
  ws=[w for w in W if w['start']>=s-0.05 and w['end']<=e+0.05]
  spans=[];a=ws[0]['start']-0.2;b=ws[0]['end']
  for w in ws[1:]:
    if w['start']-b>1.2: spans.append((a,b+0.6)); a=w['start']-0.6
    b=w['end']
  spans.append((a,b+0.35))
  def f(t):
    acc=0
    for x,y in spans:
      if t<=y: return acc+max(0,t-x)
      acc+=y-x
    return acc
  return ws,f
ev=[];T=0
def add(k,t0,dur,**kw):
  d=dict(k=k,t0=round(t0,3),t1=round(t0+dur,3));d.update(kw);ev.append(d);return t0+dur
# order
fx1,fd1=env('voices/fx1.wav');fx2,fd2=env('voices/fx2.wav')
mg=[env(f'voices/mg{i}.wav') for i in (1,2,3)]
def mhline(n,t0):
  e,d=env(f'clips/L{n}.wav')
  ws,f=mapper(*L[n-1])
  # captions: split text by sentence, assign to words in order
  import re
  OV={6:[(0,"That's Dot."),(4,"My recovery coach."),(7,"Dot has never been in a hurry."),(14,"Ever.")],8:[(0,"Let's try…"),(3,"Breathe in…"),(5,"two, three."),(7,"And out…"),(9,"two, three.")]}
  if n in OV:
    caps=[dict(t0=round(t0+f(ws[i]['start'])-0.15,3),t1=None,text=x) for i,x in OV[n]]
    for i,c in enumerate(caps): c['t1']=round(caps[i+1]['t0'] if i+1<len(caps) else t0+d,3)
    wt=[round(t0+f(w['start']),3) for w in ws]
    return add('mh',t0,d,n=n,env=e,caps=caps,wt=wt)
  sents=re.findall(r'[^.!?…]+[.!?…]+"?',txt[n-1])
  words=[w for w in txt[n-1].replace('-',' - ').split() if w!='-']
  caps=[];wi=0
  for s_ in sents:
    cnt=len([w for w in s_.replace('-',' - ').split() if w!='-'])
    seg=ws[wi:wi+cnt] or ws[-1:]
    caps.append(dict(t0=round(t0+f(seg[0]['start'])-0.15,3),t1=None,text=s_.strip()))
    wi+=cnt
  for i,c in enumerate(caps): c['t1']=round(caps[i+1]['t0'] if i+1<len(caps) else t0+d,3)
  wt=[round(t0+f(w['start']),3) for w in ws]
  return add('mh',t0,d,n=n,env=e,caps=caps,wt=wt)
add('title',0,4.4); add('foxy',0.5,fd1,env=fx1,text='Paper Hero Club presents… Brain Breaks!',a='fx1')
add('enter',4.4,2.2)
T=mhline(1,6.7)
T=add('mice',T+0.3,2.8,text=['TRANSLATION:','SECOND BIGGEST.'])
add('bull',T-2.6,3.4)
T=add('mg',T+0.3,mg[0][1],env=mg[0][0],text='Muscle Hero, the kids want to know about your crutches!',a='mg1')
T=mhline(2,T+0.5);T=mhline(3,T+0.45)
T=add('theo',T+0.3,2.2,text='Did it hurt?')
T=mhline(4,T+0.2);T=mhline(5,T+0.4)
T=add('mice',T+0.25,2.6,text=['TRANSLATION:','JUICE.'],giggle=1)
add('dotin',T-1.5,3.5)
T=add('dot',T+0.3,3.6,text='Brains… heal… slow.')
T=mhline(6,T+0.3);T=mhline(7,T+0.4);T=mhline(8,T+0.45)
T=add('mg',T+0.3,mg[1][1],env=mg[1][0],text='Ooh. I feel calmer already!',a='mg2',hearts=1)
T=mhline(9,T+0.4)
T=add('mg',T+0.3,mg[2][1],env=mg[2][0],text='And a doctor can check on you.',a='mg3')
T=mhline(10,T+0.4);T=mhline(11,T+0.4)
T=add('score',T+0.2,4.2)
T=mhline(12,T+0.2)
T=add('end',T+0.5,7.5)
add('foxy',T-6.8,fd2,env=fx2,text='Do it the Muscle Hero way!',a='fx2')
json.dump(dict(ev=ev,dur=round(T,2)),open('tl.json','w'))
print('total',round(T,2))
for e in ev: print(e['k'],e.get('n',''),e['t0'],e['t1'],[ (c['t0'],c['text']) for c in e.get('caps',[])] if e['k']=='mh' else e.get('text',''))
