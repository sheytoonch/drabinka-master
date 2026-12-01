import {mkdtempSync,cpSync,readFileSync,writeFileSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';import {spawnSync} from 'node:child_process';
const generated=spawnSync(process.execPath,['scripts/generate.mjs'],{stdio:'inherit'});if(generated.status!==0)process.exit(generated.status??1);
const mutants=[['solver clearance','generated/core.mjs','earliest.get(g)+edge.gap','earliest.get(g)+edge.gap-18','U15'],['history corruption','generated/core.mjs','previous.slice(0,delta.p)+delta.t+previous.slice(previous.length-delta.s)','previous.slice(0,delta.p)+delta.t+"QA"+previous.slice(previous.length-delta.s)','H roundtrip'],['checkpoint limit','generated/storage.mjs','const STORAGE_BACKUP_LIMIT=5','const STORAGE_BACKUP_LIMIT=2','ST-07'],['no schema validation','generated/core.mjs','if(x.schemaVersion!==(x.migrationWork!==undefined?PROJECT_SCHEMA_VERSION+1:PROJECT_SCHEMA_VERSION))','if(false)','V nieznany schemat'],['color validator','generated/core.mjs','if(/^#(?:[\\da-f]{3}|[\\da-f]{4}|[\\da-f]{6}|[\\da-f]{8})$/i.test(v))return v;','if(false)return v;','V kolor #123'],['image boundary','generated/notes.mjs','const NOTE_IMAGE_MAX_EDGE = 960','const NOTE_IMAGE_MAX_EDGE = 961','IM PNG dimensions']];
const temp=mkdtempSync(join(tmpdir(),'dm-mutation-'));let pass=0,attempted=0;
try{
 for(const d of ['app','src','package.json','scripts','tests','generated','fixtures'])cpSync(d,join(temp,d),{recursive:true});
 for(const [name,path,needle,replacement,pattern] of mutants){
  const p=join(temp,path),original=readFileSync(p,'utf8');
  if(!original.includes(needle)){console.log('UNAVAILABLE',name);continue}
  const files=['unit','validation','history','storage','images'].map(x=>'tests/'+x+'.test.mjs');
  const run=()=>spawnSync(process.execPath,['--test','--test-reporter=tap','--test-name-pattern='+pattern,...files],{cwd:temp,encoding:'utf8'});
  const matches=(output,status)=>output.split('\n').filter(line=>line.startsWith(status+' ')&&line.replaceAll('\\#','#').includes(pattern));
  const baseline=run();
  if(baseline.status!==0||!matches(baseline.stdout||'','ok').length){console.log('BASELINE FAILED OR NO MATCH',name);continue}
  attempted++;writeFileSync(p,original.replace(needle,replacement));
  const result=run();writeFileSync(p,original);
  const failures=matches(result.stdout||'','not ok');
  if(result.status===1&&failures.length){pass++;console.log('KILLED',name,failures[0])}
  else console.log('SURVIVED OR INVALID RUN',name);
 }
 console.log(`${pass}/${attempted} selected mutants killed (not Stryker score)`);
 process.exitCode=pass===attempted&&attempted===mutants.length?0:1;
}finally{rmSync(temp,{recursive:true,force:true})}
