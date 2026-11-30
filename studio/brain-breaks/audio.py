import json,wave,numpy as np,subprocess
SR=48000;TL=json.load(open('tl.json'));EV=TL['ev'];D=TL['dur']+0.5
N=int(D*SR);mix=np.zeros(N);sfx=np.zeros(N);mus=np.zeros(N)
def load(p):
  w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768;return a
def put(buf,a,t,g=1.0):
  i=int(t*SR);j=min(N,i+len(a));buf[i:j]+=a[:j-i]*g
tt=lambda d:np.arange(int(d*SR))/SR
def env(d,a=0.005,r=None):
  x=tt(d);e=np.minimum(1,x/a)
  return e*np.exp(-x/(r or d/4))
def tone(f,d,r=None,h=(1,.5,.25)):
  x=tt(d);s=sum(hh*np.sin(2*np.pi*f*(k+1)*x) for k,hh in enumerate(h));return s*env(d,r=r)/sum(h)
def noise(d,lo,hi):
  n=np.random.randn(int(d*SR));F=np.fft.rfft(n);fr=np.fft.rfftfreq(len(n),1/SR);F[(fr<lo)|(fr>hi)]=0;n=np.fft.irfft(F,len(n));return n/np.abs(n).max()
np.random.seed(4)
# voices
k={'fx1':'voices/fx1.wav','fx2':'voices/fx2.wav','mg1':'voices/mg1.wav','mg2':'voices/mg2.wav','mg3':'voices/mg3.wav'}
for e in EV:
  if e['k']=='mh': put(mix,load(f"clips/L{e['n']}.wav"),e['t0'])
  if e.get('a'): put(mix,load(k[e['a']]),e['t0'],0.9)
ev=lambda k,i=0:[e for e in EV if e['k']==k][i]
mh=lambda n:[e for e in EV if e['k']=='mh' and e['n']==n][0]
# crutch walk: tock + step
en=ev('enter');per=1/2.7
t=en['t0']+per/2;i=0
while t<en['t1']:
  if i%2==0: put(sfx,tone(950,0.09,0.02,(1,.3)),t,0.45)
  else: put(sfx,noise(0.08,80,600)*env(0.08,r=0.02),t,0.35)
  t+=per/2;i+=1
pop=lambda:tone(660,0.12,0.03,(1,))*np.linspace(1,0.3,int(.12*SR))
def popsnd(t,g=.5):
  x=tt(0.12);f=500+900*x/0.12;put(sfx,np.sin(2*np.pi*np.cumsum(f)/SR)*env(0.12,r=0.04),t,g)
m1=ev('mice',0);popsnd(m1['t0']+0.15)
# slap-bass sting
x=tt(0.9);bass=(np.sin(2*np.pi*55*x)+0.5*np.sin(2*np.pi*110*x)+0.2*np.sign(np.sin(2*np.pi*55*x)))*env(0.9,r=0.25)
put(sfx,bass,m1['t0']+0.35,0.55);put(sfx,tone(82,0.5,0.12),m1['t0']+0.8,0.4)
b=ev('bull');put(sfx,noise(0.1,100,900)*env(0.1,r=0.03),b['t0']+1.4,0.6)
# bonk
l2=mh(2);xb=tt(0.35);fb=300*np.exp(-xb*6)+120;put(sfx,np.sin(2*np.pi*np.cumsum(fb)/SR)*env(0.35,r=0.12),l2['caps'][1]['t0']+1.0,0.35)
# theo pop-up
popsnd(ev('theo')['t0'],0.3)
# juice mice + giggle boings
m2=ev('mice',1);popsnd(m2['t0']+0.15)
for j in range(4):
  xg=tt(0.18);fg=900+300*np.sin(2*np.pi*12*xg);put(sfx,np.sin(2*np.pi*np.cumsum(fg)/SR)*env(0.18,r=0.06),m2['t0']+0.8+j*0.22,0.18)
# sloth slow footsteps
di=ev('dotin')
for j in range(4): put(sfx,noise(0.12,60,400)*env(0.12,r=0.04),di['t0']+0.4+j*0.8,0.3)
# chimes for brain break cards
l7=mh(7)
for j,f in zip((12,14,16),(784,988,1175)): put(sfx,tone(f,1.2,0.35),l7['wt'][j],0.25)
# breathing whoosh
l8=mh(8);a,bb=l8['wt'][3],l8['wt'][7]
n=noise(bb-a,300,2500);n*=np.sin(np.linspace(0,np.pi,len(n)))**2;put(sfx,n,a,0.12)
n=noise(l8['t1']-bb,200,1800);n*=np.sin(np.linspace(0,np.pi,len(n)))**2;put(sfx,n,bb,0.12)
# hearts sparkle
mg2=[e for e in EV if e.get('hearts')][0]
for j in range(5): put(sfx,tone(1568+j*200,0.4,0.1),mg2['t0']+0.2+j*0.3,0.12)
# rule card ding
l9=mh(9);put(sfx,tone(1046,1.0,0.3),l9['wt'][9],0.3)
# helmet sparkles
l10=mh(10);put(sfx,tone(1318,0.5,0.15),l10['t0']+0.6,0.2)
for j in range(3): put(sfx,tone(1568+j*220,0.4,0.1),l10['caps'][2]['t0']+j*0.26,0.18)
# scorecards
sc=ev('score')
for j in range(3): popsnd(sc['t0']+0.3+j*0.7,0.4)
# end ding
endt=ev('end')['t0'];put(sfx,tone(1046,1.5,0.5),endt+0.2,0.35);put(sfx,tone(1568,1.5,0.5),endt+0.35,0.25)
# music: gentle ukulele-style plucks, C G Am F, 96 bpm
chords=[[261.6,329.6,392.0],[196.0,246.9,293.7],[220.0,261.6,329.6],[174.6,220.0,261.6]]
beat=60/96
def pluck(f,d=0.6):
  x=tt(d);return (np.sin(2*np.pi*f*x)+0.4*np.sin(2*np.pi*2*f*x)+0.15*np.sin(2*np.pi*3*f*x))*env(d,r=0.18)
t=0;bi=0
while t<D:
  c=chords[(bi//8)%4];pat=[0,1,2,1,0,2,1,2]
  put(mus,pluck(c[pat[bi%8]]*(2 if bi%8 in (2,5) else 1)),t,0.5)
  if bi%4==0: put(mus,pluck(c[0]/2,1.0),t,0.4)
  t+=beat/2;bi+=1
# music level: louder on title/end, ducked under dialogue
lev=np.full(N,0.05)
ti=ev('title');lev[:int(ti['t1']*SR)]=0.22
lev[int(endt*SR):]=0.22
for e in EV:
  if e['k'] in('mh','mg','foxy'):
    i0=int(max(0,e['t0']-0.2)*SR);i1=int((e['t1']+0.2)*SR);lev[i0:i1]=np.minimum(lev[i0:i1],0.035 if e['k']!='foxy' else 0.09)
k=int(0.3*SR);c=np.cumsum(np.concatenate([np.full(k//2,lev[0]),lev,np.full(k,lev[-1])]));lev=(c[k:k+N]-c[:N])/k
fade=np.ones(N);fl=int(1.5*SR);fade[-fl:]=np.linspace(1,0,fl)
out=(mix+sfx+mus*lev)*fade
out=out/np.abs(out).max()*0.9
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
print('ok',D)
