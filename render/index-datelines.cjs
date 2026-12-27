// Each audio file includes a spoken place and date for precisely one atlas row.
// Run after adding, replacing or removing reviewed files.
const fs=require('node:fs'),crypto=require('node:crypto')
const map={},hash=crypto.createHash('sha256')
for(const lang of ['en','fa']){
 const dir='dist/datelines/'+lang+'/'
 map[lang]=fs.readdirSync(dir).filter(f=>/^\d+\.mp3$/.test(f)).map(f=>Number(f.split('.')[0])).sort((a,b)=>a-b)
 for(const id of map[lang])hash.update(fs.readFileSync(dir+id+'.mp3'))
}
map.version=hash.digest('hex').slice(0,12)
fs.writeFileSync('dist/datelines.js','window.epochDatelines='+JSON.stringify(map)+';\n')
const html=fs.readFileSync('dist/index.html','utf8')
fs.writeFileSync('dist/index.html',html.replace(/datelines\.js\?v=\w+/,'datelines.js?v='+map.version))
console.log('Datelines',map.en.length,map.fa.length)
