const {chromium}=require('playwright');const {spawn}=require('child_process');
const part=+process.argv[2], parts=+process.argv[3];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/scene.html');
const dur=await p.evaluate(()=>window.DUR);const fps=24,N=Math.ceil(dur*fps);
const a=Math.floor(N*part/parts), e=Math.floor(N*(part+1)/parts);
const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',`part${part}.mp4`]);
for(let i=a;i<e;i++){await p.evaluate(t=>render(t),i/fps);const buf=await p.screenshot({type:'jpeg',quality:90});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%480==0)console.log('frame',i-a,'/',e-a);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done');})();
