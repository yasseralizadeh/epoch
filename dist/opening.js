// Select a fresh opening without giving dates with many illustrations extra weight.
// Impact sites remain available on the Earth timeline and in the Library.
function chooseOpening(axes,places,impacts,illustrated,year,storage,random=Math.random){
 const pick=a=>a[Math.floor(random()*a.length)]
 const shuffle=a=>{
  a=a.slice()
  for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a
 }
 let state={bag:[],recent:[],bands:[[],[],[]]}
 try{
  const saved=JSON.parse(storage.getItem('epochOpeningV2')||'null')
  if(saved&&Array.isArray(saved.bag)&&Array.isArray(saved.recent)&&Array.isArray(saved.bands)&&saved.bands.length===3&&saved.bands.every(Array.isArray))
   state=saved
 }catch{}
 state.bag=state.bag.filter(x=>[0,1,2].includes(x))
 if(!state.bag.length){
  state.bag=shuffle([0,1,2])
  if(state.bag[0]===state.recent[0]?.mode)[state.bag[0],state.bag[1]]=[state.bag[1],state.bag[0]]
 }
 const mode=state.bag.shift()
 const bounds=[
  [-Infinity,-10000,-1000,1,1500,1900,year+1],
  [0,.012,1,10,66,252,541,1000,3500.01],
  [0,.012,1,66,252,541,1000,2500,4540.01]
 ][mode]
 const impactDates=new Set(impacts.map(r=>r[0]/1e6))
 let candidates
 if(mode===2){
  candidates=axes[2].filter(v=>!impactDates.has(v)).map(v=>({date:v,place:'Earth'}))
 }else{
  candidates=places[mode].filter(s=>axes[mode].includes(s.lo)&&illustrated(s,s.lo))
   .map(s=>({date:s.lo,place:s.place}))
 }
 // Prefer a band not visited on the last few openings of this scale.
 const bandOf=v=>bounds.findIndex((b,i)=>i<bounds.length-1&&v>=b&&v<bounds[i+1])
 const bands=[...new Set(candidates.map(c=>bandOf(c.date)).filter(b=>b>=0))]
 const recentBands=state.bands[mode]||[]
 const freshBands=bands.filter(b=>!recentBands.includes(b))
 const band=pick(freshBands.length?freshBands:bands)
 let pool=candidates.filter(c=>bandOf(c.date)===band)
 const fresh=pool.filter(c=>!state.recent.some(r=>r.mode===mode&&(r.date===c.date||(mode!==2&&r.place===c.place))))
 if(fresh.length)pool=fresh
 else{
  const different=pool.filter(c=>!(state.recent[0]?.mode===mode&&state.recent[0]?.date===c.date))
  if(different.length)pool=different
 }
 // First choose a date, then a place, so busy dates do not dominate.
 const date=pick([...new Set(pool.map(c=>c.date))])
 const chosen=pick(pool.filter(c=>c.date===date))
 const result={mode,date,place:chosen.place}
 state.recent=[result,...state.recent].slice(0,12)
 state.bands[mode]=[band,...recentBands].slice(0,Math.max(1,bands.length-1))
 try{storage.setItem('epochOpeningV2',JSON.stringify(state))}catch{}
 return result
}
