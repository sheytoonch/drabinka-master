import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';

if(!process.env.npm_execpath)throw Error('Run via yarn test');
mkdirSync('reports',{recursive:true});
const htmlSha256=createHash('sha256').update(readFileSync('app/Drabinka_Master.html')).digest('hex');
const phases=['build:check','check','test:build','test:native','test:token-ast','test:footer','test:buttons','test:board','test:mutation:smoke','test:coverage','test:coverage:browser','test:visual','test:mutation'];
const results=[];
for(const name of phases){
 const command='yarn run '+name;
 console.log('\n=== '+name+' ===');
 // Yarn exposes an executable shim on PATH. On Windows it is a batch script.
 const started=new Date();
 const result=spawnSync(command,{shell:true,encoding:'utf8',maxBuffer:40*1024*1024});
 const log=(result.stdout||'')+(result.stderr||'')+(result.error?String(result.error):'');
 process.stdout.write(log);
 writeFileSync(`reports/${name.replaceAll(':','-')}.log`,log);
 results.push({name,command,started:started.toISOString(),elapsedMs:Date.now()-started.getTime(),exitCode:result.status??1,signal:result.signal});
}
writeFileSync('reports/run.json',JSON.stringify({date:new Date().toISOString(),htmlSha256,node:process.version,platform:process.platform,results},null,2));
spawnSync(process.execPath,['scripts/report.mjs'],{stdio:'inherit'});
process.exitCode=results.some(result=>result.exitCode!==0)?1:0;
