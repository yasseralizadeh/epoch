// Choose a fresh anchor and grow a dated sequence around it. Multiple tags
// let an individual record take a different role on the next viewing.
let documentary=null,narrator,internalJump=false
const seenStories=[null,null,null]
const recordTime=x=>x.m?-x.v:x.v
function storyHistory(m){
 if(seenStories[m])return seenStories[m]
 try{
  const state=JSON.parse(localStorage.getItem('epochTrails1-'+m))
  if(state?.views&&state?.recent)return seenStories[m]=state
 }catch{}
 return seenStories[m]={views:{},recent:[],last:''}
}
function persistHistory(m){
 try{localStorage.setItem('epochTrails1-'+m,JSON.stringify(seenStories[m]))}catch{}
}
function viewedStory(x,spoken){
 const h=storyHistory(x.m)
 h.views[x.id]=(h.views[x.id]||0)+(spoken?1:.7)
 h.recent=[...h.recent,x.id].slice(-24)
 persistHistory(x.m)
}
// Human dates marked Now, and the 10,000-year stop, roll with the calendar.
for(const x of atlasRows)if(x.m===0&&x.art!=null&&!x.context&&!x.entry){
 const art=places[0].find(s=>s.img===x.art)
 if(art)x.v=art.lo
}
const orderedAtlas=[0,1,2].map(m=>atlasRows.filter(x=>x.m===m).sort((a,b)=>recordTime(a)-recordTime(b)))
const trailWords=atlasRows.map(x=>new Set((x.title+' '+x.line).toLowerCase().match(/[a-z]{5,}/g)?.filter(w=>!['among','before','beyond','along','across','around','first','their','where','between','these','other','still','today','large','early','after','through','under','during'].includes(w))||[]))
function overlap(a,b){
 let n=0
 for(const t of trailWords[a.id])if(trailWords[b.id].has(t))n++
 return n
}
function dubbedRows(m){
 return orderedAtlas[m].filter(x=>epochLanguage.recording(x.line))
}
function pickStory(m,forced){
 const fa=epochLanguage.lang==='fa'
 const candidates=fa?dubbedRows(m):orderedAtlas[m]
 const themes=Object.keys(storyTopics[m]).filter(t=>!fa||new Set(candidates.filter(x=>x.tags.includes(t)).map(x=>x.v)).size>=6)

 const all=candidates.filter(x=>[...x.tags].some(t=>themes.includes(t))),h=storyHistory(m)
 const novelty=x=>(h.views[x.id]||0)+(h.recent.includes(x.id)?5:0)
 const available=all.filter(x=>[...x.tags].some(t=>themes.includes(t)&&(themes.length===1||t!==h.last)))
 const min=Math.min(...available.map(novelty))
 const seed=forced||sample(available.filter(x=>novelty(x)<min+.5))
 const options=[...seed.tags].filter(t=>themes.includes(t)&&(themes.length===1||t!==h.last))
 const topic=sample(options.length?options:[...seed.tags])
 const [title,q1,q2,turn,end1,end2]=storyTopics[m][topic]
 const pool=all.filter(x=>x.tags.includes(topic))
 const length=sample([7,8,8,9])
 const chosen=[seed]
 function eligible(x){
  return !chosen.some(r=>r.v===x.v||r.title===x.title||r.art!=null&&r.art===x.art)
 }
 // Cover both ends of the thread. Fill the largest remaining gaps first,
 // rewarding language shared by a pair of neighbors and geographic variety.
 const rank=new Map(pool.map((x,i)=>[x.id,i/(pool.length-1)]))
 function select(target){
  const candidates=pool.filter(eligible)
  if(!candidates.length)return false
  const scores=candidates.map(x=>{
   const i=rank.get(x.id)
   const neighbors=chosen.slice().sort((a,b)=>Math.abs(rank.get(a.id)-i)-Math.abs(rank.get(b.id)-i)).slice(0,2)
   const shared=Math.min(2,Math.max(...neighbors.map(r=>overlap(x,r))))
   const different=chosen.every(r=>r.geo!==x.geo)
   const value=2*shared+(different?1:0)-Math.abs(i-target)*20-1.7*novelty(x)+Math.random()*3
   return {x,value}
  })
  chosen.push(scores.reduce((a,b)=>a.value>b.value?a:b).x)
  return true
 }
 if(rank.get(seed.id)>.14)select(0)
 if(rank.get(seed.id)<.86)select(1)
 while(chosen.length<length){
  const rs=chosen.map(x=>rank.get(x.id)).sort((a,b)=>a-b)
  let gap=-1,target
  for(let j=1;j<rs.length;j++)if(rs[j]-rs[j-1]>gap){gap=rs[j]-rs[j-1];target=(rs[j]+rs[j-1])/2}
  if(!select(target))break
 }
 chosen.sort((a,b)=>recordTime(a)-recordTime(b))
 h.last=topic
 const middle=Math.floor(chosen.length/2)
 const slides=chosen.map((x,i)=>{
  let clip=x.id
  if(x!==seed){
   if(!i)clip=sample([q1,q2])
   else if(i===chosen.length-1)clip=sample([end1,end2])
   else if(i===middle&&Math.random()<.7)clip=turn
  }
  if(fa&&clip!==x.id&&!epochLanguage.recording(storyPhrases[clip-atlasRows.length]))clip=x.id
  return [x.art,clip===x.id?x.line:storyPhrases[clip-atlasRows.length],clip,x]
 })
 return {title,slides,topic}
}
// Build the breathing room into the audio clock so pausing freezes it too.
function pacedClip(clip,line,last,cue){
 const lead=.18
 const rest=(last?1.15:line.endsWith('?')?1.05:.78)+Math.max(0,3.3-clip.duration)*.65
 const rate=clip.sampleRate
 const offset=Math.round(lead*rate)
 const speech=offset+(cue?cue.length+Math.round(.12*rate):0)
 const length=speech+clip.length+Math.ceil(rest*rate)
 const padded=narrator.createBuffer(clip.numberOfChannels,length,rate)
 for(let i=0;i<clip.numberOfChannels;i++){
  if(cue)padded.copyToChannel(cue.getChannelData(0),i,offset)
  padded.copyToChannel(clip.getChannelData(i),i,speech)
 }
 return padded
}
// Keep a translated story on its original slides when all have recordings.
// If a transition is missing, use that slide's own narration. If a scene
// itself is unavailable, choose a fully narrated story on the same scale.
function spokenStory(d,m){
 const slides=d.slides.map(slide=>{
  const [img,line,id,row]=slide
  if(epochLanguage.track(id,line))return slide
  if(epochLanguage.recording(row.line))return [img,row.line,row.id,row]
  return null
 })
 if(slides.every(Boolean))return {slides}
 return {...pickStory(m),index:-1}
}
function storyControls(){
 const d=documentary
 paintControls(!d.hold,d.hold?'Resume story':'Pause story')
 $('lucky').textContent='✦ Another story'
 $('step').textContent=d.source?d.title+' · '+(d.index+1)+' / '+d.slides.length:'Preparing narration…'
 $('bar').hidden=false
 const progress=d.source?(d.index+Math.min(1,(narrator.currentTime-d.start)/d.duration))/d.slides.length:0
 $('bar').style.transform='scaleX('+progress+')'
}
function endStory(finished=false){
 const d=documentary
 if(!d)return
 documentary=null
 if(d.source){d.source.onended=null;d.source.stop()}
 d.output?.disconnect()
 if(mode!==2&&scene)$('where').textContent=scene.place
 if(mode===2&&exact&&!internalJump&&finished){
  if(impacts.some(r=>r[1]===exact[1]))show(value,undefined,exact)
  else if(exact[2]||exact[3]){pin=exact.slice(2,4);readPin()}
 }
 if(d.before)for(const [id,txt] of Object.entries(d.before))$(id).textContent=txt
 $('lucky').textContent='✦ Another story'

 $('stage').removeAttribute('data-story')
 paused=d.wasPaused
 tourComplete=finished
 elapsed=0
 $('step').textContent='Drag to rotate · Tap to pin'
 controls()
 if(!finished&&!paused)queueNarration()
 else stopAudio()
}
function tell(d){
 if(documentary!==d)return
 if(++d.index===d.slides.length){endStory(true);return}
 const [id,line,clip,x]=d.slides[d.index]
 linkedScene=null;pin=null
 if(mode===2&&d.index===0){longitude=-38;latitude=10;rotation=0}
 internalJump=true
 try{setup(mode,x.v,x.entry?undefined:x.place,x.entry)}finally{internalJump=false}
 viewedStory(x,clip===x.id)
 d.before=Object.fromEntries(['region','title','story'].map(k=>[k,$(k).textContent]))
 $('region').textContent=d.title+' · '+(d.index+1)+' of '+d.slides.length+(x.context?' · Context image':'')
 $('title').textContent=x.title
 $('story').replaceChildren(...(clip===x.id?[line]:[line,' ',x.line]))
 if(mode!==2)$('where').textContent=x.place
 epochLanguage.status(true)
 const src=narrator.createBufferSource()
 src.buffer=d.buffers[d.index]
 src.connect(d.output)
 d.duration=src.buffer.duration
 d.start=narrator.currentTime
 d.source=src
 src.onended=()=>tell(d)
 src.start(d.start)
 storyControls()
}
async function startStory(){
 const wasPaused=documentary?.wasPaused??paused
 endStory()
 stop();stopAudio()
 const d=documentary={...pickStory(mode),wasPaused,index:-1,hold:false}
 blocked=false
 $('stage').setAttribute('data-story','')
 return loadStoryAudio(d)
}
async function loadStoryAudio(d){
 const revision=d.revision=(d.revision||0)+1
 if(d.source){d.source.onended=null;d.source.stop();d.source=null}
 d.output?.disconnect()
 if(epochLanguage.lang==='fa')Object.assign(d,spokenStory(d,mode))
 epochLanguage.status(true)
 storyControls()
 try{
  narrator??=new (window.AudioContext||window.webkitAudioContext)()
  const ready=d.hold?narrator.suspend():narrator.resume()
  d.output=narrator.createGain()
  d.output.gain.value=muted?0:1
  d.output.connect(narrator.destination)
  const decode=async url=>{
   const res=await fetch(url)
   if(!res.ok)throw Error('Narration unavailable')
   return narrator.decodeAudioData(await res.arrayBuffer())
  }
  const clips=d.slides.map(async ([img,line,id,row],i)=>{
   const url=epochLanguage.track(id,line)
   if(!url)throw Error('Narration unavailable')
   const cue=epochLanguage.dateline(row)
   return Promise.all([decode(url),cue?decode(cue).catch(()=>null):null])
  })
  const pictures=mode===2?[]:d.slides.map(([img])=>{
   const pic=new Image();pic.src='scenes/'+img+'.webp?v=9';return pic.decode()
  })
  const [audio]=await Promise.all([Promise.all(clips),ready,...pictures])
  if(documentary!==d||revision!==d.revision)return
  d.buffers=audio.map((clip,i)=>pacedClip(clip[0],d.slides[i][1],i===audio.length-1,clip[1]))
  if(d.index>=0)d.index--
  if(documentary!==d)return
  if(document.hidden){endStory(true);return}
  tell(d)
 }catch(e){
  if(documentary===d&&revision===d.revision){endStory(true);$('lucky').textContent='↻ Retry story'}
 }
}
function toggleStory(){
 const d=documentary
 if(!d||!narrator)return
 d.hold=!d.hold
 if(d.hold){narrator.suspend()}
 else{
  narrator.resume()
 }
 storyControls()
}
$('lucky').onclick=startStory
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&documentary?.source&&!documentary.hold)toggleStory()
})
for(const id of ['libraryBtn','where','notes','save']){
 $(id).addEventListener('click',()=>endStory(),true)
}
