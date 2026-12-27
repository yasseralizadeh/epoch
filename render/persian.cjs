// node render/persian.cjs > /tmp/recordings.json
// Add an MP3 under dist/fa/ using its script key, then run with --index.
// Changing the translated transcript automatically invalidates the take.
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto')
const c=vm.createContext({console,URLSearchParams,window:{},location:{search:''},document:{querySelectorAll:()=>[],getElementById:()=>null,addEventListener:()=>{}}})
const read=name=>fs.readFileSync('dist/'+name+'.js','utf8')
for(const file of ['d3.min','library','expand','places','dates','geography','sound','dated-human','human-sound','people','milestones','modern-sound','stories','collections','reading-data','expanded','fa-data','language']){
 if(file==='expanded')vm.runInContext('const recordTime=x=>x.m?-x.v:x.v',c)
 vm.runInContext(read(file),c,{filename:file})
}
vm.runInContext('const originals='+read('reader').split('const originals=')[1].split('const terms=')[0],c)
const [rows,phrases,pool,extras,places,library]=vm.runInContext('[atlasRows,storyPhrases,readingPool,originals,places,library]',c)
const scripts=new Map(),ids=[],index={},missing=new Set()
function add(source,kind,topic){
 if(!source||typeof source!=='string')return
 const text=c.window.epochLanguage.fa(source).trim()
 if(!/[آ-ی]/.test(text))missing.add(source)
 const key=crypto.createHash('sha256').update(text).digest('hex').slice(0,16)
 if(!scripts.has(key))scripts.set(key,{key,kind,topic,source,text})
 if(fs.existsSync('dist/fa/'+key+'.mp3'))index[text]=key
 return key
}
for(const x of rows)ids[x.id]=add(x.line,'scene',x.title)
for(const phrase of phrases)ids.push(add(phrase,'bridge',''))
for(const x of rows){
 add(x.title,'title',x.title)
 add(x.text,'intro',x.title)
 if(x.more)for(const p of x.more.split(/(?<=\.) /))add(p,'detail',x.title)
}
for(const [key,paragraphs] of Object.entries(extras))paragraphs.forEach((p,i)=>{if(i!==1&&i!==4)add(p,'detail',key)})
for(const [key,[,paragraphs]] of Object.entries(pool))for(const p of paragraphs)add(p,'detail',key)
for(const x of places.flat()){add(x.title,'title',x.title);add(x.story,'intro',x.title)}
for(const x of library.flat()){add(x[1],'title',x[1]);add(x[4],'intro',x[1])}
add('Oceans cover most of the surface. A thin layer of air separates the continents and seas from space.','intro','Earth today')
if(missing.size)throw Error('Missing Persian text: '+[...missing].slice(0,3).join(', '))
const clips=[...scripts.values()]
console.error({lines:ids.length,unique:clips.length,recorded:Object.keys(index).length,words:clips.reduce((sum,c)=>sum+c.text.split(/\s+/).length,0)})
if(process.argv.includes('--index')){
 const hash=crypto.createHash('sha256')
 for(const key of Object.values(index))hash.update(fs.readFileSync('dist/fa/'+key+'.mp3'))
 const body='window.epochDubs='+JSON.stringify(index)+';\nwindow.epochDubVersion="'+hash.digest('hex').slice(0,12)+'";\n'
 fs.writeFileSync('dist/fa-recordings.js',body)
 const version=crypto.createHash('sha256').update(body).digest('hex').slice(0,12)
 const html=fs.readFileSync('dist/index.html','utf8')
 fs.writeFileSync('dist/index.html',html.replace(/fa-recordings\.js\?v=\w+/,'fa-recordings.js?v='+version))
}
else console.log(JSON.stringify({ids,clips},null,2))
