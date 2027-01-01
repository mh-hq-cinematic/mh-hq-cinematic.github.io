import sys,subprocess,math
from playwright.sync_api import sync_playwright
a,b,o=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
with sync_playwright() as p:
    br=p.chromium.launch();g=br.new_page(viewport={'width':1080,'height':1920});g.goto('file:///home/claude/v/scene.html');g.evaluate('document.fonts.ready');
    for t in(1.5,20,100,113,125,135,150,165):g.evaluate('t=>render(t)',t);g.wait_for_timeout(200)
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
    for i in range(a,b):
        g.evaluate('t=>render(t)',i/24);ff.stdin.write(g.screenshot(type='jpeg',quality=90))
        if i%240==0:print(o,i,flush=True)
    ff.stdin.close();ff.wait()
