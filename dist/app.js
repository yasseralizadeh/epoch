const seq=(l,h,s)=>Array.from({length:Math.floor((h-l)/s)+1},(_,i)=>l+i*s)
const axes=[[...seq(-8000,-3100,100),year-10001,...seq(-3000,-50,50),...seq(1,1,1),...seq(50,1900,50),...seq(1910,2020,10),year],[0,.001,.002,.003,.004,.005,.006,.007,.008,.009,.01,.02,.05,.1,.25,.5,1,2,5,10,15,20,30,40,50,60,66,75,90,100,125,150,175,200,225,250,275,300,350,400,450,500,550,...seq(600,1000,100),...seq(1500,3500,500)].reverse(),[0,.01,.021,1,5,20,35,50,66,90,130,160,200,250,300,400,500,635,720,1000,1500,2000,2400,2500,3000,3500,4000,4200,4400,4500,4540].reverse()]
axes[0]=[...new Set([...axes[0],...newStops.map(s=>s[0]),...people100.map(r=>r[0])])].sort((a,b)=>a-b)
axes[1]=[...new Set([...axes[1],...marine.map(r=>r[0]/1e6)])].sort((a,b)=>b-a)
axes[2]=[...new Set([...axes[2],...impacts.map(r=>r[0]/1e6)])].sort((a,b)=>b-a)
for(let i=0;i<2;i++)axes[i]=[...new Set([...axes[i],...addedRows.filter(x=>x.m===i).map(x=>x.v)])].sort((a,b)=>i?b-a:a-b)
let impact=null,siteView=false
const original=axes.map(a=>a.slice())
function transfer(from,to,v){
 let years=from===0?year-v-(v<0?1:0):Math.round(v*1e6)
 let result=to===0?year-years-(years>=year?1:0):years/1e6
 let list=original[to]
 return Math.max(Math.min(...list),Math.min(Math.max(...list),result))
}
// Mode IDs remain Human=0, Life=1, Earth=2 regardless of visual order.
const tabs=[...document.querySelectorAll('nav button')].reverse(),names=['Human','Life','Earth'],range=$('range'),dialog=$('dialog'),shot=$('shot')
const ambient=$('ambient'),bed=$('bed')
let voiceDelay,sliding=false,voiceReady=false
bed.volume=.38
function stopAudio(){
 clearTimeout(voiceDelay)
 attempt++;ambient.onended=ambient.onerror=null;ambient.pause();bed.pause()
}
function narrationRow(){
 const title=exact?.[1]||scene.title,rows=orderedAtlas[mode]
 if(exact){
  const match=rows.find(r=>r.title===title&&r.v===value)
  if(match)return match
 }
 if(mode!==2)return rows.find(r=>!r.context&&r.art===scene.img)
 const related=rows.filter(r=>r.title===title)
 return related.find(r=>r.v===value)||rows.find(r=>r.v===value&&!r.entry)||related[0]||rows.find(r=>r.v===value)
}
function queueNarration(){
 stopAudio()
 voiceReady=false
 if(documentary)return
 const row=narrationRow()
 const src=row&&epochLanguage.track(row.id,row.line)
 const cue=row?.v===value?epochLanguage.dateline(row):null
 epochLanguage.status(!!src)
 if(!src){
  ambient.removeAttribute('src');ambient.load()
  bed.removeAttribute('src');bed.load()
  return
 }
 const track=mode===2?null:sceneSound.get(scene.img)
 const token=attempt

 const launch=()=>{
  if(token!==attempt||documentary)return
  bed.removeAttribute("src");bed.load();ambient.muted=bed.muted=muted;ambient.loop=false
  // Reuse the unlocked media element for both parts on mobile browsers.
  let inCue=!!cue
  const playLine=()=>{
   if(token!==attempt||documentary||!inCue)return
   inCue=false;ambient.onerror=null
   ambient.src=src;ambient.load();resumeAmbience()
  }
  ambient.onerror=inCue?playLine:null
  ambient.src=cue||src;ambient.load()
  voiceReady=true
  ambient.onended=()=>{
   if(inCue){playLine();return}
   if(mode===2||!track||track.once||scene.source||documentary||paused||muted||document.hidden||dialog.open||token!==attempt)return
   bed.src=track.url;bed.play().catch(()=>{})
  }
  resumeAmbience()
 }
 if(sliding)voiceDelay=setTimeout(launch,330)
 else launch()
}
let blocked=false, muted=false, attempt=0, motionRequested=false
let linkedScene=null,mode=0,value=1750,choices=[],scene,paused=false,elapsed=0,prior=performance.now(),playing=false,playAt=0,renderReq=0,frame=0,exact=null,saved=[],locked='',historyDates=[1750,100,4540]
try{saved=JSON.parse(localStorage.epoch4||'[]')}catch{}
function label(m,n){if(m===0&&n===year-10001)return '10,000 years ago';if(!n&&m||m===0&&n===year)return 'Now';return !m?Math.abs(n)+(n<0?' BCE':' CE'):n>=1000?+(n/1000).toFixed(9)+' billion years ago':n>=1?+n.toFixed(6)+' million years ago':Math.round(n*1e6).toLocaleString('en-US')+' years ago'}
let focusStop=null
function activePlaces(){
 const current=places[mode],extra=focusStop?.scene
 return extra?.source?[...current.filter(s=>s!==extra.source),extra]:current
}
function setup(m,v=historyDates[m],id,entry=null){
 if(documentary&&!internalJump)endStory()
 if(!entry&&m<2)v=closestDate(m,v)
 focusStop=entry?{date:v,entry,scene:m<2?milestoneScene(m,v,entry):null}:null
 // Keep one illustration per slider stop while a contextual stop is active.
 const source=focusStop?.scene?.source
 const stops=source&&!places[m].some(s=>s!==source&&s.lo===source.lo)?original[m].filter(n=>n!==source.lo):original[m]
 axes[m]=[...new Set([...stops,v])].sort((a,b)=>m?b-a:a-b)
 if(mode!==m)viewed.clear()
 mode=m;locked='';playing=false
 document.body.style.setProperty('--a',['#efc88d','#a0e2bc','#9cdafa'][m])
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===m))
 $('stage').className=m===2?'earth':m===1?'life':'human'
 $('locator').hidden=$('next').hidden=shot.hidden=m===2;planet.hidden=m!==2
 range.max=axes[m].length-1
 $('ticks').innerHTML=[label(m,axes[m][0]),['Adaptive intervals','Adaptive intervals','Up to 500M yr'][m],'Now'].map(t=>'<span>'+t+'</span>').join('')
 show(v,id,entry)
}
const viewed=new Set()
let tourComplete=false
// Keep slider stops and their art in one-to-one correspondence even
// when a tab transfer lands between stops.
function closestDate(m,v){
 return original[m].reduce((best,n)=>Math.abs(n-v)<Math.abs(best-v)?n:best)
}
function primeNearby(v){
 const i=original[mode].indexOf(v)
 for(const d of [-1,1,-2,2]){
  const n=original[mode][i+d]
  for(const s of places[mode])if(s.lo===n){
   const image=new Image()
   image.src='scenes/'+s.img+'.webp?v=9'
  }
 }
}
function show(v,id,entry=null,automatic=false){
 if(documentary&&!internalJump)endStory()
 const selected=focusStop?.date===v&&(!id||id===focusStop.scene?.place)
 if(selected)entry=focusStop.entry
 impact=mode===2&&!documentary?impacts.find(r=>r[0]/1e6===v&&(!entry||entry[1]===r[1])):null
 if(siteView&&!impact&&mode===2&&!linkedScene)pin=null
 siteView=!!impact
 $('stage').classList?.toggle('impact',!!impact)
 if(impact)entry=impact
 if(!automatic&&(mode===2||v!==value||!id))viewed.clear()
 tourComplete=false
 attempt++;blocked=false;value=historyDates[mode]=v;exact=entry;elapsed=0
 let a=axes[mode],i=a.reduce((best,n,j)=>Math.abs(n-v)<Math.abs(a[best]-v)?j:best,0)
 range.value=i;range.style.setProperty('--pct',100*i/(a.length-1)+'%');range.setAttribute('aria-valuetext',label(mode,v))
 $('older').disabled=i===0;$('newer').disabled=i===a.length-1
 $('date').textContent=label(mode,v)
 if(mode===2){
 if(!documentary&&(focusStop||impact)){
  linkedScene=null;pin=null
  if(entry){
   rotation=0
   if(entry[2]||entry[3])pin=entry.slice(2,4)
   ;[longitude,latitude]=pin||[-15,0]
  }
 }
 ambient.pause();gesture=startSwipe=null;ctx.clearRect(0,0,fx.width,fx.height);let state=v>4250?['Molten surface','Impacts and internal heat keep much of the young surface molten.']:v>3970?['Cooling crust','Solid rock forms beneath thick vapor. The extent of early surface water is uncertain.']:v>=3000?['A world of water','Volcanic islands and early crust rise from the ocean. In some shallows microbial mats may already be growing.']:v===2400||v===635||v===720?['Ice advances','Glaciers spread toward lower latitudes. The extent of open water remains debated.']:v>=1500?['Growing continents','Old crustal blocks join, break apart and grow. Oxygen gradually changes the chemistry of oceans and air.']:v>=800?['Rodinia','Continental blocks converge in a configuration that remains uncertain.']:v>=400?['Shallow seas','Broad seas flood continental margins. Most land is still bare rock and sediment.']:v>=230?['Pangaea','Many continental blocks join into one landmass. The interior is far from ocean moisture.']:v>=190?['Pangaea begins to split','Rifts open between North America and northwest Africa. Much of the supercontinent is still connected.']:v>=90?['An ocean opens','Africa and the Americas move apart as the Atlantic widens.']:v>=1?['Continents in motion','India moves into Asia and the Atlantic continues to widen.']:v>=.012?['An age of ice','Ice sheets spread across northern continents as sea level falls.']:v?['Recent Earth','Modern coastlines approximate this period. Sea levels and regional environments have changed.']:['Earth today','Drag to rotate. Tap a location for its mean solar time, daylight and season.']
 scene={title:state[0],story:state[1],place:'Earth',area:'Orbital view'}
 if(linkedScene){
   if(v<linkedScene.lo||v>linkedScene.hi){linkedScene=null;pin=null}
   else pin=sceneLocation(linkedScene,v)
 }
 $('step').textContent='Drag to rotate · Tap to pin';readPin()
 if(impact)$('step').textContent='Impact site · Modern coastlines · Rings not to scale'
 if(linkedScene)$('step').textContent=linkedScene.place+' · '+referenceLabel(v)

 cancelAnimationFrame(renderReq);renderReq=requestAnimationFrame(()=>{if(mode===2)globe(value,true)})
 }else{
 choices=mode===0?humanStops(v):lifeStops(v)
 const extra=focusStop?.scene
 if(extra?.source){
  choices=choices.filter(s=>s!==extra.source)
  if(selected||choices.length<9)choices.unshift(extra)
 }
 const pictures=choices.filter(s=>s.lo===v)
 scene=selected?extra:pictures.find(s=>s.place===id)||(mode===0?pictures[0]:sample(pictures))
 $('next').textContent='Next scene →'
 primeNearby(v)
 viewed.add(scene.img)
 $('where').textContent=scene.place
 facing=sceneLocation(scene,orbitAge()).slice();gesture=null;drawOrbit()
 shot.hidden=false
 {
  const src='scenes/'+scene.img+'.webp?v=9'
  if(shot.getAttribute('src')!==src){
   shot.style.visibility='hidden'
   const reveal=()=>{
    if(shot.getAttribute('src')!==src||!shot.naturalHeight)return
    $('stage').style.setProperty('--scene-bg','url("'+src+'")')
    shot.style.setProperty('--ratio',shot.naturalWidth/shot.naturalHeight)
    shot.style.visibility='visible'
   }
   shot.onload=reveal
   shot.src=src
   if(shot.complete)reveal()
  }
 }
 shot.alt=scene.title+' · '+scene.place

 }
 $('region').textContent=scene.area+' · '+(mode===2?(v?'Simulated':'Present day'):'Illustrated scene')
 $('title').textContent=entry?entry[1]:scene.title;$('story').textContent=entry?entry[4]:scene.story
 if(mode===1&&v>1)$('region').textContent=scene.area+' · Approximate location'
 if(entry&&mode<2)$('region').textContent=scene.source?'Milestone · Context image':'Milestone · Illustrated scene'
 if(impact)$('region').textContent='Impact · '+impact[5]
 if(scene.img>=367&&scene.img<=378)$('region').textContent='Human origins · Facial reconstruction'
 if(scene.portrait)$('region').textContent=scene.title==='Muhammad'?'Illustrated setting · AI voice':'Illustrative portrait · AI voice'
 queueNarration();syncSave();controls()
}
function move(dir){let a=axes[mode],v=a[a.indexOf(value)+dir];if(v!==undefined)show(v);else if(playing){playing=false;tourComplete=true;stopAudio();controls()}}
function stop(){playing=false}
// Manual navigation keeps the full atlas. Continuous Persian playback
// follows the ordered recordings, including library-only milestones.
function nextPersianRecording(restart=false){
 const rows=dubbedRows(mode)
 const here=narrationRow()
 const index=rows.indexOf(here)
 const next=index>=0&&here.v===value?rows[index+1]:rows.find(r=>mode?r.v<value:r.v>value)
 const row=next||(restart&&rows[0])
 if(!row){
  playing=false;tourComplete=true;elapsed=0;stopAudio();controls()
  return
 }
 visitRecording(row)
 playing=true
 controls()
}
function continueTour(){
 const fa=epochLanguage.lang==='fa'
 if(fa&&playing)return nextPersianRecording()
 const recorded=fa?new Set(dubbedRows(mode).filter(r=>!r.context&&r.v===value).map(r=>r.art)):null
 const dates=playing?axes[mode].slice(axes[mode].indexOf(value)+1):[value]
 for(const date of dates){
  const fresh=activePlaces().filter(s=>s.lo===date&&!viewed.has(s.img)&&(!fa||recorded.has(s.img)))
  if(fresh.length){
   locked=''
   show(date,sample(fresh).place,null,true)
   return
  }
 }
 playing=false;tourComplete=true;elapsed=0;stopAudio();controls()
}
tabs.forEach((b,i)=>b.onclick=()=>{
 if(i===mode)return
 const date=transfer(mode,i,value)
 let id
 if(i===2){
   linkedScene=scene
   if(mode===0)linkedScene=null
   pin=sceneLocation(scene,date)
   ;[longitude,latitude]=facing;rotation=0
 }else if(mode===2&&linkedScene&&i===1){id=linkedScene.place}
 setup(i,date,id)
})
range.oninput=()=>{stop();sliding=true;try{show(axes[mode][+range.value])}finally{sliding=false}}
$('older').onclick=()=>{stop();move(-1)};$('newer').onclick=()=>{stop();move(1)}
$('next').onclick=()=>shiftScene(1)
function resumeAmbience(){
 if(documentary||!voiceReady||document.hidden||dialog.open||paused||tourComplete)return
 if(ambient.ended){if(!muted&&bed.getAttribute('src')&&!paused)bed.play().catch(()=>{});return}
 const token=attempt
 blocked=false
 ambient.play().catch(e=>{
  if(token===attempt&&!paused&&!muted&&e.name!=='AbortError'){blocked=true;controls()}
 })
}
function paintControls(running,label){
 const play=$('play'),sound=$('sound')
 const glyph=running?'Ⅱ':'▷'
 if(play.textContent!==glyph)play.textContent=glyph
 if(play.title!==label){play.title=label;play.setAttribute('aria-label',label)}
 const prompt=$('enableNarration')
 const needsTap=blocked&&!paused&&!muted&&!documentary&&voiceReady&&!tourComplete
 if(prompt.hidden===needsTap)prompt.hidden=!needsTap
 const unavailable=!$('dubStatus').hidden
 sound.disabled=unavailable
 const off=unavailable||muted||(!documentary&&blocked)
 const name=unavailable?'روایت فارسی این بخش هنوز آماده نیست':muted?'Unmute sound':off?'Enable sound':'Mute sound'
 if(sound.title!==name||sound.getAttribute('data-off')!==String(off)){
  sound.title=name;sound.setAttribute('aria-label',name)
  sound.setAttribute('data-off',String(off))
 }
 $('impactView').hidden=!!documentary||!impact
 if(impact&&!documentary)$('impactView').textContent=siteView?'Ancient globe':'Show impact site'
}
$('enableNarration').onclick=()=>{
 elapsed=0
 if(ambient.error)queueNarration()
 else resumeAmbience()
 controls()
}
$('sound').onclick=()=>{
 muted=blocked&&!documentary?false:!muted
 blocked=false
 ambient.muted=bed.muted=muted
 if(documentary){
  if(documentary.output)documentary.output.gain.value=muted?0:1
 }else if(!muted&&!paused){
  if(ambient.error||ambient.ended||!voiceReady||tourComplete){tourComplete=false;elapsed=0;queueNarration()}
  else resumeAmbience()
 }
 controls()
}
function advancing(){
 return !paused&&!tourComplete&&!matchReducedMotion()&&(playing||(!exact&&!impact))
}
function voiceRunning(){
 return voiceReady&&!paused&&!blocked&&(!bed.paused||(!ambient.paused&&!ambient.ended))
}
function controls(){
 if(documentary)return storyControls()
 const awaitingSound=epochLanguage.lang==='fa'&&!muted&&(blocked||!voiceReady)
 const running=(advancing()||voiceRunning())&&!awaitingSound
 paintControls(running,running?'Pause':'Play timeline')
 $('bar').hidden=mode===2||!!exact&&!playing
 if(mode!==2){
  $('bar').style.transform='scaleX('+Math.min(1,elapsed/8)+')'
  $('step').textContent=paused?'Paused · Swipe to explore':tourComplete?'Play to continue through time':blocked?'Tap the speaker to hear narration':playing&&elapsed<8?'Next date in '+Math.max(0,Math.ceil(8-elapsed))+'s':exact?'Milestone · Swipe to explore':matchReducedMotion()?'Swipe to explore':'Move a dot to center · 8s per scene'
 }
}
$('play').onclick=()=>{
 if(documentary)return toggleStory()
 if(blocked&&!muted&&epochLanguage.lang==='fa'){
  return $('enableNarration').onclick()
 }else if((advancing()||voiceRunning())&&!(epochLanguage.lang==='fa'&&!muted&&!voiceReady)){
  paused=true;ambient.pause();bed.pause()
 }else{
  const wasComplete=tourComplete, resume=paused&&!tourComplete
  paused=false;motionRequested=true
  const restart=epochLanguage.lang!=='fa'&&value===axes[mode].at(-1)&&!resume
  playing=true;locked=''
  tourComplete=false
  if(epochLanguage.lang==='fa'&&(!voiceReady||(!resume&&(wasComplete||ambient.ended))))nextPersianRecording(true)
  else if(restart)show(axes[mode][0])
  else if(!voiceReady||(!resume&&ambient.ended)){
   elapsed=0;queueNarration()
  }else resumeAmbience()
 }
 controls()
}
$('impactView').onclick=()=>{
 if(impact){
  siteView=!siteView;rotation=0
  ;[longitude,latitude]=siteView?impact.slice(2,4):[-15,0]
  pin=siteView?impact.slice(2,4):null
  $('step').textContent=siteView?'Impact site · Modern coastlines · Rings not to scale':'Simulated geography · Drag to rotate'
  globe(value,true);controls();return
 }
}
// Retry inside a trusted interaction when the browser rejects initial sound.
// Release a scrubbed slider directly in the gesture, before iOS loses activation.
function unlockAudio(e){
 if(documentary||muted||paused||document.hidden||dialog.open||e.target.closest?.('#languageSwitch,#sound,#enableNarration,#play,#lucky,dialog'))return
 if(!voiceReady&&e.target===range&&!tourComplete){sliding=false;queueNarration();return}
 if(blocked||(voiceReady&&ambient.paused&&!ambient.ended))resumeAmbience()
}
for(const event of ['click','touchend','pointerup','keyup'])document.addEventListener(event,unlockAudio,{capture:true,passive:true})
range.onchange=()=>{if(!voiceReady&&!documentary&&!tourComplete)queueNarration()}
document.addEventListener('visibilitychange',()=>document.hidden?(ambient.pause(),bed.pause()):resumeAmbience())
dialog.addEventListener('close',resumeAmbience)
new MutationObserver(()=>{if(dialog.open){ambient.pause();bed.pause()}}).observe(dialog,{attributes:true,attributeFilter:['open']})
function key(){return mode+'|'+value+'|'+scene.place+'|'+(exact?.[1]||'')}
function syncSave(){$('save').textContent=saved.some(x=>x.key===key())?'★ Saved':'☆ Save'}
$('save').onclick=()=>{let k=key(),found=saved.some(x=>x.key===k);saved=saved.filter(x=>x.key!==k);if(!found)saved.unshift({key:k,mode,value,place:scene.place,exact,title:exact?.[1]||scene.title});try{localStorage.epoch4=JSON.stringify(saved)}catch{$('save').textContent='Session only';return}syncSave()}
$('close').onclick=()=>dialog.close()

$('libraryBtn').onclick=()=>{$('heading').textContent='Library';$('body').innerHTML='<input id=search type=search aria-label="Search the Library" enterkeyhint=go placeholder="People, places, events or dates"><div id=shelves></div><div id=list></div><p class=credit>Bookmarks stay in this browser. Name index adapted from <a href="https://doi.org/10.7910/DVN/28201">Pantheon 1.0</a>, Yu et al. (2016), Datawheel · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Names, birth years and rounded coordinates.</p>'
const coverage=document.createElement('a')
coverage.href='coverage.html';coverage.textContent='Explore all time stops and coverage →'
coverage.className='coverage';$('body').append(coverage)
const directory=document.createElement('a');directory.href='people.html';directory.className='coverage';directory.textContent='Compare featured people by region →';$('body').append(directory)
const credit=document.createElement('details')
credit.className='credit sources'
credit.innerHTML='<summary>Reading credits &amp; methods</summary><p>Reading passages adapted from English Wikipedia contributors. Text shortened, edited and linked under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Each article links to its source revision and contributor history.</p><div id="sources"></div><p>Scenes use AI-generated illustrations and <a href="https://mixkit.co/free-sound-effects/">Mixkit sound effects</a>. Dates and locations can be approximate. Recent coastlines use Natural Earth. Older landforms and terrain are illustrative, especially beyond 350 million years.</p><p><a href="https://journalhosting.ucalgary.ca/index.php/arctic/article/view/67407">Arctic hadrosaur study</a> · Geology · <a href="https://www.usgs.gov/faqs/what-was-pangea">USGS on Pangaea</a></p><p><a href="narration-credits.html?v=36">Narration credits</a></p><p>Saved views stay in this browser. The People collection is a chronological editorial selection. Dates refer to the featured activity and can be approximate. Portraits are imaginative reconstructions. Impact rings mark locations on modern geography and do not measure damage. <a href="https://www.passc.net/EarthImpactDatabase/">Earth Impact Database</a> · <a href="https://ocean.si.edu/through-time/ocean-through-time">Smithsonian Ocean</a> · <a href="https://burgess-shale.rom.on.ca/">Royal Ontario Museum</a>.</p><a href="https://www.nps.gov/subjects/geology/time-scale.htm">Geologic time</a> · <a href="https://www.metmuseum.org/toah/">Art history</a> · <a href="https://humanorigins.si.edu/">Human origins</a>'
$('body').append(credit)
credit.ontoggle=()=>{
 if(!credit.open)return
 const links=$('sources')
 if(!links||links.childElementCount)return
 for(const [topic,[revision]] of Object.entries(readingPool)){
  const item=document.createElement('div')
  const a=document.createElement('a'),b=document.createElement('a')
  a.textContent=topic;a.href='https://en.wikipedia.org/w/index.php?oldid='+revision
  b.textContent='Contributors';b.href='https://en.wikipedia.org/w/index.php?title='+encodeURIComponent(topic)+'&action=history'
  a.target=b.target='_blank';item.append(a,' · ',b);links.append(item)
 }
}
let shelf=-1
if(epochLanguage.lang==='fa'){
 const dubbed=document.createElement('button')
 dubbed.textContent='روایت‌های فارسی'
 dubbed.onclick=()=>{
  shelf=-2;$('search').value='';filter()
 }
 $('shelves').append(dubbed)
}
const buttons=['All',...shelves.map(s=>s[0])].map((title,i)=>{
 const b=document.createElement('button')
 b.textContent=title;b.onclick=()=>{shelf=i-1;$('search').value='';filter()}
 $('shelves').append(b);return b
})
function matchesQuery(parts,q){
 return searchText(parts.join(' ')).includes(q)||(epochLanguage.lang==='fa'&&searchText(parts.map(epochLanguage.fa).join(' ')).includes(q))
}
function filter(){
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===shelf+1))
 if(epochLanguage.lang==='fa')$('shelves').firstElementChild.setAttribute('aria-pressed',shelf===-2)
 let list=$('list'),q=searchText($('search').value);list.replaceChildren()
function row(title,fn){let b=document.createElement('button');b.textContent=title;b.onclick=fn;list.append(b);return b}
if(shelf===-2){
 for(const m of [2,1,0]){
  const rows=dubbedRows(m).filter(x=>matchesQuery([x.title,x.place||'',x.line,label(m,x.v)],q))
  if(!rows.length)continue
  const h=document.createElement('h3');h.textContent=names[m]+' · '+rows.length;list.append(h)
  for(const x of rows)row(label(m,x.v)+' · '+x.title+(x.place?' · '+x.place:''),()=>{dialog.close();visitRecording(x)})
 }
 if(list.childElementCount){list.scrollTop=0;return}
 row('Search all collections →',()=>{shelf=-1;filter()});return
}
if(shelf<0)for(let s of saved)if(searchText(s.place+' '+s.title).includes(q))row('★ '+label(s.mode,s.value)+' · '+s.place+' · '+s.title,()=>{dialog.close();setup(s.mode,s.value,s.exact?undefined:s.place,s.exact)})
const direct=q&&library.some((rows,m)=>rows.some(r=>matchesQuery([r[1]],q)||searchText(label(m,m?r[0]/1e6:r[0]))===q))
if(shelf<0&&q&&!direct)renderSuggestions(q,list,row)
let count=0
const rankGroup=m=>library[m].some(r=>searchText(r[1])===q)?2:library[m].some(r=>searchText(r[1]).includes(q))?1:0
const groupOrder=[0,1,2]
if(q)groupOrder.sort((a,b)=>rankGroup(b)-rankGroup(a))
groupOrder.forEach(m=>{
 let rows=library[m]
 if(shelf>=0){if(m!==shelves[shelf][1])return;rows=shelves[shelf][2]}
 let subset=rows.filter(r=>matchesQuery([names[m],r[1],r[4],r[5]||'',label(m,m?r[0]/1e6:r[0])],q));if(!subset.length)return
count+=subset.length
if(q)subset=subset.slice().sort((a,b)=>Number(searchText(b[1]).includes(q))-Number(searchText(a[1]).includes(q)))
let h=document.createElement('h3');h.textContent=(shelf<0?names[m]:shelves[shelf][0])+' · '+subset.length;list.append(h)
for(let r of subset){let v=m?r[0]/1e6:r[0];row(label(m,v)+' · '+r[1]+(r[5]?' · '+r[5]:''),()=>{dialog.close();setup(m,v,undefined,r)})}})
if(shelf<0&&direct)renderSuggestions(q,list,row)
if(shelf>=0&&!count){row('Search all collections →',()=>{shelf=-1;filter()});renderSuggestions(q,list,row)}
list.scrollTop=0}
$('search').oninput=filter
$('search').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&$('search').value.trim()){e.preventDefault();$('list').querySelector('button')?.click()}}
filter();dialog.showModal();$('search').focus({preventScroll:true})}
const fx=$('fx'),ctx=fx.getContext('2d'),dust=Array.from({length:420},()=>[Math.random(),Math.random(),Math.random()])
function resize(){fx.width=fx.clientWidth;fx.height=fx.clientHeight;if(mode===2)globe(value)}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function matchReducedMotion(){return reduced&&!playing&&!motionRequested}
function readyForNextScene(){
 if(!voiceReady||muted)return true
 if(blocked)return epochLanguage.lang!=='fa'
 return ambient.ended||ambient.error||elapsed>30
}
function animate(now){requestAnimationFrame(animate);let dt=Math.max(0,Math.min(.25,(now-prior)/1000));prior=now;if(dialog.open||document.hidden)return
 if(!documentary&&mode!==2&&advancing()&&!gesture&&!startSwipe&&shot.complete){elapsed+=dt;if(elapsed>=8&&readyForNextScene())continueTour()}
 // The story clock owns spin until playback ends, even if exploration was paused.
 const spinning=mode===2&&!drag&&!impact&&(documentary?!!documentary.source&&!documentary.hold:advancing())
 if(spinning){elapsed+=dt;rotation+=dt*2}
 if(mode===2&&playing&&!drag&&!paused){if(impact)elapsed+=dt;if(elapsed>=5&&readyForNextScene()){elapsed=0;if(epochLanguage.lang==="fa")nextPersianRecording();else move(1)}}
 if(now-frame<42)return;frame=now;controls()
 let w=fx.width,h=fx.height;ctx.clearRect(0,0,w,h)
 if(mode===2){if(!documentary&&pin&&!value)readPin();if(!drag&&now-lastDraw>120&&(cacheAge!==(siteView?0:value)||spinning||planet.width===285)){globe(value);lastDraw=now}
 for(let [x,y,z] of dust){ctx.fillStyle='rgba(215,230,255,'+z*.65+')';ctx.fillRect(x*w,y*h,z*1.6,z*1.6)}return}

}
function sample(rows){return rows[Math.floor(Math.random()*rows.length)]}
function visitRecording(row){
 if(documentary)endStory(true)
 stop();paused=false
 setup(row.m,row.v,row.entry?undefined:row.place,row.entry||null)
}
$('dubStatus').onclick=()=>{
 const row=sample(dubbedRows(mode))
 if(row){muted=false;visitRecording(row)}
}
function randomOpening(){
 const params=new URLSearchParams(location.search)
 const shared=params.get('scene')
 if(shared&&/^\d+$/.test(shared)){
  const row=atlasRows.find(x=>x.id===Number(shared))
  if(row)return visitRecording(row)
 }

 let storage
 try{storage=localStorage}catch{storage=null}
 const opening=chooseOpening(original,places,impacts,illustrated,year,storage)
 const {mode:m,date,place}=opening
 if(epochLanguage.lang==='fa'){
  const rows=dubbedRows(m)
  if(rows.length)return visitRecording(sample(rows))
 }
 if(m===2){
  linkedScene=null;pin=null
  longitude=Math.random()*360-180;latitude=Math.random()*70-35;rotation=0
 }
 setup(m,date,m===2?undefined:place)
}
randomOpening();new ResizeObserver(resize).observe($('stage'));requestAnimationFrame(animate)
