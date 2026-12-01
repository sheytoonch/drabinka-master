// Greedy covering array. Every valid 3-way tuple is covered; full Cartesian set only 72 rows.
const axes=[[0,1,2],[0,1,2],[false,true],[false,true],[false,true]]; // column, graph mode, chapters, labels, minimap
const rows=axes.reduce((all,values)=>all.flatMap(r=>values.map(v=>[...r,v])),[[]]);
const keys=r=>{const out=[];for(let a=0;a<r.length;a++)for(let b=a+1;b<r.length;b++)for(let c=b+1;c<r.length;c++)out.push(JSON.stringify([[a,r[a]],[b,r[b]],[c,r[c]]]));return out};
export const allTuples=new Set(rows.flatMap(keys));const remaining=new Set(allTuples),candidates=rows.map(row=>({row,keys:keys(row)}));export const matrix=[];
while(remaining.size){let best=null,score=0;for(const c of candidates){const n=c.keys.filter(k=>remaining.has(k)).length;if(n>score){best=c;score=n}}if(!best)throw Error('Coverage array incomplete');matrix.push(best.row);for(const key of best.keys)remaining.delete(key)}
export const coveredTuples=new Set(matrix.flatMap(keys));
