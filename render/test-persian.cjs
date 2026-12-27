// Run with node render/test-persian.cjs. Uses the actual atlas data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const c=vm.createContext({console})
for(const file of ['d3.min.js','library.js','expand.js','places.js','dates.js','geography.js','sound.js','dated-human.js','human-sound.js','people.js','milestones.js','modern-sound.js','stories.js','collections.js','reading-data.js','expanded.js','opening.js']){
 if(file==='expanded.js')vm.runInContext('var recordTime=x=>x.m?-x.v:x.v',c)
 vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),c,{filename:file})
}
Object.assign(c,{window:{},document:{querySelectorAll:()=>[],getElementById:()=>null,addEventListener:()=>{}},URLSearchParams,location:{search:'?lang=fa'},localStorage:{},sample:rows=>rows[Math.floor(Math.random()*rows.length)]})
for(const file of ['fa-data','fa-recordings','language','documentary']){
 vm.runInContext(fs.readFileSync('dist/'+file+'.js','utf8').split('// Build the breathing')[0].replace('const recordTime=', 'var recordTime='),c)
}
c.epochLanguage=c.window.epochLanguage
vm.runInContext(`
for(const m of [0,1,2]){
 let lens=[],seen=new Set()
 for(let i=0;i<200;i++){
  let d=pickStory(m);if(d.slides.length<2)throw Error('Incomplete story');lens.push(d.slides.length)
  for(let [art,line,clip,row] of d.slides){
   if(!epochLanguage.track(clip,line))throw Error('Missing '+clip)
   seen.add(row.id)
  }
 }
 console.log(m,dubbedRows(m).length,Math.min(...lens),Math.max(...lens),seen.size)
}
let v=atlasRows[217]
if(![v.title,v.text,...readingPool[readingIndex[v.title]][1]].every(epochLanguage.recording))throw Error('Missing Ibn Sina narration')
`,c)

for (const key of Object.values(c.window.epochDubs)) {
 assert.ok(fs.statSync('dist/fa/'+key+'.mp3').size>1000, 'Missing recording '+key)
}
assert.equal(Object.keys(c.window.epochDubs).length,fs.readdirSync('dist/fa').filter(x=>x.endsWith('.mp3')).length)
