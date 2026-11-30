import json,subprocess,os
W=json.load(open('words.json'))
lines=[(1,"Hey Kids",1.29,8.24),(2,"Story Time",10.71,19.90),(3,"The Boss Got Hurt",22.32,30.38),(4,"Sentence Tired",32.42,43.78),(5,"Pass the Juice",45.64,56.50),(6,"Meet Dot",58.40,69.64),(7,"Brain Breaks",71.79,84.62),(8,"Breathe Together",86.66,98.08),(9,"The Big Rule",100.15,111.82),(10,"Wear Your Helmet",116.94,125.76),(11,"Slow Is Still Forward",127.32,133.78),(12,"Muscle Hero Way",135.77,140.94)]
out=[]
for n,title,s,e in lines:
  ws=[w for w in W if w['start']>=s-0.05 and w['end']<=e+0.05]
  # keep spans: start-0.2 .. end+0.35, compress gaps >1.2s to 1.2s
  spans=[]; a=ws[0]['start']-0.2; b=ws[0]['end']
  for w in ws[1:]:
    if w['start']-b>1.2: spans.append((a,b+0.6)); a=w['start']-0.6
    b=w['end']
  spans.append((a,b+0.35))
  name=f"Brain Breaks Line {n} - {title}.m4a"
  parts=[]
  for i,(x,y) in enumerate(spans):
    parts.append(f"[0:a]atrim={x:.3f}:{y:.3f},asetpts=PTS-STARTPTS[p{i}]")
  cat="".join(f"[p{i}]" for i in range(len(spans)))+f"concat=n={len(spans)}:v=0:a=1[c]"
  dur=sum(y-x for x,y in spans)
  flt=";".join(parts)+";"+cat+f";[c]highpass=f=80,afftdn=nf=-25,afade=t=in:d=0.05,afade=t=out:st={dur-0.12:.3f}:d=0.12,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[o]"
  subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-i","raw.wav","-filter_complex",flt,"-map","[o]","-c:a","aac","-b:a","192k",f"clips/{name}"],check=True)
  subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-i",f"clips/{name}","-ac","1","-ar","48000",f"clips/L{n}.wav"],check=True)
  d=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f"clips/L{n}.wav"]))
  out.append(dict(n=n,title=title,file=name,dur=round(d,3),gaps=len(spans)-1))
  print(n,title,round(d,2),"s, pauses trimmed:",len(spans)-1)
json.dump(out,open('clips.json','w'),indent=1)
