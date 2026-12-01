import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validation} from '../generated/core.mjs';
const source=readFileSync(new URL('../src/js/07-validation-storage.js',import.meta.url),'utf8');
const merge=new Function(source.split('// DM_TEXT_MERGE_BEGIN\n')[1].split('// DM_TEXT_MERGE_END')[0]+'\nreturn storageMergeTextProjects;')();
const base=JSON.parse(readFileSync(new URL('../src/fixtures/feniks.json',import.meta.url),'utf8'));
const id=Object.keys(base.events)[0],name=JSON.stringify(['projectName']),event=JSON.stringify(['events',id,'text']);
function setup(){const l=structuredClone(base),r=structuredClone(base);l.projectName='LOCAL';r.projectName='REMOTE';l.graphChapters[0].name='LOCAL CHAPTER';r.graphDescription='REMOTE DESCRIPTION';return [l,r]}
test('TR-01 explicit plan shows exact conflict and requires decision',()=>{const [l,r]=setup();const m=merge(base,l,r,{});assert.deepEqual(m.conflicts,[{path:name,base:base.projectName,local:'LOCAL',remote:'REMOTE'}]);assert.equal(m.unresolved,1);assert.equal(merge(base,l,r),null)});
for(const choice of ['local','remote'])test('TR explicit '+choice+' preserves disjoint edits',()=>{const [l,r]=setup(),before=JSON.stringify([base,l,r]);const m=merge(base,l,r,{[name]:choice});assert.equal(m.unresolved,0);assert.equal(m.project.projectName,choice==='local'?'LOCAL':'REMOTE');assert.equal(m.project.graphChapters[0].name,'LOCAL CHAPTER');assert.equal(m.project.graphDescription,'REMOTE DESCRIPTION');validation.checkProjectData(m.project);assert.equal(JSON.stringify([base,l,r]),before)});
test('TR-04 multiple independent choices',()=>{const [l,r]=setup();l.events[id].text='';r.events[id].text='REMOTE EVENT';const m=merge(base,l,r,{[name]:'remote',[event]:'local'});assert.equal(m.unresolved,0);assert.equal(m.conflicts.length,2);assert.equal(m.project.events[id].text,'');assert.equal(m.project.projectName,'REMOTE')});
test('TR-05 missing/unknown choice remains unresolved',()=>{const [l,r]=setup();assert.equal(merge(base,l,r,{[name]:'other'}).unresolved,1);assert.equal(merge(base,l,r,{wrong:'remote'}).unresolved,1);assert.equal(merge(base,l,r,Object.create({[name]:'remote'})).unresolved,1)});
test('TR-06 structural changes still rejected',()=>{const [l,r]=setup();r.graphChapters.reverse();assert.equal(merge(base,l,r,{[name]:'local'}),null)});
test('TR-07 foreign project still rejected',()=>{const [l,r]=setup();r.projectId='foreign';assert.equal(merge(base,l,r,{[name]:'local'}),null)});
test('TR-08 literal text preserved, not interpreted',()=>{const [l,r]=setup();l.events[id].text='<svg onload=alert(1)> & <b>';r.events[id].text='REMOTE';assert.equal(merge(base,l,r,{[name]:'local',[event]:'local'}).project.events[id].text,l.events[id].text)});
