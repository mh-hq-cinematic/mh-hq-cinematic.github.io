import sys
from playwright.sync_api import sync_playwright
ts=[float(a) for a in sys.argv[1:]]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print('ERR',e));g.goto('file:///home/claude/v/scene.html');g.wait_for_timeout(500)
    for i,t in enumerate(ts):
        g.evaluate('t=>render(t)',t);g.wait_for_timeout(250);g.screenshot(path=f'sn{i:02d}.png')
