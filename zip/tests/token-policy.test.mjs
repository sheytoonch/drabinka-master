import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tokenPolicyIssues,checkTokenPolicy} from '../scripts/token-policy.mjs';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8');
test('TOK-05: no authored nonzero px or literal static palette in component CSS',()=>assert.equal(checkTokenPolicy().files,11));
test('TOK-06: guard rejects regressions even in fallback and nested declaration',()=>{
 const sample='@media(max-width:620px){.tile{padding:1px; color:var(--c,#fff); border-radius:.5px; font-weight:650; line-height:1.34; opacity:.45; transition:opacity 440ms; stroke-width:1.5}}';
 const kinds=tokenPolicyIssues(sample).map(x=>x.kind);
 for(const k of ['hardcoded-px','fractional-px','hardcoded-color','hardcoded-scalar','hardcoded-opacity','hardcoded-time'])assert.ok(kinds.includes(k),k);
 assert.equal(tokenPolicyIssues(':root{--unit:1px;--radius:1.5px}',true)[0].kind,'fractional-px');
 assert.deepEqual(tokenPolicyIssues('@media(max-width:620px){#abc{padding:0px;color:currentColor;opacity:0;stroke-width:0;line-height:var(--line);width:calc(var(--unit) / 2);content:"1.5px #fff";background:transparent}}'),[]);
});
test('TOK-07: shared geometry contracts for outline, switch, minimap and invalid preview',()=>{
 const c=read('css/00-design-tokens.css'),g=read('css/05-graph-geometry-relations.css'),m=read('css/06-project-type-minimaps.css'),j=read('js/08-motion-camera.js');
 assert.match(g,/rx:calc\(var\(--dm-tile-radius\) - var\(--dm-tile-border-width\) \/ 2\)/);
 assert.match(c,/--dm-switch-thumb-radius:calc\(var\(--dm-switch-thumb-size\) \/ 2\)/);
 for(const token of ['width','height','min-width','min-height','screen-margin']){assert.ok(m.includes('var(--dm-mini-window-'+token+')'));assert.ok(j.includes("dmCssLength('--dm-mini-window-"+token+"')"));}
 assert.match(j,/Math\.round\(center-previewHeight\/2\)/);assert.doesNotMatch(j,/center-16\.5/);
});
test('TOK-10: normalized base typography and radius families have one source',()=>{
 const manifest=JSON.parse(read('manifest.json'));const central=read('css/00-design-tokens.css');const all=manifest.css.map(read).join('');
 assert.doesNotMatch(all,/--dm-scale-(?:font|weight|radius|line-ratio)-[\w-]+\b/);
 for(const [family,count] of [['font-size',4],['font-weight',3],['radius',2],['line',5]]){
  const names=[...central.matchAll(new RegExp('(--dm-'+family+'-[\\w-]+):', 'g'))];assert.equal(names.length,count,family);assert.equal(new Set(names.map(m=>m[1])).size,count,family+' unique definitions');
 }
 assert.match(central,/--dm-tile-radius:var\(--dm-radius-control\)/);
 assert.match(central,/--dm-board-description-radius:var\(--dm-radius-control\)/);
});
test('TOK-11: shared neutral border and control paint source',()=>{
 const central=read('css/00-design-tokens.css'),rest=JSON.parse(read('manifest.json')).css.slice(1).map(read).join('');
 assert.match(central,/--dm-ui-border-neutral:var\(--dm-color-border-light\)/);assert.match(central,/html\[data-theme="dark"\]\{--dm-ui-border-neutral:var\(--dm-color-border-dark\)/);
 for(const k of ['--dm-section-border','--dm-control-border'])assert.ok(central.includes(k+':var(--dm-ui-border-neutral)'));
 for(const k of ['--dm-section-border','--dm-control-border','--dm-control-surface','--dm-control-hover'])assert.ok(!rest.includes(k+':'));
});
test('TOK-12: centralna paleta 11 kolorów i sześć poziomów intensywności',()=>{
 const c=read('css/00-design-tokens.css');
 const bases=[...c.matchAll(/--dm-base-([\w-]+):\s*(#[\da-f]{6})\s*[;}]/gmi)];
 assert.equal(bases.length,11);assert.equal(new Set(bases.map(x=>x[2].toLowerCase())).size,11);
 assert.equal([...c.matchAll(/#[\da-f]{3,8}\b/gi)].length,bases.length);
 const intensities=[...c.matchAll(/--dm-intensity-[\w-]+:\s*([\d.]+)\s*[;}]/g)].map(m=>Number(m[1])).sort((a,b)=>a-b);
 assert.deepEqual(intensities,[0,.2,.4,.6,.8,1]);
 assert.doesNotMatch(c,/--dm-(?:palette|ratio|scale-opacity|blend)-/);
});
test('TOK-13: geometria minimapy i animacji korzysta ze wspólnych parametrów',()=>{
 const j=read('js/08-motion-camera.js'), core=read('js/01-core.js');
 for(const name of ['--dm-grid-leading-width','--dm-grid-trailing-width','--dm-mini-row-step','--dm-mini-column-step','--dm-mini-node-gap','--dm-mini-diagram-padding']) assert.ok(j.includes("dmCssLength('"+name+"')"),name);
 assert.match(core,/structureMs:dmCssTime\('--dm-motion-structure-duration'\)/);assert.equal([...core.matchAll(/dmCssTime\('--dm-motion-structure-duration'\)/g)].length,1);assert.match(j,/const MOTION_MS=.+ANIMATION_TIMING.structureMs/);
});
test('TOK-14: wspólna ciemna powierzchnia i jedna baza jasnych szarości',()=>{
 const c=read('css/00-design-tokens.css');
 assert.match(c,/--dm-base-canvas:#121d2c;/);assert.match(c,/--dm-color-canvas:var\(--dm-base-canvas\)/);
 for(const name of ['black','gap-dark','panel-dark','rail-dark','ink-dark','field-border-dark','ink-muted','panel-light','chapter-light','field-hover-light','field-border-light']){
  const exact=new RegExp('--dm-color-'+name+'(?![\\w-])');
  for(const file of [...JSON.parse(read('manifest.json')).css,...JSON.parse(read('manifest.json')).js])assert.doesNotMatch(read(file),exact,file);
 }
 assert.match(c,/--dm-board-panel-fill:var\(--dm-color-canvas\)/);
 assert.match(c,/--dm-board-between-fill:var\(--dm-color-canvas\)/);
 assert.match(c,/--dm-board-chapter-fill:color-mix\(in srgb,var\(--dm-color-gap-light\) calc\(var\(--dm-intensity-high\) \* 100%\),var\(--dm-color-gray-strong\)\)/);
});

test('TOK-15: literal px in generated UI and unresolved dependency are rejected',async()=>{
 const {generatedLengthIssues,tokenDependencyIssues}=await import('../scripts/token-policy.mjs');
 assert.equal(generatedLengthIssues('const s=`width:7px; top:0px`','ui.js').length,1);
 assert.deepEqual(generatedLengthIssues('const s=`width:${n}px;top:0px`','ui.js'),[]);
 assert.ok(tokenDependencyIssues([':root{--a:var(--b)}'],'').some(x=>x.kind==='undefined-token'));
 assert.ok(tokenDependencyIssues(['const a=dmCssLength(\'--absent\')'],'').some(x=>x.kind==='undefined-js-token'));
 assert.ok(tokenDependencyIssues(["const a=dmCssLength('--absent',panel)"],'').some(x=>x.kind==='undefined-js-token'));
 assert.deepEqual(tokenDependencyIssues([':root{--a:1px}',"dmCssLength('--a',panel)"],':root{--a:1px}'),[]);
 const cycle=':root{--a:var(--b);--b:var(--a)}';assert.ok(tokenDependencyIssues([cycle],cycle).some(x=>x.kind==='token-cycle'));
 assert.deepEqual(tokenDependencyIssues([':root{--a:1px}.x{width:var(--a)}','const x=dmCssLength(\'--a\')'],':root{--a:1px}'),[]);
});
test('TOK-16: ordinary elevation uses two shared shadows, compact grid and drag are token-based',()=>{
 const c=read('css/00-design-tokens.css'),g=read('js/10-graph-layout.js'),j=read('js/12-ui-render.js');
 assert.equal([...c.matchAll(/--dm-shadow-(?:low|raised):/g)].length,2);assert.doesNotMatch(c,/--dm-shadow-(?:low|raised|floating|modal)-geometry:/);
 assert.doesNotMatch(g,/tracks\.map\(\(\)=>187\)|const cols='21px '/);
 for(const n of ['--dm-grid-leading-width','--dm-grid-compact-end-width','--dm-grid-compact-stride'])assert.ok(g.includes(`dmCssLength('${n}')`),n);
 assert.match(j,/dmCssLength\('--dm-drag-start-threshold',source\)/);
});

test('TOK-17: generated control icons use CSS geometry and guard rejects literal attributes',async()=>{
 const {generatedIconIssues}=await import('../scripts/token-policy.mjs');
 assert.equal(generatedIconIssues('<svg viewBox="0 0 24 24" width="16" height="16" stroke-width="1.8">','sample').length,3);
 assert.deepEqual(generatedIconIssues('<svg class="dm-action-icon" viewBox="0 0 24 24"><path d="M0 0L4 5"/></svg>','sample'),[]);
 assert.deepEqual(generatedIconIssues('<svg viewBox="0 0 350 230" width="350">','sample'),[]);
 const c=read('css/00-design-tokens.css');assert.match(c,/stroke-width:var\(--dm-icon-stroke\)/);assert.doesNotMatch(c,/--dm-(?:action-icon-stroke|icon-tool-stroke|icon-note-stroke):/);
});
test('TOK-18: dynamic token families cannot lose members during alias cleanup',async()=>{
 const {dynamicTokenIssues,dynamicTokenFamilies}=await import('../scripts/token-policy.mjs');
 const c=read('css/00-design-tokens.css');assert.equal(dynamicTokenFamilies.length,51);
 assert.deepEqual(dynamicTokenIssues(c),[]);
 const removed=c.replace(/--dm-rating-gray-low:[^;]+;/,'');assert.ok(dynamicTokenIssues(removed).some(x=>x.raw==='--dm-rating-gray-low'));
});
test('TOK-19: wire geometry, camera offset and reserve use explicit common parameters',()=>{
 const c=read('css/00-design-tokens.css'),m=read('js/08-motion-camera.js');
 assert.match(c,/--dm-wire-local-stub-length:calc\(var\(--graph-node-gap\) \/ 2\)/);
 assert.match(c,/--dm-camera-create-offset:calc\(var\(--dm-graph-node-unmeasured-height\) \/ 2\)/);
 assert.match(m,/return graphLocalWirePath\(a,b,geometry,spec.segment\)/);assert.match(m,/spec.d=graphWirePath\(spec,position,geometry\)/);
 assert.match(m,/return graphBeforeWirePath\(a,b,geometry\)/);assert.match(m,/done\?spec.d:graphWirePath\(spec,current,geometry\)/);
 assert.match(m,/inset=dmCssLength\('--dm-camera-reserve-inset'\)/);
});

test('TOK-20: UI typography and document export share explicit roles',()=>{
 const c=read('css/00-design-tokens.css'),j=read('js/12-ui-render.js'),a=read('css/01-foundation-grid.css'),d=read('css/03-export-interaction-filters.css');
 assert.ok(a.includes('.attached-tag,.summary-tags .summary-tag{font-family:'));
 assert.ok(d.includes('font-size:var(--dm-doc-body)'));
 assert.ok(j.includes('pdfTextLayout(ctx,block.text,maxW,fontSize,weight,lh)'));
 assert.ok(j.includes('pdfPaintText(c,b.text,g.margin,b.y)'));assert.ok(j.includes('c.font=layout.font')); 
 assert.ok(c.includes('--dm-doc-font-family:var(--dm-font-family-ui)'));
});

import {generatedPresentationIssues} from '../scripts/token-policy.mjs';
test('TOK-21: numeric SVG presentation and inline scalar regression guard',()=>{
 const sample='<svg viewBox="0 0 24 24"><path d="M1 1L2.5 3" stroke-width="2.4"/><text font-size="13" font-weight="650" opacity=".45">X</text></svg><span style="line-height:1.34;z-index:12">X</span>';
 const issues=generatedPresentationIssues(sample,'sample');assert.equal(issues.length,6,JSON.stringify(issues));
 assert.deepEqual(generatedPresentationIssues('<svg viewBox="0 0 24 24"><path d="M1 1L2.5 3" class="token"/><rect opacity="0"/><text style="font-size:var(--size)">X</text></svg>','sample'),[]);
 assert.deepEqual(generatedPresentationIssues('<span style="opacity:0">X</span>','sample'),[]);
});
test('TOK-22: shared paragraph and heading spacing used by editor and PDF',()=>{
 const c=read('css/00-design-tokens.css'),d=read('css/03-export-interaction-filters.css'),j=read('js/12-ui-render.js');
 for(const k of ['paragraph-gap','heading-before','heading-after']){assert.ok(c.includes('--dm-doc-'+k+':'));assert.ok(d.includes('var(--dm-doc-'+k+')'));assert.ok(j.includes("'--dm-doc-"+k+"'"));}
 assert.match(j,/const body=pdfTextLayout\(ctx,ev.text/);assert.match(j,/pdfPaintText\(ctx,body,x\+pad,y\+pad\)/);assert.match(j,/dmCssNumber\('--dm-doc-body-line'\)/);
});

test('TOK-23: panel limits, resizing and collapsed sizes share one geometry contract',()=>{
 const j=read('js/04-core-state.js'),c=read('css/00-design-tokens.css'),g=read('css/01-foundation-grid.css'),f=read('css/04-footer-panels-tools.css');
 assert.match(j,/const \{min:minSize,max:maxSize,expanded:expandAt\}=panelBounds\(vertical\)/);
 assert.match(j,/b.expanded-dmCssLength\('--dm-unit'\)/);
 for(const n of ['sidebar-expanded-min','sidebar-collapsed-min','dock-expanded-min','dock-collapsed-min','dock-board-reserve','sidebar-default-left','sidebar-default-right'])assert.ok(c.includes('--dm-'+n+':')&&j.includes("'--dm-"+n+"'"),n);
 assert.ok(g.includes('--left:var(--dm-sidebar-default-left)'));assert.ok(f.includes('100dvh - var(--dm-dock-board-reserve)'));
});

test('TOK-24: one measured PDF label flow in all three contexts',()=>{
 const j=read('js/12-ui-render.js');
 assert.equal([...j.matchAll(/function pdfPillFlow\(/g)].length,1);
 for(const fn of ['pdfCardMetrics','buildPdfLabelsScene','pdfChapterSummaryLayout']){const body=j.split('function '+fn+'(')[1].split('\nfunction ')[0];assert.ok(body.includes('pdfPillFlow('),fn)}
 assert.match(j,/--dm-navigator-arrival-highlight|pdfPaintPills/);
});

test('TOK-25: PDF document headers and page geometry are shared, not fixed offsets',()=>{
 const j=read('js/12-ui-render.js'),c=read('css/00-design-tokens.css');
 assert.equal([...j.matchAll(/function pdfDocumentHeaderLayout\(/g)].length,1);
 for(const fn of ['buildPdfLabelsScene','buildPdfBoardScene','buildPdfNotesScene']){
  const body=j.split('function '+fn+'(')[1].split('\nfunction ')[0];
  assert.match(body,/pdfDocumentHeaderLayout\(/,fn);assert.match(body,/pdfDrawDocumentTitle\(c,header\)/,fn);
 }
 assert.match(j,/const bannerH=Math.max\(number.height,title.height\)\+2\*pad/);
 assert.match(j,/const ruleY=start\+title.height\+g.pad/);
 assert.doesNotMatch(c,/--dm-scale-length-/);
});

import {literalProducerIssues,literalMixIssues,duplicateDeclarationIssues} from '../scripts/token-policy.mjs';
test('TOK-26: nowe niezależne wymiary i nadmiarowe nadpisania są odrzucane',()=>{
 const budget={'--dm-known':1};
 assert.deepEqual(literalProducerIssues(':root{--dm-known:197px;--dm-derived:calc(var(--dm-known) / 2)}',budget),[]);
 assert.equal(literalProducerIssues(':root{--dm-extra:197px}',budget)[0].kind,'unapproved-independent-producer');
 assert.equal(literalProducerIssues(':root{--dm-known:197px}@media(max-width:620px){:root{--dm-known:200px}}',budget)[0].kind,'unapproved-independent-producer');
});
test('TOK-27: bezpośredni procent color-mix nie może omijać wspólnej skali',()=>{
 assert.equal(literalMixIssues('.a{color:color-mix(in srgb,var(--a) 97%,var(--b))}')[0].kind,'literal-color-mix-stop');
 assert.deepEqual(literalMixIssues('.a{color:color-mix(in srgb,var(--a) calc(var(--dm-intensity-low) * 100%),var(--b));width:97%}'),[]);
});
test('TOK-28: identyczne deklaracje w tym samym kontekście są odrzucane',()=>{
 assert.equal(duplicateDeclarationIssues(['.a{padding:var(--dm-unit)}','.a{padding:var(--dm-unit)}'])[0].kind,'duplicate-declaration');
 assert.deepEqual(duplicateDeclarationIssues(['.a{padding:var(--dm-unit)}@media(max-width:620px){.a{padding:var(--dm-unit)}}']),[]);
});

import {externalBaseScaleIssues} from '../scripts/token-policy.mjs';
test('TOK-29: mieszanka nie omija skali przez calc, alias, dwa stopnie ani domyślne 50%',()=>{
 for(const stops of [
  'var(--a) calc(97%),var(--b)',
  'var(--a) calc(var(--dm-intensity-low) * 97%),var(--b)',
  'var(--a) calc(var(--dm-intensity-low) * 100% + 1%),var(--b)',
  'var(--a) calc(var(--dm-intensity-extra) * 100%),var(--b)',
  'var(--a) var(--custom-weight),var(--b)',
  'var(--a),var(--b)',
  'var(--a) calc(var(--dm-intensity-low) * 100%),var(--b) calc(var(--dm-intensity-high) * 100%)',
  'var(--a) var(--dm-data-fill-percent),var(--b)'
 ])assert.ok(literalMixIssues(`.x{color:color-mix(in srgb,${stops})}`).some(x=>x.kind==='literal-color-mix-stop'),stops);
 for(const name of ['none','low','moderate','medium','high','full'])assert.deepEqual(literalMixIssues(`.x{color:color-mix(in srgb,var(--a),var(--b) calc( var(--dm-intensity-${name}) * 100% ))}`),[]);
 assert.deepEqual(literalMixIssues('.x{--dm-pastel-fill:color-mix(in srgb,var(--dm-data-fill-source) var(--dm-data-fill-percent),var(--dm-color-ink-light))}'),[]);
 assert.deepEqual(literalMixIssues('.x{background:color-mix(in srgb,var(--dot) var(--dm-track-intensity-pct),var(--dm-ui-secondary))}'),[]);
});
test('TOK-30: późniejsze arkusze nie definiują nowych ani nie nadpisują bazowych skal',()=>{
 const central=':root{--dm-space-tight:4px}';
 for(const decl of ['--dm-space-extra:var(--dm-space-tight)','--dm-space-tight:var(--dm-space-standard)','--dm-base-red:var(--dm-base-blue)','--dm-intensity-low:var(--dm-intensity-high)','--dm-radius-control:var(--dm-radius-panel)','--dm-font-size-body:var(--dm-font-size-heading)','--dm-font-weight-bold:var(--dm-font-weight-regular)','--dm-line-body:var(--dm-line-reading)','--dm-motion-ui-duration:var(--dm-motion-hover-duration)','--dm-unit:0','--dm-icon-small:var(--dm-icon-standard)'])assert.ok(externalBaseScaleIssues([central,`@media(max-width:620px){.x{${decl}}}`]).some(x=>x.kind==='external-base-scale'),decl);
 assert.deepEqual(externalBaseScaleIssues([central,'.x{--dm-tile-padding:var(--dm-space-tight);--dm-font-scale:1}']),[]);
});

import {namedPaletteIssues} from '../scripts/token-policy.mjs';
test('TOK-31: paleta F01/F02 wymaga dokładnych nazw i wartości, bez dodatkowych aliasów',()=>{
 const central=readFileSync(new URL('../src/css/00-design-tokens.css',import.meta.url),'utf8');
 assert.deepEqual(namedPaletteIssues(central),[]);
 for(const changed of [central+':root{--dm-base-extra:var(--dm-base-blue)}',central+':root{--dm-intensity-extra:var(--dm-intensity-low)}',central+':root{--dm-base-blue:var(--dm-base-red)}',central.replace('--dm-base-blue:#356fae','--dm-base-blue:#356faf'),central.replace('--dm-intensity-low:0.2','--dm-intensity-low:0.4').replace('--dm-intensity-moderate:0.4','--dm-intensity-moderate:0.2')])assert.ok(namedPaletteIssues(changed).length);
});
