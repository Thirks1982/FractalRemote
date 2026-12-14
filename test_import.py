from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page()
 p.set_default_timeout(2500)
 p.on('pageerror',lambda e: print('ERROR',e))
 p.route('http://demo.test/',lambda route:route.fulfill(path='assets/index.html'))
 p.route('http://demo.test/*.js',lambda route:route.fulfill(path='assets/'+route.request.url.split('/')[-1]))
 p.goto('http://demo.test/')
 import glob,base64
 assert p.evaluate("fileModel('Drive',{type_id:51})==='Compulsion Distortion HP' && fileModel('Delay',{type_id:0})==='Digital Mono' && fileModel('Amp',{type_id:142}).includes('AC-20')")
 fixtures=sorted(glob.glob('/tmp/forgefx-midi/test/gen3/fm3/fixtures/*.syx'))
 bank=b''.join(open(f,'rb').read() for f in fixtures)
 p.set_viewport_size(dict(width=405,height=820))
 p.evaluate("go(1);importMenu()")
 p.evaluate("a=>{presetParts=[atob(a)];finishFile()}",base64.b64encode(bank).decode())
 print(p.inner_text('#planner')[:200])
 assert p.evaluate('fileBatch.length')==10
 p.evaluate('applyFile()')
 p.reload()
 assert p.evaluate("data.prepared[5].labels[0]==='Cleaner'&&data.pedalLayouts.fm35.models['58-0']==='Class-A 15W TB'")
 p.evaluate('go(1);importMenu();previewFile(new Uint8Array([1,2]))')
 assert 'Could not import' in p.inner_text('#planner')
 p.evaluate("""a=>{
 planner.close();live=feedback=true;window.Rig={query:(fn,id,v)=>{
 if(fn===13)queueMicrotask(()=>packet(13,[5,0,...Array.from('A-Class 15',c=>c.charCodeAt(0))]))
 if(fn===3)queueMicrotask(()=>{const bytes=Array.from(atob(a),c=>c.charCodeAt(0))
 while(bytes.length){const f=bytes.splice(0,bytes.indexOf(247)+1);packet(f[5],f.slice(6,-2))}})
 }}
 importMenu();return readStored()
 }""",base64.b64encode(open('/tmp/forgefx-midi/test/gen3/fm3/fixtures/preset-5.syx','rb').read()).decode())
 print(p.inner_text('#planner')[:400])
 assert p.evaluate("fileBatch.length===1&&fileBatch[0].slot===5")
 p.screenshot(path='/tmp/import24.png')
