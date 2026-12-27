;(()=>{
const pages=places.flatMap((rows,m)=>rows.map(s=>({...s,m,v:s.lo,topic:readingIndex[s.img]})))
for(const [m,rows] of library.entries())for(const entry of rows){
 const v=m?entry[0]/1e6:entry[0]
 if(!pages.some(p=>p.m===m&&p.title===entry[1]&&p.v===v))
 pages.push({entry,m,v,title:entry[1],story:entry[4],place:entry[5],topic:readingIndex[entry[1]]})
}
for(const page of pages){
 if(page.portrait)page.entry=library[0].find(r=>r[0]===page.v&&r[1]===page.title)
 if(page.entry&&page.m<2)page.img=milestoneScene(page.m,page.v,page.entry).img
}
const originals={
 106:[
 'There is a narrow window for harvesting wild barley. Cut too soon and the grains are still filling out. Wait until they ripen and the head can break apart at a touch, scattering the seeds on the ground.',
 'A small change in the ear',
 'The central stem of a barley head is called the rachis. In wild barley it becomes brittle as the seeds mature. Each segment breaks away with a grain attached. That is a very effective way for the plant to sow itself.',
 'Occasionally a plant holds its seeds tightly even after they ripen. Those intact heads are easier to carry home. When people plant some of what they harvest, more seeds from these unusual plants can find their way back into the field.',
 'A harvest preserved in ash',
 'Archaeologists can see part of this change in the charred remains of ancient crops. A segment that separated naturally leaves a different scar from one torn off during threshing. Counting those tiny scars across settlements reveals how gradually the balance shifted. The Neolithic Revolution took generations to play out in the fields.'
 ],
 253:[
 'Imagine picking up a grain of sand and finding a vase small enough to sit beside it. In rocks of the Chuar Group in today’s Grand Canyon, paleontologists have found thousands of microscopic objects with rounded bodies and a single opening. When these organisms lived, water covered the sediment that would become the canyon walls.',
 'A window into a living cell',
 'The opening is the giveaway. Living shelled amoebae reach through an opening like this with temporary extensions of their cell, called pseudopods. They use them to crawl and wrap themselves around food. The cell can draw back inside its shell, leaving little exposed to the water.',
 'The soft cell usually disappears after death. What survives can be a cast of the space it occupied. A round mouth, a narrow neck or a curved tip gives us a way to distinguish one form from another, even when the original shell is gone.',
 'Many ways to build armor',
 'Other single cells had already evolved tiny mineral scales. Much later, colonies of Cloudina built tubes that helped form reefs. Look at the difference in scale. A structure that could shelter one cell here has a counterpart in the architecture of an entire underwater habitat.'
 ],
 61:[
 'The long neck is the first thing you notice. Look next at the shoulders. In Giraffatitan, one of the sauropods known from the Tendaguru beds of Tanzania, the front legs were longer than the hind legs. That raised the shoulders and gave the neck a high starting point.',
 'A very large animal with a small head',
 'A long neck let a plant eater move its mouth through a great volume of foliage while its feet stayed planted. Moving the entire body to reach each new branch would have taken much more work. Air spaces inside the neck bones helped keep the skeleton light for its size.',
 'Several kinds of sauropod lived in the region. Differences in teeth, head shape and reach suggest they could divide up the available plants. A low branch and a treetop might have fed quite different animals on the same day.',
 'Across Gondwana',
 'At the time, Africa and South America still belonged to the same vast southern landmass. By the time the long-necked giants of Patagonia browsed their floodplains, a widening ocean separated the two continents. The sauropod body plan endured through that enormous change.'
 ]
}
const terms=new Map()
for(const x of addedRows)keyword(x.title,pages.find(p=>p.img===x.art))
function keyword(s,p){
 if(s&&p&&s.length>3&&!/[()]/.test(s)&&!terms.has(s.toLowerCase()))terms.set(s.toLowerCase(),p)
}
for(const [word,i] of Object.entries({'tiny mineral scales':252,Cloudina:258,'long-necked giants of Patagonia':24,'shelled amoebae':253,'shelled protists':253,'Giraffatitan':61,'dinosaurs':61,'dinosaur':61,'sauropods':24,'theropods':25,'Triceratops':91,'trilobites':262,'feathered dinosaurs':26,'woolly mammoths':30,'red algae':251,'microbial mats':248,'stromatolites':247,'Mongols':8,'Alexander the Great':244,'irrigation':1,'rice cultivation':3}))keyword(word,pages.find(p=>p.img===i))
for(const p of pages){
 if(p.portrait||p.entry)keyword(p.title,p)
 if(p.topic?.length>=6&&!/^(earth|history of|evolution of|human|pigment|pottery|reformation|mammal|glacier|grassland|cattle|barley|atlantic ocean|agriculture$|ice age$|hominini)/i.test(p.topic))keyword(p.topic,p)
}
for(const [term,topic] of Object.entries({
 'Pangaea':'Pangaea','supercontinent':'Pangaea','Gondwana':'Gondwana','impact crater':'Chicxulub crater','Chicxulub':'Chicxulub crater','Cretaceous':'Triceratops','Jurassic':'Giraffatitan','Cambrian':'Burgess Shale','ammonites':'Western Interior Seaway','mammoths':'Woolly mammoth','early whales':'Ambulocetus','whales':'Evolution of cetaceans','reef builders':'Cloudina','photosynthesis':'Photosynthesis','trilobite':'Trilobite','Neanderthals':'Neanderthal','Neolithic':'Neolithic Revolution','ancient Egypt':'Egyptian pyramids','pyramids':'Giza pyramid complex','Sumerians':'Sumer','Bronze Age':'Bronze Age','writing':'History of writing','Roman Empire':'Roman Empire','Mongol Empire':'Mongol Empire','Silk Road':'Silk Road','printing':'Printing press','steam engines':'Steam locomotive'
}))keyword(term,pages.find(p=>p.topic===topic))
const pattern=new RegExp('\\b('+[...terms.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&')).join('|')+')\\b','gi')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const pic=p=>'scenes/'+p.img+'.webp?v=9'
const stack=[]
const words=t=>new Set((t.toLowerCase().match(/[a-z]{5,}/g)||[]).filter(w=>!['their','these','other','first','years','later','which','early','among','world','today','after','under','across','between','known','modern','before','million','through','large','where','became','along','during','people','north','south','began','called','water'].includes(w)))
for(const p of pages)p.keys=words([p.title,p.topic,p.story].join(' '))
function here(){return {m:mode,v:value,place:scene.place,entry:exact||(scene.portrait?pages.find(p=>p.img===scene.img)?.entry:null),scroll:dialog.scrollTop,pin,linkedScene,longitude,latitude,rotation}}
function jump(p,back=false){
 if(!back)stack.push(here())
 linkedScene=null;pin=null
 setup(p.m,p.v,p.entry?undefined:p.place,p.entry)
 if(back&&mode===2){({pin,linkedScene,longitude,latitude,rotation}=p);readPin()}
 render(back?p.scroll:0)
}
function render(scroll){
 const title=exact?.[1]||scene.title
 const topic=(exact&&readingIndex[title])||readingIndex[scene.img]||readingIndex[title]||readingIndex[scene.title]
 const intro=exact?.[4]||scene.story
 const custom=(!exact||title===scene.title)&&originals[scene.img]
 const addition=addedRows.find(x=>x.title===title&&x.art===scene.img)
 const paragraphs=addition?addition.more.split(/(?<=\.) /):custom||readingPool[topic][1]
 const used=new Set(),related=[]
 function allowed(p){return p&&p.topic!==topic&&p.title!==title&&(p.img==null||p.img!==scene.img)&&!used.has(p)&&![...used].some(r=>r.topic===p.topic||(p.img!=null&&r.img===p.img))&&!(p.m===mode&&p.v===value&&p.entry)}
 function link(p,t){return '<a href="#read-'+pages.indexOf(p)+'" data-page="'+pages.indexOf(p)+'">'+t+'</a>'}
 function markup(s){
  const relatedTerms=[]
  const english=String(s).split(pattern).map((part,i)=>{
   const p=i%2&&terms.get(part.toLowerCase())
   if(used.size>=6||!allowed(p))return esc(part)
   used.add(p);relatedTerms.push([p,part]);return link(p,esc(part))
  }).join('')
  if(epochLanguage.lang!=='fa')return english
  // Preserve whole-paragraph translations, including the original destinations.
  let text=epochLanguage.fa(s),result='',extra=[]
  for(const [p,word] of relatedTerms){
   const term=epochLanguage.fa(word),at=text.indexOf(term)
   if(at<0){extra.push(link(p,esc(epochLanguage.fa(p.title))));continue}
   result+=esc(text.slice(0,at))+link(p,esc(term))
   text=text.slice(at+term.length)
  }
  return result+esc(text)+(extra.length?' ('+extra.join('، ')+')':'')
 }
 const lead=addition?addition.line:intro.startsWith('Drag to rotate')?'Oceans cover most of the surface. A thin layer of air separates the continents and seas from space.':intro
 const body='<p class="lead">'+markup(lead)+'</p>'+paragraphs.map((t,i)=>custom&&!addition&&(i===1||i===4)?'<h3>'+esc(t)+'</h3>':'<p>'+markup(t)+'</p>').join('')
 const keys=words([title,topic,lead].join(' ')),context=words(paragraphs.join(' '))
 const score=p=>{
  let n=p.m===mode?4:0
  if(p.place&&p.place===scene.place)n+=3
  if(p.m===mode)n+=3/(1+Math.abs(value-p.v)/(mode?Math.max(.001,value*.18):220))
  for(const k of p.keys)n+=keys.has(k)?4:context.has(k)?1:0
  return n
 }
 const ranked=pages.filter(p=>allowed(p)&&(p.img!=null||p.m===2)&&(!p.entry||p.portrait||p.m===2)).map(p=>[p,score(p)]).sort((a,b)=>b[1]-a[1])
 for(const [p] of ranked){
  if(related.some(r=>r.topic===p.topic||r.title===p.title))continue
  related.push(p);if(related.length===2)break
 }
 if(mode===2)globe(value,true)
 const src=mode===2?planet.toDataURL():pic(scene)
 const where=mode===2?exact?.[5]||'Earth':scene.place
 const caption=scene.source?'<div class="caption">Illustration from '+esc(scene.source.title)+' · '+esc(scene.source.place)+' · '+label(mode,scene.source.lo)+'</div>':''
 $('body').innerHTML='<div class="readbar"><button id="readBack" '+(stack.length?'':'hidden')+'>‹ Back</button><small>'+names[mode]+'</small><div class="readactions"><button id="readSound" type="button"></button><button id="readDone">Done</button></div></div>'+
 '<div class="hero '+(mode===2?'orb':scene.portrait?'portrait':'')+'"><img alt="'+esc(scene.source?.title||title)+'" src="'+src+'"></div><div class="copy">'+caption+
 '<div class="dateline">'+label(mode,value)+' · '+esc(where)+'</div><h2 id="readTitle">'+esc(title)+'</h2>'+body+
 '<h3 class="continue">Continue exploring</h3>'+related.map(p=>link(p,(p.img==null?'':'<img src="'+pic(p)+'" alt="">')+'<span><small>'+label(p.m,p.v)+'</small><b>'+esc(p.title)+' →</b>'+esc(p.story)+'</span>')).join('')+'</div>'
 $('readBack').onclick=()=>jump(stack.pop(),true)
 $('readDone').onclick=()=>dialog.close()
 $('readSound').onclick=toggleReading
 beginReading(title,lead,paragraphs.filter((_,i)=>!custom||addition||i!==1&&i!==4))
 $('readDone').focus({preventScroll:true})
 dialog.scrollTop=scroll
}
$('body').addEventListener('click',event=>{
 const a=event.target.closest('a[data-page]')
 if(a){event.preventDefault();jump(pages[Number(a.dataset.page)])}
})
$('notes').onclick=()=>{
 stop();elapsed=0;stack.length=0
 dialog.classList.add('reading');dialog.setAttribute('aria-labelledby','readTitle')
 $('body').replaceChildren();dialog.showModal();render(0)
}
dialog.addEventListener('close',()=>{
 if(!dialog.open){stopReading();dialog.classList.remove('reading');dialog.removeAttribute('aria-labelledby');stack.length=0}
})
})()
