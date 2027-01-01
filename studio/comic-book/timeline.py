import json
I=json.load(open('init.json'));S=I['seg'];A=I['A'];W=I['W']
# one real phrase split: keep "off has a spring" and "Find them" together
t=1.2;out=[];nl=-1
for (a,b),(j,k) in zip(S,A):
    l=W[j][0]
    if nl>=0:
        g=max(0,a-pb); t+= (.42 if l!=nl else min(g,.2))
        if nl==10 and l==11:t+=1.3
        if nl==2 and l==3:t+=.3
    p0=.10 if not out else min(.10,max(0,a-pb)/2);p1=.16
    s0=max(0,a-p0);e0=b+p1
    out.append(dict(s=s0,e=e0,t=t,l=l+1,j=j,k=k));t+=e0-s0;nl=l;pb=b
sents=[];cur=None
for i,o in enumerate(out):
    for w in range(o['j'],o['k']):
        if cur is None:cur=dict(l=o['l'],t0=o['t'],w=[])
        frac=(w-o['j'])/(o['k']-o['j'])
        cur['w'].append([W[w][1],round(o['t']+.08,2)])
        cur['t1']=o['t']+o['e']-o['s']
        if W[w][4]>=2:
            if w+1<o['k']: # sentence ends inside a segment
                cur['t1']=o['t']+(o['e']-o['s'])*(w+1-o['j'])/(o['k']-o['j'])
            sents.append(cur);cur=None
L={}
for o in out:
    L.setdefault(o['l'],[o['t'],0]);L[o['l']][1]=o['t']+o['e']-o['s']
D=t+4.0
json.dump(dict(seg=out,sents=sents,L=L,D=D),open('tl.json','w'));print('dur',D,len(sents));print({k:[round(x,1) for x in v] for k,v in L.items()})
