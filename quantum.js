'use strict'
// Quantum computer page: a circuit builder on top of the simulator in engine.js.
const COLS=12,TOOLS1=['H','X','Y','Z','S','T'],TOOLS2=['CX','CZ','SWAP']
const TOOLHELP={H:'H: makes an even split between 0 and 1. Twice in a row undoes itself.',X:'X: flips 0 to 1 and 1 to 0.',Y:'Y: a flip plus a sign change.',Z:'Z: flips the sign of the 1 part. Invisible until another gate mixes it in.',S:'S: a quarter turn of phase.',T:'T: an eighth turn of phase.',
 CX:'CX: flips the second qubit only when the first reads 1. Click the control qubit, then the target in the same step.',CZ:'CZ: flips the sign only when both qubits are 1. Click one qubit, then the other in the same step.',SWAP:'SWAP: exchanges two qubits. Click one, then the other in the same step.',erase:'Erase: click a gate to remove it.'}
const qc={n:2,cols:Array.from({length:COLS},()=>[]),tool:'H',pending:null,step:null,shots:1024,noise:0,counts:null,seed:40,preset:'blank',view:'circuit'}
function loadPreset(k){
 const p=PRESETS[k];if(!p)return
 qc.n=p.n;qc.cols=Array.from({length:COLS},(_,i)=>(p.cols[i]||[]).map(o=>({...o})));qc.preset=k;qc.pending=null;qc.step=null;qc.counts=null;qc.view='circuit'
}
const used=()=>{let k=0;qc.cols.forEach((c,i)=>{if(c.length)k=i+1});return k}
function place(q,col){
 const ops=qc.cols[col],clear=qs=>{qc.cols[col]=qc.cols[col].filter(o=>!qubitsOf(o).some(x=>qs.includes(x)))}
 qc.counts=null;qc.step=null;qc.preset=''
 if(qc.tool==='erase'){clear([q]);qc.pending=null}
 else if(TOOLS1.includes(qc.tool)){clear([q]);qc.cols[col].push({g:qc.tool,q});qc.pending=null}
 else if(qc.pending&&qc.pending.col===col&&qc.pending.q!==q){clear([qc.pending.q,q]);qc.cols[col].push({g:qc.tool,c:qc.pending.q,t:q});qc.pending=null}
 else qc.pending={q,col}
 render()
}
function circuitSVG(){
 const W=54,H=56,L=64,w=L+COLS*W+10,h=qc.n*H,y=q=>q*H+H/2,x=c=>L+c*W+W/2,shown=qc.step??used()
 let s=`<svg class="circuit" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Circuit with ${qc.n} qubits">`
 if(shown<COLS)s+=`<rect x="${L+shown*W}" y="0" width="${(COLS-shown)*W+10}" height="${h}" fill="#0b211f" opacity=".06"/>`
 for(let q=0;q<qc.n;q++)s+=`<text x="6" y="${y(q)+5}" class="qlabel">q${q}</text><line x1="${L-22}" x2="${w-6}" y1="${y(q)}" y2="${y(q)}" stroke="#9fb3a8" stroke-width="1.5"/>`
 for(let c=0;c<COLS;c++){
  s+=`<text x="${x(c)}" y="11" class="steplabel">${c+1}</text>`
  for(const o of qc.cols[c]){
   if(o.q!=null){s+=`<rect x="${x(c)-19}" y="${y(o.q)-19}" width="38" height="38" rx="7" fill="#daff65" stroke="#abcc43"/><text x="${x(c)}" y="${y(o.q)+6}" class="gate">${o.g}</text>`;continue}
   const qs=qubitsOf(o),a=Math.min(...qs),b=Math.max(...qs)
   s+=`<line x1="${x(c)}" x2="${x(c)}" y1="${y(a)}" y2="${y(b)}" stroke="#132723" stroke-width="2"/>`
   for(const q of qs){
    const target=q===o.t
    if(o.g==='SWAP')s+=`<path d="M${x(c)-8} ${y(q)-8}l16 16m0-16l-16 16" stroke="#132723" stroke-width="2.4"/>`
    else if(target&&o.g!=='CZ')s+=`<circle cx="${x(c)}" cy="${y(q)}" r="13" fill="#f4f3eb" stroke="#132723" stroke-width="2"/><path d="M${x(c)-13} ${y(q)}h26M${x(c)} ${y(q)-13}v26" stroke="#132723" stroke-width="2"/>`
    else s+=`<circle cx="${x(c)}" cy="${y(q)}" r="6.5" fill="#132723"/>`
   }
  }
  for(let q=0;q<qc.n;q++){
   const pend=qc.pending&&qc.pending.col===c&&qc.pending.q===q
   s+=`<rect x="${L+c*W}" y="${q*H}" width="${W}" height="${H}" fill="${pend?'#ff8b5655':'transparent'}" class="cell" data-do="${handlers.push(()=>place(q,c))-1}"><title>q${q}, step ${c+1}</title></rect>`
  }
 }
 return s+'</svg>'
}
function fmtAmp(re,im){
 const z=v=>Math.abs(v)<1e-9,f=v=>Math.abs(v).toFixed(2)
 if(z(im))return (re<0?'−':'+')+f(re)
 if(z(re))return (im<0?'−':'+')+f(im)+'i'
 return (re<0?'−':'+')+f(re)+(im<0?'−':'+')+f(im)+'i'
}
function qiskit(){
 const name={H:'h',X:'x',Y:'y',Z:'z',S:'s',T:'t',CX:'cx',CZ:'cz',SWAP:'swap',CCX:'ccx'}
 const lines=qc.cols.slice(0,used()).flatMap(c=>c.map(o=>`qc.${name[o.g]}(${qubitsOf(o).join(', ')})`))
 return `from qiskit import QuantumCircuit\n\nqc = QuantumCircuit(${qc.n}, ${qc.n})\n${lines.join('\n')}\nqc.measure(range(${qc.n}), range(${qc.n}))\nprint(qc.draw())`
}
function quantum(){
 const tabs=`<div class="switch">${[['circuit','Circuit'],['sphere','One qubit, up close']].map(([k,v])=>button(v,()=>{qc.view=k;render()},qc.view===k?'on':'')).join('')}</div>`
 if(qc.view==='sphere')return head('Quantum computer','',tabs)+sphereView()
 const last=used(),shown=qc.step??last,st=qrun(qc,shown),p=qprobs(st),N=1<<qc.n
 const label=i=>i.toString(2).padStart(qc.n,'0')
 let rows=p.map((v,i)=>[i,v]).filter(([i,v])=>v>1e-9||(qc.counts&&qc.counts[i]))
 const hidden=rows.length>16;if(hidden)rows=rows.sort((a,b)=>b[1]-a[1]).slice(0,16)
 const tool=(t,lab=t)=>button(lab,()=>{qc.tool=t;qc.pending=null;render()},qc.tool===t?'on':'')
 const P=PRESETS[qc.preset]
 return head('Quantum computer','A simulated quantum computer with up to five qubits. Build a circuit, see what it should give, then run it.',tabs)+
 `<div class="stack">
 ${box(`${line(tag('Start from'),`<div class="controls">${Object.entries(PRESETS).map(([k,v])=>button(v.title,()=>{loadPreset(k);render()},qc.preset===k?'on':'')).join('')}</div>`)}
 ${P&&P.note?`<div class="hint"><strong>${esc(P.title)}.</strong> ${esc(P.note)}</div>`:''}`)}
 ${box(`${line(`<div class="controls">${TOOLS1.map(t=>tool(t)).join('')}<span class="gap"></span>${TOOLS2.map(t=>tool(t)).join('')}<span class="gap"></span>${tool('erase','Erase')}</div>`,
  `<div class="controls"><span class="small">Qubits</span>${[1,2,3,4,5].map(k=>button(k,()=>{qc.n=k;qc.cols=qc.cols.map(c=>c.filter(o=>qubitsOf(o).every(q=>q<k)));qc.pending=null;qc.counts=null;qc.preset='';render()},qc.n===k?'on':'')).join('')}${button('Clear',()=>{loadPreset('blank');qc.preset='';render()})}</div>`)}
 <p class="small">${esc(TOOLHELP[qc.tool])}${qc.pending?' <strong>Now click the second qubit in step '+(qc.pending.col+1)+'.</strong>':''}</p>
 <div class="tablewrap">${circuitSVG()}</div>
 <p class="small">Every qubit starts at 0. Time runs left to right. q0 is the top wire and the first digit of each result.</p>`)}
 <div class="grid">${box(`${line(tag(shown===last?'What it should give':'State after step '+shown),`<div class="controls"><span class="small">Stop after step</span>${button('‹',()=>{qc.step=Math.max(0,shown-1);render()},'',shown===0)}<strong class="num">${shown}</strong>${button('›',()=>{qc.step=shown+1>=last?null:shown+1;render()},'',shown>=last)}</div>`)}
 <div class="stack tight">${rows.sort((a,b)=>a[0]-b[0]).map(([i,v])=>`<div class="qrow"><b class="num">${label(i)}</b>${bar(v)}<span class="num">${pct(v)}</span><span class="num amp">${fmtAmp(st.re[i],st.im[i])}</span>${qc.counts?`<span class="num">${qc.counts[i]}</span>`:''}</div>`).join('')}</div>
 <p class="small">${hidden?'Showing the 16 most likely results. ':''}The last number in each row is the amplitude. Its square is the chance. Its sign is the part a read cannot see until another gate mixes it in.${qc.counts?' The final column is how many times each result came up.':''}</p>`,'dark')}
 ${box(`${tag('Run it')}
 ${line('<strong>Reads</strong>',`<div class="controls">${[16,256,1024].map(v=>button(v.toLocaleString('en-US'),()=>{qc.shots=v;qc.counts=null;render()},qc.shots===v?'on':'')).join('')}</div>`)}
 ${line('<strong>Errors per gate</strong>',`<div class="controls">${[0,.01,.05].map(v=>button(Math.round(v*100)+'%',()=>{qc.noise=v;qc.counts=null;render()},qc.noise===v?'on':'')).join('')}</div>`)}
 <div class="row">${button('Run '+qc.shots.toLocaleString('en-US')+' times',()=>{qc.step=null;qc.counts=qsample({n:qc.n,cols:qc.cols.slice(0,last)},qc.shots,qc.noise,++qc.seed);render()},'action primary')}</div>
 ${qc.counts?`<div class="hint">${qc.noise?'With errors switched on, results that should never appear start showing up. Real machines behave this way.':'Each run reads every qubit once. The counts land near the predicted share and rarely match it exactly.'}</div>`:'<p class="small">A real quantum computer only ever gives you the counts. The predicted shares on the left are something a simulator can show and hardware cannot.</p>'}
 <details><summary>Take this circuit to real hardware</summary><p class="small">This is the same circuit in Qiskit, the Python library IBM's machines accept. Qiskit prints results with qubit 0 as the last digit.</p><pre>${esc(qiskit())}</pre>${button('Copy',()=>{navigator.clipboard?.writeText(qiskit());toast('Copied')})}</details>`)}</div></div>`
}
