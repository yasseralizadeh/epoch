// Keep established contextual illustrations stable as new stops enter the slider.
const addedRows=atlasRows.filter(x=>x.more)
const originalArt=new Map(places.flat().map(s=>[s.img,s]))
const contextArt=new Map(atlasRows.filter(x=>x.context).map(x=>[x.m+'|'+x.title,originalArt.get(x.art)]))
for(const x of addedRows){
 const {m,v,art:img,point,title,place,geo:area,entry,kind}=x
 const portrait=kind==='People'
 const s={img,point,title,place,area,lo:v,hi:v,portrait,story:x.line}
 datesByArt[img]=v
 places[m].push(s)
 library[m].push(entry)
 readingIndex[img]=readingIndex[title]=title
 if(portrait){people100.push(entry);portraits.set(title,s)}
}
people100.sort((a,b)=>a[0]-b[0])
library[0].sort((a,b)=>a[0]-b[0])
library[1].sort((a,b)=>b[0]-a[0])
for(const [name,m] of [['Human origins',0],['Ocean life',1],['Communities',0]]){
 shelves.push([name,m,addedRows.filter(x=>x.kind===name).sort((a,b)=>recordTime(a)-recordTime(b)).map(x=>x.entry)])
}
