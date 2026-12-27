// Reading audio is independent of timeline playback.
let dubPlayer=null,articleVoice
let readingMuted=false,readingParts=[],readingPos=0,readingToken=0,readingBlocked=false,readingActive=false
try{readingMuted=localStorage.getItem('epochReadingMuted')==='true'}catch{}
const speakerOn='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>'
const speakerOff='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13 0 6 6m0-6-6 6"/></svg>'
function readControl(){
 const b=$('readSound')
 if(!b)return
 const finished=dubPlayer&&readingPos>=readingParts.length
 b.innerHTML=readingMuted||finished?speakerOff:speakerOn
 b.title=readingBlocked?'Tap to read aloud':readingMuted||finished?'Read aloud':'Mute reading'
 b.setAttribute('aria-label',b.title)
 b.setAttribute('aria-pressed',String(!readingMuted&&!finished))
}
function stopReading(){
 readingToken++;readingActive=false;articleVoice=undefined
 if(dubPlayer){
  dubPlayer.onended=dubPlayer.onerror=null
  dubPlayer.pause();dubPlayer.removeAttribute('src');dubPlayer.load();dubPlayer=null
 }else if(epochLanguage.lang==='en'&&'speechSynthesis' in window)speechSynthesis.cancel()
 readingParts=[];readingPos=0;readingBlocked=false
}
function playReading(token){
 if(token!==readingToken||readingMuted||readingPos>=readingParts.length)return
 if(epochLanguage.lang==='fa'){
  const player=dubPlayer
  const url=readingParts[readingPos]
  const fail=()=>{if(token===readingToken){readingBlocked=true;readingActive=false;readControl()}}
  player.onended=()=>{if(token===readingToken){readingActive=false;readingPos++;if(readingPos===readingParts.length){readControl()}else playReading(token)}}
  player.onerror=fail
  if(player.getAttribute('src')!==url||player.error)player.src=url
  readingActive=true
  player.play().catch(fail)
  return
 }
 if(!('speechSynthesis' in window)){readingBlocked=true;readControl();return}
 const u=new SpeechSynthesisUtterance(readingParts[readingPos])
 // Devices can populate the voice list between sentences. Choose once per article.
 if(articleVoice===undefined){
  const voices=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang))
  articleVoice=voices.filter(v=>/Daniel|George|Arthur|Google UK English Male|Microsoft (Ryan|George)|Alex/i.test(v.name))
   .sort((a,b)=>Number(/premium|enhanced|natural/i.test(b.name))-Number(/premium|enhanced|natural/i.test(a.name)))[0]
   ||voices.find(v=>/^en[-_]GB/i.test(v.lang))||null
 }
 if(articleVoice)u.voice=articleVoice
 u.lang=articleVoice?.lang||'en-GB';u.rate=.91;u.pitch=.87
 readingActive=true
 u.onstart=()=>{if(token===readingToken){readingBlocked=false;readControl()}}
 u.onend=()=>{if(token===readingToken){readingActive=false;readingPos++;playReading(token)}}
 u.onerror=()=>{if(token===readingToken){readingActive=false;readingBlocked=true;readControl()}}
 speechSynthesis.speak(u)
}
function beginReading(title,intro,paragraphs){
 stopReading()
 const row=narrationRow()
 const current=row?.v===value&&row?.title===title
 if(epochLanguage.lang==='fa'){
  const urls=[title,intro,...paragraphs].map(epochLanguage.recording)
  const button=$('readSound')
  if(urls.some(url=>!url)){
   button.hidden=true
   button.style.display='none'
   const note=document.createElement('p')
   note.className='dubNote'
   note.textContent='روایت کامل فارسی این مطلب هنوز آماده نیست.'
   $('readTitle').after(note)
   return
  }
  dubPlayer=new Audio()
  const cue=current&&epochLanguage.dateline(row)
  readingParts=cue?[cue,...urls]:urls
  readControl()
  if(!readingMuted)playReading(readingToken)
  return
 }
 const place=(current&&row.place)||exact?.[5]||scene.place
 const date=label(mode,value).replace('BCE','B C E').replace(/ CE$/,' C E').replace('Now','today')
 const lead=(place==='Global'?'Earth':place)+', '+date+'. '+title+'. '+intro
 const text=[lead,...paragraphs].filter(Boolean).map(epochLanguage.local).join(' ')
 const sentences=typeof Intl.Segmenter==='function'
  ?Array.from(new Intl.Segmenter(epochLanguage.lang,{granularity:'sentence'}).segment(text),x=>x.segment)
  :text.split(/(?<=[.!?])\s+/)
 readingParts=sentences.flatMap(s=>{
  const words=s.trim().split(/\s+/),parts=[]
  let part=''
  for(const word of words){
   if(part&&part.length+word.length>220){parts.push(part);part=''}
   part+=(part?' ':'')+word
  }
  if(part)parts.push(part)
  return parts
 })
 readControl()
 if(!readingMuted)playReading(readingToken)
}
function toggleReading(){
 readingToken++
 if(dubPlayer&&readingPos===readingParts.length){readingPos=0;readingMuted=false;playReading(readingToken)}
 else if(readingBlocked){readingBlocked=false;readingMuted=false;playReading(readingToken)}
 else if(!readingMuted){
  readingMuted=true;readingActive=false
  if(dubPlayer)dubPlayer.pause()
  else if('speechSynthesis' in window)speechSynthesis.cancel()
 }else{readingMuted=false;playReading(readingToken)}
 try{localStorage.setItem('epochReadingMuted',String(readingMuted))}catch{}
 readControl()
}
