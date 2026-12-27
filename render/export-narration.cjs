// Run from the repository root to export the timeline's spoken lines.
const fs=require('node:fs'),vm=require('node:vm')
const context={}
vm.runInNewContext(fs.readFileSync('dist/stories.js','utf8')+';globalThis.result=[atlasRows,storyPhrases]',context)
const [rows,phrases]=context.result
const lines=rows.map(r=>[r.id,r.line]).concat(phrases.map((s,i)=>[rows.length+i,s]))
process.stdout.write(JSON.stringify(lines))
