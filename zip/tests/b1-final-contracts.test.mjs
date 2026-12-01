import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {baseScaleIssues} from '../scripts/token-policy.mjs';
const read=p=>readFileSync(new URL('../src/'+p,import.meta.url),'utf8');
const pre=read('js/00-prelude.js'),css=read('css/00-design-tokens.css');
const styles=JSON.parse(read('manifest.json')).css.map(read);
const {dmFitRect,dmPointerPosition,dmRectVisible}=new Function(pre.slice(pre.indexOf('function dmFitAxis('),pre.indexOf('function dmSetFloatingPosition('))+';return {dmFitRect,dmPointerPosition,dmRectVisible}')();
test('B1-47: wspólne położenie pływające wybiera stronę i mieści prostokąt w viewport',()=>{
 for(const vw of [360,620,1080,1440])for(const vh of [400,900])for(const w of [20,100,300])for(const h of [15,60,200])for(const x of [0,vw/2,vw-1])for(const y of [0,vh/2,vh-1]){const r=dmPointerPosition(x,y,w,h,vw,vh,16,8);assert.ok(r.x>=8&&r.x+w<=vw-8&&r.y>=8&&r.y+h<=vh-8);if(x>=8&&x+16+w<=vw-8)assert.equal(r.x,x+16);if(y>=8&&y+16+h<=vh-8)assert.equal(r.y,y+16);}
 assert.deepEqual(dmFitRect(-100,1000,100,200,360,400,8),{x:8,y:192});
});
test('B1-47: jedna funkcja przecięcia viewportu zachowuje wariant nagłówka i reflow pionowe',()=>{
 const view={top:100,left:100,right:500,bottom:400};
 for(let x=-150;x<=650;x+=25)for(let y=-150;y<=550;y+=25)for(const margin of [0,20,187]){
 const r={x,y,w:40,h:30},d={left:x,right:x+40,top:y,bottom:y+30};const h=d.right>view.left-margin&&d.left<view.right+margin,v=d.bottom>view.top-margin&&d.top<view.bottom+margin;
 assert.equal(dmRectVisible(r,view,margin),h&&v);assert.equal(dmRectVisible(d,view,margin,true),v);assert.equal(dmRectVisible(d,view,margin,false,true),h&&d.top<view.bottom+margin);
 }
 assert.equal(dmRectVisible({},null,0),true);
});
test('B1-47: skale podstawowe i trzy progi szerokości, próby negatywne',()=>{
 assert.deepEqual(baseScaleIssues(css,styles),[]);
 for(const mutation of ['--dm-space-extra:3px','--dm-radius-other:9px','--dm-font-size-other:13px','--dm-motion-odd-duration:200ms'])assert.ok(baseScaleIssues(css+`:root{${mutation}}`,styles).some(x=>x.kind==='extra-base-scale-role'));
 assert.ok(baseScaleIssues(css.replace('--dm-space-micro:2px','--dm-space-micro:3px'),styles).some(x=>x.kind==='base-scale-definition'));
 assert.ok(baseScaleIssues(css,[...styles,'@media(max-width:777px){.x{display:none}}']).some(x=>x.kind==='unapproved-width-breakpoint'));
 assert.ok(baseScaleIssues(css,[...styles,':root{--dm-scale-length-44:44px}']).some(x=>x.kind==='retired-length-registry'));
});
