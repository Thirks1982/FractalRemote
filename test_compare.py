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
 p.evaluate("""()=>{
 live=feedback=true
 data.pedalLayouts.fm317={cacheTitle:'AC-20 Deluxe',models:{'118-0':'Compulsion Distortion HP'}}
 window.Rig={query:(fn,id,v)=>{
 const d=fn===13?[17,0,...Array.from('AC-20 Deluxe',c=>c.charCodeAt(0))]:fn===19?[118,0,64]:fn===25?[25,0,118,0,0,0,0,0,48,18,4,0,0,0,0]:[31,0,118,0,0,0,78,0,0,0,0,0,0,15,0,41,24,46,66,2,17,82,115,58,27,110,39,35,37,94,110,0,0]
 if(fn!==25||!window.silent)queueMicrotask(()=>packet(fn===25?1:fn,d))
 }}
 modelTools()
 }""")
 p.select_option('#target22','0')
 for silent in [False,True]:
  p.evaluate("a=>{window.silent=a;return probe(8)}",silent)
  result=p.inner_text('#result22')
  print(result)
  assert ('No matching reply' if silent else 'matches cache') in result
  assert 'Rat Distortion' in result and 'cache unchanged' in result
  assert p.evaluate("data.pedalLayouts.fm317.models['118-0']==='Compulsion Distortion HP'")
