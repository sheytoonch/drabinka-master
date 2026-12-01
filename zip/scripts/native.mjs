import {spawnSync} from 'node:child_process';import {readdirSync,mkdirSync,writeFileSync} from 'node:fs';
const result=spawnSync(process.execPath,['scripts/generate.mjs'],{stdio:'inherit'});if(result.status!==0)process.exit(result.status??1);
const files=readdirSync('tests').filter(x=>x.endsWith('.test.mjs')&&x!=='browser.test.mjs').map(x=>'tests/'+x);
const run=spawnSync(process.execPath,['--test','--experimental-test-coverage',...files],{encoding:'utf8',maxBuffer:20*1024*1024});mkdirSync('reports',{recursive:true});writeFileSync('reports/native.tap',(run.stdout||'')+(run.stderr||''));process.stdout.write(run.stdout||'');process.stderr.write(run.stderr||'');process.exitCode=run.status??1;
