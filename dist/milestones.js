// These stops have dedicated artwork and can participate in normal playback.
const newStops=[
 [-7000000,'Djurab, Chad'],[-4400000,'Afar, Ethiopia'],[-3660000,'Laetoli'],[-3300000,'Lake Turkana'],
 [-2600000,'Gona, Ethiopia'],[-1800000,'Dmanisi'],[-1500000,'East Africa'],[-1000000,'Wonderwerk Cave'],
 [-300000,'Jebel Irhoud'],[-100000,'Blombos Cave'],[-65000,'Western South Asia'],[-50000,'Northern Sahul'],
 [-40000,'Sulawesi'],[-21000,'White Sands'],[-12500,'Monte Verde'],[-9600,'Göbekli Tepe'],
 [-8500,'Jordan Valley'],[-334,'Hellespont'],[-518,'Persepolis'],[-330,'Persepolis']
]
const sounds=["Wetland wildlife","Woodland","Grassland insects","Water at the shore","Flowing water","Woodland breeze","Open country","Fire","Grassland insects","Rocky coast","Distant surf","Coastal waves","Forest at dusk","Grassland insects","Forest stream","Open country","Birds in the fields","Rocky shore","Open country","Fire"]
newStops.forEach(([date,place],i)=>{
 const row=library[0].find(r=>r[0]===date),img=227+i
 datesByArt[img]=date
 places[0].push({img,place,point:row.slice(2,4),area:'Human history',title:row[1],story:row[4],lo:date,hi:date})
 sceneSound.set(img,{url:'ambience/'+img+'.m4a',label:sounds[i]})
})

// A Library selection can fall between illustrated stops. Its date and
// marker belong to the record. Only the backdrop comes from a nearby stop.
function milestoneScene(m,v,row){
 if(!m&&portraits.has(row[1]))return portraits.get(row[1])
 const point=row.slice(2,4)
 const own=places[m].find(s=>s.lo===v&&s.title===row[1])
 if(own)return own
 const preferred=row[1].includes('Mongol')?8:row[1].includes('mammoth')?30:row[1]==='Australian dinosaurs'?39:null
 function score(s){
  if(s.lo!==v&&(s.lo===original[m][0]||s.lo===original[m].at(-1)))return Infinity
  if(s.img===preferred)return -1
  const gap=m?Math.abs(Math.log((s.lo+.001)/(v+.001)))*14:Math.abs(s.lo-v)/(v< -3000?130:v<1900?55:15)
  return gap+3*d3.geoDistance(s.point,point)
 }
 const source=contextArt.get(m+"|"+row[1])||places[m].filter(s=>!s.portrait).reduce((a,b)=>score(a)<score(b)?a:b)
 const [x,y]=point
 const place=Math.abs(y)+'°'+(y<0?'S':'N')+' '+Math.abs(x)+'°'+(x<0?'W':'E')
 return {...source,source,place,point,lo:v,hi:v,title:row[1],story:row[4]}
}
