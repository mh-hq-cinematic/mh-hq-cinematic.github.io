s=open('scene_tpl.html').read().replace('__PARTS__',open('parts.js').read()).replace('__TL__',open('tl.json').read()).replace('__QR__',open('qr.txt').read()).replace('__ROPE__',open('rope.txt').read())
open('scene.html','w').write(s)
