import {test} from '../scripts/test-api.mjs';
import assert from 'node:assert/strict';
import {dmAnalytics,dmALetter,dmChapterSummaryData,dmPlacementCounts,dmPlacementBar,dmChartLayout} from '../generated/analytics.mjs';
import {validation} from '../generated/core.mjs';
import {fixture} from '../scripts/source.mjs';
const f=()=>structuredClone(fixture), sample=()=>({boardMode:'graph',tracks:[{id:'a'},{id:'b'},{id:'c'},{id:'d'}],chapters:[{id:'base',rows:[{cells:{a:['a1','a2'],b:['b1'],c:['c1']}}]}],graphChapters:[{id:'x'},{id:'y'},{id:'z'}],events:{a1:{labels:['l']},a2:{labels:[]},b1:{labels:['l']},c1:{labels:[]}},graphChapterAssignments:{a1:'x',a2:'z',b1:'x',c1:'y'},graphRelations:[{from:'a1',to:'b1',type:'equal'}],categories:[{labels:[{id:'l',name:'L'}]}]});
test('AN01: lean analytics exposes only current dashboard model fields',()=>{assert.deepEqual(Object.keys(dmAnalytics(f())).sort(),['tracks','chapters','mat','tot','perChapter','tn','cn','pc','pw','chars','words','goals','status','done','actualChars','actualWords','requiredChars','requiredWords'].sort())});
test('AN02: FENIKS uses all 153 events, 139 assigned plus 14 outside',()=>{let a=dmAnalytics(f());assert.equal(a.tot.reduce((x,y)=>x+y),153);assert.equal(a.perChapter.reduce((x,y)=>x+y),139);assert.equal(a.tot.reduce((x,y)=>x+y)-a.perChapter.reduce((x,y)=>x+y),14)});
test('AN03: input is never mutated by analytics',()=>{let p=f(),before=JSON.stringify(p);dmAnalytics(p);assert.equal(JSON.stringify(p),before)});
test('AN09: event activity chapter matrix',()=>assert.deepEqual(dmAnalytics(sample()).mat,[[1,1,0,0],[0,0,1,0],[1,0,0,0]]));
test('AN13: SIATKA uses rows rather than graph assignment',()=>{let p=sample();p.boardMode='grid';let a=dmAnalytics(p);assert.deepEqual(a.mat,[[2,1,1,0]]);assert.deepEqual(a.perChapter,[4]);assert.deepEqual(a.tot,[2,1,1,0])});
test('AN14: no goal is not zero target',()=>{let a=dmAnalytics(sample());assert.equal(a.actualChars,null);assert.equal(a.requiredChars,null);assert.deepEqual(a.pc,[null,null,null])});
test('AN15: explicit zero actual distinguished from missing',()=>{let p=sample();p.graphChapters[0].writing={chars:0};assert.equal(dmAnalytics(p).actualChars,0);assert.deepEqual(dmAnalytics(p).chars,[0,null,null])});
test('AN16: 400000 / 20 = 20000 budget',()=>{let p=sample();p.writingGoals={chars:400000,chapters:20};assert.deepEqual(dmAnalytics(p).pc,[20000,20000,20000])});
test('AN17: actual total 45000 and remaining budget per unfinished chapter',()=>{let p=sample();p.writingGoals={chars:400000,chapters:20};[2000,11000,32000].forEach((v,i)=>p.graphChapters[i].writing={chars:v,status:5});assert.equal(dmAnalytics(p).actualChars,45000);assert.equal(dmAnalytics(p).requiredChars,355000/17)});
test('AN18: manual budget reserved before distributing remainder',()=>{let p=sample();p.writingGoals={chars:100,chapters:3};p.graphChapters[0].writing={planChars:40};assert.deepEqual(dmAnalytics(p).pc,[40,30,30])});
test('AN19: non-divisible budget preserves total exactly',()=>{let p=sample();p.writingGoals={chars:100,chapters:3};assert.deepEqual(dmAnalytics(p).pc,[34,33,33])});
test('AN20: manual plan survives without global goal',()=>{let p=sample();p.graphChapters[0].writing={planChars:10};assert.deepEqual(dmAnalytics(p).pc,[10,null,null])});
test('AN21: overrun preserves actual, remaining budget zero',()=>{let p=sample();p.writingGoals={chars:10,chapters:3};p.graphChapters[0].writing={chars:20};assert.equal(dmAnalytics(p).actualChars,20);assert.equal(dmAnalytics(p).requiredChars,0)});
test('AN22: chapter status unrelated to actual length',()=>{let p=sample();p.graphChapters[0].writing={chars:0,status:5};p.graphChapters[1].writing={chars:100,status:2};assert.equal(dmAnalytics(p).done,1);assert.deepEqual(dmAnalytics(p).status,[1,0,1,0,0,1])});
test('AN23: all chapters done does not divide by zero',()=>{let p=sample();p.writingGoals={chars:100,chapters:3};p.graphChapters.forEach(c=>c.writing={status:5,chars:1});assert.equal(dmAnalytics(p).requiredChars,null)});
test('AN25: empty model produces finite or absent results',()=>{let p=sample();p.events={};p.chapters=[];p.graphChapters=[];p.graphRelations=[];p.graphChapterAssignments={};let a=dmAnalytics(p);assert.deepEqual(a.mat,[]);assert.deepEqual(a.tot,[0,0,0,0]);assert.deepEqual(a.status,[0,0,0,0,0,0]);for(let v of [a.actualChars,a.actualWords,a.requiredChars,a.requiredWords])assert.equal(v,null)});
test('AN26: Excel-style thread letters',()=>assert.deepEqual([0,25,26,51,52,199].map(dmALetter),['A','Z','AA','AZ','BA','GR']));
for(const [id,v] of [['AN30',-1],['AN31',1.5],['AN32','10'],['AN33',1000000001]])test(id+': reject malformed goal '+v,()=>{let p=f();p.writingGoals={chars:v};assert.throws(()=>validation.checkProjectData(p))});
test('AN34: accepts optional fields with zero actual, preserves backward compatibility',()=>{let p=f();p.writingGoals={chars:400000,chapters:20};p.graphChapters[0].writing={chars:0,planChars:20000,status:5};assert.doesNotThrow(()=>validation.checkProjectData(p));assert.doesNotThrow(()=>validation.checkProjectData(f()))});
test('AN35: reject invalid writing status',()=>{let p=f();p.graphChapters[0].writing={status:6};assert.throws(()=>validation.checkProjectData(p))});
test('AN36: reject unexpected writing keys',()=>{let p=f();p.graphChapters[0].writing={intensity:9};assert.throws(()=>validation.checkProjectData(p))});
test('AN37: FENIKS 6000 words without chapter target distributes 250 per chapter',()=>{let p=f();p.writingGoals={words:6000};let a=dmAnalytics(p);assert.equal(a.chapters.length,24);assert.deepEqual(a.pw,Array(24).fill(250));assert.equal(a.requiredWords,250)});
test('AN38: adding or removing chapters redistributes automatic budget',()=>{let p=sample();p.writingGoals={words:1200};assert.deepEqual(dmAnalytics(p).pw,[400,400,400]);p.graphChapters.push({id:'new'});assert.deepEqual(dmAnalytics(p).pw,[300,300,300,300]);p.graphChapters.pop();assert.deepEqual(dmAnalytics(p).pw,[400,400,400])});
test('AN39: absent chapter target reserves manual plans and rounds exactly',()=>{let p=sample();p.writingGoals={words:101,chars:1000};p.graphChapters[0].writing={planWords:40,planChars:0};let a=dmAnalytics(p);assert.deepEqual(a.pw,[40,31,30]);assert.deepEqual(a.pc,[0,500,500])});
test('AN40: explicit future chapter target reserves slots',()=>{let p=sample();p.writingGoals={words:6000,chapters:6};assert.deepEqual(dmAnalytics(p).pw,[1000,1000,1000])});
test('AN41: explicit chapter target below current count uses existing count',()=>{let p=sample();p.writingGoals={words:6000,chapters:2};assert.deepEqual(dmAnalytics(p).pw,[2000,2000,2000]);assert.equal(dmAnalytics(p).requiredWords,2000)});
test('AN42: no chapters and no chapter target does not divide by zero',()=>{let p=sample();p.graphChapters=[];p.writingGoals={words:6000};assert.deepEqual(dmAnalytics(p).pw,[]);assert.equal(dmAnalytics(p).requiredWords,null)});
test('AN43: grid chapter count fallback',()=>{let p=sample();p.boardMode='grid';p.writingGoals={words:6000};assert.deepEqual(dmAnalytics(p).pw,[6000])});
test('AN44: remaining budget uses incomplete current chapters without count target',()=>{let p=sample();p.writingGoals={words:6000};p.graphChapters[0].writing={words:1000,status:5};assert.equal(dmAnalytics(p).requiredWords,2500)});
test('AN45: zero remaining budget never changes manual plans',()=>{let p=sample();p.writingGoals={words:100};p.graphChapters[0].writing={planWords:150};assert.deepEqual(dmAnalytics(p).pw,[150,0,0])});

test('shared chapter summary preserves selected events and counts tracks and labels',()=>{
 const input=[
  {id:'e3',track:{id:'a'},event:{labels:['x','y']}},
  {id:'e1',track:{id:'b'},event:{}},
  {id:'e2',track:{id:'a'},event:{labels:['x']}}
 ];
 assert.deepEqual(dmChapterSummaryData(input),{
  ids:['e3','e1','e2'],counts:new Map([['a',2],['b',1]]),tags:new Map([['x',2],['y',1]])
 });
 assert.deepEqual(dmChapterSummaryData([]),{ids:[],counts:new Map(),tags:new Map()});
});

test('placement counter and bar preserve zero counts, accessible names and unknown status',()=>{
 const events=[{placementStatus:'red'},null,{placementStatus:'green'},{placementStatus:'green'},{placementStatus:'constructor'},{}];
 const {counts,total}=dmPlacementCounts(events);
 assert.equal(total,5);
 assert.deepEqual(counts,{green:2,orange:0,red:1,gray:2});
 const kinds=[['green','Zielone'],['orange','Pomarańczowe'],['red','Czerwone'],['gray','Szare']];
 assert.equal(dmPlacementBar(counts,kinds,(key,label)=>label+' '+counts[key]),
  '<div class="placement-progress-bar" role="img" aria-label="Zielone 2, Pomarańczowe 0, Czerwone 1, Szare 2">'+
  '<span data-placement-status="green" style="flex:2 1 0" title="Zielone 2"></span>'+
  '<span data-placement-status="red" style="flex:1 1 0" title="Czerwone 1"></span>'+
  '<span data-placement-status="gray" style="flex:2 1 0" title="Szare 2"></span></div>');
});

const chartInput={
 available:300,count:3,seriesCount:2,bar:true,max:7,percent:false,tickCount:4,
 gap:8,line:12,plotHeight:60,barMax:24,measure:text=>text.length*5,
 fmt:(value,suffix)=>String(value)+suffix,axisTitle:'AC'
};
test('column chart positions axes and caps the width of a series',()=>{
 const {x,y,step,...metrics}=dmChartLayout(chartInput);
 assert.deepEqual(metrics,{
  w:300,h:122,left:41,right:8,top:14,base:74,height:60,ticks:[0,2,4,6,8],ceiling:8,
  axisX:14,axisY:44,tickX:33,indexY:88,titleY:108,barPitch:24,barWidth:20
 });
 assert.ok(Math.abs(step-83.6666666667)<1e-9);
 assert.ok(Math.abs(x(0)-82.8333333333)<1e-9);
 assert.equal(y(4),44);
});

test('percent chart keeps a fixed domain and reserves space for axis labels',()=>{
 const {left,w,height,ticks,ceiling,barPitch,y}=dmChartLayout({
  ...chartInput,available:30,count:2,seriesCount:3,bar:false,max:181,percent:true,
  axisTitle:'Długi tytuł osi'
 });
 assert.equal(left,56);
 assert.equal(w,125);
 assert.equal(height,91);
 assert.deepEqual(ticks,[0,25,50,75,100]);
 assert.equal(ceiling,100);
 assert.equal(barPitch,7.5);
 assert.equal(y(100),14);
});

test('analytics names chapters and tracks with readable fallbacks',()=>{
 const project=sample();
 project.tracks[0].name='Akcja';project.graphChapters[1].name='Początek';
 const {tn,cn}=dmAnalytics(project);
 assert.deepEqual([tn(0),tn(1),cn(0),cn(1)],['A Akcja','B Wątek','1 Rozdział','2 Początek']);
});
