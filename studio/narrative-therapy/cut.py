import json,subprocess,numpy as np,wave
segs=json.load(open('segs.json'))
names=["Hey Everybody","Who Made It","The Big Idea","Name It","Kindle and the Bull","Stand Next to It","Hero Moments","The Rope Climb","Rewrite the Story","Why Paper Heroes","Straight Talk","Ask for Help","Homework","Do It the Muscle Hero Way"]
SR=48000
info=[]
for i,(a,b) in enumerate(segs):
    a=max(0,a-0.25); b=b+0.3
    tmp=f'clips/t{i+1}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-to',str(b),'-i','raw.wav','-af','highpass=f=80,afftdn=nf=-25','-ar',str(SR),'-ac','1',tmp],check=True)
    w=wave.open(tmp);x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
    hop=SR//50; r=np.array([np.sqrt(np.mean(x[j:j+hop]**2)) for j in range(0,len(x),hop)])
    thr=max(r)*0.06
    sil=r<thr
    # compress silent runs > 0.9s to 0.7s
    keep=np.ones(len(r),bool); j=0
    while j<len(r):
        if sil[j]:
            k=j
            while k<len(r) and sil[k]: k+=1
            if k-j>45: keep[j+18:k-17]=False
            j=k
        else: j+=1
    y=np.concatenate([x[j*hop:(j+1)*hop] for j in range(len(r)) if keep[j]])
    # trim edges
    nz=np.where(np.abs(y)>max(np.abs(y))*0.05)[0]
    y=y[max(0,nz[0]-int(0.12*SR)):nz[-1]+int(0.25*SR)]
    f=int(0.02*SR); y[:f]*=np.linspace(0,1,f); y[-f:]*=np.linspace(1,0,f)
    out=f'clips/L{i+1}.wav'
    w2=wave.open(out+'.raw.wav','wb');w2.setnchannels(1);w2.setsampwidth(2);w2.setframerate(SR);w2.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());w2.close()
    subprocess.run(['ffmpeg','-v','error','-y','-i',out+'.raw.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar',str(SR),'-ac','1',out],check=True)
    info.append(dict(n=i+1,name=names[i],dur=len(y)/SR,orig=b-a))
for d in info: print(d['n'],d['name'],round(d['orig'],1),'->',round(d['dur'],1))
print('total',round(sum(d['dur'] for d in info),1))
json.dump(info,open('clips.json','w'))
