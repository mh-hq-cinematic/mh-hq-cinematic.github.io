import json,sys,numpy as np,wave
FACE=sys.argv[1] if len(sys.argv)>1 else 'camera'  # 'camera' = his video, 'talk' = photo with moving mouth
TL=json.load(open('tl.json'));w=wave.open('a.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
E=np.zeros(int(TL['D']*24)+2)
for s in TL['seg']:
    for i in range(int(s['t']*24),int((s['t']+s['e']-s['s'])*24)):
        a=int((s['s']+i/24-s['t'])*16000)
        if a>=0:E[i]=np.sqrt((x[a:a+700]**2).mean()) if a+700<len(x) else 0
E=np.clip((E-.015)/(np.percentile(E,96)-.015),0,1);E=np.convolve(E,[.25,.5,.25],'same')
open('scene.html','w').write(open('sc.html').read().replace('__FACE__',json.dumps(FACE)).replace('__TL__',json.dumps(TL)).replace('__ENV__',json.dumps([round(float(v),2) for v in E])))
