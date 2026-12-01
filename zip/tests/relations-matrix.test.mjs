import {test} from '../scripts/test-api.mjs';import assert from 'node:assert/strict';import {validation} from '../generated/core.mjs';import {minimal} from '../fixtures/minimal.mjs';
// Independent oracle for BEFORE/EQUAL: equality closure, then strict-order reachability via Floyd–Warshall.
// The product uses union-find + topological sorting; this does not reuse either.
const ids=['a1','a2','b1','b2'];
function oracle(relations,assignments){const eq=ids.map((a,i)=>ids.map((b,j)=>i===j));for(const r of relations){if(r.from===r.to)return false;if(r.type==='equal'){const a=ids.indexOf(r.from),b=ids.indexOf(r.to);eq[a][b]=eq[b][a]=true}}for(let k=0;k<4;k++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq[i][j]||=eq[i][k]&&eq[k][j];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(eq[i][j]&&assignments[ids[i]]&&assignments[ids[j]]&&assignments[ids[i]]!==assignments[ids[j]])return false;
 const edges=[{from:'a1',to:'a2'},{from:'b1',to:'b2'},...relations.filter(r=>r.type==='before')];const strict=ids.map(()=>ids.map(()=>false));for(const e of edges){const a=ids.indexOf(e.from),b=ids.indexOf(e.to);for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(eq[i][a]&&eq[b][j])strict[i][j]=true}for(let k=0;k<4;k++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)strict[i][j]||=strict[i][k]&&strict[k][j];return !ids.some((_,i)=>strict[i][i])}
const relation=(from,to,type)=>({from,to,type});
// All directed strict and undirected equality pairs (including implicit order).
const singles=[...ids.flatMap(a=>ids.filter(b=>a!==b).map(b=>relation(a,b,'before'))),...ids.flatMap((a,i)=>ids.slice(i+1).map(b=>relation(a,b,'equal')))];
for(const r of singles)test(`REL single ${r.from} ${r.type} ${r.to}`,()=>{const p=minimal();p.graphRelations=[r];assert.equal(validation.validProject(p),oracle([r],{}))});
// Full interaction table: two cross-track relations connecting disjoint endpoint pairs or sharing an endpoint.
// Two unordered equality pairs + before in either direction on each edge; no duplicate symmetric tests.
const cross=[['a1','b1'],['a1','b2'],['a2','b1'],['a2','b2']];const modes=([a,b])=>[relation(a,b,'equal'),relation(a,b,'before'),relation(b,a,'before')];
for(let i=0;i<cross.length;i++)for(let j=i+1;j<cross.length;j++)for(const a of modes(cross[i]))for(const b of modes(cross[j]))test(`REL pair ${a.from} ${a.type} ${a.to} / ${b.from} ${b.type} ${b.to}`,()=>{const p=minimal();p.graphRelations=[a,b];assert.equal(validation.validProject(p),oracle([a,b],{}))});
for(const [a,b] of cross)for(const [name,assignments] of [['none',{}],['left only',{[a]:'g1'}],['right only',{[b]:'g1'}],['same',{[a]:'g1',[b]:'g1'}],['different',{[a]:'g1',[b]:'g2'}]])test(`REL equality membership ${a} ${b} ${name}`,()=>{const p=minimal();p.graphRelations=[relation(a,b,'equal')];p.graphChapterAssignments=assignments;assert.equal(validation.validProject(p),oracle(p.graphRelations,assignments))});
