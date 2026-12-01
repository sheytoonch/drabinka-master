import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8');
const pre=read('js/00-prelude.js'),motion=read('js/08-motion-camera.js'),css=read('css/00-design-tokens.css');
function section(s,a,b){const start=s.indexOf(a),end=s.indexOf(b,start+a.length);assert.ok(start>=0&&end>start);return s.slice(start,end)}
const appearance=new Function(section(pre,'// DM_APPEARANCE_BEGIN','// DM_APPEARANCE_END')+';return {DM_COLOR_INTENSITY_VERSION,dmAppearanceDefaults,dmNormalizeAppearance,dmRestoreAppearance,dmRatingInterpolation,dmIntensityRangeAttrs}')();
const zone=new Function(section(pre,'const dmZone=','function dmFitAxis(')+';return dmZone')();
const easing=new Function(section(pre,'function dmBezierEasing(','// Interleaved chapter/gap')+';return dmBezierEasing')();
const endpoints=new Function(section(motion,'function graphHorizontalWireEndpoints(','// Równoczesność')+';return graphHorizontalWireEndpoints')();
test('B1-46: wymiary, skok intensywności i zgodność zapisanych ustawień',()=>{
 const colorIntensityVersion=appearance.DM_COLOR_INTENSITY_VERSION;
 const d=appearance.dmAppearanceDefaults();assert.deepEqual(d,{textScale:100,trackWidthScale:100,placementIntensity:50,trackIntensity:50,labelIntensity:50});
 for(const [k,lo,hi,step] of [['textScale',80,160,1],['trackWidthScale',75,150,1],['placementIntensity',0,100,10],['trackIntensity',0,100,10],['labelIntensity',0,100,10]]){
  for(let n=1;n<=200;n++)assert.equal(appearance.dmNormalizeAppearance(k,n),Math.min(hi,Math.max(lo,Math.round(n/step)*step)));
  const t={...d};appearance.dmRestoreAppearance(t,{[k]:-100,colorIntensityVersion});assert.equal(t[k],lo);
  appearance.dmRestoreAppearance(t,{[k]:999,colorIntensityVersion});assert.equal(t[k],hi);
  appearance.dmRestoreAppearance(t,{[k]:'20',colorIntensityVersion});assert.equal(t[k],hi);
 }
 for(let n=0;n<=100;n+=10){const r=appearance.dmRatingInterpolation(n);assert.ok(r.t>=0&&r.t<=1);assert.equal(r.t,n<=50?n/50:(n-50)/50)}
 for(const k of ['placementIntensity','trackIntensity','labelIntensity'])assert.equal(appearance.dmIntensityRangeAttrs(k),'min="0" max="100" step="10"');
 for(const legacyVersion of [undefined,1,2]){
  const legacy={...d};
  const update=appearance.dmRestoreAppearance(legacy,{textScale:110,placementIntensity:100,trackIntensity:70,labelIntensity:30,colorIntensityVersion:legacyVersion});
  assert.deepEqual(legacy,{...d,textScale:110});
  assert.deepEqual(update,{colorIntensityVersion,placementIntensity:50,trackIntensity:50,labelIntensity:50});
  assert.equal(appearance.dmRestoreAppearance(legacy,{...update,placementIntensity:90}),null);
  assert.equal(legacy.placementIntensity,90);
 }
});
test('B1-46: kodowanie stref jest odwracalne, bez zmiany parzystości i krańców',()=>{
 for(let n=0;n<=300;n++){assert.equal(zone.count(n),zone.last(n)+1);for(let i=0;i<n;i++){assert.equal(zone.chapterIndex(zone.chapter(i)),i);assert.ok(zone.isChapter(zone.chapter(i)))}for(let i=0;i<=n;i++){assert.equal(zone.gapIndex(zone.gap(i)),i);assert.ok(!zone.isChapter(zone.gap(i)))}}
});
test('B1-46: krzywa przewodów korzysta z obu osi cubic-bezier i jest monotoniczna',()=>{
 const curve=css.match(/--dm-motion-easing:(cubic-bezier\([^;]+\))/)[1],fn=easing(curve);assert.equal(fn(0),0);assert.equal(fn(1),1);let prev=0;for(let i=1;i<=1000;i++){const x=fn(i/1000);assert.ok(x>=prev&&x<=1);prev=x}const linear=easing('cubic-bezier(0,0,1,1)');for(let i=0;i<=100;i++)assert.ok(Math.abs(linear(i/100)-i/100)<.001);
});
test('B1-46: kotwice przewodów leżą na odpowiednich bocznych krawędziach rzeczywistych kafelków',()=>{for(const a of [{x:0,y:10,w:187,h:48},{x:250,y:31,w:100,h:81}])for(const b of [{x:220,y:5,w:87,h:100},{x:-200,y:100,w:50,h:20}]){const p=endpoints(a,b);assert.equal(p.x1,a.x+(a.x<b.x?a.w:0));assert.equal(p.x2,b.x+(a.x<b.x?0:b.w));assert.equal(p.y1,a.y+a.h/2);assert.equal(p.y2,b.y+b.h/2)}});
test('B1-46: obie minimapy używają wspólnego skoku i odstępu, bez dawnego zestawu niezależnych parametrów',()=>{assert.match(css,/--dm-mini-column-step:calc\(var\(--dm-mini-node-width\) \+ var\(--dm-mini-node-gap\)\)/);assert.match(css,/--dm-mini-row-step:calc\(var\(--dm-mini-node-height\) \+ var\(--dm-mini-node-gap\)\)/);assert.match(motion,/height:maxStack\*NH\+\(maxStack-1\)\*stackGap\+rowGap/);assert.doesNotMatch(css+motion,/--dm-mini-(?:graph-column-step|grid-column-step|graph-padding-x|grid-padding-x|grid-row-extra)/)});
