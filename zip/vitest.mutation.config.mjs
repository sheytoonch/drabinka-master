import {defineConfig} from 'vitest/config';
export default defineConfig({
 test:{
  include:[
   'tests/{unit,validation,history,solver-oracle,storage,images,validation-extra,analytics,relations-matrix}.test.mjs',
   'tests/{migration,migration-working,migration-forced,text-ancestry}.test.mjs',
   'tests/notes-dom.vitest.mjs'
  ],
  testTimeout:30000
 }
});
