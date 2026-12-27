// Keep atlas IDs, dates, geometry, and the direction of the timeline unchanged.
;(()=>{
let lang='en'
try{if(localStorage.epochLanguage==='fa')lang='fa'}catch{}
const requested=new URLSearchParams(location.search).get('lang')
if(requested==='en'||requested==='fa'){
 lang=requested
 try{localStorage.epochLanguage=lang}catch{}
}
const dict=new Map(Object.entries({...window.epochPersian,
 'Records':'رویدادها','Distinct dates':'تاریخ‌های متمایز','Slider dates':'تاریخ‌های خط زمان','Context images':'تصاویر مرتبط','Globe views':'نماهای زمین',
 'Records by time':'رویدادها به تفکیک زمان','Records by geography':'رویدادها به تفکیک منطقه','Historical association':'پیوند تاریخی','Scene location':'محل رویداد',
 'EPOCH':'اِپُک','Earth':'زمین','Life':'حیات','Human':'انسان','Library':'کتابخانه','Details':'جزئیات','Done':'بستن','‹ Back':'بازگشت ›',
 'Next place →':'مکان بعدی ←','Next scene →':'نمای بعدی ←','☆ Save':'☆ ذخیره','★ Saved':'★ ذخیره شد','Session only':'فقط در این نشست',
 '✦ Tell me a story':'✦ برایم داستان بگو','✦ Another story':'✦ داستانی دیگر','↻ Retry story':'↻ تلاش دوباره','Preparing narration…':'در حال آماده‌سازی روایت…',
 'Pause':'مکث','Play timeline':'پخش خط زمان','Mute sound':'قطع صدا','Unmute sound':'وصل صدا','Enable sound':'فعال کردن صدا','▶ Play narration':'▶ پخش روایت',
 'Mute reading':'قطع صدای روایت','Read aloud':'بلندخوانی','Continue exploring':'به کاوش ادامه دهید','Tap to read aloud':'برای شنیدن متن ضربه بزنید',
 'Now':'اکنون','Adaptive intervals':'گام‌های متغیر','Up to 500M yr':'تا ۵۰۰ میلیون سال','Orbital view':'نمای مداری',
 'Time scale':'مقیاس زمان','Travel through time':'سفر در زمان','Earlier':'گذشته','Later':'آینده','Pause story':'مکث در داستان','Resume story':'ادامهٔ داستان',
 'Illustrated scene':'بازسازی تصویری','Context image':'تصویر مرتبط','Illustrated setting':'بازسازی محیط','Illustrative portrait':'بازسازی چهره','AI voice':'صدای مصنوعی',
 'Simulated':'شبیه‌سازی','Present day':'امروز','Approximate location':'موقعیت تقریبی','Facial reconstruction':'بازسازی چهره','Impact':'برخورد','Milestone':'رویداد مهم',
 'Asia':'آسیا','Europe':'اروپا','South America':'آمریکای جنوبی','North America':'آمریکای شمالی','Africa':'آفریقا','Oceania':'اقیانوسیه','Antarctica':'جنوبگان',
 'Center a dot':'نقطه‌ای را به مرکز بیاورید','Move a dot to center':'نقطه‌ای را به مرکز بیاورید','8s per scene':'هر نما ۸ ثانیه','Swipe to explore':'برای کاوش ورق بزنید','Paused':'مکث',
 'Tap the speaker to hear narration':'برای شنیدن روایت روی بلندگو بزنید','Play to continue through time':'برای ادامهٔ سفر در زمان، پخش را بزنید',
 'Drag to rotate':'برای چرخاندن بکشید','Tap to pin':'برای نشانه‌گذاری ضربه بزنید','Impact site':'محل برخورد','Modern coastlines':'سواحل امروزی','Rings not to scale':'حلقه‌ها مقیاس واقعی ندارند',
 'Show impact site':'نمایش محل برخورد','Ancient globe':'زمین باستان','Simulated geography':'جغرافیای شبیه‌سازی‌شده','Model coordinates':'مختصات مدل','Modern coordinates':'مختصات امروزی',
 'Day':'روز','Night':'شب','Spring':'بهار','Summer':'تابستان','Autumn':'پاییز','Winter':'زمستان','Illustrative locations':'موقعیت‌های فرضی','Geography uncertain':'جغرافیای نامشخص','Approximate ancient locations':'موقعیت‌های تقریبی باستانی','Modern reference locations':'موقعیت‌های امروزی',
 'All':'همه','People':'شخصیت‌ها','Events':'رویدادها','Impacts':'برخوردها','Early seas':'دریاهای نخستین','Human origins':'خاستگاه انسان','Ocean life':'حیات اقیانوسی','Communities':'جوامع',
 'People, places, events or dates':'افراد، مکان‌ها، رویدادها یا تاریخ‌ها','Search the Library':'جست‌وجو در کتابخانه','Search all collections →':'جست‌وجو در همهٔ مجموعه‌ها ←',
 'Tell me a story on this timeline':'برایم داستانی از این دوره بگو','Choose a scene to visit its date.':'نمایی را انتخاب کنید تا به زمان آن بروید.',
 'Drag a dot to the center and release, or tap a dot':'نقطه‌ای را به مرکز بکشید و رها کنید یا روی آن ضربه بزنید',
 'Narration credits':'عوامل روایت','Reading credits & methods':'منابع و روش‌ها','Contributors':'مشارکت‌کنندگان','Affectionate Alien Intelligence':'Affectionate Alien Intelligence',
 'Explore all time stops and coverage →':'همهٔ مقاطع زمانی و گسترهٔ پوشش ←','Compare featured people by region →':'مقایسهٔ شخصیت‌ها بر اساس منطقه ←',
 'Bookmarks stay in this browser. Name index adapted from':'نشانک‌ها در همین مرورگر ذخیره می‌شوند. فهرست نام‌ها برگرفته از',
 '. Names, birth years and rounded coordinates.':' است. نام‌ها، سال تولد و مختصات تقریبی.',
 'Related Earth view':'نمای مرتبط از زمین','Related scenes':'نماهای مرتبط','Illustrated scenes':'نماهای تصویری','Related words and places':'واژه‌ها و مکان‌های مرتبط',
 'Nearby regions':'مناطق نزدیک','Closest dates':'نزدیک‌ترین تاریخ‌ها','Closest scenes by date and region':'نزدیک‌ترین نماها از نظر زمان و مکان',
 'Try a year or region, or explore near your current date':'سال یا منطقه‌ای را جست‌وجو کنید یا زمان‌های نزدیک را ببینید',
 'Oceans cover most of the surface. A thin layer of air separates the continents and seas from space.':'اقیانوس‌ها بیشتر سطح زمین را پوشانده‌اند. لایه‌ای نازک از هوا قاره‌ها و دریاها را از فضا جدا می‌کند.',
 'Ice advances':'پیشروی یخ‌ها','A world of water':'جهانی پوشیده از آب','Earth today':'زمین امروز','Molten surface':'سطح گداخته','Growing continents':'گسترش قاره‌ها',
 'Pangaea':'پانگه‌آ','Pangaea begins to split':'آغاز جدایی پانگه‌آ','Cooling crust':'سرد شدن پوسته','Continents in motion':'حرکت قاره‌ها','An ocean opens':'پیدایش یک اقیانوس','An age of ice':'عصر یخبندان',
 'Mesopotamia':'میان‌رودان','Long-necked giants':'غول‌های گردن‌دراز','Sealing the hull':'آب‌بندی بدنهٔ کشتی','A motorized city':'شهری پر از خودرو','A rising sea':'بالا آمدن سطح دریا'
}))
const digits=s=>s.replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])
function fa(s){
 if(!s)return s
 const t=s.trim()
 if(dict.has(t))return s.replace(t,()=>digits(dict.get(t)))
 if(t.includes(' · '))return s.split(' · ').map(fa).join(' · ')
 if(t.endsWith(' →'))return fa(t.slice(0,-2))+' ←'
 if(/^\d+ (dates|records|profiles)$/.test(t))return digits(t.replace('dates','تاریخ').replace('records','رویداد').replace('profiles','شخصیت'))
 if(t.endsWith(' association'))return 'پیوند تاریخی با '+fa(t.slice(0,-12))
 if(t.endsWith(' scene'))return 'رویداد در '+fa(t.slice(0,-6))
 if(t.startsWith('★ '))return '★ '+fa(t.slice(2))
 if(t.startsWith('Illustration from '))return 'تصویر برگرفته از '+fa(t.slice(18))
 const normalized=t.replace(/^([\d.,]+) (billion |million )?years ago$/,(_,v,m)=>v+(m==='billion '?' میلیارد':m?' میلیون':'')+' سال پیش')
  .replace(/ BCE$/,' پیش از میلاد').replace(/ CE$/,' میلادی').replace(/^(\d+) of (\d+)$/,'$1 از $2')
  .replace(/^Next date in (\d+)s$/,'زمان بعدی تا $1 ثانیهٔ دیگر').replace(/ solar$/,' به وقت خورشیدی')
 if(normalized!==t)return digits(normalized)
 if(!/[a-z]/i.test(t))return digits(s)
 return s
}
const local=s=>lang==='fa'?fa(s):s
const originals=new WeakMap()
function update(n){
 if(!n.parentElement||n.parentElement.closest('script,style,textarea,input,#languageSwitch,[data-no-translate]'))return
 let rec=originals.get(n)
 if(!rec||n.data!==rec.shown){rec={source:n.data};originals.set(n,rec)}
 rec.shown=local(rec.source)
 // Use Persian half-spaces in rendered copy only. The audio index and
 // search dictionary still use the original, unmodified transcripts.
 if(lang==='fa'&&n.parentElement.closest('#title,#region,#story,#where,.copy')){
  rec.shown=rec.shown.replace(/(\p{L}) (ها(?:یی|ی|یم|یت|یش|یمان|یتان|یشان)?)(?=[\s،.؟!؛…]|$)/gu,'$1‌$2')
   .replace(/(^|\s)(ن?می) (?=\p{L})/gu,'$1$2‌')
 }
 if(n.data!==rec.shown)n.data=rec.shown
}
const attrs=new WeakMap()
function attributes(el){
 if(el.closest('#languageSwitch'))return
 const a=attrs.get(el)||{}
 for(const k of ['placeholder','aria-label','aria-valuetext','title','alt']){
  const val=el.getAttribute(k)
  if(!val)continue
  if(a[k]?.shown!==val)a[k]={source:val}
  a[k].shown=local(a[k].source)
  if(val!==a[k].shown)el.setAttribute(k,a[k].shown)
 }
 attrs.set(el,a)
}
function scan(root){
 if(root.nodeType===3)return update(root)
 if(root.nodeType!==1)return
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 let n;while(n=w.nextNode())update(n)
 attributes(root)
 root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-valuetext]').forEach(attributes)
}
// Resolve by the exact transcript so edited lines never play an obsolete dub.
function recording(text){
 const key=window.epochDubs?.[fa(text||'').trim()]
 return key?'fa/'+key+'.mp3?v='+window.epochDubVersion:null
}
function track(id,line){
 return lang==='fa'?recording(line):'journeys/'+id+'.mp3?v=28'
}
// A transition can be used over many different scenes. Key the cue to
// the scene, never the transition or the picture used for illustration.
function dateline(row){
 if(!row||!window.epochDatelines?.[lang]?.includes(row.id))return null
 return 'datelines/'+lang+'/'+row.id+'.mp3?v='+window.epochDatelines.version
}
function status(available){
 const note=document.getElementById('dubStatus')
 if(note)note.hidden=lang!=='fa'||available
}
const buttons=document.querySelectorAll('#languageSwitch button[lang]'),toggle=document.getElementById('languageToggle')
function apply(){
 document.documentElement.lang=lang
 document.documentElement.classList.toggle('farsi',lang==='fa')
 if(!buttons.length)document.body.dir=lang==='fa'?'rtl':'ltr'
 else document.title=lang==='fa'?'اِپُک · اطلس زنده':'Epoch · A living atlas'
 if(toggle)toggle.setAttribute('aria-checked',String(lang==='fa'))
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.lang===lang)))
 scan(document.body)
}
window.epochLanguage={get lang(){return lang},local,fa,recording,track,dateline,status}
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('option:not([value])').forEach(o=>o.value=o.textContent)
 if(toggle)toggle.onclick=()=>buttons[lang==='fa'?0:1].click()
 buttons.forEach(b=>b.onclick=()=>{
  if(lang===b.lang)return
  stopAudio()
  lang=b.lang
  if(requested){
   const url=new URL(location.href)
   url.searchParams.set('lang',lang)
   try{history.replaceState(history.state,'',url)}catch{}
  }
  try{localStorage.epochLanguage=lang}catch{}
  apply()
  blocked=false
  if(documentary)loadStoryAudio(documentary)
  else queueNarration()
  controls()
 })
 new MutationObserver(ms=>{
  for(const m of ms){
   if(m.type==='attributes')attributes(m.target)
   else if(m.type==='characterData')update(m.target)
   else for(const n of m.addedNodes)if(n.isConnected)scan(n)
  }
 }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','aria-valuetext','title','alt']})
 apply()
})
})()
