import {test} from 'vitest';import fc from 'fast-check';import {families} from '../scripts/properties.mjs';
for(const [i,f] of families.entries())test('FC '+f.name,()=>fc.assert(fc.property(fc.integer({min:0,max:2147483647}),f.check),{seed:24301+i,numRuns:f.runs,verbose:true}),120000);
