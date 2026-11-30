s=open('scene_src.html').read().replace('__TL__',open('tl.json').read()).replace('__QR__',open('qr.txt').read())
open('scene.html','w').write(s)
