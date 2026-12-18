'use strict'
// Change the display name here. Everything else reads from it.
const BRAND={name:'Moth Lab',tagline:'Agents, data and quantum, in plain language',repo:'https://github.com/renaobrien/moth-lab'}

const $=s=>document.querySelector(s)
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const today=()=>{const d=new Date;return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const niceDate=iso=>{if(!iso)return '';const [y,m,d]=iso.split('-').map(Number);return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]+' '+d+', '+y}
const ageDays=iso=>(Date.now()-new Date(iso+'T12:00:00').getTime())/864e5

// ── Saved progress (this browser only)
const KEY='moth-lab-course-v1'
const db={done:{},quiz:{},notes:{},last:null}
let writable=true
try{Object.assign(db,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{writable=false}
function save(){
 try{if(!writable)throw Error();localStorage.setItem(KEY,JSON.stringify(db));$('#saved').textContent='Saved in this browser'}
 catch{$('#saved').textContent='Not saved. Export in Notebook'}
}
let timer
function toast(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2600)}
function download(file,body,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}

// ── Small render helpers
let handlers=[],cleanup=()=>{}
const button=(text,fn,cls='',disabled=false)=>`<button type="button" class="${cls}" data-do="${handlers.push(fn)-1}" ${disabled?'disabled':''}>${text}</button>`
const head=(title,desc='',extra='')=>`<div class="head"><div><h2>${title}</h2>${desc?`<p>${desc}</p>`:''}</div>${extra}</div>`
const box=(body,cls='')=>`<section class="box stack ${cls}">${body}</section>`
const tag=s=>`<span class="tag">${s}</span>`
const line=(a,b)=>`<div class="line">${a}${b}</div>`
const bar=f=>`<div class="bar"><i style="width:${100*f}%"></i></div>`
const ext=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`
const pct=x=>(x*100).toFixed(1)+'%'

const byId=Object.fromEntries(LESSONS.map(l=>[l.id,l]))
const inModule=id=>LESSONS.filter(l=>l.module===id)
const moduleOf=l=>MODULES.find(m=>m.id===l.module)
const doneCount=list=>list.filter(l=>db.done[l.id]).length
const nextUp=()=>LESSONS.find(l=>!db.done[l.id])||LESSONS[0]
const minutesLeft=()=>LESSONS.filter(l=>!db.done[l.id]).reduce((s,l)=>s+l.minutes,0)

// ── Routing
const TABS={home:'Start',course:'Course',glossary:'Glossary',qubit:'Qubit sandbox',notes:'Notebook'}
let page='home',current=null
function route(){
 const h=location.hash.slice(1)
 if(h.startsWith('lesson/')&&byId[h.slice(7)]){page='lesson';current=byId[h.slice(7)]}
 else{page=Object.hasOwn(TABS,h)?h:'home';current=null}
 render();window.scrollTo(0,0)
}
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h}
function render(){
 cleanup();cleanup=()=>{};handlers=[]
 const active=page==='lesson'?'course':page
 $('#tabs').innerHTML=Object.entries(TABS).map(([k,v])=>`<a href="#${k}" ${active===k?'class="active" aria-current="page"':''}>${v}</a>`).join('')
 $('#hero').hidden=page!=='home'
 const n=doneCount(LESSONS),up=nextUp()
 $('#continue').innerHTML=`<i><b style="width:${n/LESSONS.length*100}%"></b></i><a href="#lesson/${up.id}">${n?'Continue':'Start'}: ${esc(up.title)} &nbsp; · &nbsp; ${n} of ${LESSONS.length} lessons done</a>`
 $('#main').innerHTML=({home,course,lesson,glossary,qubit,notes})[page]()
 if(page==='qubit')orbit()
 document.title=(current?current.title+' · ':'')+BRAND.name
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b){e.preventDefault();handlers[+b.dataset.do]?.()}})

// ── Start page
function home(){
 const steps=[['The idea in one sentence','Each lesson opens with the whole point, stated plainly. If you read nothing else, you have it.'],
  ['Why it matters','The question a client, a boss or a board member will ask you.'],
  ['The explanation','Short sections. Every new term is defined the first time it appears.'],
  ['Numbers and sources','Figures you can repeat, each with its source and publish date.'],
  ['Check yourself','Three questions. Answer from memory, then read why.']]
 return `<div class="stack loose">
 <div class="grid">${box(`${tag('Who this is for')}<h3>Operators, founders, chiefs of staff and anyone who has to make calls about AI without being an engineer.</h3>
 <p>${LESSONS.length} short lessons across four subjects. Each takes about ten minutes. No code, no math, no account. Your progress stays in this browser.</p>
 <div class="row">${button((doneCount(LESSONS)?'Continue: ':'Start: ')+esc(nextUp().title),()=>go('lesson/'+nextUp().id),'primary')}${button('See all lessons',()=>go('course'))}</div>`)}
 ${box(`${tag('How a lesson works')}<ol class="steps">${steps.map(([a,b])=>`<li><strong>${a}.</strong> ${b}</li>`).join('')}</ol>`,'dark')}</div>
 <div class="two">${MODULES.map((m,i)=>{const ls=inModule(m.id),d=doneCount(ls);return box(`${line(tag('Module '+(i+1)),`<span class="small">${d} of ${ls.length} done</span>`)}<h3>${esc(m.title)}</h3><p>${esc(m.blurb)}</p>${bar(d/ls.length)}
  <div class="row">${button('Open',()=>go('lesson/'+(ls.find(l=>!db.done[l.id])||ls[0]).id))}</div>`)}).join('')}</div>
 ${box(`<h4>Where the material comes from</h4><p>Every lesson is built on primary sources: the vendor's own post, the standards body, or the paper. Each source was opened and read on ${niceDate(CHECKED)}, and its publish date is shown. Anything older than a year is marked. This field moves monthly, so treat prices, product names and availability as a snapshot and follow the link before you quote one.</p>`)}
 </div>`
}

// ── Course list
function course(){
 const n=doneCount(LESSONS)
 return head('Your course','Go in order or jump to what you need. Each lesson stands alone.')+
 `<div class="four">${[['Lessons done',n+' / '+LESSONS.length],['Minutes left',minutesLeft()],['Notes written',Object.values(db.notes).filter(x=>x&&x.trim()).length],['Sources cited',Object.keys(SRC).length]].map(([a,b])=>`<div class="box" style="text-align:center"><span class="small">${a}</span><strong class="metric">${b}</strong></div>`).join('')}</div>
 <div class="two" style="margin-top:20px">${MODULES.map((m,i)=>box(`${tag('Module '+(i+1))}<h4>${esc(m.title)}</h4><p class="small">${esc(m.blurb)}</p>
 <div class="stack tight list">${inModule(m.id).map(l=>button(`<span>${LESSONS.indexOf(l)+1}. ${esc(l.title)}</span><span class="small">${db.done[l.id]?'Done':l.minutes+' min'}</span>`,()=>go('lesson/'+l.id),'lessonrow'+(db.done[l.id]?' donerow':''))).join('')}</div>
 ${m.deeper?`<details><summary>Go deeper</summary><ul class="plain">${m.deeper.map(d=>{const k=d.lastIndexOf(': http');return `<li>${ext(d.slice(k+2),d.slice(0,k))}</li>`}).join('')}</ul></details>`:''}`)).join('')}</div>`
}

// ── Lesson
const order={}
function shuffled(l,qi){
 const k=l.id+qi
 if(!order[k]){const a=l.quiz[qi].options.map((_,i)=>i);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}order[k]=a}
 return order[k]
}
function sourceLine(key){
 const s=SRC[key];if(!s)return ''
 const old=s.date&&ageDays(s.date)>365
 return `<li>${ext(s.url,s.label)}<span class="small"> · ${esc(s.org)}${s.date?' · Published '+niceDate(s.date):' · Living page, no publish date'}</span>${old?' <span class="stale">Over a year old</span>':''}${s.note?`<span class="small"> · ${esc(s.note)}</span>`:''}</li>`
}
function table(t){
 const src=[].concat(t.src||[]).map(k=>SRC[k]).filter(Boolean)
 return `<div class="tablewrap${t.head&&t.head.length>3?' wide':''}"><table>${t.head?`<thead><tr>${t.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead>`:''}<tbody>${t.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p class="small">${esc(t.note||'')} ${src.length?'Source: '+src.map(s=>ext(s.url,s.org+(s.date?', '+niceDate(s.date):''))).join('; ')+'.':''}</p>`
}
function lesson(){
 const l=current,i=LESSONS.indexOf(l),m=moduleOf(l),prev=LESSONS[i-1],next=LESSONS[i+1]
 db.last=l.id
 const picks=db.quiz[l.id]||{}
 const right=l.quiz.filter((q,qi)=>picks[qi]===q.right).length,answered=l.quiz.filter((q,qi)=>picks[qi]!=null).length
 const quiz=l.quiz.map((q,qi)=>{
  const pick=picks[qi]
  return `<div class="stack tight quiz"><h4>${qi+1}. ${esc(q.q)}</h4>${shuffled(l,qi).map(oi=>{
   const cls=pick==null?'':oi===q.right?'correct':oi===pick?'wrong':''
   return button(esc(q.options[oi]),()=>{(db.quiz[l.id]??={})[qi]=oi;save();render()},cls,pick!=null)}).join('')}
   ${pick!=null?`<div class="hint"><strong>${pick===q.right?'Yes.':'Close. The answer is "'+esc(q.options[q.right])+'".'}</strong> ${esc(q.why)}</div>`:''}</div>`}).join('<hr>')
 return `<p class="crumbs"><a href="#course">Course</a> / ${esc(m.title)} / Lesson ${i+1} of ${LESSONS.length}</p>
 <div class="grid lessonhead">${box(`${tag(esc(m.title))}<h3 class="serif">${esc(l.title)}</h3><p class="idea">${esc(l.idea)}</p><span class="small">About ${l.minutes} minutes${db.done[l.id]?' · Done '+niceDate(db.done[l.id]):''}</span>`,'dark weekintro')}
 ${box(`${tag('Why it matters')}<p class="lead">${esc(l.why)}</p>`)}</div>
 <article class="study stack loose">
 ${l.sections.map((s,si)=>box(`<h3>${esc(s.h)}</h3><div class="prose">${s.html}</div>${l.numbers&&l.id==='standards-and-dates'&&si===1?table(l.numbers):''}`)).join('')}
 ${l.numbers&&l.id!=='standards-and-dates'?box(`<h3>${l.numbers.head&&l.numbers.head[0]===''?'Side by side':'Numbers to carry into a room'}</h3>${table(l.numbers)}`):''}
 ${l.example?box(`${tag('Example')}<div class="prose"><p>${esc(l.example)}</p></div>`,'soft'):''}
 ${box(`${tag('Limits')}<div class="prose"><p>${esc(l.limits)}</p></div>`)}
 ${box(`${tag('Say it in a room')}<p class="sayit">${esc(l.line)}</p>`,'dark')}
 ${box(`<h3>Terms in this lesson</h3><dl class="terms">${l.terms.map(t=>`<dt>${esc(t)}</dt><dd>${esc(GLOSSARY[t])}</dd>`).join('')}</dl><a href="#glossary">Full glossary</a>`)}
 ${box(`${line('<h3>Check yourself</h3>',`<span class="small">${answered?right+' of '+l.quiz.length+' right':'Answer from memory before scrolling back up'}</span>`)}${quiz}
 ${answered?`<div class="row">${button('Try again',()=>{delete db.quiz[l.id];l.quiz.forEach((_,qi)=>delete order[l.id+qi]);save();render()})}</div>`:''}`)}
 ${box(`<h3>Your note</h3><p class="small">Write the idea in your own words, or where it applies in your work. Notes are collected in Notebook.</p><textarea id="note" placeholder="In my own words...">${esc(db.notes[l.id]||'')}</textarea>`)}
 ${box(`<h3>Sources</h3><ul class="plain sources">${l.sources.map(sourceLine).join('')}</ul>${l.sourceNote?`<p class="small">${esc(l.sourceNote)}</p>`:''}<p class="small">Opened and checked ${niceDate(CHECKED)}.</p>`)}
 <div class="line">${prev?button('Back: '+esc(prev.title),()=>go('lesson/'+prev.id)):'<span></span>'}
 <div class="row">${db.done[l.id]?button('Mark not done',()=>{delete db.done[l.id];save();render()}):button('Mark done',()=>{db.done[l.id]=today();save();toast('Lesson marked done');next?go('lesson/'+next.id):go('course')},'primary')}
 ${next?button('Next: '+esc(next.title),()=>go('lesson/'+next.id)):button('Back to course',()=>go('course'))}</div></div>
 </article>`
}
document.addEventListener('input',e=>{
 if(e.target.id==='note'&&current){db.notes[current.id]=e.target.value;save()}
 if(e.target.id==='find'){const v=e.target.value.toLowerCase();document.querySelectorAll('#gloss>div').forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(v))}
})

// ── Glossary
function glossary(){
 const where=t=>LESSONS.filter(l=>l.terms.includes(t))
 return head('Glossary',Object.keys(GLOSSARY).length+' terms, each in one or two plain sentences.')+
 `<div class="study stack">${box(`<label for="find"><strong>Find a term</strong></label><input id="find" type="search" placeholder="Type to filter" autocomplete="off">`)}
 <div id="gloss" class="stack tight">${Object.keys(GLOSSARY).sort((a,b)=>a.localeCompare(b)).map(t=>`<div class="box"><h4>${esc(t)}</h4><p>${esc(GLOSSARY[t])}</p>${where(t).length?`<p class="small">Used in: ${where(t).map(l=>`<a href="#lesson/${l.id}">${esc(l.title)}</a>`).join(', ')}</p>`:''}</div>`).join('')}</div></div>`
}

// ── Notebook
function notesMarkdown(){
 return `# ${BRAND.name} notes\n\nExported ${today()}. ${doneCount(LESSONS)} of ${LESSONS.length} lessons done.\n\n`+MODULES.map(m=>`## ${m.title}\n\n`+inModule(m.id).map(l=>`### ${l.title}${db.done[l.id]?' (done '+db.done[l.id]+')':''}\n\n> ${l.idea}\n\n${(db.notes[l.id]||'').trim()||'_No note yet._'}\n`).join('\n')).join('\n')
}
function notes(){
 const written=LESSONS.filter(l=>(db.notes[l.id]||'').trim())
 return head('Notebook','Your notes and progress live in this browser only. Export them to keep a copy.')+
 `<div class="study stack">${box(`<div class="row">${button('Download notes as Markdown',()=>download('moth-lab-notes.md',notesMarkdown(),'text/markdown'),'primary')}
 ${button('Download backup',()=>download('moth-lab-backup.json',JSON.stringify(db,null,2),'application/json'))}
 <label class="btn" for="restore">Restore backup</label><input id="restore" type="file" accept="application/json" hidden>
 ${button('Clear everything',()=>{if(confirm('Clear all progress and notes in this browser?')){db.done={};db.quiz={};db.notes={};db.last=null;save();render()}})}</div>
 <p class="small">The backup holds your notes. Keep it private.</p>`)}
 ${written.length?written.map(l=>box(`${line(`<h4>${esc(l.title)}</h4>`,`<a href="#lesson/${l.id}">Open lesson</a>`)}<p class="small">${esc(l.idea)}</p><p class="notebody">${esc(db.notes[l.id])}</p>`)).join(''):box('<p>No notes yet. Each lesson ends with a box for one.</p>')}</div>`
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='restore'||!e.target.files[0])return
 try{
  const x=JSON.parse(await e.target.files[0].text())
  if(!x||typeof x.done!=='object'||typeof x.notes!=='object')throw Error()
  db.done=x.done;db.notes=x.notes;db.quiz=typeof x.quiz==='object'&&x.quiz?x.quiz:{};save();render();toast('Backup restored')
 }catch{toast('That file is not a Moth Lab backup')}
})

// ── Qubit sandbox
const q={stage:1,phase:60,flip:0,shots:256}
let seed=17,last=null,yaw=-.65,tilt=.33,draw=()=>{}
const stages=[['Start','A fresh qubit. Read it and you get 0 every time.'],['Split','The qubit is set so 0 and 1 are equally likely. Each read is a coin flip.'],['Turn','The arrow swings around the middle of the sphere. The odds stay 50/50, so reading it now shows no change.'],['Mix','A second step turns that hidden swing into a change in the odds. Move the slider and watch.']]
function qubit(){
 const f=chance(q.phase,q.flip,q.stage)
 const opt=(name,k,vals,fmt=String)=>line(`<strong>${name}</strong>`,`<div class="controls">${vals.map(v=>button(fmt(v),()=>{q[k]=v;last=null;render()},q[k]===v?'on':'')).join('')}</div>`)
 return head('Qubit sandbox','One simulated qubit. Prepare it, read it many times, and see how random single reads add up to an exact pattern. It goes with the lesson <a href="#lesson/what-a-qubit-buys">What a qubit buys a business</a>.')+
 `<div class="stack"><div class="grid">${box(`<canvas id="sphere" aria-label="A sphere with an arrow showing how the qubit is prepared. Drag or use arrow keys to turn the view." tabindex="0"></canvas>
 ${line(tag('The qubit'),'<span class="small">Top means 0. Bottom means 1.</span>')}${line('<span class="small">Drag to turn the view</span>',button('Reset view',()=>{yaw=-.65;tilt=.33;draw()}))}`,'dark orbit')}
 ${box(`${line(tag('Prepare'),'<span class="small">Pick how far along to stop</span>')}<div class="gates">${stages.map(([s],i)=>button(`${i+1}<small>${s}</small>`,()=>{q.stage=i;last=null;render()},i===q.stage?'on':'')).join('')}</div>
 <div><label class="line" for="phase"><strong>Turn angle</strong><span class="num" id="angle">${q.phase}°</span></label><input type="range" min="0" max="360" step="1" id="phase" value="${q.phase}">${line('<small>0°</small>','<small>360°</small>')}</div>
 ${opt('Detector mistakes',  'flip',[0,.05,.2],x=>Math.round(x*100)+'%')}${opt('Reads','shots',[16,256,4096],x=>x.toLocaleString('en-US'))}<hr>
 <div class="stack tight">${line('<span>Chance of reading 1</span>',`<strong class="num" id="prob">${pct(f)}</strong>`)}<div id="expect">${bar(f)}</div></div>
 <div class="row">${button('Read '+q.shots.toLocaleString('en-US')+' times',()=>{const ones=sample(++seed,q.shots,chance(q.phase,q.flip,q.stage));last={ones,shots:q.shots};render()},'action primary')}</div>
 <div id="sample" aria-live="polite">${last?`<div class="hint"><b>${last.ones.toLocaleString('en-US')} ones, ${(last.shots-last.ones).toLocaleString('en-US')} zeros.</b> That is ${pct(last.ones/last.shots)} ones against an expected ${pct(f)}.</div>`:''}</div>`)}</div>
 <div class="hint"><strong>${stages[q.stage][0]}.</strong> ${stages[q.stage][1]}</div>
 <div class="two">${box(`<h3>Three things to try</h3><ol class="steps"><li><strong>Small samples lie.</strong> At Split, read 16 times, several times over. Then read 4,096 times. The small runs swing widely. The large runs sit near 50%.</li><li><strong>Hidden changes.</strong> At Turn, move the slider. The odds do not move. Go to Mix and move it again. Now they do. A quantum program works by turning hidden differences into odds you can read.</li><li><strong>Noisy hardware.</strong> At Mix with the angle at 180°, set detector mistakes to 20%. A sure 1 becomes 80%. Real machines fight this constantly, which is why error correction matters.</li></ol>`)}
 ${box(`<h3>What the picture means</h3><p>The arrow shows how the qubit is prepared. Pointing up, a read gives 0. Pointing down, it gives 1. Pointing sideways, it is an even bet. Turning the view with your mouse changes nothing about the qubit. Changing the preparation does.</p><p class="small">This is a simulation on your own computer. No quantum hardware is involved.</p>`)}</div></div>`
}
function orbit(){
 const el=$('#sphere');if(!el)return
 const ctx=el.getContext('2d'),slider=$('#phase')
 slider.oninput=()=>{q.phase=+slider.value;last=null;$('#sample').innerHTML='';const f=chance(q.phase,q.flip,q.stage);$('#prob').textContent=pct(f);$('#angle').textContent=q.phase+'°';$('#expect').innerHTML=bar(f);draw()}
 draw=()=>{
  const w=el.clientWidth,h=el.clientHeight,d=devicePixelRatio||1,R=Math.min(.356*h,.35*w),tau=2*Math.PI
  el.width=w*d;el.height=h*d;ctx.scale(d,d);ctx.translate(w/2,h/2)
  const C=Math.cos,S=Math.sin
  const project=([x,y,z])=>{const u=x*C(yaw)-y*S(yaw),v=x*S(yaw)+y*C(yaw);return [R*u,R*(v*S(tilt)-z*C(tilt)),v*C(tilt)+z*S(tilt)]}
  const stroke=(a,b,color,width=1)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
  const g=ctx.createRadialGradient(-.28*R,-.3*R,0,0,0,R)
  g.addColorStop(0,'#357367');g.addColorStop(.7,'#16453f');g.addColorStop(1,'#0c302d')
  ctx.beginPath();ctx.arc(0,0,R,0,tau);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#86d7ae';ctx.lineWidth=1.3;ctx.stroke()
  const curve=(fn,bold=false)=>{let a=project(fn(0));for(let i=1;i<=100;i++){const b=project(fn(tau*i/100));stroke(a,b,b[2]>=0?(bold?'#daff65':'#84dbb887'):(bold?'#b7df7670':'#588f813e'),bold?1.65:.8);a=b}}
  for(let i=0;i<12;i++)curve(t=>[C(t)*C(i*tau/24),C(t)*S(i*tau/24),S(t)])
  for(let i=-5;i<=5;i++){const v=i*tau/24;curve(t=>[C(v)*C(t),C(v)*S(t),S(v)],!i)}
  ctx.font='15px Menlo, monospace';ctx.textAlign='center';ctx.textBaseline='middle'
  ;[[0,0,1],[0,0,-1]].forEach((v,i)=>{const a=project(v.map(x=>1.12*x));ctx.setLineDash([4,4]);stroke([0,0],a,'#bde6d1a6');ctx.setLineDash([]);ctx.fillStyle='#e3ffcd';ctx.fillText(['reads 0','reads 1'][i],a[0]*1.12,a[1]*1.14)})
  const v=vector(q.stage,q.phase),a=project(v)
  stroke([0,0],a,'#ff9362',3.5)
  for(const [x,y,r,col] of [[0,0,4,'#fff'],[a[0],a[1],7,'#ff9362']]){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=13;ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#fff4d8';ctx.lineWidth=1.4;ctx.stroke()}
 }
 const rotate=(x,y)=>{yaw+=x;tilt=Math.max(-1.42,Math.min(1.42,tilt+y));draw()}
 el.onpointerdown=e=>el.setPointerCapture(e.pointerId)
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))rotate(e.movementX*.01,e.movementY*.01)}
 el.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();rotate(({ArrowRight:.1,ArrowLeft:-.1})[e.key]||0,({ArrowDown:.1,ArrowUp:-.1})[e.key]||0)}}
 const observer=new ResizeObserver(draw);observer.observe(el);cleanup=()=>observer.disconnect();draw()
}

// ── Boot
document.querySelectorAll('[data-brand]').forEach(e=>e.textContent=BRAND.name)
$('#tagline').textContent=BRAND.tagline
$('#repo').href=BRAND.repo
$('#saved').textContent=writable?'Saved in this browser':'Not saved. Export in Notebook'
addEventListener('hashchange',route)
route()
