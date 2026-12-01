function* __dmFactory8(__dmImports){
// 30-graph-solver.js
yield Object.freeze({get graphSolveVertical(){return graphSolveVertical},set graphSolveVertical(__dmValue){graphSolveVertical=__dmValue}});
function graphSolveVertical(grouped,alignment,h,placement='center'){
 const groups=alignment.groups;
 if(!groups.length)return new Map();
 const halfHeight=new Map(groups.map(g=>[g,Math.max(...grouped.get(g).map(id=>h(id)))/2]));
 const next=new Map(groups.map(g=>[g,[]]));
 for(const edge of alignment.arcs)next.get(edge.u).push(edge);
 const earliest=new Map(groups.map(g=>[g,halfHeight.get(g)]));
 for(const g of alignment.topo){
  for(const edge of next.get(g))earliest.set(edge.v,Math.max(earliest.get(edge.v),earliest.get(g)+edge.gap));
 }
 if(placement==='top')return earliest;
 const minSpan=Math.max(...groups.map(g=>earliest.get(g)+halfHeight.get(g)));
 const latest=new Map(groups.map(g=>[g,minSpan-halfHeight.get(g)]));
 for(const g of alignment.topo.slice().reverse()){
  for(const edge of next.get(g))latest.set(g,Math.min(latest.get(g),latest.get(edge.v)-edge.gap));
 }
 return new Map(groups.map(g=>[g,(earliest.get(g)+latest.get(g))/2-minSpan/2]));
}

}
