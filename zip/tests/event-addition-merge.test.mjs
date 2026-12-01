import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {minimal} from '../fixtures/minimal.mjs';
import {validation} from '../generated/core.mjs';
const source=readFileSync(new URL('../src/js/07-validation-storage.js',import.meta.url),'utf8');
const section=name=>source.split('// DM_'+name+'_BEGIN\n')[1].split('// DM_'+name+'_END')[0];
const {merge,pair}=new Function(section('TEXT_MERGE')+section('MERGED_UNDO')+'\nreturn {merge:storageMergeAddedEvents,pair:storageMergedUndoPair};')();
const setup=()=>{const b=minimal();return [b,structuredClone(b),structuredClone(b)]};
function add(p,t,id,{row='row-'+id,chapter=0,before=null,assignment=null}={}){
 p.events[id]={text:id,labels:[]};const c=p.chapters[chapter];const existing=c.rows.find(r=>r.id===row);if(existing)(existing.cells[t]||=[]).push(id);else c.rows.push({id:row,cells:{[t]:[id]}});
 if(p.boardMode==='graph'){const order=p.graphTrackOrders[t]||p.chapters.flatMap(c=>c.rows.flatMap(r=>(r.cells[t]||[]).filter(e=>e!==id)));const pos=before?order.indexOf(before):order.length;order.splice(pos,0,id);p.graphTrackOrders[t]=order;if(assignment)p.graphChapterAssignments[id]=assignment;}
 return p;
}
function checked(b,l,r){const pre=JSON.stringify([b,l,r]),m=merge(b,l,r);assert.ok(m);validation.checkProjectData(m.project);assert.equal(JSON.stringify([b,l,r]),pre);return m.project;}
test('EA-01 independent graph additions and immutable inputs',()=>{const [b,l,r]=setup();add(l,'a','new-a',{before:'a2',assignment:'g1'});add(r,'b','new-b',{assignment:'g2'});const p=checked(b,l,r);assert.deepEqual(p.graphTrackOrders,{a:['a1','new-a','a2'],b:['b1','b2','new-b']});assert.deepEqual(p.graphChapterAssignments,{'new-a':'g1','new-b':'g2'});assert.equal(p.chapters[0].rows.length,3)});
test('EA-02 local add and remote text',()=>{const [b,l,r]=setup();add(l,'a','new-a');r.events.a1.text='REMOTE';assert.equal(checked(b,l,r).events.a1.text,'REMOTE')});
test('EA-03 local text and remote add',()=>{const [b,l,r]=setup();l.events.a1.text='LOCAL';add(r,'a','new-a');const p=checked(b,l,r);assert.equal(p.events.a1.text,'LOCAL');assert.ok(p.events['new-a'])});
test('EA-04 competing structural edits in one track blocked',()=>{const [b,l,r]=setup();add(l,'a','new-a');add(r,'a','other-a');assert.equal(merge(b,l,r),null)});
test('EA-05 colliding event ID blocked',()=>{const [b,l,r]=setup();add(l,'a','new');add(r,'b','new');assert.equal(merge(b,l,r),null)});
test('EA-06 colliding row ID blocked',()=>{const [b,l,r]=setup();add(l,'a','new-a',{row:'same'});add(r,'b','new-b',{row:'same'});assert.equal(merge(b,l,r),null)});
test('EA-07 deletion, reordering and relation changes blocked',()=>{const [b,l,r]=setup();add(l,'a','new-a');delete r.events.b1;assert.equal(merge(b,l,r),null);r.events.b1=structuredClone(b.events.b1);r.graphTrackOrders.b.reverse();assert.equal(merge(b,l,r),null);r.graphTrackOrders.b.reverse();r.graphRelations.push({from:'a1',to:'b1',type:'before'});assert.equal(merge(b,l,r),null)});
test('EA-08 label edit on existing event and conflicting text blocked',()=>{const [b,l,r]=setup();add(l,'a','new-a');r.events.b1.labels=['tag'];assert.equal(merge(b,l,r),null);delete r.events.b1.labels;l.projectName='L';r.projectName='R';assert.equal(merge(b,l,r),null)});
test('EA-09 absent stored graph order may materialize without reorder',()=>{const [b,l,r]=setup();delete b.graphTrackOrders.a;delete l.graphTrackOrders.a;delete r.graphTrackOrders.a;add(l,'a','new-a');r.projectName='R';assert.deepEqual(checked(b,l,r).graphTrackOrders.a,['a1','a2','new-a'])});
test('EA-10 grid independent empty cells and collision blocked',()=>{const [b,l,r]=setup();for(const p of [b,l,r]){p.boardMode='grid';p.chapters[0].rows.push({id:'empty',cells:{}})}add(l,'a','new-a',{row:'empty'});add(r,'b','new-b',{row:'empty'});assert.deepEqual(checked(b,l,r).chapters[0].rows[1].cells,{b:['new-b'],a:['new-a']});const q=structuredClone(b);add(q,'a','other-a',{row:'empty'});assert.equal(merge(b,l,q),null)});
test('EA-11 grid concurrent row insert in same chapter blocked',()=>{const [b,l,r]=setup();for(const p of [b,l,r])p.boardMode='grid';add(l,'a','new-a');add(r,'b','new-b');assert.equal(merge(b,l,r),null)});
test('EA-12 merged undo preserves remote event, redo restores local addition',()=>{const [b,l,r]=setup();add(l,'a','new-a');add(r,'b','new-b');r.projectName='R';const current=checked(b,l,r);current.activeTimeMs=300;const [undo,redo]=pair(current,r,JSON.stringify).map(JSON.parse);assert.ok(undo.events['new-b']);assert.ok(!undo.events['new-a']);assert.equal(undo.projectName,'R');assert.equal(undo.activeTimeMs,300);assert.deepEqual(redo,current);validation.checkProjectData(undo);validation.checkProjectData(redo)});
test('EA-13 local view only with remote addition creates no merge',()=>{const [b,l,r]=setup();add(r,'b','new-b');l.activeTimeMs=500;assert.equal(merge(b,l,r),null)});
test('EA-14 grid single inserted row preserves anchor order',()=>{const [b,l,r]=setup();for(const p of [b,l,r]){p.boardMode='grid';p.chapters[0].rows.push({id:'last',cells:{}})}add(l,'a','new-a');l.chapters[0].rows.splice(1,0,l.chapters[0].rows.pop());r.projectName='R';assert.deepEqual(checked(b,l,r).chapters[0].rows.map(r=>r.id),['row','row-new-a','last'])});
