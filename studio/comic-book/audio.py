import json,wave,numpy as np,subprocess
SR=48000;TL=json.load(open('tl.json'));D=TL['D'];N=int(D*SR);rng=np.random.default_rng(3)
subprocess.run('ffmpeg -v error -y -i /mnt/user-data/uploads/IMG_5963.mov -map 0:a:0 -ac 1 -ar 48000 -af highpass=f=85,afftdn=nr=14:nf=-38:tn=1,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-24dB:ratio=3:attack=8:release=120:makeup=3 vc.wav',shell=True,check=True)
w=wave.open('vc.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
v=np.zeros(N);fd=int(.03*SR)
for s in TL['seg']:
    a=x[int(s['s']*SR):int(s['e']*SR)].copy();r=np.sqrt((a**2).mean());a*=np.clip(.11/r,.5,2.2)
    a[:fd]*=np.linspace(0,1,fd);a[-fd:]*=np.linspace(1,0,fd);i=int(s['t']*SR);v[i:i+len(a)]+=a[:N-i]
fx=np.zeros(N);mu=np.zeros(N)
def put(b,a,t,g):
    i=int(t*SR);
    if i<0 or i>=N:return
    j=min(N,i+len(a));b[i:j]+=a[:j-i]*g
tt=lambda d:np.arange(int(d*SR))/SR
def nz(d,lo,hi):
    n=rng.standard_normal(int(d*SR));F=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/SR);F[(f<lo)|(f>hi)]=0;n=np.fft.irfft(F,len(n));return n/abs(n).max()
def sw(f,d,r):
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt(d)/r)*np.minimum(1,tt(d)/.004)
pop=sw(420+700*tt(.1)/.1,.1,.035);ding=sum(sw(np.full(int(.9*SR),f),.9,.22)*g for f,g in((1047,1),(1568,.5),(2093,.3)))
slam=nz(.35,50,1400)*np.exp(-tt(.35)/.06)+sw(140*np.exp(-tt(.35)*9)+45,.35,.12)
boing=sw(170+230*np.abs(np.sin(2*np.pi*7*tt(1.1)))*np.exp(-tt(1.1)*1.5)+300*tt(1.1),1.1,.4)
crash=nz(.8,200,7000)*np.exp(-tt(.8)/.14);whoosh=nz(.5,300,3000)*np.sin(np.linspace(0,np.pi,int(.5*SR)))**2
S=TL['sents'];L={int(k):q for k,q in TL['L'].items()};sl=lambda l:[s for s in S if s['l']==l]
for s in S:put(fx,pop,s['t0']-.05,.16)
for l,q in L.items():put(fx,whoosh,q[0]-.3,.07)
sp=sl(10)[1]['w'][1][1];put(fx,slam,sp,.5);put(fx,slam,sl(10)[2]['w'][3][1],.5)
b=sl(11)[1]['t0'];put(fx,boing,b+.2,.42);put(fx,crash,b+.75,.4);put(fx,slam,b+1.7,.6)
for i in range(5):put(fx,sw(300+i*90+900*tt(.14),.14,.05),b+1.4+i*.1,.16);put(fx,sw(300+i*90+900*tt(.14),.14,.05),sl(14)[1]['t0']+.5+i*.18,.25)
put(fx,slam,sl(14)[2]['t0']+.35,.4);put(fx,slam,sl(15)[1]['w'][2][1],.5)
put(fx,ding,sl(3)[0]['t0'],.2);put(fx,ding,sl(5)[2]['t0']+.2,.2);put(fx,ding,L[17][0]+1,.2);put(fx,ding,L[18][1]+.55,.3)
# original little groove, 100 bpm, C-Am-F-G
bt=.6;ch=[(130.8,(523.3,659.3,784)),(110,(440,523.3,659.3)),(87.3,(440,523.3,698.5)),(98,(493.9,587.3,784))]
pl=lambda f,d=.5:sum(sw(np.full(int(d*SR),f*k),d,.16/k)/k for k in(1,2,3))
kick=sw(150*np.exp(-tt(.2)*22)+48,.2,.07);hat=nz(.05,6000,14000)*np.exp(-tt(.05)/.012);clap=nz(.14,900,5000)*np.exp(-tt(.14)/.035)
n=0
while n*bt<D:
    t=n*bt;r,c=ch[(n//4)%4];put(mu,kick,t,.55 if n%2==0 else 0);put(mu,clap,t,.14 if n%2 else 0);put(mu,hat,t+bt/2,.10)
    if n%4 in(0,2):put(mu,pl(r,.55),t,.34)
    if n%4==3:put(mu,pl(r*1.5,.3),t+bt/2,.22)
    for k,o in enumerate((0,.5)):put(mu,pl(c[(n+k)%3],.4),t+o*bt,.10)
    n+=1
e=np.convolve(np.abs(v),np.ones(4800)/4800,'same');du=1-.55*np.clip(e/.05,0,1)
mu=mu/abs(mu).max()*.13*du;k=int(1.6*SR);mu[-k:]*=np.linspace(1,0,k)
o=v+fx*.55+mu;o=np.tanh(o*1.1)/1.1;q=(np.clip(o,-1,1)*32767).astype(np.int16)
w=wave.open('mix.wav','w');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(q.tobytes())
