function* __dmFactory2(__dmImports){
// 07-history-codec.js
yield Object.freeze({get historyCheckpointNeeded(){return historyCheckpointNeeded},set historyCheckpointNeeded(__dmValue){historyCheckpointNeeded=__dmValue},
get historyCost(){return historyCost},set historyCost(__dmValue){historyCost=__dmValue},
get historyDetachedString(){return historyDetachedString},set historyDetachedString(__dmValue){historyDetachedString=__dmValue},
get historyEncode(){return historyEncode},set historyEncode(__dmValue){historyEncode=__dmValue},
get materializeHistory(){return materializeHistory},set materializeHistory(__dmValue){materializeHistory=__dmValue}});
// Pure history codec: no DOM, global project or storage dependency.
function historyApplyDelta(previous,delta){
 if(typeof delta==='string')return delta;
 if(!delta||delta.kind!=='splice'||!Number.isInteger(delta.p)||!Number.isInteger(delta.s)||
    delta.p<0||delta.s<0||delta.p+delta.s>previous.length||typeof delta.t!=='string')throw Error('Uszkodzony wpis historii');
 return previous.slice(0,delta.p)+delta.t+previous.slice(previous.length-delta.s);
}
function materializeHistory(entries,index){
 if(index<0||index>=entries.length)throw Error('Brak wpisu historii');
 let start=index;
 while(start>=0&&typeof entries[start]!=='string')start--;
 if(start<0)throw Error('Brak punktu kontrolnego historii');
 let value=entries[start];
 for(let i=start+1;i<=index;i++)value=historyApplyDelta(value,entries[i]);
 return value;
}
// V8 may retain the backing string of a substring or rope. A detached copy
// ensures a retained history entry cannot keep evicted snapshots alive.
function historyDetachedString(value){return JSON.parse(JSON.stringify(value))}
function historyEncode(previous,next,forceFull=false){
 if(forceFull||typeof previous!=='string')return next;
 const limit=Math.min(previous.length,next.length);
 let p=0;while(p<limit&&previous.charCodeAt(p)===next.charCodeAt(p))p++;
 let suffix=0;while(suffix<limit-p&&previous.charCodeAt(previous.length-1-suffix)===next.charCodeAt(next.length-1-suffix))suffix++;
 const delta={kind:'splice',p,s:suffix,t:historyDetachedString(next.slice(p,next.length-suffix))};
 return JSON.stringify(delta).length+32<next.length?delta:next;
}
function historyCost(entry){return (typeof entry==='string'?entry.length:JSON.stringify(entry).length)*2}
// A bounded history stays at HISTORY_LIMIT after eviction. Absolute array
// indices therefore cannot determine the checkpoint cadence.
function historyCheckpointNeeded(entries,index,interval){
 let previous=index-1;
 while(previous>=0&&typeof entries[previous]!=='string')previous--;
 return previous<0||index-previous>=interval;
}

}
