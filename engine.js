'use strict'
// Small simulator for the Qubit sandbox. A seeded random stream keeps runs repeatable.
function stream(seed){
 let s=BigInt(seed)
 return ()=>{s=BigInt.asUintN(64,s*6364136223846793005n+1442695040888963407n);return Number(s>>11n)/2**53}
}
const cos=a=>Math.cos(a*Math.PI/180)
// Arrow direction on the sphere for each stage: start, split, turn, mix.
function vector(stage,a){let y=Math.sin(a*Math.PI/180);return [[0,0,1],[1,0,0],[cos(a),y,0],[0,-y,cos(a)]][stage]}
// Chance of reading 1. e is the share of readings the detector reports wrongly.
function chance(a,e=0,k=3){return e+(1-2*e)*(1-vector(k,a)[2])/2}
function sample(seed,shots,p){const rand=stream(seed);let k=0;for(let i=0;i<shots;i++)k+=+(rand()<p);return k}

// ── Multi-qubit simulator for the Quantum computer page.
// A circuit is {n, cols}. Each column is a list of gates:
//   {g:'H',q:0}   {g:'CX',c:0,t:1}   {g:'CZ',c:0,t:1}   {g:'SWAP',c:0,t:1}   {g:'CCX',c:0,c2:1,t:2}
// Qubit 0 is the top wire and the leftmost digit of every result.
const R2=Math.SQRT1_2
const GATES1={H:[R2,0,R2,0,R2,0,-R2,0],X:[0,0,1,0,1,0,0,0],Y:[0,0,0,-1,0,1,0,0],Z:[1,0,0,0,0,0,-1,0],S:[1,0,0,0,0,0,0,1],T:[1,0,0,0,0,0,R2,R2]}
function qstate(n){const s={n,re:new Float64Array(1<<n),im:new Float64Array(1<<n)};s.re[0]=1;return s}
function qapply(s,op){
 const n=s.n,N=1<<n,bit=q=>1<<(n-1-q),{re,im}=s
 if(GATES1[op.g]){
  const m=GATES1[op.g],k=bit(op.q)
  for(let i=0;i<N;i++){
   if(i&k)continue
   const j=i|k,ar=re[i],ai=im[i],br=re[j],bi=im[j]
   re[i]=m[0]*ar-m[1]*ai+m[2]*br-m[3]*bi;im[i]=m[0]*ai+m[1]*ar+m[2]*bi+m[3]*br
   re[j]=m[4]*ar-m[5]*ai+m[6]*br-m[7]*bi;im[j]=m[4]*ai+m[5]*ar+m[6]*bi+m[7]*br
  }
  return
 }
 const c=bit(op.c),t=bit(op.t),c2=op.g==='CCX'?bit(op.c2):0
 for(let i=0;i<N;i++){
  if(op.g==='CZ'){if((i&c)&&(i&t)){re[i]=-re[i];im[i]=-im[i]}}
  else if(op.g==='SWAP'){if((i&c)&&!(i&t)){const j=i^c^t;[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
  else if((i&c)&&(!c2||(i&c2))&&!(i&t)){const j=i|t;[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}
 }
}
const qubitsOf=op=>op.q!=null?[op.q]:op.g==='CCX'?[op.c,op.c2,op.t]:[op.c,op.t]
// Run the first `upto` columns. With noise>0, each gate is followed by a random bit flip on the qubits it touched.
function qrun(circ,upto=circ.cols.length,noise=0,rnd=Math.random){
 const s=qstate(circ.n)
 for(let k=0;k<upto;k++)for(const op of circ.cols[k]||[]){
  qapply(s,op)
  if(noise)for(const q of qubitsOf(op))if(rnd()<noise)qapply(s,{g:'X',q})
 }
 return s
}
const qprobs=s=>Array.from(s.re,(r,i)=>r*r+s.im[i]*s.im[i])
function qsample(circ,shots,noise,seed){
 const rnd=stream(seed),N=1<<circ.n,counts=new Array(N).fill(0)
 const draw=p=>{let t=rnd(),j=0;while(j<N-1&&t>=p[j])t-=p[j++];return j}
 if(!noise){const p=qprobs(qrun(circ));for(let i=0;i<shots;i++)counts[draw(p)]++}
 else for(let i=0;i<shots;i++)counts[draw(qprobs(qrun(circ,circ.cols.length,noise,rnd)))]++
 return counts
}
const g=(name,...q)=>q.length===1?{g:name,q:q[0]}:q.length===2?{g:name,c:q[0],t:q[1]}:{g:name,c:q[0],c2:q[1],t:q[2]}
const PRESETS={
 blank:{title:'Blank circuit',n:2,cols:[]},
 coin:{title:'Coin flip',n:1,cols:[[g('H',0)]],note:'One H gate. Each read gives 0 or 1 with equal odds.'},
 interfere:{title:'Interference',n:1,cols:[[g('H',0)],[],[g('H',0)]],note:'Two H gates in a row cancel. Put a Z in the gap and the answer flips to 1.'},
 bell:{title:'Entangled pair',n:2,cols:[[g('H',0)],[g('CX',0,1)]],note:'The two qubits always agree, and neither is decided until read.'},
 ghz:{title:'Three-way entanglement',n:3,cols:[[g('H',0)],[g('CX',0,1)],[g('CX',1,2)]],note:'All three read 000 or all three read 111.'},
 superdense:{title:'Two bits through one qubit',n:2,cols:[[g('H',0)],[g('CX',0,1)],[g('X',0)],[g('Z',0)],[g('CX',0,1)],[g('H',0)]],note:'Steps 3 and 4 are the message. X alone sends 01, Z alone sends 10, both send 11, neither sends 00.'},
 teleport:{title:'Teleportation',n:3,cols:[[g('X',0)],[g('H',1)],[g('CX',1,2)],[g('CX',0,1)],[g('H',0)],[g('CX',1,2)],[g('CZ',0,2)]],note:'Qubit 0 starts as 1. At the end the bottom qubit reads 1 every time, whatever the other two read.'},
 deutsch:{title:'One question, not two',n:2,cols:[[g('X',1)],[g('H',0),g('H',1)],[g('CX',0,1)],[g('H',0)]],note:'Step 3 is the hidden rule. With the CX in place the top qubit reads 1 (the rule depends on the input). Erase it and the top qubit reads 0.'},
 grover:{title:'Search',n:2,cols:[[g('H',0),g('H',1)],[g('CZ',0,1)],[g('H',0),g('H',1)],[g('X',0),g('X',1)],[g('CZ',0,1)],[g('X',0),g('X',1)],[g('H',0),g('H',1)]],note:'Step 2 marks the answer 11. The rest boosts it. One pass finds it every time.'},
 repeat:{title:'Error correction',n:3,cols:[[g('X',0)],[g('CX',0,1)],[g('CX',0,2)],[g('X',1)],[g('CX',0,1)],[g('CX',0,2)],[g('CCX',1,2,0)]],note:'The top qubit holds a 1, copied across three. Step 4 is a deliberate error. The last three steps fix it: the top qubit still reads 1.'}
}
