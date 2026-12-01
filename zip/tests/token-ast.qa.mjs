import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {source} from '../scripts/source.mjs';
import {tokenAstIssues} from '../scripts/token-ast.mjs';

const read=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const manifest=JSON.parse(read('manifest.json'));
const css=manifest.css.map(read).join('\n');

test('Stage 0 CSS and JavaScript AST contracts',()=>{
 assert.deepEqual(tokenAstIssues(css,source),[]);
});

test('AST rejects a missing conditional role, wrong reader units and generated literals',()=>{
 const issues=tokenAstIssues(':root { --base: 24ms; --size: var(--base); --relative: calc(2em + 2px) }',
  `dmCssLength(compact ? '--size' : '--missing', board);
   dmCssLength('--relative', board);
   node.animate([], {duration: 197});
   node.style.left = 197 + 'px';
   node.style.width = \`\${197}px\`;`);
 assert.deepEqual(issues.map(({kind})=>kind),[
  'wrong-token-reader-unit','unknown-token-reader-role','wrong-token-reader-unit',
  'generated-animation-duration','generated-numeric-px','generated-numeric-px'
 ]);
});

test('AST follows effective references in a local cascade context',()=>{
 const code="dmCssLength('--a', board)";
 const valid='.board { --a: var(--b) !important; --b: 16px } .board { --a: var(--a) }';
 assert.deepEqual(tokenAstIssues(valid,code),[]);
 const cycle='@media (min-width: 480px) { .board { --a: var(--b); --b: var(--a) } }';
 assert.ok(tokenAstIssues(cycle,code).some(issue=>issue.kind==='scoped-token-cycle'));
});
