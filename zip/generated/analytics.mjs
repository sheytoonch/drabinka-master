// Generated verbatim sections from HTML SHA256 6aae071e2a0279351de56aa521dbe82018569c5a4a6d7d411c12aed445a2df44; adapters supply dependencies. DO NOT EDIT.
// DM_ANALYTICS_BEGIN
const DM_ANALYTICS_STATUS=['Nie rozpoczęto','Planowanie','Pisanie','Napisano','Redakcja','Ukończono'];
const DM_WRITING_MAX=1000000000;
const dmAInt=v=>Number.isSafeInteger(v)&&v>=0&&v<=DM_WRITING_MAX?v:null;
const dmASum=a=>a.reduce((s,n)=>s+n,0);
// A missing chapter target uses the existing chapter count; manual allocations stay reserved.
function dmAChapterPlan(goal,goalCh,explicit){
 const count=Math.max(goalCh||0,explicit.length);if(!goal||!count)return explicit.slice();
 const slots=count-explicit.filter(v=>v!==null).length,left=Math.max(0,goal-dmASum(explicit.filter(v=>v!==null))),base=slots?Math.floor(left/slots):0,extra=slots?left%slots:0;let i=0;
 return explicit.map(v=>v===null?base+(i++<extra?1:0):v);
}
function dmAnalytics(project){
 const graph=project.boardMode==='graph',tracks=project.tracks||[],chapters=graph?(project.graphChapters||[]):(project.chapters||[]).filter(c=>!c.migrationGap),events=project.events||{},ids=Object.keys(events),ti=new Map(tracks.map((t,i)=>[t.id,i])),ci=new Map(chapters.map((c,i)=>[c.id,i])),eventIds=new Set(ids);
 const et=new Map(),ec=new Map();
 for(const c of project.chapters||[])for(const r of c.rows||[])for(const [t,arr] of Object.entries(r.cells||{})){
  if(!ti.has(t))continue;
  for(const id of arr||[]){if(!eventIds.has(id)||et.has(id))continue;et.set(id,ti.get(t));if(!graph&&ci.has(c.id))ec.set(id,ci.get(c.id));}
 }
 if(graph)for(const [id,c] of Object.entries(project.graphChapterAssignments||{}))if(eventIds.has(id)&&ci.has(c))ec.set(id,ci.get(c));
 const mat=Array.from({length:chapters.length},()=>Array(tracks.length).fill(0)),tot=Array(tracks.length).fill(0),perChapter=Array(chapters.length).fill(0);
 for(const id of ids){const t=et.get(id),c=ec.get(id);if(t!==undefined){tot[t]++;if(c!==undefined)mat[c][t]++;}if(c!==undefined)perChapter[c]++;}
 const tn=i=>`${dmALetter(i)} ${tracks[i]?.name||'Wątek'}`,cn=i=>`${i+1} ${chapters[i]?.name||'Rozdział'}`;
 const status=DM_ANALYTICS_STATUS.map((_,i)=>chapters.filter(c=>(c.writing?.status??0)===i).length),goals=project.writingGoals||{},actual=k=>chapters.map(c=>dmAInt(c.writing?.[k])),chars=actual('chars'),words=actual('words'),done=status.at(-1),goalCh=dmAInt(goals.chapters),goalChars=dmAInt(goals.chars),goalWords=dmAInt(goals.words),sumChars=dmASum(chars.filter(v=>v!==null)),sumWords=dmASum(words.filter(v=>v!==null)),budgetCh=Math.max(goalCh||0,chapters.length),remainingCh=budgetCh?Math.max(0,budgetCh-done):null;
 const plan=(goal,key)=>dmAChapterPlan(goal,goalCh,chapters.map(c=>dmAInt(c.writing?.[key])));
 const pc=plan(goalChars,'planChars'),pw=plan(goalWords,'planWords'),required=(goal,sum)=>goal&&remainingCh?Math.max(0,goal-sum)/remainingCh:null;
 return {tracks,chapters,mat,tot,perChapter,tn,cn,pc,pw,chars,words,goals,status,done,
  actualChars:chars.some(v=>v!==null)?sumChars:null,actualWords:words.some(v=>v!==null)?sumWords:null,
  requiredChars:required(goalChars,sumChars),requiredWords:required(goalWords,sumWords)};
}
function dmALetter(i){let s='';for(i++;i>0;i=Math.floor((i-1)/26))s=String.fromCharCode(65+(i-1)%26)+s;return s}
// The board and PDF consume the same counts for an explicitly selected set of items.
function dmChapterSummaryData(items){
 const ids=[],counts=new Map(),tags=new Map();
 for(const {id,event,track} of items){
  ids.push(id);counts.set(track.id,(counts.get(track.id)||0)+1);
  for(const label of event.labels||[])tags.set(label,(tags.get(label)||0)+1);
 }
 return {ids,counts,tags};
}
// Count once, preserving caller-specific scope and labels. Unknown status is gray.
function dmPlacementCounts(events){
 const counts={green:0,orange:0,red:0,gray:0};let total=0;
 for(const event of events){if(!event)continue;const status=event.placementStatus;counts[Object.hasOwn(counts,status)?status:'gray']++;total++}
 return {counts,total};
}
function dmPlacementBar(counts,kinds,describe){
 return `<div class="placement-progress-bar" role="img" aria-label="${kinds.map(([k,l])=>describe(k,l)).join(', ')}">${kinds.filter(([k])=>counts[k]).map(([k,l])=>`<span data-placement-status="${k}" style="flex:${counts[k]} 1 0" title="${describe(k,l)}"></span>`).join('')}</div>`;
}
// Chart coordinates: actual label widths, a shared gap and line box; local SVG units
// coincide with CSS pixels because the rendered width/height equal the viewBox.
function dmChartLayout({available,count,seriesCount,bar,max,percent,tickCount,gap,line,plotHeight,barMax,measure,fmt,axisTitle}){
 const ceiling=percent?100:Math.ceil(Math.max(1,max)/tickCount)*tickCount;
 const ticks=Array.from({length:tickCount+1},(_,i)=>ceiling*i/tickCount);
 const tickWidth=Math.max(...ticks.map(v=>measure(fmt(v,percent?'%':''))));
 const left=gap+line+gap+tickWidth+gap,right=gap,top=gap+line/2;
 const height=Math.max(plotHeight,measure(axisTitle)+2*gap),base=top+height;
 const slot=Math.max(measure(String(count))+2*gap,bar?seriesCount*(line+gap)+gap:0);
 const w=Math.ceil(Math.max(available,left+right+Math.max(count*slot,measure('Rozdziały')+2*gap))),h=Math.ceil(base+2*(gap+line)+gap);
 const step=(w-left-right)/count,x=i=>left+(i+.5)*step,y=v=>base-v/ceiling*height;
 const barPitch=Math.min(barMax,(step-gap)/seriesCount),barWidth=barPitch-gap/2;
 return {w,h,left,right,top,base,height,step,x,y,ticks,ceiling,axisX:gap+line/2,axisY:(base+top)/2,tickX:left-gap,indexY:base+gap+line/2,titleY:base+2*gap+line*1.5,barPitch,barWidth};
}

export {dmAnalytics,dmALetter,dmChapterSummaryData,dmPlacementCounts,dmPlacementBar,dmChartLayout};
