// The narration and the scene's time and place are separate recordings.
// Produce the recording brief for each scene without exposing provider credentials.
const fs=require('node:fs'),vm=require('node:vm')
const c=vm.createContext({window:{},URLSearchParams,location:{search:'?lang=fa'},document:{querySelectorAll:()=>[],getElementById:()=>null,addEventListener:()=>{}}})
for(const f of ['stories','fa-data','fa-recordings','language','datelines'])vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),c)
const rows=vm.runInContext('atlasRows',c)
const lang=c.window.epochLanguage
console.log(JSON.stringify(rows.map(x=>({
 id:x.id,place:x.place,date:x.date,topic:x.title,locationFa:lang.fa(x.place),
 dateFa:lang.fa(x.date),lineFa:lang.fa(x.line),
 introductionReady:!!lang.dateline(x),narrationReady:!!lang.recording(x.line)
})),null,2))
