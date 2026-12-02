import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const manifest=JSON.parse(read('manifest.json'));
const css=manifest.css.map(read).join('');
const js=manifest.js.map(read).join('');
test('TOK-01: wspólny cienki obrys ma jedno źródło w pierwszym arkuszu',()=>{
 assert.equal(manifest.css[0],'css/00-design-tokens.css');
 assert.equal([...css.matchAll(/--dm-unit\s*:\s*1px\s*;/g)].length,1);
 assert.match(css,/--dm-border-width-thin\s*:\s*var\(--dm-unit\)/);
 assert.match(css,/--dm-tile-border-width\s*:\s*var\(--dm-border-width-thin\)/);
 assert.doesNotMatch(css,/(?<![\w-])border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?\s*:\s*1px\s+(?:solid|dashed|dotted|double)\b/);
});
test('TOK-02: wspólne parametry kolumn i skok pochodzą z CSS; brak starych źródeł',()=>{
 assert.match(css,/--dm-track-pitch\s*:\s*calc\(var\(--dm-track-width\)\s*\+\s*var\(--dm-track-gap\)\)/);
 for(const n of ['--dm-track-width-base','--dm-empty-track-width-base','--dm-empty-track-width-min','--dm-track-width','--dm-empty-track-width','--dm-track-gap','--dm-track-pitch','--dm-rail-width-resolved'])assert.ok(js.includes(`dmCssLength('${n}')`),n);
 assert.doesNotMatch(js,/\bBASE_(?:FULL|EMPTY)_TRACK_WIDTH\b/);
 assert.doesNotMatch(css+js,/--dm-graph-(?:chapter-fill|between-fill|rail-width)\b/);
});
test('TOK-03: paleta planszy ma jedno źródło i wspólną regułę powierzchni sekcji',()=>{
 const tokens=read('css/00-design-tokens.css');
 for(const name of ['--dm-board-chapter-fill','--dm-board-between-fill','--dm-board-frame-color','--dm-guide-color','--dm-board-chrome-fill','--dm-scroll-thumb','--dm-board-description-fill']){
  const pattern=new RegExp(name+'\\s*:','g');assert.equal([...tokens.matchAll(pattern)].length,2,name);assert.equal([...css.matchAll(pattern)].length,2,name);
 }
 assert.deepEqual([...css.matchAll(/--dm-scroll-track\s*:\s*([^;]+);/g)].map(match=>match[1]),['var(--dm-board-chrome-fill)']);
 const sections=read('css/10-tokens-final-overrides.css');
 assert.match(sections,/\.app \.dm-section-surface\s*\{\s*--dm-section-fill:var\(--dm-board-chapter-fill\);\s*background:var\(--dm-section-fill\);\s*border-block-start:var\(--dm-board-guide-width\) solid var\(--dm-board-frame-color\);\s*border-block-end:0;/);
 assert.match(sections,/\.app \.dm-section-surface\.dm-section-gap\{--dm-section-fill:var\(--dm-board-between-fill\)/);
});
test('TOK-04: krawędzie należą do panelu i szyny; wspólna geometria prowadnic',()=>{
 assert.doesNotMatch(css,/--(?:graph-frame-(?:edge|inner|chapter)|grid-rail-(?:edge|inner))\b/);
 assert.doesNotMatch(css,/\.upper-shell\.(?:graph|grid)-rail-integrated::before\s*\{/);
 assert.doesNotMatch(css,/\.upper-shell:is\(\.graph-rail-integrated,\.grid-rail-integrated\)::before\s*\{/);
 const frames=read('css/01-foundation-grid.css');
 assert.match(frames,/\.panel-cap\.right,\s*\.chapter-right,\s*\.h-rail-grid \.spare:last-child\s*\{\s*border-left:var\(--dm-board-frame-width\) solid var\(--dm-board-frame-color\);\s*\}/);
 assert.match(css,/box-shadow:inset var\(--dm-board-frame-width\) 0 var\(--dm-board-frame-color\),inset calc\(-1 \* var\(--dm-board-frame-width\)\) 0 var\(--dm-board-frame-color\)/);
 assert.match(css,/--dm-board-frame-width:calc\(2 \* var\(--dm-border-width-thin\)\)/);
 assert.match(css,/--dm-board-guide-width:var\(--dm-border-width-thin\)/);
 assert.match(css,/\.dm-track-guide\s*\{[^}]*width:var\(--dm-board-guide-width\);[^}]*background:repeating-linear-gradient\(to bottom,var\(--dm-guide-color\) 0 var\(--dm-board-guide-width\),transparent var\(--dm-board-guide-width\) var\(--dm-board-guide-pitch\)\)/);
 assert.doesNotMatch(css,/--dm-board-(?:frame|insert(?:-action)?|resizer)-layer\b/);
 assert.match(css,/height:calc\(var\(--chapter-insert-gap\) \+ var\(--dm-border-width-thin\)\)/);
});
