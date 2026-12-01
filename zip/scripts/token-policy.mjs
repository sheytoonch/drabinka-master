// Stage 0 release guard: authored CSS declarations and static HEX palette in authored JS.
// @media/@supports preludes, SVG paths, generated geometry and structural unitless values remain separate.
// Comments, strings, URL payloads and selectors are not declarations.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
export function stylesheetDeclarations(source){
 const masked=source.replace(/\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/g,m=>m.replace(/[^\n]/g,' '));
 let start=0,paren=0,bracket=0;const out=[],scope=[];
 function take(end){const m=/^\s*([\w-]+)\s*:\s*([\s\S]*)$/.exec(masked.slice(start,end));if(scope.length&&m)out.push({property:m[1].toLowerCase(),value:m[2],line:1+masked.slice(0,start).split('\n').length-1,scope:scope.slice(),raw:source.slice(start,end).trim()});}
 for(let i=0;i<masked.length;i++){const k=masked[i];if(k==='(')paren++;else if(k===')')paren--;else if(k==='[')bracket++;else if(k===']')bracket--;else if(!paren&&!bracket){if(k==='{'){scope.push(source.slice(start,i).replace(/\/\*[\s\S]*?\*\//g,'').trim());start=i+1}else if(k===';'||k==='}'){take(i);start=i+1;if(k==='}')scope.pop();}}}
 return out;
}
const lengths=/(?<![\w.-])[-+]?(?:\d+(?:\.\d*)?|\.\d+)px\b/gi;
const times=/(?<![\w.-])[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:ms|s)\b/gi;
const rawNum=/^\s*[-+]?(?:\d+(?:\.\d*)?|\.\d+)\s*(?:!important\s*)?$/i;
export function tokenPolicyIssues(source,central=false){
 const issues=[];for(const {property:p,value:v,line} of stylesheetDeclarations(source)){
  const value=v.replace(/url\([^)]*\)/gi,'');const add=(kind,raw)=>issues.push({line,property:p,kind,raw});
  for(const m of value.matchAll(lengths)){const n=Number(m[0].slice(0,-2));if(!Number.isInteger(n))add('fractional-px',m[0]);else if(!central&&n!==0)add('hardcoded-px',m[0]);}
  if(central)continue;
  for(const m of value.matchAll(times))if(Number.parseFloat(m[0])!==0)add('hardcoded-time',m[0]);
  for(const m of value.matchAll(/#[\da-f]{3,8}(?![\w-])/gi))add('hardcoded-color',m[0]);
  for(const m of value.matchAll(/\b(?:rgba?|hsla?)\(\s*(?!from\b)(?=[-+.\d])/gi))add('hardcoded-color-function',m[0]);
  if(/^(?:line-height|font-weight|z-index|stroke-width)$/.test(p)&&rawNum.test(value)&&!(p==='stroke-width'&&Number.parseFloat(value)===0))add('hardcoded-scalar',value.trim());
  if(p==='opacity'&&rawNum.test(value)&&![0,1].includes(Number.parseFloat(value)))add('hardcoded-opacity',value.trim());
  // Widely used named colors; transparent/currentColor and forced-colors system keywords are structural.
  if(/color|background|shadow|border|outline|fill|stroke/.test(p)||p.startsWith('--'))for(const m of value.matchAll(/(?<![\w-])(?:white|black|red|blue|green|gray|grey|yellow|orange|purple|navy|silver|teal|aqua|lime|maroon|olive|fuchsia)(?![\w-])/gi))add('hardcoded-named-color',m[0]);
 }
 return issues;
}
export function generatedHexIssues(source,file){
 // Persisted model defaults and legacy input validation fallback are data, not UI paint.
 const allowed=file==='js/01-core.js'?/^(?:const colors=\[.*\];)$/:
   file==='js/06-storage-state.js'?/^const PROJECT_COLOR_FALLBACK='#8fa9c7'; \/\/ Domain-safe color, independent of UI theme and import validation\.$/:null;
 return source.split('\n').flatMap((line,i)=>{
  if(allowed?.test(line.trim()))return [];
  return [...line.matchAll(/#[\da-f]{3,8}(?![\w-])/gi)].map(m=>({file,line:i+1,kind:'generated-hardcoded-hex',raw:m[0]}));
 });
}
// Static presentation values in generated markup/WAAPI strings. CSS px in JS
// are prohibited except zero; computed template substitutions are not literals.
export function generatedLengthIssues(source,file){
 const masked=source.replace(/^[ \t]*\/\/[^\n]*/gm,'').replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' '));
 const result=[];
 for(const [i,line] of masked.split('\n').entries())for(const m of line.matchAll(lengths))if(Number.parseFloat(m[0])!==0)result.push({file,line:i+1,kind:'generated-hardcoded-px',raw:m[0]});
 return result;
}
// Explicit runtime/local variables: their values are supplied by DOM measurement,
// model colors, migration layout or the rating interpolation. The last four are
// optional inherited theme aliases with a defined fallback in the declaration.
const runtimeProperties=new Set(['--dm-mig-cell-width','--dm-mig-flip-cols','--dm-mig-lane','--dm-mig-lanes','--dm-placement-gray','--dm-placement-green','--dm-placement-orange','--dm-placement-red','--graph-source-color','--label-focus-color','--lane-preview-width','--line','--muted','--panel','--text']);
export function tokenDependencyIssues(sources,central){
 const issues=[],all=sources.join('\n'),defs=new Set([...all.matchAll(/(--[\w-]+)\s*:/g)].map(m=>m[1]));
 for(const m of all.matchAll(/var\(\s*(--[\w-]+)(?=\s*[,)]|\$)/g)){
  const k=m[1];if(k==='--dm-rating-'&&all.slice(m.index).startsWith('var(--dm-rating-${'))continue;
  if(!defs.has(k)&&!runtimeProperties.has(k))issues.push({kind:'undefined-token',raw:k});
 }
 for(const m of all.matchAll(/dmCss(?:Length|Number|Text|Time)\(\s*['"](--[\w-]+)['"]\s*(?=[,)])/g))if(!defs.has(m[1]))issues.push({kind:'undefined-js-token',raw:m[1]});
 const edges=new Map();for(const {property,value} of stylesheetDeclarations(central))if(property.startsWith('--')){if(!edges.has(property))edges.set(property,new Set());for(const m of value.matchAll(/var\(\s*(--[\w-]+)/g))edges.get(property).add(m[1]);}
 const visiting=new Set(),done=new Set();function visit(k){if(visiting.has(k)){issues.push({kind:'token-cycle',raw:k});return;}if(done.has(k))return;visiting.add(k);for(const next of edges.get(k)||[])if(edges.has(next))visit(next);visiting.delete(k);done.add(k);}
 for(const k of edges.keys())visit(k);
 return issues;
}
// Explicit contracts for dynamic token lookups: preserve these families even when
// no literal var(--name) exists in source. A missing member is an error.
export const dynamicTokenFamilies=Object.freeze([
 ...['unset','planned','draft','progress','review','done'].map(k=>'--dm-chart-status-'+k),
 ...['gray','green','orange','red'].flatMap(k=>['low','mid','high'].map(level=>'--dm-rating-'+k+'-'+level)),
 ...['light','dark'].flatMap(theme=>['ink','muted','line','background','pale','chapter','panel','description','section','badge','header','heading','subheading'].map(k=>'--dm-pdf-'+theme+'-'+k)),
 ...['regular','semibold','bold'].map(k=>'--dm-font-weight-'+k),
 ...['small','body','heading','display'].map(k=>'--dm-font-size-'+k)
]);
export function dynamicTokenIssues(central){
 const defs=new Set(stylesheetDeclarations(central).map(d=>d.property));
 return dynamicTokenFamilies.filter(k=>!defs.has(k)).map(raw=>({kind:'missing-dynamic-token',raw}));
}
// 24-unit control icons must get presentation sizes/strokes from CSS.
// This deliberately excludes path coordinates and illustrations with other viewBoxes.
export function generatedIconIssues(source,file){
 const errors=[];
 for(const m of source.matchAll(/<svg\b[^>]*>/g)){
  if(!/\bviewBox=["']0 0 24 24["']/.test(m[0]))continue;
  for(const attr of m[0].matchAll(/(?:^|\s)(?:width|height|stroke-width)\s*=\s*["'][-+]?\d+(?:\.\d+)?["']/g))errors.push({file,line:source.slice(0,m.index).split('\n').length,kind:'generated-icon-literal',raw:attr[0].trim()});
 }
 return errors;
}
// Presentation attributes are not SVG drawing coordinates. Check generated
// markup (including inner paths) and static inline scalar styles; allow 0/1
// opacity as structural show/hide. Geometry, viewBox and path data are separate.
export function generatedPresentationIssues(source,file){
 const errors=[]; const push=(m,kind)=>errors.push({file,line:source.slice(0,m.index).split('\n').length,kind,raw:m[0]});
 const tags=/<(?:svg|g|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|use)\b[^>]*>/gi;
 for(const tag of source.matchAll(tags)){
  for(const a of tag[0].matchAll(/\b(font-size|font-weight|stroke-width|stroke-opacity|fill-opacity|opacity)\s*=\s*["']([-+]?(?:\d+(?:\.\d*)?|\.\d+))(?:px)?["']/gi)){
   if(a[1].endsWith('opacity')&&[0,1].includes(Number(a[2])))continue;
   if(a[1]==='stroke-width'&&Number(a[2])===0)continue;
   push({...a,index:tag.index+a.index},'generated-svg-presentation');
  }
 }
 for(const m of source.matchAll(/(?:^|[;"'`])\s*(line-height|font-weight|z-index|stroke-width|opacity)\s*:\s*([-+]?(?:\d+(?:\.\d*)?|\.\d+))(?=\s*(?:[;"'`]|$))/gmi)){
  if(m[1]==='opacity'&&[0,1].includes(Number(m[2])))continue;
  if(m[1]==='stroke-width'&&Number(m[2])===0)continue;
  push(m,'generated-hardcoded-scalar');
 }
 return errors;
}
// B1-47: fixed, explicitly approved design scale; independent geometry and
// continuous preferences are NOT counted as extra stylistic steps.
export function baseScaleIssues(central,styles){
 const issues=[];const decls=stylesheetDeclarations(central);const scales=[
  ['space',{micro:'2px',tight:'4px',standard:'8px',section:'16px',group:'32px'}],
  ['radius',{control:'6px',panel:'12px'}],
  ['font-size',{small:'10px',body:'12px',heading:'14px',display:'20px'}],
  ['font-weight',{regular:'400',semibold:'600',bold:'700'}],
  ['line',{compact:'1.2',body:'1.4',reading:'1.6',icon:'1',zero:'0'}],
  ['motion',{ 'hover-duration':'150ms','ui-duration':'260ms','structure-duration':'440ms','arrival-duration':'1200ms','demonstration-duration':'750ms'}]
 ];
 for(const [family,expected] of scales){
  const prefix='--dm-'+family+'-';const timing=family==='motion';
  for(const [key,value] of Object.entries(expected)){
   const raw=prefix+key,defs=decls.filter(d=>d.property===raw);
   if(defs.length!==1||defs[0].value.trim()!==value)issues.push({kind:'base-scale-definition',raw,value});
  }
  for(const d of decls)if(d.property.startsWith(prefix)&&(!timing||d.property.endsWith('-duration'))&&!(d.property.slice(prefix.length) in expected))issues.push({kind:'extra-base-scale-role',raw:d.property});
 }
 const widths=new Set();for(const text of styles){const clean=text.replace(/\/\*[\s\S]*?\*\//g,'');for(const m of clean.matchAll(/@media\b[^{}]*/g))for(const v of m[0].matchAll(/(?:min|max)-width\s*:\s*([\d.]+)px/g)){widths.add(Number(v[1]));if(![480,620,1080].includes(Number(v[1])))issues.push({kind:'unapproved-width-breakpoint',raw:v[0]});}}
 for(const n of [480,620,1080])if(!widths.has(n))issues.push({kind:'missing-width-breakpoint',raw:n});
 if(styles.some(s=>/--dm-scale-length-[\w-]+/.test(s)))issues.push({kind:'retired-length-registry'});
 return issues;
}
// B5: independent CSS producers are a small explicit budget, not a second copy of their values.
// The CSS remains the sole source of approved numbers. A new independent role or override
// must be reviewed; a dependent expression needs no extra entry.
export function literalProducerIssues(central,budget){
 const issues=[],counts=new Map();
 for(const d of stylesheetDeclarations(central)){
  const v=d.value.trim();
  if(![...v.matchAll(lengths),...v.matchAll(times)].some(m=>Number.parseFloat(m[0])!==0)&&!rawNum.test(v))continue;
  const n=(counts.get(d.property)||0)+1;counts.set(d.property,n);
  if(!Object.hasOwn(budget,d.property)||n>budget[d.property])issues.push({kind:'unapproved-independent-producer',raw:d.property,line:d.line});
 }
 return issues;
}
// A static mix must use exactly one approved intensity (the other stop is
// its complement). Only the two existing data/preference weights are continuous.
// Split at the outer level so calc() cannot hide a literal percentage.
function splitMixLevel(text,separator){
 const parts=[];let depth=0,start=0;
 for(let i=0;i<text.length;i++){
  const ch=text[i];if(ch==='(')depth++;else if(ch===')')depth--;
  else if(depth===0&&separator(ch)){const part=text.slice(start,i).trim();if(part)parts.push(part);start=i+1;}
 }
 const part=text.slice(start).trim();if(part)parts.push(part);return parts;
}
const approvedMixWeight=/^calc\(\s*var\(\s*--dm-intensity-(?:none|low|moderate|medium|high|full)\s*\)\s*\*\s*100%\s*\)$/;
function continuousMix(stops,property){
 const compact=stops.map(stop=>stop.map(word=>word.replace(/\s/g,'')));
 return (property==='--dm-pastel-fill'&&JSON.stringify(compact)===JSON.stringify([['var(--dm-data-fill-source)','var(--dm-data-fill-percent)'],['var(--dm-color-ink-light)']]))||
 (property==='background'&&JSON.stringify(compact)===JSON.stringify([['var(--dot)','var(--dm-track-intensity-pct)'],['var(--dm-ui-secondary)']]));
}
export function literalMixIssues(source){
 const issues=[];
 for(const d of stylesheetDeclarations(source)){
  const v=d.value;
  for(const m of v.matchAll(/\bcolor-mix\(/gi)){
   let depth=1,i=m.index+m[0].length;
   const start=i;
   for(;i<v.length&&depth;i++){if(v[i]==='(')depth++;else if(v[i]===')')depth--;}
   const parts=splitMixLevel(v.slice(start,i-1),ch=>ch===',');
   const stops=parts.slice(1).map(part=>splitMixLevel(part,ch=>/\s/.test(ch)));
   const weights=stops.flatMap(stop=>stop.slice(1));
   if(depth||parts.length!==3||stops.some(stop=>stop.length<1||stop.length>2)||weights.length!==1||!(weights.every(weight=>approvedMixWeight.test(weight))||continuousMix(stops,d.property)))issues.push({kind:'literal-color-mix-stop',raw:d.property,line:d.line});
  }
 }
 return issues;
}
// Named base palettes are a closed set; a new alias inside the central sheet
// is not an extra approved base. Values are independently verified against F01/F02.
const fixedPalettes={
 '--dm-base-':{canvas:'#121d2c',section:'#213349',border:'#42566e',gray:'#c2c2c2',white:'#ffffff',blue:'#356fae',green:'#4caf70',amber:'#d4aa64',red:'#fa5468',purple:'#69558d',yellow:'#ffe04c'},
 '--dm-intensity-':{none:0,low:.2,moderate:.4,medium:.6,high:.8,full:1}
};
export function namedPaletteIssues(central){
 const declarations=stylesheetDeclarations(central),issues=[];
 for(const [prefix,expected] of Object.entries(fixedPalettes)){
  const roles=declarations.filter(d=>d.property.startsWith(prefix));
  for(const d of roles)if(!Object.hasOwn(expected,d.property.slice(prefix.length)))issues.push({kind:'extra-palette-role',raw:d.property,line:d.line});
  for(const [name,value] of Object.entries(expected)){
   const raw=prefix+name,defs=roles.filter(d=>d.property===raw),actual=defs[0]?.value.trim();
   if(defs.length!==1||(typeof value==='number'?(!actual||!rawNum.test(actual)||Number(actual)!==value):actual?.toLowerCase()!==value))issues.push({kind:'palette-definition',raw});
  }
 }
 return issues;
}
// All fixed base scales are declared in the first sheet. A later alias is
// also an override, even when it contains no literal and passes tokenPolicyIssues.
export function externalBaseScaleIssues(styles){
 const protectedRole=/^--dm-(?:base-|intensity-|space-|radius-|font-size-|font-weight-|line-|motion-.*-duration$|unit$|icon-(?:small|standard|stroke)$)/;
 return styles.flatMap((source,index)=>index===0?[]:stylesheetDeclarations(source).filter(d=>protectedRole.test(d.property)).map(d=>({kind:'external-base-scale',raw:d.property,line:d.line,stylesheet:index})));
}
// Exact duplicates in an identical cascade context. Different media/selector/priority
// contexts and keyframe steps are not treated as interchangeable.
export function duplicateDeclarationIssues(styles){
 const seen=new Set(),issues=[];
 for(const style of styles)for(const d of stylesheetDeclarations(style)){
  if(d.scope.some(s=>s.startsWith('@')&&!/^@(?:media|supports)\b/.test(s)))continue;
  const k=JSON.stringify([d.scope,d.raw]);
  if(seen.has(k))issues.push({kind:'duplicate-declaration',raw:d.property,line:d.line});seen.add(k);
 }
 return issues;
}
export function checkTokenPolicy(root=fileURLToPath(new URL('../',import.meta.url))){
 const manifest=JSON.parse(readFileSync(join(root,'src/manifest.json'),'utf8'));let declarations=0;const errors=[];
 for(const name of manifest.css){const source=readFileSync(join(root,'src',name),'utf8');declarations+=stylesheetDeclarations(source).length;for(const issue of tokenPolicyIssues(source,name==='css/00-design-tokens.css'))errors.push({...issue,file:name});}
 for(const name of manifest.js){const source=readFileSync(join(root,'src',name),'utf8');errors.push(...generatedHexIssues(source,name),...generatedLengthIssues(source,name),...generatedIconIssues(source,name),...generatedPresentationIssues(source,name));}
 const htmlSource=readFileSync(join(root,'src/index.html'),'utf8');errors.push(...generatedLengthIssues(htmlSource,'index.html'),...generatedIconIssues(htmlSource,'index.html'),...generatedPresentationIssues(htmlSource,'index.html'));
 const sources=[...manifest.css,...manifest.js].map(name=>readFileSync(join(root,'src',name),'utf8'));sources.push(htmlSource);
 const central=readFileSync(join(root,'src/css/00-design-tokens.css'),'utf8');
 const styles=manifest.css.map(name=>readFileSync(join(root,'src',name),'utf8'));
 const budget=JSON.parse(readFileSync(join(root,'scripts/independent-roles.json'),'utf8'));
 errors.push(...tokenDependencyIssues(sources,central),...dynamicTokenIssues(central),...baseScaleIssues(central,styles),...externalBaseScaleIssues(styles),...namedPaletteIssues(central),...literalProducerIssues(central,budget),...styles.flatMap(literalMixIssues),...duplicateDeclarationIssues(styles));
 const hex=[...central.matchAll(/#[\da-f]{3,8}\b/gi)];
 if(hex.length!==Object.keys(fixedPalettes['--dm-base-']).length)errors.push({kind:'palette-budget',hex:hex.length});
 if(/--dm-(?:ratio|scale-opacity|blend)-[\w-]+/.test(sources.join('\n')))errors.push({kind:'retired-registry'});
 if(errors.length)throw Error('Design token policy: '+JSON.stringify(errors.slice(0,20)));return {files:manifest.css.length,declarations};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){console.log('Token policy OK',checkTokenPolicy());}
