import json,wave,numpy as np
C=json.load(open('clips.json'))
def env(p):
  w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;sr=w.getframerate()
  hop=sr//24;r=[float(np.sqrt(np.mean(a[i:i+hop]**2))) for i in range(0,len(a),hop)]
  m=np.percentile(r,95) or 1;return [round(min(1,(x/m)*1.3) if x/m>0.12 else 0,2) for x in r],len(a)/sr
ev=[]
def add(k,t0,dur,**kw):
  d=dict(k=k,t0=round(t0,3),t1=round(t0+dur,3));d.update(kw);ev.append(d);return t0+dur
add('title',0,4.2)
T=add('enter',4.2,2.0)+0.3
extra={3:1.4,5:1.2,8:1.0,10:0.6,13:0.8}
for c in C:
  e,d=env(f"clips/L{c['n']}.wav")
  T=add('mh',T,d,n=c['n'],env=e)+0.7+extra.get(c['n'],0)
add('end',T+0.3,8.0)
dur=T+8.3
json.dump(dict(ev=ev,dur=round(dur,2)),open('tl.json','w'))
print('dur',round(dur,1));[print(e['k'],e.get('n',''),e['t0'],e['t1']) for e in ev]
