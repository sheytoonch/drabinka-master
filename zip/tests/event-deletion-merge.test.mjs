import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {minimal} from '../fixtures/minimal.mjs';
import {validation} from '../generated/core.mjs';
const src=readFileSync(new URL('../src/js/07-validation-storage.js',import.meta.url),'utf8');
const section=n=>src.split('// DM_'+n+'_BEGIN\n')[1].split('// DM_'+n+'_END')[0];
const {merge,pair}=new Function(section('TEXT_MERGE')+section('MERGED_UNDO')+'\nreturn {merge:storageMergeDeletedEvents,pair:storageMergedUndoPair};')();
const setup=()=>{const b=minimal();return [b,structuredClone(b),structuredClone(b)]};
// Same model operation as removeEvents for events without relations.
function del(p,...ids){const d=new Set(ids);for(const id of d){delete p.events[id];for(const k of ['graphChapterAssignments','graphChapterGapPlacement'])if(p[k])delete p[k][id]}
 for(const [t,o] of Object.entries(p.graphTrackOrders||{}))p.graphTrackOrders[t]=o.filter(id=>!d.has(id));
 for(const ch of p.chapters){for(const row of ch.rows)for(const [t,a] of Object.entries(row.cells))row.cells[t]=a.filter(id=>!d.has(id));if(ch.rows.length>1)ch.rows=ch.rows.filter(r=>Object.values(r.cells).some(a=>a.length));if(!ch.rows.length)ch.rows=[{id:'replacement',cells:{}}]}
 return p;
}
function checked(b,l,r){const pre=JSON.stringify([b,l,r]),m=merge(b,l,r);assert.ok(m);validation.checkProjectData(m.project);assert.equal(JSON.stringify([b,l,r]),pre);return m.project;}
test('ED-01 independent deletes and immutable inputs',()=>{const [b,l,r]=setup();del(l,'a1');del(r,'b1');const p=checked(b,l,r);assert.deepEqual(Object.keys(p.events),['a2','b2']);assert.deepEqual(p.graphTrackOrders,{a:['a2'],b:['b2']})});
test('ED-02 delete and remote text same track different event',()=>{const [b,l,r]=setup();del(l,'a1');r.events.a2.text='REMOTE';assert.equal(checked(b,l,r).events.a2.text,'REMOTE')});
test('ED-03 local text and remote delete',()=>{const [b,l,r]=setup();l.events.a2.text='LOCAL';del(r,'a1');assert.equal(checked(b,l,r).events.a2.text,'LOCAL')});
test('ED-04 delete versus text edit blocks in both directions',()=>{const [b,l,r]=setup();del(l,'a1');r.events.a1.text='EDIT';assert.equal(merge(b,l,r),null);assert.equal(merge(b,r,l),null)});
test('ED-05 same track and duplicate deletion blocked',()=>{const [b,l,r]=setup();del(l,'a1');del(r,'a2');assert.equal(merge(b,l,r),null);const q=structuredClone(b);del(q,'a1');assert.equal(merge(b,l,q),null)});
test('ED-06 incident relation blocked for all types',()=>{for(const type of ['before','equal','sequence']){const b=minimal();b.graphRelations=[{from:'a1',to:type==='sequence'?'a2':'b1',type}];const l=structuredClone(b),r=structuredClone(b);del(l,'a1');l.graphRelations=[];r.projectName='R';assert.equal(merge(b,l,r),null)}});
test('ED-07 preserve unrelated relations and clean chapter assignments and gap hints',()=>{const b=minimal();b.graphRelations=[{from:'a2',to:'b2',type:'before'}];b.graphChapterAssignments={a1:'g1',b2:'g2'};b.graphChapterGapPlacement={a1:{before:'g1'},b1:{after:'g1'}};const l=structuredClone(b),r=structuredClone(b);del(l,'a1');del(r,'b1');const p=checked(b,l,r);assert.deepEqual(p.graphRelations,b.graphRelations);assert.deepEqual(p.graphChapterAssignments,{b2:'g2'});assert.deepEqual(p.graphChapterGapPlacement,{})});
test('ED-08 unrelated structural edits blocked',()=>{const [b,l,r]=setup();del(l,'a1');r.graphTrackOrders.b.reverse();assert.equal(merge(b,l,r),null);r.graphTrackOrders.b.reverse();r.events.b1.labels=['tag'];assert.equal(merge(b,l,r),null)});
test('ED-09 deletion mixed with addition blocked',()=>{const [b,l,r]=setup();del(l,'a1');r.events.new={text:'N'};r.chapters[0].rows[0].cells.b.push('new');assert.equal(merge(b,l,r),null)});
test('ED-10 grid independent deletes compact deterministic rows',()=>{const b=minimal();b.boardMode='grid';b.chapters[0].rows=[{id:'one',cells:{a:['a1'],b:['b1']}},{id:'two',cells:{a:['a2'],b:['b2']}}];const l=structuredClone(b),r=structuredClone(b);del(l,'a1');del(r,'b1');assert.deepEqual(checked(b,l,r).chapters[0].rows.map(r=>r.id),['two'])});
test('ED-11 new replacement row blocked',()=>{const b=minimal();b.chapters[0].rows=[{id:'one',cells:{a:['a1','a2']}},{id:'two',cells:{b:['b1','b2']}}];const l=structuredClone(b),r=structuredClone(b);del(l,'a1','a2');del(r,'b1','b2');assert.equal(merge(b,l,r),null);const q=structuredClone(b);del(q,...Object.keys(b.events));assert.equal(merge(b,q,b),null)});
test('ED-12 undo restores only local deletion and redo reapplies',()=>{const [b,l,r]=setup();del(l,'a1');del(r,'b1');r.projectName='R';const p=checked(b,l,r);p.activeTimeMs=100;const [u,v]=pair(p,r,JSON.stringify).map(JSON.parse);assert.ok(u.events.a1);assert.ok(!u.events.b1);assert.equal(u.projectName,'R');assert.equal(u.activeTimeMs,100);assert.deepEqual(v,p);validation.checkProjectData(u);validation.checkProjectData(v)});
test('ED-13 remote deletion and view-only local changes no merge',()=>{const [b,l,r]=setup();del(r,'a1');l.activeTimeMs=500;assert.equal(merge(b,l,r),null)});
test('ED-14 conflicting surviving text blocked',()=>{const [b,l,r]=setup();del(l,'a1');l.events.a2.text='L';r.events.a2.text='R';assert.equal(merge(b,l,r),null)});
test('ED-15 unrelated row and project identity changes blocked',()=>{const [b,l,r]=setup();del(l,'a1');r.chapters[0].rows[0].id='other';assert.equal(merge(b,l,r),null);r.chapters[0].rows[0].id='row';r.projectId='other';assert.equal(merge(b,l,r),null)});
