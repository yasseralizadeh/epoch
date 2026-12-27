const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const read=f=>fs.readFileSync('dist/'+f+'.js','utf8')
const app=read('app')
for(const lang of ['en','fa']){
 const c=vm.createContext({console,window:{},document:{querySelectorAll:()=>[],getElementById:()=>null,addEventListener:()=>{}},URLSearchParams,location:{search:'?lang='+lang},localStorage:{},sample:rows=>rows[Math.floor(Math.random()*rows.length)],assert,exists:url=>url&&fs.existsSync('dist/'+url.split('?')[0])})
 for(const file of ['d3.min','library','expand','places','dates','geography','sound','dated-human','human-sound','people','milestones','modern-sound','stories','collections','reading-data','expanded','opening','fa-data','fa-recordings','datelines','language','documentary']){
  if(file==='expanded')vm.runInContext('var recordTime=x=>x.m?-x.v:x.v',c)
  vm.runInContext(read(file).split('function storyControls()')[0].replace('const recordTime=', 'var recordTime='),c,{filename:file})
 }
 c.epochLanguage=c.window.epochLanguage
 vm.runInContext(app.slice(0,app.indexOf('function transfer('))+app.slice(app.indexOf('function stopAudio()'),app.indexOf('let blocked=')),c)
 vm.runInContext(app.slice(app.indexOf('function nextPersianRecording('),app.indexOf('function continueTour('))+app.slice(app.indexOf('function readyForNextScene()'),app.indexOf('function animate(now)')),c)
 vm.runInContext(`
 const dialog={open:true},ambient={load(){},pause(){}},bed={load(){},pause(){},removeAttribute(){}}
 let voiceDelay,voiceReady,attempt=0,sliding=false,muted=false,paused=false,mode,exact,value,scene
 let played=[]
 function resumeAmbience(){played.push(ambient.src)}
 function clearTimeout(){}
 const rows=atlasRows.filter(x=>epochLanguage.track(x.id,x.line))
 let missed=[]
 for(const row of rows){
  const cue=epochLanguage.dateline(row)
  assert.ok(exists(cue),row.id+' missing dateline')
  assert.ok(exists(epochLanguage.track(row.id,row.line)))
  mode=row.m;exact=row.entry;value=row.v;scene={title:row.title,img:row.art}
  const prev=ambient.onended
  played=[];queueNarration();prev?.()
  if(played.length!==1||played[0]!==cue)missed.push([row.id,played[0],row.title])
  ambient.onended?.()
  assert.equal(played.length,2)
 }
 console.log(epochLanguage.lang,rows.length,'unmatched',missed.length,missed.slice(0,5))
 assert.equal(missed.length,0)
 for(const mode of [0,1,2]){
  for(let i=0;i<150;i++){
   const story=pickStory(mode)
   for(const [,line,id,row] of story.slides){
    assert.ok(exists(epochLanguage.dateline(row)))
    assert.ok(exists(epochLanguage.track(id,line)))
   }
  }
 }
 let playing=false,tourComplete=false,elapsed=0,blocked=true
 function controls(){}
 let nextRow
 function visitRecording(row){nextRow=row}
 assert.equal(readyForNextScene(),epochLanguage.lang==='en')
 if(epochLanguage.lang==='fa'){
  for(mode of [0,1,2]){
   const missing=orderedAtlas[mode].find(x=>!epochLanguage.recording(x.line))
   if(missing){
    const replacement=spokenStory({slides:[[missing.art,missing.line,missing.id,missing]]},mode)
    assert.equal(replacement.index,-1)
    assert.ok(replacement.slides.every(([img,line,id,row])=>epochLanguage.recording(line)&&epochLanguage.dateline(row)))
   }
   const list=dubbedRows(mode)
   for(let i=0;i<list.length;i++){
    const r=list[i]
    exact=r.entry;value=r.v;scene={title:r.title,img:r.art}
    nextPersianRecording(true)
    assert.equal(nextRow.id,list[(i+1)%list.length].id)
   }
   nextPersianRecording(false)
   assert.ok(tourComplete&&!playing)
  }
 }
 narrator={createBuffer:(channels,length,rate)=>{const array=new Float32Array(length);return {copyToChannel:(chunk,i,off)=>array.set(chunk,off),array}}}
 function buffer(n,val){return {length:n,numberOfChannels:1,sampleRate:1000,duration:n/1000,getChannelData:()=>new Float32Array(n).fill(val)}}
 const a=pacedClip(buffer(8500,2),'story',false,buffer(3700,1)).array
 assert.equal(a[180],1);assert.equal(a[4000],2);assert.equal(a[12499],2);assert.equal(a[12500],0)
 `,c)
}
