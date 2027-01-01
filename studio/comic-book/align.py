import wave,numpy as np,re,json
from scipy.fft import dct
L=open('lines.txt').read().strip().split('\n')
D={}
for ln in open('dict.txt'):
    a=ln.split()
    if a:D[a[0]]=a[1:]
V={'AA','AE','AH','AO','AW','AY','EH','ER','EY','IH','IY','OW','OY','UH','UW'}
W=[];
for li,l in enumerate(L):
    t=l.split()
    for i,w in enumerate(t):
        k=re.sub(r"[^a-z']",'',w.lower());e=3 if i==len(t)-1 else 2 if w[-1] in '.?!' else 1 if w[-1] in ',:' else 0
        if k not in D:print('MISSING',k);continue
        W.append((li,w,D[k],sum(p in V for p in D[k]),e))
w=wave.open('a.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
x=np.append(x[0],x[1:]-.97*x[:-1]);N=400;H=160;F=(len(x)-N)//H
fr=np.stack([x[i*H:i*H+N] for i in range(F)])*np.hamming(N);P=np.abs(np.fft.rfft(fr,512))**2
mel=lambda f:2595*np.log10(1+f/700);pts=np.floor(513*700*(10**(np.linspace(mel(80),mel(7800),28)/2595)-1)/16000).astype(int);fb=np.zeros((26,257))
for m in range(26):
    a,b,c=pts[m:m+3]
    for k in range(a,b):fb[m,k]=(k-a)/max(1,b-a)
    for k in range(b,c):fb[m,k]=(c-k)/max(1,c-b)
M=np.log(P@fb.T+1e-8);C=dct(M,axis=1,norm='ortho')[:,:13]
E=M.mean(1);sp0=np.convolve(E,np.ones(7)/7,'same')
lo,hi=np.percentile(sp0,[15,85]);th=lo+.33*(hi-lo);on=sp0>th
seg=[];i=0
while i<F:
    if on[i]:
        j=i
        while j<F and on[j:j+28].any():j+=1
        j=i+np.where(on[i:j])[0][-1]+1
        if j-i>18:seg.append([i/100,j/100])
        i=j
    i+=1
n=len(seg);m=len(W);print('segs',n,'words',m,'speech',sum(b-a for a,b in seg))
syl=np.cumsum([0]+[q[3]+.25*(len(q[2])-q[3]) for q in W]);R=sum(b-a for a,b in seg)/syl[-1]
gap=[seg[i+1][0]-seg[i][1] for i in range(n-1)]+[9]
for it in range(4):
    dp=np.full((n+1,m+1),1e9);bk=np.zeros((n+1,m+1),int);dp[0,0]=0
    for i in range(n):
        d=seg[i][1]-seg[i][0];g=gap[i]
        for j in range(m):
            if dp[i,j]>=1e9:continue
            inn=0
            for k in range(j,min(m,j+22)+1):
                if k==j:c=8
                else:
                    if k-j>1:inn+=(0,1.0,3,7)[W[k-2][4]]
                    u=R*(syl[k]-syl[j]);c=((d-u)/(.18+.22*u))**2+inn
                    e=W[k-1][4]
                    c+=(2.5+2*min(g,3),.4+.9*max(0,g-1.2),.6*abs(g-1.3),.8*max(0,2.2-g))[e]
                if dp[i,j]+c<dp[i+1,k]:dp[i+1,k]=dp[i,j]+c;bk[i+1,k]=j
    k=m;A=[]
    for i in range(n,0,-1):A.append((bk[i,k],k));k=bk[i,k]
    A=A[::-1];print('cost',dp[n,m],'R',R)
    u=sum(syl[k]-syl[j] for j,k in A if k>j);R=sum(seg[i][1]-seg[i][0] for i,(j,k) in enumerate(A) if k>j)/u
for (a,b),(j,k),g in zip(seg,A,gap):print(f'{a:6.1f}-{b:6.1f} gap{g:4.1f} L{W[j][0]+1 if k>j else "-"}:',' '.join(q[1] for q in W[j:k]))
np.savez('feat.npz',C=C,sp=sp0);json.dump(dict(seg=seg,A=[(int(a),int(b)) for a,b in A],W=W),open('init.json','w'))
