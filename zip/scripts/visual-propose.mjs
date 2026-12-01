import {spawnSync} from 'node:child_process';
const r=spawnSync('yarn exec playwright test --update-snapshots=all',{shell:true,stdio:'inherit',env:{...process.env,QA_VISUAL_CANDIDATES:'1'}});
process.exitCode=r.status??1;
