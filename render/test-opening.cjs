// Run with node render/test-opening.cjs. Uses the actual atlas data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const c=vm.createContext({console})
for(const file of ['d3.min.js','library.js','expand.js','places.js','dates.js','geography.js','sound.js','dated-human.js','human-sound.js','people.js','milestones.js','modern-sound.js','stories.js','collections.js','reading-data.js','expanded.js','opening.js']){
 if(file==='expanded.js')vm.runInContext('const recordTime=x=>x.m?-x.v:x.v',c)
 vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),c,{filename:file})
}
const app=fs.readFileSync('dist/app.js','utf8').split('function transfer(')[0]
vm.runInContext(app,c)
vm.runInContext(`
 let seed=73821
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const data={},storage={getItem:k=>data[k]||null,setItem:(k,v)=>data[k]=v}
 const counts=[0,0,0],seen=[new Set(),new Set(),new Set()]
 let prior=null
 for(let n=0;n<30000;n++){
  const o=chooseOpening(original,places,impacts,illustrated,year,storage,rng)
  if(!original[o.mode].includes(o.date))throw Error('Invalid date '+JSON.stringify(o))
  if(o.mode===2&&impacts.some(r=>r[0]/1e6===o.date))throw Error('Unwanted impact')
  if(o.mode!==2&&!places[o.mode].some(s=>s.lo===o.date&&s.place===o.place&&illustrated(s,o.date)))throw Error('Missing scene')
  if(prior&&prior.mode===o.mode&&prior.date===o.date&&prior.place===o.place)throw Error('Immediate repeat')
  counts[o.mode]++;seen[o.mode].add(o.date);prior=o
 }
 globalThis.result={counts,distinctDates:seen.map(s=>s.size)}
`,c)
assert.deepEqual(Array.from(c.result.counts),[10000,10000,10000])
console.log(JSON.stringify(c.result))
