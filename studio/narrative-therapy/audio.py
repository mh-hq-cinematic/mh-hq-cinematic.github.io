import json,wave,numpy as np,subprocess
SR=48000;TL=json.load(open('tl.json'));EV=TL['ev'];D=TL['dur']+0.5
N=int(D*SR);vox=np.zeros(N);sfx=np.zeros(N);mus=np.zeros(N)
def load(p):
  w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def put(buf,a,t,g=1.0):
  i=int(t*SR);j=min(N,i+len(a));buf[i:j]+=a[:j-i]*g
tt=lambda d:np.arange(int(d*SR))/SR
def env(d,a=0.005,r=None):
  x=tt(d);return np.minimum(1,x/a)*np.exp(-x/(r or d/4))
def tone(f,d,r=None,h=(1,.5,.25)):
  x=tt(d);return sum(hh*np.sin(2*np.pi*f*(k+1)*x) for k,hh in enumerate(h))*env(d,r=r)/sum(h)
def noise(d,lo,hi):
  n=np.random.randn(int(d*SR));F=np.fft.rfft(n);fr=np.fft.rfftfreq(len(n),1/SR);F[(fr<lo)|(fr>hi)]=0;n=np.fft.irfft(F,len(n));return n/np.abs(n).max()
np.random.seed(7)
mh={e['n']:e for e in EV if e['k']=='mh'}
S=lambda n:mh[n]['t0']; RT=lambda n,f:mh[n]['t0']+(mh[n]['t1']-mh[n]['t0'])*f
for n,e in mh.items(): put(vox,load(f'clips/L{n}.wav'),e['t0'])
def popsnd(t,g=.4):
  x=tt(0.12);f=500+900*x/0.12;put(sfx,np.sin(2*np.pi*np.cumsum(f)/SR)*env(0.12,r=0.04),t,g)
def chalk(t,d,g=0.07):
  # scratchy chalk: band noise with flutter
  n=noise(d,1800,6000);x=tt(d);fl=0.6+0.4*np.abs(np.sin(2*np.pi*7*x+np.random.rand()*3));n*=fl*np.minimum(1,x/0.05)*np.minimum(1,(d-x)/0.08)
  put(sfx,n,t,g)
# title chime
for j,f in enumerate((523,659,784,1046)): put(sfx,tone(f,1.4,0.4),0.3+j*0.18,0.2)
# crutch walk (enter + two walks)
en=[e for e in EV if e['k']=='enter'][0]
walks=[(en['t0'],en['t1']),(S(6)+0.2,S(6)+2.2),(S(7)+0.1,S(7)+2.1)]
for a,b in walks:
  t=a+0.18;i=0
  while t<b:
    put(sfx,tone(950,0.09,0.02,(1,.3)) if i%2==0 else noise(0.08,80,600)*env(0.08,r=0.02),t,0.35 if i%2==0 else 0.3); t+=1/5.4;i+=1
# chalk writing moments (match scene)
for t,d in [(RT(1,0.55),1.6),(RT(2,0.3),1.0),(RT(2,0.6),1.0),(RT(3,0.35),1.4),(RT(3,0.68),1.4),(S(4)+0.1,1.0),(RT(4,0.65),1.0),(RT(6,0.6),1.8),(RT(7,0.15),1.2),(RT(7,0.5),1.2),(RT(8,0.25),0.6),(RT(8,0.35),0.8),(RT(8,0.55),1.0),(S(9)+0.1,1.2),(RT(9,0.78),1.2),(S(10)+0.1,1.0),(RT(10,0.7),1.4),(S(11)+0.1,0.9),(RT(11,0.25),1.1),(RT(11,0.65),1.1),(RT(12,0.15),1.4),(S(13)+0.1,0.9),(RT(13,0.38),1.2),(RT(13,0.65),1.4)]:
  chalk(t,d)
# pops
for t in [RT(4,0.35),RT(5,0.0)+0.2,RT(5,0.74),S(8)+0.1,RT(9,0.3),RT(10,0.4),RT(10,0.48),RT(10,0.56),RT(11,0.05)]: popsnd(t)
# bull: low growl + hoof tap
b0=RT(5,0.42); g=noise(1.0,60,300)*env(1.0,a=0.1,r=0.4); put(sfx,g,b0+0.2,0.35); put(sfx,noise(0.1,100,900)*env(0.1,r=0.03),b0+2.0,0.6); put(sfx,noise(0.1,100,900)*env(0.1,r=0.03),b0+2.25,0.5)
# dragon puff
put(sfx,noise(0.6,200,1500)*np.sin(np.linspace(0,np.pi,int(0.6*SR)))**2,RT(5,0.0)+0.9,0.18)
# stars sparkle
for t in [RT(7,0.8),RT(7,0.85),RT(13,0.9)]+[RT(9,0.45)+i*0.5+1.2 for i in range(5)]: put(sfx,tone(1568,0.5,0.12),t,0.14); put(sfx,tone(2093,0.4,0.1),t+0.08,0.1)
# red strike + "but it did" sting
put(sfx,noise(0.35,400,3000)*env(0.35,r=0.15),RT(8,0.8),0.2)
x=tt(0.9);bass=(np.sin(2*np.pi*55*x)+0.5*np.sin(2*np.pi*110*x)+0.2*np.sign(np.sin(2*np.pi*55*x)))*env(0.9,r=0.25);put(sfx,bass,RT(8,0.86)+0.1,0.45)
# hero move ding, big idea ding
put(sfx,tone(1046,1.2,0.35),RT(12,0.72),0.3); put(sfx,tone(784,1.4,0.4),RT(3,0.68)+1.5,0.25)
# end fanfare
endt=[e for e in EV if e['k']=='end'][0]['t0']
for j,f in enumerate((523,659,784)): put(sfx,tone(f,0.5,0.15),endt+0.1+j*0.16,0.25)
put(sfx,tone(1046,2.0,0.6),endt+0.6,0.3);put(sfx,tone(523,2.0,0.6),endt+0.6,0.2)
# music: soft thoughtful plucks, Am F C G, 84 bpm
chords=[[220.0,261.6,329.6],[174.6,220.0,261.6],[261.6,329.6,392.0],[196.0,246.9,293.7]]
beat=60/84
def pluck(f,d=0.7):
  x=tt(d);return (np.sin(2*np.pi*f*x)+0.35*np.sin(2*np.pi*2*f*x)+0.12*np.sin(2*np.pi*3*f*x))*env(d,r=0.22)
t=0;bi=0
while t<D-0.5:
  c=chords[(bi//8)%4];pat=[0,1,2,1,0,2,1,2]
  put(mus,pluck(c[pat[bi%8]]*(2 if bi%8 in (2,5) else 1)),t,0.45)
  if bi%8==0: put(mus,pluck(c[0]/2,1.6),t,0.4)
  t+=beat/2;bi+=1
# duck music under voice
vk=np.abs(vox); w=int(0.3*SR); sm=np.convolve(vk,np.ones(w)/w,'same'); duck=np.where(sm>0.01,0.35,1.0)
duck=np.convolve(duck,np.ones(int(0.25*SR))/int(0.25*SR),'same')
title_end=[e for e in EV if e['k']=='title'][0]['t1']
musg=np.full(N,0.10); musg[:int(title_end*SR)]=0.22; musg[int(endt*SR):]=0.22
out=vox*1.0+sfx*0.9+mus*musg*duck
out/=max(1,np.abs(out).max()/0.95)
w=wave.open('mix_raw.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i','mix_raw.wav','-af','loudnorm=I=-16:TP=-1.5','-ar','48000','-ac','2','mix.wav'],check=True)
print('ok')
