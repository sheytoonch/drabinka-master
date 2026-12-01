import {verifyBuild} from './build.mjs';
import {readFileSync} from 'node:fs';
verifyBuild();
export const html=readFileSync(new URL('../app/Drabinka_Master.html',import.meta.url),'utf8');
export const fixture=JSON.parse(html.match(/<script type="application\/json" id="dm-qa-fixture">([\s\S]*?)<\/script>/)[1]);
export const source=html.split('</script><script>')[1].split('</script>')[0];
import {graphSequenceTopology,graphSolveVertical} from '../generated/core.mjs';
// Static, instrumentable sections, generated directly from the distributed HTML.
export function extract(name){const fn={graphSequenceTopology,graphSolveVertical}[name];if(!fn)throw Error('Unknown adapter: '+name);return fn;}
