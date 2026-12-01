import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const src=readFileSync('src/js/12-ui-render.js','utf8').split('// DM_MIGRATION_WIRE_LAYOUT_BEGIN')[1].split('// DM_MIGRATION_WIRE_LAYOUT_END')[0];
const lanes=new Function(src+';return migrationWireLanes')();
const item=(id,group,col,pending=true)=>({id,group,col,pending});
test('no linked visible pair requires no layout',()=>assert.equal(lanes([item('a','a',0),item('b','b',1)]),null));
test('unrelated card between endpoints moves to another visual band',()=>{const r=lanes([item('a','a',0),item('b','b',1,false),item('c','a',2)]);assert.equal(r.count,2);assert.equal(r.byId.get('a'),r.byId.get('c'));assert.notEqual(r.byId.get('a'),r.byId.get('b'));assert.equal(r.byId.get('b'),0);});
test('unrelated outside span stays in same band',()=>{const r=lanes([item('a','a',0),item('c','a',2),item('d','d',3)]);assert.equal(r.count,1);});
test('all members of parallel group stay on one axis',()=>{const r=lanes([item('a','a',0),item('b','a',1),item('c','a',2)]);assert.equal(r.count,1);assert.equal(new Set(r.byId.values()).size,1);});
test('interleaved groups require different visual bands',()=>{const r=lanes([item('a','a',0),item('b','b',1),item('c','a',2),item('d','b',3)]);assert.equal(r.count,2);assert.equal(r.byId.get('a'),r.byId.get('c'));assert.equal(r.byId.get('b'),r.byId.get('d'));assert.notEqual(r.byId.get('a'),r.byId.get('b'));});
test('disjoint groups share a band',()=>{const r=lanes([item('a','a',0),item('b','a',1),item('c','c',2),item('d','c',3)]);assert.equal(r.count,1);});
test('multiple cards in same cell are separated',()=>{const r=lanes([item('a','a',0),item('b','a',2),item('new','new',0,false)]);assert.equal(r.count,2);assert.notEqual(r.byId.get('new'),r.byId.get('a'));});

test('fixed parallel group no longer reserves a wire band',()=>assert.equal(lanes([item('a','a',0,false),item('b','b',1,false),item('c','a',2,false)]),null));
test('fixed parallel endpoints can share a band with unrelated fixed cards while pending groups still reserve a span',()=>{const r=lanes([item('a','a',0,false),item('c','a',4,false),item('b','b',2,false),item('d','d',1),item('e','d',3)]);assert.equal(r.count,2);assert.equal(r.byId.get('a'),0);assert.equal(r.byId.get('b'),0);assert.equal(r.byId.get('c'),0);assert.equal(r.byId.get('d'),1);assert.equal(r.byId.get('e'),1);});
