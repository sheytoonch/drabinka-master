import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validation} from '../generated/core.mjs';
const source=readFileSync(new URL('../src/js/07-validation-storage.js',import.meta.url),'utf8');
const section=(name)=>source.split('// DM_'+name+'_BEGIN\n')[1].split('// DM_'+name+'_END')[0];
const pair=new Function(section('TEXT_MERGE')+section('MERGED_UNDO')+'\nreturn storageMergedUndoPair;')();
const base=JSON.parse(readFileSync(new URL('../src/fixtures/feniks.json',import.meta.url),'utf8'));
const id=Object.keys(base.events)[0];
function setup(){const remote=structuredClone(base);remote.events[id].text='REMOTE';remote.projectName='REMOTE NAME';const current=structuredClone(remote);current.graphChapters[0].name='LOCAL';return {remote,current}}
const snap=JSON.stringify;
test('MU-01 undo preserves remote fields, redo restores applied local edit; immutable inputs',()=>{const {remote,current}=setup(),before=snap([remote,current]);const result=pair(current,remote,snap);assert.deepEqual(JSON.parse(result[0]),remote);assert.deepEqual(JSON.parse(result[1]),current);for(const entry of result)validation.checkProjectData(JSON.parse(entry));assert.equal(snap([remote,current]),before)});
test('MU-02 undo of manually selected local field restores latest remote value, not common base',()=>{const {remote,current}=setup();current.projectName='LOCAL NAME';const [undo,redo]=pair(current,remote,snap).map(JSON.parse);assert.equal(undo.projectName,'REMOTE NAME');assert.equal(undo.events[id].text,'REMOTE');assert.equal(redo.projectName,'LOCAL NAME');assert.equal(redo.graphChapters[0].name,'LOCAL')});
test('MU-03 identical project or metadata-only difference creates no history',()=>{const {remote}=setup(),current=structuredClone(remote);assert.equal(pair(current,remote,snap),null);current.activeTimeMs=100;assert.equal(pair(current,remote,snap),null)});
test('MU-04 preserve current view and timing metadata in reverse pair',()=>{const {remote,current}=setup();current.orientation='horizontal';current.activeTimeMs=100;current.totalTimeMs=200;current.jsonBackupDirty=true;const [undo]=pair(current,remote,snap).map(JSON.parse);for(const key of ['orientation','activeTimeMs','totalTimeMs','jsonBackupDirty'])assert.equal(undo[key],current[key]);assert.equal(undo.graphChapters[0].name,remote.graphChapters[0].name)});
test('MU-05 no inverse across structural or unknown field changes',()=>{const {remote,current}=setup();current.graphChapters.reverse();assert.equal(pair(current,remote,snap),null);const other=setup();other.current.events[id].custom='unrecognized';assert.equal(pair(other.current,other.remote,snap),null)});
test('MU-06 no inverse across different project identities',()=>{const {remote,current}=setup();remote.projectId='different';assert.equal(pair(current,remote,snap),null)});
test('MU-07 multiple accepted text changes reversed together, including blank text',()=>{const {remote,current}=setup();current.events[id].text='';current.graphChapters[0].desc='new';const [undo,redo]=pair(current,remote,snap).map(JSON.parse);assert.deepEqual(undo,remote);assert.deepEqual(redo,current)});
