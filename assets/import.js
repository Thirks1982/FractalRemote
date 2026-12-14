// Both transports feed the same validated, local-only preview.
let presetParts=[],fileBatch=[],dumpJob=null
function finishFile(){
 const raw=presetParts.join('')
 presetParts=[]
 previewFile(Uint8Array.from(raw,c=>c.charCodeAt(0)))
}
function fileError(message){
 fileBatch=[]
 if(!planner.open)planner.showModal()
 planner.innerHTML='<h2>Preset import</h2><p></p><button onclick="planner.close()">Close</button>'
 planner.querySelector('p').textContent=message
}
function fileModel(block,c){
 const roster=FM3File.FM3_ROSTERS[block.toLowerCase()]
 return roster?.find(x=>x.value===c.type_id)?.name||c.type
}
function decodeSlot(record){
 const d=FM3File.decodeGen3PresetDump(record.raw,17)
 if(d.empty)return null
 if(!d.crc_valid||!d.grid?.length||!d.blocks?.length)throw Error('Invalid checksum or unsupported FM3 layout.')
 const slot=record.headerPayload[0]*128+record.headerPayload[1]
 const title=d.preset_name.trim()
 const models={},states=Array.from({length:8},()=>[]),lines=[]
 const grid=d.grid.filter(c=>!c.is_shunt).map(c=>({
  id:c.effect_id,col:c.col,row:c.row,parallel:d.grid.some(other=>other!==c&&other.col===c.col&&other.from_rows?.some(r=>c.from_rows?.includes(r)))
 }))
 const body=new DataView(d.decompressed_body.buffer,d.decompressed_body.byteOffset,d.decompressed_body.byteLength)
 for(const b of d.blocks){
  const eid=body.getUint16(b.offset-12,true),i=ids.indexOf(eid)
  if(i<0||!grid.some(c=>c.id===eid))continue
  const list=[]
  for(const [ch,c] of Object.entries(b.channels||{})){
   const name=fileModel(b.block,c)
   if(!name||!letters.includes(ch))continue
   models[gearKey(i,letters.indexOf(ch))]=name
   list.push(ch+' · '+name+' (#'+c.type_id+')')
  }
  if(list.length)lines.push(familyOf[i]+' '+instance[i]+'\n'+list.join('\n'))
  for(let s=0;s<8;s++){
   const ch=letters.indexOf(b.scene_channels?.[s]||'?')
   if(ch<0||!b.scene_bypass)continue
   states[s].push(eid&127,eid>>7,64+2*ch+Number(b.scene_bypass[s]))
  }
 }
 if(!states.every(a=>a.length))throw Error('No supported scene states for '+title)
 return {slot,title,models,lines,grid,states,labels:d.scene_names||[]}
}
function previewFile(bytes,expected){
 try{
  if(bytes.length>16777216)throw Error('Maximum file size is 16 MB.')
  const records=FM3File.parsePresetBank(bytes,17)
  if(records.length>512)throw Error('Too many presets.')
  fileBatch=records.map(decodeSlot).filter(Boolean)
  if(!fileBatch.length)throw Error('No populated FM3 presets.')
  const x=fileBatch[0]
  if(expected&&(fileBatch.length!==1||x.slot!==expected.slot||x.title!==expected.title))throw Error('Stored preset does not match the requested slot and name.')
  if(!planner.open)planner.showModal()
  planner.innerHTML=`<div class="row"><h2 class="sp">Import preview</h2><button onclick="fileBatch=[];planner.close()">Cancel</button></div>
  <p>${fileBatch.length} preset${fileBatch.length===1?"":"s"} · Local cache only. Replaces saved scene, routing and model data for these slots. Manual labels stay in place.</p>
  ${fileBatch.length===1?'<label>Destination slot <input id="fileSlot" type="number" min="0" max="511" value="'+(x.slot<=511?x.slot:data.p)+'"></label>':'<p>Bank uses the slot numbers in the file. Empty slots are skipped.</p>'}
  <div style="max-height:42vh;overflow:auto" id="fileList"></div>
  <button class="on" onclick="applyFile()">Save to app</button>`
  const list=$('#fileList')
  for(const item of fileBatch){
   const row=document.createElement('details')
   row.open=fileBatch.length===1
   const header=document.createElement('summary')
   header.textContent=(item.slot<=511?num(item.slot):'Buffer')+' · '+item.title
   const info=document.createElement('pre')
   info.style.whiteSpace='pre-wrap'
   info.textContent=item.labels.map((v,i)=>(i+1)+' · '+v).join('\n')+'\n\n'+item.lines.join('\n\n')
   row.append(header,info);list.append(row)
  }
 }catch(e){fileError('Could not import FM3 SysEx. '+e.message)}
}
function applyFile(){
 if(!fileBatch.length)return
 const destinations=fileBatch.map(x=>$('#fileSlot')?$('#fileSlot').valueAsNumber:x.slot)
 if(destinations.some(p=>!Number.isInteger(p)||p<0||p>511)||new Set(destinations).size!==destinations.length){alert('Choose unique slots from 0 to 511.');return}
 const next=JSON.parse(JSON.stringify(data))
 next.fm3Names={...presetLabels}
 fileBatch.forEach((x,n)=>{
  const p=destinations[n],name=x.title
  next.fm3Names[p]=name
  next.prepared[p]={title:name,labels:x.labels,states:x.states,depth:2,time:Date.now(),imported:true}
  const l=next.pedalLayouts['fm3'+p]??={pins:[],order:[]}
  l.models=x.models;l.cacheTitle=name
  l.grid={name,signature:Object.keys(unpackBlocks(x.states[0])).join(),cells:x.grid}
 })
 try{localStorage.setItem('rig1',JSON.stringify(next))}catch{alert('Storage full. Try a smaller bank.');return}
 Object.assign(data.pedalLayouts,next.pedalLayouts)
 data.prepared=next.prepared;data.fm3Names=next.fm3Names
 Object.assign(presetLabels,next.fm3Names)
 for(const p of destinations)for(let s=0;s<8;s++)delete sceneLabels[p+'-'+s]
 if(destinations.includes(data.p)){sceneCache.clear();known={};routing=[];restoreGrid()}
 fileBatch=[];planner.close();render();notice(destinations.length+' imported · no MIDI writes')
}
function importMenu(){
 if(prep)return
 if(!planner.open)planner.showModal()
 planner.innerHTML=`<div class="row"><h2 class="sp">FM3 presets</h2><button onclick="planner.close()">Close</button></div>
 <p>Choose an FM3-Edit .syx preset or bank. Review models and slots before saving locally.</p>
 <button class="on" onclick="Rig.pickPreset()">Open .syx file</button>
 <h2>Stored preset via MIDI</h2><p>Experimental read of the current saved slot. Use a wired MIDI interface. Large transfers may interrupt Bluetooth. Unsaved edits are excluded.</p>
 <button ${online()?'':'disabled'} onclick="readStored()">Read stored preset</button>`
}
async function readStored(){
 if(prep||!online())return
 resetCheck()
 const job=prep={lab:true}
 planner.innerHTML='<h2>Reading stored preset</h2><p id="dumpState">Checking current slot…</p><button onclick="prep.stop=true">Cancel</button>'
 try{
  const d=await currentRead(),slot=slotOf(d),title=decoded(d,2)
  $('#dumpState').textContent='Waiting for '+num(slot)+' · '+title
  const bytes=[]
  dumpJob=(fn,payload)=>{
   if(job.done||job.stop)return
   if(fn!==(bytes.length?fn===121?121:120:119)||bytes.length>65536){job.stop=true;return}
   const frame=[240,0,1,116,17,fn,...payload]
   bytes.push(...frame,frame.reduce((a,b)=>a^b,0)&127,247)
   job.done=fn===121
   $('#dumpState').textContent=num(slot)+' · '+bytes.length+' bytes'
  }
  askFM3(3,slot,0)
  const end=Date.now()+25000
  while(!job.done){guard();if(Date.now()>end)throw Error('No complete preset transfer. Try the file picker.');await waitMs(100)}
  guard();previewFile(Uint8Array.from(bytes),{slot,title})
 }catch(e){fileError(e.message)}
 finally{dumpJob=prep=receiver=null}
}
