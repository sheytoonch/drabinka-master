import {test} from 'node:test';import {families,rng} from '../scripts/properties.mjs';
for(const [i,f] of families.entries())test('GEN '+f.name+' ('+f.runs+' iterations)',()=>{const next=rng(0x5eed+i);for(let j=0;j<f.runs;j++){const seed=next(2**32);try{f.check(seed)}catch(e){throw new Error(`family=${f.name}, iteration=${j}, seed=${seed}`,{cause:e})}}});
