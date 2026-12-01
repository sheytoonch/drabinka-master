import {test} from '../scripts/test-api.mjs';import assert from 'node:assert/strict';import {matrix,allTuples,coveredTuples} from '../scripts/combinations.mjs';
test('COMB covering array includes all 3-way tuples',()=>{assert.deepEqual(coveredTuples,allTuples);assert.ok(matrix.length<72);console.log('COMB',matrix.length,'rows',allTuples.size,'3-way tuples')});
