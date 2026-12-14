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
 for w,h in [(390,840),(730,780),(1280,800),(800,360),(320,680)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.screenshot(path='/tmp/test%d.png'%w)
  print(w,p.eval_on_selector('main','m=>[m.scrollWidth-m.clientWidth,m.scrollHeight-m.clientHeight]'))
  for j in range(5):
   p.locator('nav button').nth(j).click()
   assert p.eval_on_selector('main','m=>m.scrollWidth<=m.clientWidth'),(w,j)
  p.locator('nav button').first.click()
 p.get_by_text("Crunch",exact=False).first.click()
 p.get_by_text("Editor",exact=True).click()
 p.get_by_text("Expert",exact=True).click()
 assert p.locator('input').count()==12
 p.locator('input').first.fill("71")
 p.reload()
 assert p.evaluate("data.ed['10-1'][0]")==71
 p.locator("nav button").nth(1).click()
 p.locator('input').fill('plexi')
 assert p.locator('.item').count()==2
 p.locator('.item button').first.click()
 p.evaluate("go(4); learn=5;receive(176,22,127);go(0);receive(176,22,0);receive(176,22,127)")
 assert p.evaluate('data.s')==5
 assert p.evaluate("()=>{window.Rig={send:(...m)=>calls.push(m)};window.calls=[];preset(130);live=true;preset(386);scene(6);return calls}")==[[176,0,3],[192,2,0],[176,34,6]]
 p.reload()
 p.evaluate("preset(10);scene(3)")
 p.click('#stageBtn')
 for w,h in [(1280,800),(730,780),(390,840),(800,360),(320,680),(640,300)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.screenshot(path='/tmp/stage%d.png'%w)
  print(w,p.eval_on_selector('main','m=>[m.scrollWidth-m.clientWidth,m.scrollHeight-m.clientHeight]'))
  p.get_by_text('Flow',exact=True).click()
  p.screenshot(path='/tmp/flow%d.png'%w)
  p.get_by_text('Tuner',exact=True).click()
  p.screenshot(path='/tmp/tune%d.png'%w)
  p.click('.tools button')
  p.click('.tools button')
 p.locator('.switches button').nth(3).click()
 p.locator('.rack button').first.click()
 state=p.locator('.rack button').first.get_attribute('aria-pressed')
 p.get_by_text('Flow',exact=True).click()
 assert p.locator('.route .stomp').first.get_attribute('aria-pressed')==state
 p.get_by_text('Tuner',exact=True).click()
 p.locator('.tune input').fill('20')
 assert 'Flat' in p.inner_text('#reading')
 p.evaluate('window.Rig={tunerPower:on=>window.powered=on};feedback=true;live=true;render()')
 p.get_by_text('Tuner on',exact=True).click()
 assert p.evaluate('window.powered')
 p.evaluate('report(7,6,63)')
 assert p.inner_text('#note')=='E'
 assert 'In tune' in p.inner_text('#reading')
 p.get_by_text('No recent reading').wait_for()
 p.click('.tools button')
 assert not p.evaluate('window.powered')
 p.evaluate("window.calls=[];Rig.send=(...m)=>calls.push(m);Rig.query=(...m)=>calls.push(['q',...m]);live=true;go(5)")
 assert p.locator('.rack .stomp').count()==0
 p.evaluate("packet(19,[46,0,65,71,0,66,94,0,64,58,0,64])")
 assert p.locator('.rack .stomp').count()==3
 assert 'Delay 2' in p.inner_text('.rack') and 'Drive' not in p.inner_text('.rack')
 p.evaluate("assignCC(4,56)")
 p.locator('.rack [data-block="4"]').click()
 assert p.evaluate("calls.some(c=>c.join()==='176,56,127')")
 p.evaluate("packet(19,[46,0,64,71,0,66,94,0,64,58,0,64])")
 assert p.locator('.rack [data-block="4"]').get_attribute('aria-pressed')=='true'
 p.locator('.rack button').filter(has_text='Delay 2').click()
 assert p.evaluate("calls.some(c=>c.join()==='q,10,71,1')")
 p.evaluate("packet(19,[46,0,64,71,0,67,94,0,64,58,0,64])")
 assert p.locator('.rack button').filter(has_text='Delay 2').get_attribute('aria-pressed')=='false'
 p.evaluate('scene(2)')
 assert p.locator('.rack .stomp').count()==3 and p.evaluate("!!lastKnown()")
 p.reload()
 p.set_viewport_size(dict(width=920,height=560))
 p.evaluate("preset(10);scene(3);go(5)")
 fx=p.locator('.rack [data-block="2"]')
 before=fx.get_attribute('aria-pressed')
 fx.click(delay=640)
 p.wait_for_selector('dialog[open]')
 p.screenshot(path='/tmp/choose.png')
 p.locator('.options button').nth(2).click()
 p.wait_for_function('channel(2)===2')
 assert fx.get_attribute('aria-pressed')==before
 p.evaluate('scene(1)')
 assert p.evaluate('channel(2)')==0
 p.evaluate('scene(3)')
 assert p.evaluate('channel(2)')==2
 p.get_by_text('Looper',exact=True).click()
 p.get_by_text('Record',exact=True).click()
 p.get_by_text("End recording",exact=True).click()
 p.get_by_text('Overdub',exact=True).click()
 assert p.inner_text('#loopState')=='Overdub'
 p.screenshot(path='/tmp/loop.png')
 p.evaluate("data.performance=false;window.calls=[];window.Rig={query:(...args)=>calls.push(args)};feedback=live=true;go(5);packet(19,[70,0,66,58,0,64])")
 fx.click(delay=620)
 assert p.evaluate('calls.every(m=>m[0]!==11||m[2]===127)')
 assert p.locator('.options button').nth(1).get_attribute('aria-pressed')=='true'
 p.evaluate("packet(11,[70,0,1])")
 assert p.evaluate("calls.some(m=>m[0]===1&&m[1]===70&&m[2]===6)")
 p.evaluate("packet(1,[31,0,70,0,6,0,0,0,0,0,0,0,0,2,0,32,80,64])")
 assert 'AB' in p.inner_text('.options')
 p.locator('.options button').nth(3).click()
 assert p.evaluate('calls.some(m=>m[0]===11&&m[1]===70&&m[2]===3)')
 p.evaluate("packet(11,[70,0,3]);go(8);packet(15,[18])")
 assert p.inner_text('#loopState')=='Playing'
 assert p.locator('.loopPads .on').count()==2
 p.reload()
 p.evaluate('go(5)')
 touch=p.context.new_cdp_session(p)
 touch.send("Emulation.setTouchEmulationEnabled",{"enabled":True})
 box=p.locator('.rack [data-block="0"]').bounding_box()
 touch.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":box["x"]+22,"y":box["y"]+20}]})
 p.wait_for_selector('dialog[open]')
 touch.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
 assert 'Drive 1' in p.inner_text('dialog')
 p.reload()
 p.evaluate('window.ports=[];window.Rig={knownDevices:o=>ports.push(o),choose:(o,b)=>ports.push([o,b])};go(4)')
 for i in range(2):
  p.get_by_text("Known devices · No scan",exact=True).nth(i).click()
  p.get_by_text("Scan BLE",exact=True).nth(i).click()
  p.get_by_text("USB / MIDI",exact=True).nth(i).click()
 assert p.evaluate("ports")==[True,[True,True],[True,False],False,[False,True],[False,False]]
 p.reload()
 p.evaluate("window.calls=[];window.Rig={send:(...m)=>calls.push(m),query:(...m)=>calls.push(m)};connected(true,'M-VAVE',true)")
 p.get_by_text('Enable MIDI output',exact=True).click()
 p.wait_for_function('check?.sceneRequested')
 p.evaluate('packet(13,[2,1,66,114,105,116,0]);packet(12,[3])')
 for n in range(8):
  p.wait_for_function('namesJob?.waiting')
  p.evaluate('(i)=>packet(14,[i,76,101,97,100,0])',n)
 p.wait_for_function('!namesJob')
 assert p.evaluate("link==='Live'&&data.p===130&&data.s===3&&sceneTitle(3)==='Lead'&&nameOf(130)==='Brit'")
 p.evaluate("go(0);data.sceneMode='cc';scene(1)")
 assert p.evaluate('calls.some(m=>m.join()==="176,34,1")')
 p.wait_for_function('check?.sceneRequested')
 p.evaluate('packet(13,[2,1,66,0]);packet(12,[3])')
 p.wait_for_function('check?.retried&&check.sceneRequested')
 p.evaluate('packet(12,[3])')
 assert p.evaluate("link==='Mismatch'&&data.s===3")
 p.evaluate("data.sceneMode='auto';scene(2)")
 assert p.evaluate('calls.some(m=>m.join()==="12,0,2")')
 p.wait_for_function('link==="No reply"',timeout=4000)
 p.evaluate('go(1);window.calls=[]')
 p.click('#syncButton')
 p.wait_for_function('namesJob?.waiting')
 p.evaluate('packet(13,[9,0,88,0])')
 assert p.evaluate('namesJob.done===0')
 p.evaluate("packet(13,[0,0,65,109,112,0])")
 p.wait_for_function('namesJob?.waiting')
 p.evaluate('packet(13,[1,0,66,0])')
 p.click('#syncButton')
 assert p.evaluate('data.p===130&&data.s===2&&data.fm3Names[0]==="Amp"&&calls.every(m=>m[0]===13&&m[2]===1)')
 p.evaluate("""()=>{
 const schedule=window.setTimeout
 window.setTimeout=(cb,ms)=>schedule(cb,ms===65?0:ms)
 window.calls=[]
 Rig.query=(fn,id,v)=>{calls.push([fn,id,v]);queueMicrotask(()=>packet(13,[id%128,id>>7,65,66,0]))}
 syncPresets()
 }""")
 p.wait_for_function('summary==="512 synced"',timeout=12000)
 assert p.evaluate("calls.length===512&&calls.every(([fn,id,v],i)=>fn===13&&id===i&&v===1)&&data.p===130&&data.s===2")
 p.reload()
 assert p.evaluate("Object.keys(presetLabels).length===512&&presetLabels[511]==='AB'")
 # Reproduce 010 -> 015 with a late reply from the previous preset.
 p.evaluate("""()=>{
 window.calls=[]
 window.Rig={send:(...m)=>calls.push(['cc',...m]),query:(...m)=>calls.push(['read',...m]),recallPreset:i=>calls.push(['recall',i])}
 connected(true,'M-VAVE',true)
 data.p=10
 toggleOutput()
 go(0)
 }""")
 p.locator('.seg button').nth(1).click()
 p.locator('.grid button').nth(7).click()
 p.wait_for_function('check?.started')
 p.evaluate('packet(13,[10,0,66,0])')
 assert p.evaluate('link==="Checking"')
 p.wait_for_function('check?.secondRead&&check.sceneRequested')
 p.evaluate('packet(13,[15,0,82,101,99,116,111,0]);packet(12,[2])')
 assert p.evaluate("data.p===15&&data.s===2&&link==='Live'&&JSON.stringify(calls.filter(c=>c[0]!=='read'))==='[[\"recall\",15]]'")
 p.evaluate("preset(17)")
 p.wait_for_function('check?.started')
 p.evaluate('packet(13,[15,0,82,0])')
 p.wait_for_function('check?.secondRead&&check.sceneRequested')
 p.evaluate('packet(13,[15,0,82,0]);packet(12,[2])')
 assert p.evaluate("data.p===15&&link==='Mismatch'&&details.includes('FM3 SysEx')&&calls.filter(c=>c[0]==='recall').length===2")
 p.evaluate('go(4);window.calls=[]')
 p.select_option('#presetMode','pc')
 messages=p.evaluate('()=>{window.calls=[];preset(386);return calls.slice()}')
 assert messages==[['cc',176,0,3],['cc',192,2,0]],messages
 p.reload()
 p.set_viewport_size(dict(width=390,height=840))
 p.evaluate("""()=>{
 window.Rig={query:()=>{},tunerPower:on=>window.enabled=on,tunerRead:()=>window.polls++}
 window.polls=0
 connected(true,'Test',true)
 toggleOutput()
 go(5)
 }""")
 p.wait_for_function("check?.sceneRequested")
 p.evaluate("""()=>{
 packet(13,[17,0,...Array.from('AC-20 Deluxe',c=>c.charCodeAt(0))]);packet(12,[6])
 sceneLabels['17-6']='Gemini'
 packet(19,[46,0,65,58,0,66,62,0,64,66,0,66,70,0,64,78,0,65,118,0,65,94,0,64,18,1,65])
 }""")
 assert 'AC-20 Deluxe' in p.inner_text('.stageTitle') and 'Gemini' in p.inner_text('.head')
 assert 'Bassguy' not in p.inner_text('.head')
 p.screenshot(path='/tmp/live9.png')
 p.get_by_text('Tuner',exact=True).click()
 p.click('#powertrue')
 p.wait_for_function("polls>0")
 p.evaluate('packet(1,[25,0,35,0,2,0,110,109,92,16,4,0,0,0,0])')
 assert '37.8 Hz' in p.inner_text('#reading')
 p.evaluate('packet(1,[25,0,35,0,2,0,0,0,112,22,4,0,0,0,0])')
 assert '110.0 Hz' in p.inner_text('#reading')
 p.wait_for_function("Math.abs(document.querySelector('#needle').getBoundingClientRect().x+2-innerWidth/2)<2")
 p.screenshot(path='/tmp/tuner9.png')
 p.click('#powerfalse')
 assert p.get_attribute('#powerfalse','aria-pressed')=='true'
 assert p.get_attribute('#powertrue','aria-pressed')=='false'
 p.evaluate('report(0,5,63)')
 assert p.inner_text('#note')=='—'
 p.wait_for_timeout(600)
 p.evaluate('report(0,5,63)')
 assert p.get_attribute('#powertrue','aria-pressed')=='true'
 p.click('.tools button')
 p.evaluate('stopNames();resetCheck();checkLink("watch")')
 p.wait_for_function("check?.sceneRequested")
 p.evaluate("packet(13,[18,0,78,101,119,0]);packet(12,[1]);packet(19,[71,0,65])")
 assert 'New' in p.inner_text('.stageTitle') and 'AC-20 Deluxe' not in p.inner_text('.stageTitle')
 assert p.locator('.rack .stomp').count()==1 and 'Delay 2' in p.inner_text('.rack')
 p.reload()
 p.evaluate('preset(10);scene(3);go(2)')
 for w,h in [(320,680),(390,840),(730,780),(1280,800),(800,360)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.screenshot(path='/tmp/pedals%d.png'%w)
  assert p.eval_on_selector('.boardList','m=>m.scrollWidth<=m.clientWidth')
 p.set_viewport_size(dict(width=390,height=840))
 p.get_by_text('Arrange',exact=True).click()
 p.locator('.organize').nth(1).locator('button').first.click()
 p.locator('.organize').nth(1).locator('button').nth(1).click()
 p.get_by_text('Done',exact=True).click()
 p.get_by_text('★ Pinned 1').click()
 assert p.locator('.face').count()==1 and 'Drive' in p.inner_text('.face')
 p.locator('.face').click()
 assert p.locator('.face').get_attribute('aria-pressed')=='false'
 p.locator('.port').click()
 p.locator('.options button').nth(1).click()
 p.wait_for_function("channel(0)===1")
 assert 'Rat Distortion' in p.inner_text('.face')
 p.reload()
 p.evaluate('go(2)')
 assert 'Rat Distortion' in p.locator('.face').first.inner_text()
 p.evaluate('preset(11)')
 assert p.evaluate('layout().pins.length')==0
 p.evaluate("window.Rig={query:()=>{}};live=feedback=true;go(2);packet(19,[71,0,64,94,0,65])")
 assert p.locator('.face').count()==2 and 'Delay 2' in p.inner_text('.boardList')
 # Gear matches stay scoped to a block family, instance and channel.
 assert p.evaluate("lookupGear('Delay','Analog Stereo').id!==lookupGear('Chorus','analog stereo').id")
 assert p.evaluate("!lookupGear('Drive','T808 OD Extra')")
 p.evaluate('openGear(ids.indexOf(71))')
 p.locator('#gear input').fill('2290')
 p.get_by_text('Use label',exact=True).click()
 assert p.evaluate("identify(ids.indexOf(71)).manual && !identify(ids.indexOf(71),1).item && !identify(2).item")
 p.click('#gear .row button')
 p.wait_for_function("document.querySelector('.boardList').innerText.includes('Manual')")
 p.evaluate("known[ids.indexOf(71)]={0:'Digital Mono'};render()")
 assert 'Mono digital delay' in p.inner_text('.boardList') and 'Manual' not in p.inner_text('.boardList')
 p.reload()
 p.evaluate('go(2);openGear()')
 p.screenshot(path='/tmp/gear11.png')
 p.get_by_text('Classic',exact=True).click()
 p.click('#gear .row button')
 p.wait_for_function("!document.querySelector('.face .gearArt')")
 p.reload()
 assert p.evaluate('data.classic')
 p.evaluate('go(2);openChannels(0)')
 p.screenshot(path='/tmp/ch11.png')
 p.get_by_text('Gear library',exact=True).click()
 p.get_by_text('Realistic',exact=True).click()
 p.click('#gear .row button')
 p.wait_for_function("document.querySelector('.options .gearArt')")
 p.screenshot(path='/tmp/ch11.png')
 p.evaluate('sheet.close()')
 p.wait_for_function('selected===-1')
 p.evaluate('openGear()')
 p.wait_for_function("Array.from(document.querySelectorAll('#catalog img')).every(i=>i.complete&&i.naturalWidth>0)")
 assert p.locator('#catalog img').count()==p.evaluate("gearDB.length")
 p.fill('#gear input','Ibanez TS-808')
 p.locator('.enlarge').first.click()
 p.wait_for_function("document.querySelector('#portrait img').naturalWidth>0")
 p.screenshot(path='/tmp/brandTS.png')
 assert p.evaluate("backView() && drawer.open && !document.querySelector('#portrait').open")
 p.fill('#gear input','Marshall JCM800')
 p.locator('.enlarge').first.click()
 p.wait_for_function("document.querySelector('#portrait img').naturalWidth>0")
 p.screenshot(path='/tmp/brandJCM.png')
 p.click('#portrait button')
 p.fill('#gear input','Drive')
 p.screenshot(path='/tmp/brandLibrary.png')
 # Local artwork and prompt workflow, including the Android chunk callback.
 import base64
 p.set_viewport_size(dict(width=390,height=840))
 p.reload()
 p.evaluate('go(2);openGear()')
 p.wait_for_function('!!artDB')
 p.fill('#gear input','T808 Mod')
 p.locator('.enlarge').first.click()
 p.screenshot(path='/tmp/add13.png')
 p.click('#promptTools summary')
 assert '1024 × 1024' in p.input_value('#promptText')
 p.evaluate("window.Rig={copyPrompt:s=>{window.copied=s;copyResult(true)}}")
 p.click('#promptTools button')
 assert p.evaluate("copied.includes('Ibanez')")
 assert 'Finish — New.' in p.input_value('#promptText')
 p.fill('#promptText',p.input_value('#promptText')+'\nKeep the knobs black.')
 for i,name in [(1,'Subtly aged'),(3,'Relic'),(0,'New'),(2,'Vintage')]:
  p.check(f'#finishes input[value="{i}"]')
  p.click('#promptTools button')
  prompt=p.evaluate('copied')
  assert prompt.count('Finish — ')==1 and 'Finish — '+name+'.' in prompt
  assert prompt.endswith('Keep the knobs black.')
 p.get_by_text('Reset text',exact=True).click()
 assert 'enclosure edges' in p.input_value('#promptText') and 'Keep the knobs black.' not in p.input_value('#promptText')
 p.screenshot(path='/tmp/finish15.png')
 p.click('#promptTools summary')
 p.set_input_files('#artFile',dict(name='bad.png',mimeType='image/png',buffer=b'bad image'))
 p.wait_for_function("document.querySelector('#artNote').textContent.includes('Invalid')")
 p.set_input_files('#artFile','/tmp/add13.png')
 p.wait_for_selector('#saveArt')
 p.click('#artActions button:last-child')
 assert p.evaluate('!customArt.size')
 p.evaluate('window.Rig.pickArt=t=>window.ticket=t')
 p.click('#addArt')
 p.evaluate("picked(ticket,'')")
 assert p.is_enabled('#addArt')
 p.click('#addArt')
 p.evaluate("b=>{artChunk(ticket,b);picked(ticket)}",base64.b64encode(open('/tmp/add13.png','rb').read()).decode())
 p.click('#saveArt')
 p.wait_for_function("customArt.size===1 && document.querySelector('#artNote').textContent.includes('Saved')")
 p.reload()
 p.wait_for_function("customArt.size===1")
 p.evaluate('preset(10);scene(0);go(2)')
 p.wait_for_function("document.querySelector('.face[data-block=\"0\"] img').src.startsWith('blob:')")
 p.evaluate("openGear();inspectGear(0)")
 assert '1536 × 1024' in p.input_value('#promptText')
 assert 'Finish — Vintage.' in p.input_value('#promptText') and 'cabinet corners' in p.input_value('#promptText')
 assert p.get_attribute('#portrait img','src').startswith('data:')
 p.click('#portrait button')
 p.fill('#gear input','T808 Mod')
 p.locator('.enlarge').first.click()
 assert p.get_attribute('#portrait img','src').startswith('blob:')
 p.get_by_text('Restore original',exact=True).click()
 p.click('#saveArt')
 p.wait_for_function("!customArt.size")
 assert p.get_attribute('#portrait img','src').startswith('data:')
 # Stage uses the full custom image, even in short landscape layouts.
 p.click("#portrait button")
 p.click("#gear .row button")
 p.evaluate("""async ()=>{
  const g=identify(8).item
  const full=await (await fetch(artworkURL())).blob()
  function artworkURL(){artwork(g);return portraits.get(g)}
  cacheArt(g.id,{full,thumb:full})
  go(5)
 }""")
 for w,h in [(405,700),(320,680),(800,360),(1280,800)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_function("document.querySelector('.head img')?.naturalWidth")
  assert p.eval_on_selector('.head',"""m=>{
   const i=m.querySelector('img')
   return i.src===customArt.get(identify(8).item.id).full&&getComputedStyle(i).objectFit==='cover'
    &&i.offsetWidth>=m.clientWidth&&i.offsetHeight>=m.clientHeight
    &&m.querySelector('.caption').offsetHeight<=m.clientHeight
  }""")
 p.click('.head')
 assert p.locator('#channels').is_visible()
 # FM3 preset 017 is not sufficient evidence to label an amp. Require the block value.
 p.reload()
 p.set_viewport_size(dict(width=1280,height=900))
 p.evaluate("""()=>{
  window.calls=[];window.Rig={query:(...a)=>calls.push(a)}
  data.performance=true;live=feedback=true;data.p=activeSlot=17;activeName='AC-20 Deluxe';data.s=0
  sceneLabels['17-0']='12AX7 Treble';lastActive=Date.now()
  go(5);packet(19,[58,0,68]);readAmp(true)
  window.ampBurst=(n)=>{
   packet(116,[58,0,9,0,7])
   packet(117,[0,2,...Array(18).fill(0),n&127,n>>7,0])
   packet(117,[1,2,0,0,0,0,0,0]);packet(118,[])
  }
 }""")
 assert p.evaluate("calls.some(m=>m[0]===31&&m[1]===58)&&!calls.some(m=>m[0]===1&&m[1]===58)")
 assert 'Model unknown' in p.inner_text('.head')
 p.evaluate("packet(116,[58,0,20,0,7]);packet(117,[0,2,...Array(21).fill(0)]);packet(118,[])")
 assert not p.evaluate('model(8)')
 for ch,ordinal in [(0,142),(1,237),(3,129),(2,180)]:
  p.evaluate(f"packet(11,[58,0,{ch}]);readAmp(true);ampBurst({ordinal})")
  assert 'Morgan AC20' in p.inner_text('.head')
 assert p.evaluate("model(8)==='AC-20 12AX7 Treble'")
 p.click('.head')
 assert p.inner_text('.options').count('Morgan AC20')==4
 p.screenshot(path='/tmp/ac20channels.png')
 p.click('#channels .row button')
 p.evaluate('invalidate();packet(19,[58,0,64]);readAmp(true);ampBurst(0)')
 assert 'Fender Bassman' in p.inner_text('.head')
 p.click('.head')
 p.get_by_text('Gear library',exact=True).click()
 p.fill('#gear input','Morgan')
 p.get_by_text('Label all channels',exact=True).click()
 assert p.evaluate("letters.split('').every((_,c)=>gearLabel(8,c)==='Manual · Morgan AC20')")
 p.get_by_text('Use FM3',exact=True).click()
 assert p.evaluate("gearLabel(8)==='Fender Bassman'")
 p.evaluate('invalidate();packet(19,[58,0,64]);readAmp(true);packet(19,[58,0,66]);ampBurst(0)')
 assert not p.evaluate('model(8)')
 # FM3 12 x 4 routing reply, including a split, a shunt and a merge.
 p.reload()
 p.set_viewport_size(dict(width=920,height=650))
 p.evaluate("""()=>{
  window.calls=[];window.Rig={query:(...args)=>calls.push(args)}
  live=feedback=true;activeSlot=data.p=17;activeName='AC-20 Deluxe';lastActive=Date.now()
  go(5)
  window.status17=[46,0,64,62,0,66,66,0,66,70,0,64,71,0,64,78,0,64,94,0,64,106,0,64,118,0,64,38,1,64,58,0,68]
  packet(19,status17)
  window.grid17=Array(600).fill(0);grid17[0]=46
  function cell(col,row,id,mask=1,shunt=false){
   let start=2533+32*(4*col+row)
   let value=(id<<20)|(shunt?0x4000:0)|(mask<<4)
   for(let i=0;i<32;i++){
    let j=start+i
    grid17[Math.floor(j/7)]|=((value>>>(31-i))&1)<<(6-j%7)
   }
  }
  cell(0,0,37,0);cell(1,0,94);cell(2,0,46);cell(3,0,118);cell(4,0,58)
  cell(5,0,62);cell(6,0,78);cell(7,0,70);cell(7,1,71)
  cell(8,0,66);cell(8,1,1,2,true);cell(9,0,106,3);cell(10,0,166);cell(11,0,42)
  data.performance=false;syncBlocks()
  packet(1,grid17)
 }""")
 assert p.evaluate("calls.some(c=>c.join()==='1,0,46')")
 assert p.evaluate("orderedBlocks().map(i=>ids[i])")==[94,46,118,62,78,70,71,66,106,166]
 assert p.locator('.rack .branch').count()==3
 p.screenshot(path='/tmp/stage17.png')
 p.evaluate("readAt-=6000;syncBlocks();packet(19,[])")
 assert p.locator('.rack .stomp').count()==10 and p.text_content('#stageStatus')=='Last known'
 p.evaluate("switchFX(0)")
 assert p.evaluate('!calls.some(c=>c[0]===10)')
 p.evaluate("packet(19,status17)")
 assert p.text_content('#stageStatus')!='Last known'
 p.get_by_text('Flow',exact=True).click()
 assert p.locator('.flowCell').count()==13
 p.evaluate("document.querySelector('.liveFlow').scrollLeft=550;notice('')")
 p.screenshot(path='/tmp/route17.png')
 p.evaluate('go(2)')
 assert 'Wah 1' in p.locator('.face').first.inner_text()
 p.evaluate('go(8);packet(19,status17);packet(15,[2])')
 assert p.locator('.loopPads button').first.is_disabled()
 p.click('#armLoop')
 p.get_by_text('Reverse',exact=True).click()
 assert p.evaluate("calls.filter(c=>c[0]===15&&c[2]!==127).length===1&&calls.some(c=>c.join()==='15,0,4')")
 p.evaluate('packet(15,[18])')
 p.screenshot(path='/tmp/looper17.png')
 p.evaluate('loopTime-=2000;drawLoop();pressLoop(0)')
 assert p.evaluate("!loopArmed&&!calls.some(c=>c[0]===15&&c[2]===0)")
 p.evaluate("go(5);invalidate();packet(1,grid17)")
 assert p.evaluate("!routing.length&&!readAt")
 # Stage-only visibility, order, scene cache and Wah confirmation.
 p.reload()
 p.set_viewport_size(dict(width=405,height=800))
 p.get_by_text('Set up',exact=True).last.click()
 p.check('#hideCab')
 p.screenshot(path='/tmp/setup18.png')
 p.reload()
 p.evaluate("""()=>{
  window.calls=[]
  window.Rig={send:(...args)=>calls.push(args),query:(...args)=>calls.push(args)}
  live=feedback=true;data.p=activeSlot=123;activeName='T';data.s=0;lastActive=Date.now()
  window.firstScene=[62,0,64,118,0,65,94,0,65,66,0,64]
  window.secondScene=[62,0,64,118,0,64,94,0,64,66,0,65]
  window.wah=ids.indexOf(94)
  go(5);packet(19,firstScene)
 }""")
 assert 'Cab 1' not in p.inner_text('.rack') and p.evaluate('blocks[ids.indexOf(62)].on')
 assert 'Wah 1' in p.locator('.rack button').first.inner_text()
 assert p.evaluate("!calls.some(c=>c[0]===10)")
 p.evaluate("switchFX(wah)")
 p.wait_for_function("calls.some(m=>m.join()==='10,94,127')")
 assert p.evaluate("calls.some(m=>m.join()==='10,94,0')")
 p.evaluate("packet(10,[94,0,0])")
 assert p.evaluate("blocks[wah].on&&!awaiting[wah]")
 p.evaluate("assignCC(wah,73);switchFX(wah)")
 assert p.evaluate("calls.some(m=>m.join()==='176,73,0')")
 p.evaluate("packet(19,firstScene);go(2)")
 assert 'Cab 1' in p.inner_text('.boardList')
 p.evaluate("movePedal(0,-1);go(5)")
 assert 'Drive 1' in p.locator('.rack button').first.inner_text()
 p.evaluate("calls=[];scene(1);packet(19,firstScene)")
 assert p.evaluate("stale&&calls[0].join()==='12,0,1'")
 p.wait_for_function("calls.some(m=>m[0]===19)")
 p.evaluate("packet(19,secondScene)")
 p.wait_for_function('check?.sceneRequested')
 p.evaluate("packet(13,[123,0,84]);packet(12,[1])")
 assert p.evaluate("sceneCache.has(1)")
 assert p.evaluate("()=>{scene(0);return cachedPreview&&stale&&!blocks[wah].on}")
 assert p.evaluate("()=>{scene(1);return cachedPreview&&stale&&blocks[wah].on}")
 p.evaluate("invalidate()")
 assert p.evaluate("!sceneCache.size&&!cachedPreview")
 # v0.12 Simulated FM3 state, Undo and position across views.
 p.reload()
 p.set_viewport_size(dict(width=920,height=650))
 p.evaluate("""()=>{
  window.calls=[];window.Rig={query:(...a)=>calls.push(a)}
  live=feedback=true;data.p=activeSlot=17;activeName='AC-20 Deluxe';lastActive=Date.now()
  data.autoWah=true;data.hideCab=false
  go(5);window.status19=[46,0,64,62,0,66,66,0,66,70,0,64,71,0,64,78,0,64,94,0,64,106,0,64,118,0,64,38,1,64,58,0,68]
  packet(19,status19)
  window.marker19=()=>packet(1,[25,0,38,1,14,0,0,0,0,120,3,0,0,0,0])
  packet(15,[2]);marker19();paintPosition()
 }""")
 assert p.evaluate("cachedGrid&&routing.length===13")
 assert 'AUTO' in p.inner_text('.rack')
 assert '50%' in p.inner_text('#loopMini')
 p.screenshot(path='/tmp/stage19.png')
 p.click('#loopMini')
 p.evaluate('packet(19,status19);packet(15,[2]);marker19();paintPosition()')
 assert 'FM3 50%' in p.inner_text('#clockFace')
 p.click('#armLoop')
 p.screenshot(path='/tmp/loop19.png')
 p.get_by_text('Undo',exact=True).click()
 assert p.evaluate("calls.some(c=>c.join()==='15,0,2')")
 p.evaluate("go(5);loopSent=0;packet(15,[2]);data.map['0-176-75']=14;receive(176,75,127)")
 assert p.evaluate("calls.some(c=>c.join()==='15,0,4')")
 p.evaluate("loopTime-=2200;paintPosition()")
 assert p.is_hidden('#stageProgress')
 p.evaluate("calls=[];openChannels(8);chooseChannel(1)")
 p.wait_for_function("calls.filter(c=>c.join()==='11,58,1').length===2")
 p.evaluate('packet(11,[58,0,1])')
 assert p.evaluate('!channelJob&&channel(8)===1')
 # Scan reads only after confirmation and restores original channel.
 p.reload()
 p.evaluate("""()=>{
  window.calls=[];live=feedback=true;data.p=activeSlot=32;activeName='Test';lastActive=Date.now()
  window.cur=2;window.confirm=()=>true
  window.Rig={query:(fn,id,v)=>{
   calls.push([fn,id,v])
   if(fn===19)queueMicrotask(()=>packet(19,[118,0,64+2*cur]))
   if(fn===11){if(v!==127)cur=v;queueMicrotask(()=>packet(11,[118,0,cur]))}
   if(fn===1&&id===118)setTimeout(()=>packet(1,[31,0,118,0,0,0,0,0,0,0,0,0,0,2,0,32,80,64]),15)
  }}
  go(5);packet(19,[118,0,68]);openChannels(0)
 }""")
 p.get_by_text('Scan all channels',exact=True).click()
 p.wait_for_function("!scanning&&cur===2&&known[0]?.[3]==='AB'",timeout=8000)
 assert p.evaluate("calls.filter(c=>c[0]===11&&c[2]!==127).map(c=>c[2])")==[0,1,2,3,2]
 p.reload()
 assert p.evaluate("()=>{live=true;activeSlot=data.p=32;activeName='Test';return gearLabel(0,0)==='Cached · AB'}")
 assert p.evaluate("()=>{data.p=activeSlot=33;return !gearLabel(0,0)}")
 # Fallback runs only for a measured take. Half speed and reverse are cumulative.
 p.reload()
 p.evaluate('go(8);simulate(0);if(clock.start==null)throw Error("Missing start");clock.start-=10000;simulate(0);clock.at-=2500;paintPosition()')
 assert p.evaluate('clock.length>=10000&&Math.abs(progressAt(performance.now())-.25)<.05')
 p.evaluate('simulate(5);simulate(4);clock.at-=2000')
 assert p.evaluate('Math.abs(progressAt(performance.now())-.15)<.05')
 p.evaluate('go(5);paintPosition()')
 assert '~' in p.inner_text('#loopMini')
 for w,h in [(320,680),(390,840),(800,360),(1280,800)]:
  p.set_viewport_size(dict(width=w,height=h))
  assert p.eval_on_selector('.tools','m=>m.scrollWidth<=m.clientWidth+1')
 # Filtered preparation and offline snapshots
 p.reload()
 p.set_viewport_size(dict(width=405,height=820))
 p.evaluate("""()=>{
  data.presetMode='auto';window.log20=[];window.slot20=20;window.sc20=3
  window.confirm=()=>true
  window.Rig={recallPreset:p=>{slot20=p;sc20=0;log20.push(['preset',p])},query:(fn,id,v)=>{
   log20.push([fn,id,v])
   let d
   if(fn===13){let n=v?id:slot20;d=[n%128,n>>7,84,0]}
   if(fn===12){if(v!==127)sc20=v;d=[sc20]}
   if(fn===14)d=[v,65+v,0]
   if(fn===19)d=[118,0,64+(sc20%2)]
   if(fn===1&&id===118)d=[31,0,118,0,0,0,0,0,0,0,0,0,0,2,0,32,80,64]
   if(fn===1&&id===0){d=Array(582).fill(0);d[0]=46
    for(let i=0;i<12;i++){const j=2533+i;d[Math.floor(j/7)]|=((118>>(11-i))&1)<<(6-j%7)}}
   if(d)queueMicrotask(()=>packet(fn,d))
  }}
  live=feedback=true;data.fav=[17,400];data.prepared={};go(1);plan()
 }""")
 assert p.evaluate("targets(prefs)")==[17,400]
 assert p.evaluate("targets({...prefs,scope:'user'}).length") ==128
 assert p.evaluate("targets({...prefs,scope:'factory'}).at(-1)")==383
 p.screenshot(path='/tmp/preset20.png')
 p.evaluate("beginSync({...prefs,depth:0,skip:false})")
 assert p.evaluate('log20.filter(c=>c[0]===13).map(c=>c[1])')==[17,400]
 assert p.evaluate("!log20.some(c=>c[0]==='preset')")
 p.evaluate("""()=>{
  plan(17);beginSync(planner.settings)
 }""")
 p.wait_for_function("slot20===17")
 p.evaluate('prep.stop=true')
 p.wait_for_function("!prep",timeout=10000)
 assert p.evaluate('slot20===20&&sc20===3&&data.resumeSync.list.join()==="17"')
 p.evaluate("()=>{plan();beginSync(data.resumeSync.options,data.resumeSync.list)}")

 p.wait_for_function("!prep",timeout=20000)
 assert p.evaluate("slot20===20&&sc20===3&&stored(17)?.depth===2&&data.pedalLayouts.fm317.models['118-0']==='AB'")
 assert p.evaluate("todo(prefs)") ==[400]
 p.reload()
 p.evaluate("""()=>{
  window.calls=[];window.Rig={query:(...a)=>calls.push(a)}
  data.p=activeSlot=17;activeName='T';live=feedback=true;go(5);scene(1)
 }""")
 assert p.evaluate("cachedPreview&&!blocks[0].on&&sceneTitle(1)==='B'")
 p.evaluate('switchFX(0)')
 assert p.evaluate("calls.some(a=>a.join()==='10,118,0')&&awaiting[0].on")
 assert p.locator('.rack button').first.get_attribute('aria-pressed')=='true'
 p.reload()
 p.set_viewport_size(dict(width=390,height=830))
 p.evaluate("""()=>{
  window.Rig={query:()=>{},copyDiagnostics:s=>window.copied=s}
  live=feedback=true;go(4)
  askFM3(11,58,127);packet(11,[58,0,3]);askFM3(31,58,0);askFM3(19)
 }""")
 p.get_by_text("MIDI diagnostics",exact=True).click()
 p.wait_for_function("document.querySelector('#trace strong')!==null",timeout=5000)
 p.locator('#copyLog').evaluate("e=>e.closest('details').scrollIntoView()")
 p.screenshot(path='/tmp/diag21.png')
 p.click('[data-log=RX]')
 assert 'Channel D' in p.inner_text('#trace') and 'SENT' not in p.inner_text('#trace')
 p.click('#copyLog')
 assert p.evaluate("copied.includes('SENT')&&copied.includes('RECEIVED')&&copied.includes('No status reply')")
 p.get_by_text('Clear log',exact=True).click()
 assert p.is_disabled('#copyLog')
 # Performance defaults and read-only discovery across reconnects
 p.evaluate("localStorage.clear()")
 p.reload()
 p.set_viewport_size(dict(width=405,height=830))
 assert p.evaluate('data.performance')
 p.evaluate("""()=>{
  window.log22=[];window.Rig={query:(f,b,v)=>{
   log22.push([f,b,v])
   const d=f===13?[17,0,84,0]:f===19?[58,0,70,118,0,64]:f===1&&b===118?[31,0,118,0,0,0,0,0,0,0,0,0,0,2,0,32,80,64]:null
   if(d)queueMicrotask(()=>packet(f,d))
  }}
  live=feedback=true;data.p=activeSlot=17;activeName='T';lastActive=Date.now()
  go(5);packet(19,[58,0,70,118,0,64]);syncBlocks();openChannels(8);packet(11,[58,0,3]);sheet.close()
 }""")
 assert p.evaluate('!log22.some(([f])=>f===31||f===1)')
 p.evaluate("go(4);modelTools();probe(-1)")
 assert 'No usable' in p.inner_text('#result22')
 assert p.evaluate("cachedName(0,0)==='AB'&&!log22.some(([f,b])=>f===31||f===1&&!b)")
 p.evaluate("log22=[];probe(-1)")
 assert p.evaluate("log22.filter(([f])=>f===1).length===1&&log22.some(m=>m.join()==='1,58,6')")
 p.screenshot(path='/tmp/tools22.png')
 p.evaluate("probe(2)")
 assert '2 supported blocks' in p.inner_text('#result22')
 p.evaluate("window.confirm=()=>false;probe(7)")
 assert p.evaluate('!log22.some(([f])=>f===31)')
 # An ambiguous short amp reply must never overwrite a verified name.
 p.evaluate("""()=>{
  const original=Rig.query
  window.fakeName='AC-20 12AX7 Treble'
  Rig.query=(fn,id,v)=>{
   if(fn!==1||id!==58)return original(fn,id,v)
   const bits=Array.from(fakeName,c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join('')
   const body=bits.match(/.{1,7}/g).map(b=>parseInt(b.padEnd(7,'0'),2))
   queueMicrotask(()=>packet(1,[31,0,58,0,6,0,0,0,0,0,0,0,0,fakeName.length,0,...body]))
  }
 }""")
 p.evaluate('probe(5)')
 assert p.evaluate("cachedName(8,3)==='AC-20 12AX7 Treble'&&gearLabel(8,3)==='Morgan AC20'")
 p.evaluate("fakeName='59 Bassguy Bright';probe(5)")
 assert 'Unverified' in p.inner_text('#result22')
 assert p.evaluate("cachedName(8,3)==='AC-20 12AX7 Treble'")
 p.evaluate("planner.close();go(6);syncBlocks();retryGrid()")
 assert p.evaluate("!log22.some(([f,id])=>f===1&&id===0)")
 p.evaluate("""()=>{
  data.pedalLayouts.fm317={order:[],pins:[],models:{'70-0':'MONO','118-0':'Rat Distortion','58-3':'AC-20'},labels:{'70-0':'manual'}}
  delete data.delayModelV6;save()
 }""")
 p.reload()
 assert p.evaluate("Object.keys(data.pedalLayouts.fm317.models).join()==='58-3'&&data.pedalLayouts.fm317.labels['70-0']==='manual'")
 p.evaluate("""()=>{
  window.calls=[];window.Rig={query:(...a)=>calls.push(a)}
  live=feedback=true;data.p=activeSlot=17;activeName='AC-20 Deluxe'
  packet(19,[118,0,64,70,0,64]);readName(0)
  packet(1,[31,0,118,0,0,0,78,0,0,0,0,0,0,15,0,41,24,46,66,2,17,82,115,58,27,110,39,35,37,94,110,0,0])
  readName(2)
  packet(1,[31,0,70,0,7,0,78,0,0,0,0,0,0,5,0,38,83,105,100,120,0])
 }""")
 assert p.evaluate("!model(0)&&!model(2)&&calls.some(c=>c.join()==='1,70,6')&&diagnostics.some(e=>e.dir==='Unverified')")
 p.evaluate("packet(1,[31,0,70,0,6,0,0,0,0,0,0,0,0,2,0,32,80,64])")
 assert p.evaluate("model(2)==='AB'")
