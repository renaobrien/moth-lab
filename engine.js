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
