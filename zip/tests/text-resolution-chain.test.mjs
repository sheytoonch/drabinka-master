import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validation} from '../generated/core.mjs';
const source=readFileSync(new URL('../src/js/07-validation-storage.js',import.meta.url),'utf8');
const {plan,merge}=new Function(source.split('// DM_TEXT_MERGE_BEGIN\n')[1].split('// DM_TEXT_MERGE_END')[0]+'\nreturn {plan:storageManualTextPlan,merge:storageMergeTextProjects};')();
const base=JSON.parse(readFileSync(new URL('../src/fixtures/feniks.json',import.meta.url),'utf8'));
const id=Object.keys(base.events)[0],name=JSON.stringify(['projectName']),event=JSON.stringify(['events',id,'text']);
function setup(){const l=structuredClone(base),r1=structuredClone(base);l.projectName='LOCAL';l.graphChapters[0].name='LOCAL CHAPTER';r1.events[id].text='REMOTE EVENT';const r2=structuredClone(r1);r2.projectName='REMOTE';return {l,r1,r2}}
test('RC-01 two revisions: final conflict, all disjoint values preserved, inputs unchanged',()=>{const {l,r1,r2}=setup(),before=JSON.stringify([base,l,r1,r2]);const m=plan(base,l,[r1,r2]);assert.equal(m.unresolved,1);assert.equal(m.conflicts[0].path,name);for(const choice of ['local','remote']){const out=merge(base,l,r2,{[name]:choice});assert.equal(out.project.events[id].text,'REMOTE EVENT');assert.equal(out.project.graphChapters[0].name,'LOCAL CHAPTER');assert.equal(out.project.projectName,choice==='local'?'LOCAL':'REMOTE');validation.checkProjectData(out.project)}assert.equal(JSON.stringify([base,l,r1,r2]),before)});
test('RC-02 evolving conflict shows final remote value',()=>{const {l,r1,r2}=setup();r1.projectName='OLDER REMOTE';assert.deepEqual(plan(base,l,[r1,r2]).conflicts,[{path:name,base:base.projectName,local:'LOCAL',remote:'REMOTE'}])});
test('RC-03 intermediate conflict vanishes in final revision: reject',()=>{const {l,r1,r2}=setup();l.events[id].text='LOCAL EVENT';r2.events[id].text=base.events[id].text;assert.equal(plan(base,l,[r1,r2]),null)});
test('RC-04 intermediate conflict converges to local value: reject even if another conflict remains',()=>{const {l,r1,r2}=setup();l.events[id].text='LOCAL EVENT';r2.events[id].text=l.events[id].text;assert.equal(plan(base,l,[r1,r2]),null)});
test('RC-05 intermediate structural change reverted at head: reject',()=>{const {l,r1,r2}=setup();r1.graphChapters.reverse();assert.equal(plan(base,l,[r1,r2]),null)});
test('RC-06 intermediate foreign project: reject',()=>{const {l,r1,r2}=setup();r1.projectId='foreign';assert.equal(plan(base,l,[r1,r2]),null)});
test('RC-07 one revision compatibility and empty chain',()=>{const {l,r2}=setup();assert.deepEqual(plan(base,l,[r2]),merge(base,l,r2,{}));assert.equal(plan(base,l,[]),null)});
test('RC-08 five remote revisions, multiple explicit conflicts',()=>{const {l,r1,r2}=setup();l.events[id].text='LOCAL EVENT';const more=[r1,r2];for(let i=0;i<3;i++){const r=structuredClone(more.at(-1));r.graphDescription='REMOTE '+i;more.push(r)}const m=plan(base,l,more);assert.equal(m.conflicts.length,2);const out=merge(base,l,more.at(-1),{[name]:'remote',[event]:'local'});assert.equal(out.unresolved,0);assert.equal(out.project.graphDescription,'REMOTE 2');assert.equal(out.project.events[id].text,'LOCAL EVENT')});
