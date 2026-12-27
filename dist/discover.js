// Search stays in the browser. The suggested destination always uses the
// actual scene title, location and date, never the queried person's name.
function searchText(text){
 return String(text).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/ي/g,'ی').replace(/ك/g,'ک').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
}
const nameKeys=biographies.map(([name])=>searchText(name))
const nameLookup=new Map()
nameKeys.forEach((name,i)=>{if(!nameLookup.has(name))nameLookup.set(name,i)})
// Travel and historical contexts can be more relevant than birthplace.
const contexts=[
 ['marco polo|marco pollo|marcopolo|kublai khan|yuan dynasty|polo|marco pol',1275,105,42,'Mongol-era Asia'],
 ['silk road|silk route|silk routes',1250,80,40,'Overland trade across Asia'],
 ['ibn battuta',1330,52,29,'Travel across the Islamic world'],
 ['cleopatra|ptolemaic egypt',-40,30,31,'Late Ptolemaic Egypt'],
 ['julius caesar|roman republic',-50,12,42,'Late Roman Republic'],
 ['genghis khan|chinggis khan|temujin|mongol empire|mongols',1206,109,48,'Mongolian steppe'],
 ['persian empire|achaemenid|darius the great|xerxes',-500,53,30,'Achaemenid Persia'],
 ['viking|vikings|norsemen',850,7,60,'Norse Atlantic'],
 ['leonardo da vinci|italian renaissance|michelangelo',1490,11,44,'Renaissance Italy'],
 ['napoleon|napoleon bonaparte',1804,2,49,'France in the early 1800s'],
 ['christopher columbus|columbus',1492,-74,24,'Atlantic crossings'],
 ['ottomans|ottoman empire',1550,29,41,'Ottoman eastern Mediterranean'],
 ['aztecs|aztec empire',1500,-99,19,'Central Mexico'],
 ['incas|inca empire',1450,-72,-13,'Andes'],
 ['samurai|shogun|edo period',1700,139,36,'Early modern Japan']
]
const regions=[
 ['egypt|egyptian|nile',31,27],['persia|iran|persian',53,32],['china|chinese',112,34],
 ['italy|italian|rome',12,42],['england|britain|british',-1,52],['france|french',2,47],
 ['japan|japanese',138,36],['mongolia|mongolian',105,46],['greece|greek',23,38],
 ['india|indian',78,23],['iraq|mesopotamia',44,33],['turkey|anatolia',34,39],['mexico',-99,20],
 ['peru',-76,-11],['usa|united states|america',-94,39],['canada',-95,54],['australia',134,-25],
 ['germany|german',10,51],['russia|russian',38,55],['spain|spanish',-4,40],['venice',12,45],
 ['iraq|baghdad',44,33],['london',0,51],['paris',2,49],['beijing',116,40]
]
function closeWord(a,b,limit){
 if(Math.abs(a.length-b.length)>limit)return false
 let p=Array.from({length:b.length+1},(_,j)=>j)
 for(let i=1;i<=a.length;i++){
  const n=[i];let best=i
  for(let j=1;j<=b.length;j++){
   n[j]=Math.min(p[j]+1,n[j-1]+1,p[j-1]+Number(a[i-1]!==b[j-1]))
   best=Math.min(best,n[j])
  }
  if(best>limit)return false
  p=n
 }
 return p[b.length]<=limit
}
function searchDate(q){
 const deep=q.match(/(\d+)\s*(billion|million|mya|ma|bya|years ago)\b/)
 if(deep)return [1,Number(deep[1])*(deep[2]==='years ago'?1e-6:/^b/.test(deep[2])?1000:1)]
 const n=q.match(/\b(\d{1,8})\s*(bce|bc|ce|ad)?\b/)
 if(n&&(+n[1]>0)&&(n[2]||n[1].length>=3||q===n[1]))return [0,+n[1]*(n[2]?.startsWith('b')?-1:1)]
}
let sceneIndex
function recommendations(q){
 sceneIndex??=places.flatMap((rows,m)=>rows.map(s=>({m,s,key:searchText([s.title,s.place,s.area,s.story].join(' ')),title:searchText(s.title+' '+s.place)})))
 const date=searchDate(q)
 const words=q.split(' ').filter(w=>w.length>1&&!/^(the|and|of|in|bc|bce|ce|ad|ago|years|million|billion|ma|mya|bya|\d+)$/.test(w))
 const context=contexts.find(r=>r[0].split('|').includes(q))||
  (q.length>=6&&q.length<=32&&contexts.find(r=>r[0].split('|').some(k=>closeWord(q,k,1))))
 const location=regions.find(r=>r[0].split('|').some(k=>(' '+q+' ').includes(' '+k+' ')))
 let person=nameLookup.get(q),approx=false
 if(person===undefined&&q.length>=6&&q.length<48&&!date&&!context){
  const first=q[0]
  const index=nameKeys.findIndex(k=>k[0]===first&&closeWord(k,q,q.length>=9?2:1))
  if(index>=0){person=index;approx=true}
 }
 const bio=biographies[person]
 const exactMilestone=library.some((rows,m)=>rows.some(r=>searchText([names[m],r[1],r[4],label(m,m?r[0]/1e6:r[0])].join(' ')).includes(q)))
 function rank(m,v,point,reason,limit=3){
  if(m===2)return {reason,results:[],earth:v}
  const items=sceneIndex.filter(x=>x.m===m).map(x=>{
   const dt=m?Math.abs(Math.log((x.s.lo+.0005)/(v+.0005))):Math.abs(x.s.lo-v)/(v< -3000?130:v<1900?55:15)
   const km=point?d3.geoDistance(x.s.point,point)*6371:0
   return {...x,cost:dt+km/(location?430:context?1750:480)}
  }).sort((a,b)=>a.cost-b.cost)
  return {reason,results:items.slice(0,limit)}
 }
 if(/^(pangea|pangaea|gondwana|supercontinent|rodinia|snowball earth|early earth|earth formation|molten earth)$/.test(q)){
  const age=q==='rodinia'?1000:q==='snowball earth'?720:q.includes('earth')?4540:250
  return {reason:'Related Earth view',results:[],earth:age}
 }
 if(date&&location)return rank(...date,location.slice(1),'Closest scenes by date and region')
 if(context)return rank(0,context[1],context.slice(2,4),'Related scenes · '+context[4]+' · around '+label(0,context[1]),context===contexts[0]?1:3)
 if(bio&&!date&&!location&&(!exactMilestone||!approx)){
  const [name,v,x,y]=bio
  return rank(0,v,x===undefined?null:[x,y],(approx?'Possible spelling · ':'Related scenes · ')+name+' · based on '+(x===undefined?'birth year':'birthplace and year')+' ('+label(0,v)+')')
 }
 if(date&&!words.length)return rank(date[0],date[1],null,'Scenes closest to '+label(...date))
 const matches=[]
 for(const item of sceneIndex){
  const {key,title,s,m}=item
  const hits=words.filter(w=>key.includes(w))
  const major=hits.filter(w=>title.includes(w))
  let score=title.includes(q)?100:key.includes(q)?70:0
  score+=major.length*15+hits.length*4
  if(!score&&words.length&&words.length<6&&words.every(w=>w.length>=4&&title.split(' ').some(k=>closeWord(w,k,1))))score=2
  if(score){
   if(date&&m===date[0])score+=80/(1+Math.abs(s.lo-date[1])/(m?Math.max(.001,date[1]*.2):100))
   matches.push({...item,score})
  }
 }
 if(matches.length){
  matches.sort((a,b)=>b.score-a.score)
  return {reason:matches[0].key.includes(q)?'Illustrated scenes':'Related words and places',results:matches.slice(0,6)}
 }
 if(location&&!matches.length)return rank(0,value&&mode===0?value:1500,location.slice(1),'Nearby regions')
 if(exactMilestone)return {results:[]}
 if(date)return rank(date[0],date[1],null,'Closest dates')
 if(q.length>=3){
  const i=nameKeys.findIndex(k=>k.startsWith(q)||k.endsWith(' '+q))
  if(i>=0){
   const [name,v,x,y]=biographies[i]
   return rank(0,v,x===undefined?null:[x,y],'Possible name · '+name+' · '+label(0,v))
  }
 }
 const m=mode===2?1:mode
 return rank(m,mode===2?Math.min(value,3500):value,null,'Try a year or region, or explore near your current date')
}
function renderSuggestions(q,list,row){
 const {reason,results,earth}=recommendations(q)
 if(earth!==undefined){
  row('Earth · '+label(2,earth),()=>{dialog.close();linkedScene=null;pin=null;rotation=0;longitude=-15;latitude=0;setup(2,earth)})
  return
 }
 if(!results.length)return
 const h=document.createElement('h3')
 h.textContent=reason;list.append(h)
 for(const {m,s} of results){
  const b=row('',()=>{dialog.close();setup(m,s.lo,s.place)})
  b.className='scene-result'
  const img=document.createElement('img'),info=document.createElement('span'),when=document.createElement('small')
  img.src='scenes/'+s.img+'.webp?v=9';img.alt=''
  when.textContent=label(m,s.lo)+' · '+s.place
  info.append(when,s.title);b.append(img,info)
 }
}
