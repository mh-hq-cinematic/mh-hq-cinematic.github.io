const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()=='error')console.log('CERR',m.text())});
await p.goto('file://'+process.cwd()+'/scene.html');
const ts=process.argv.slice(2).map(Number);
for(const t of ts){await p.evaluate(t=>render(t),t);await p.screenshot({path:`snaps/s_${t}.jpg`,type:'jpeg',quality:70});}
await b.close();})();
