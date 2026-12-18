// Content checks. Run: node tests/check.cjs
const fs=require('fs'),vm=require('vm'),path=require('path')
const root=path.join(__dirname,'..'),ctx={}
vm.createContext(ctx)
vm.runInContext(fs.readFileSync(path.join(root,'lessons.js'),'utf8').replace(/^const /gm,'var '),ctx)
const {SRC,GLOSSARY,MODULES,LESSONS,CHECKED}=ctx
let fails=0
const bad=(...a)=>{fails++;console.log('FAIL',...a)}
const ids=new Set()
for(const l of LESSONS){
 if(ids.has(l.id))bad('duplicate id',l.id);ids.add(l.id)
 if(!MODULES.some(m=>m.id===l.module))bad('unknown module',l.id)
 for(const k of ['title','idea','why','limits','line'])if(!l[k])bad('missing '+k,l.id)
 if(!l.sections?.length)bad('no sections',l.id)
 if(l.quiz?.length!==3)bad('needs 3 questions',l.id)
 for(const q of l.quiz||[]){if(q.options.length!==3||!(q.right>=0&&q.right<3)||!q.why)bad('bad question',l.id,q.q)}
 if(!l.sources?.length)bad('no sources',l.id)
 for(const s of l.sources||[])if(!SRC[s])bad('unknown source',l.id,s)
 for(const t of l.terms||[])if(!GLOSSARY[t])bad('term not in glossary',l.id,t)
 for(const s of [].concat(l.numbers?.src||[]))if(!SRC[s])bad('unknown table source',l.id,s)
}
for(const [k,s] of Object.entries(SRC)){
 if(!/^https:\/\//.test(s.url))bad('source url',k)
 if(s.date&&!/^\d{4}-\d\d-\d\d$/.test(s.date))bad('source date',k)
 if(!LESSONS.some(l=>l.sources.includes(k)||[].concat(l.numbers?.src||[]).includes(k)))bad('unused source',k)
}
for(const f of ['lessons.js','app.js','index.html','README.md']){
 const t=fs.readFileSync(path.join(root,f),'utf8')
 if(t.includes('\u2014'))bad('em dash in',f)
}
console.log(`${LESSONS.length} lessons, ${Object.keys(SRC).length} sources, ${Object.keys(GLOSSARY).length} terms, checked ${CHECKED}`)
console.log(fails?fails+' problem(s)':'All checks passed')
process.exit(fails?1:0)
