// Assemble classic inline scripts and styles without reordering, rewriting or minifying.
import {readFileSync,writeFileSync,renameSync,mkdirSync,rmSync,mkdtempSync,readdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const projectRoot=fileURLToPath(new URL('../',import.meta.url));
const decode=bytes=>new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes);
const read=path=>decode(readFileSync(path));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const slots=['@@DM_CSS@@','@@DM_FIXTURE@@','@@DM_JS@@'];
export function assemble(root=projectRoot){
 const src=join(root,'src'), manifest=JSON.parse(read(join(src,'manifest.json')));
 const seen=new Set();
 function part(path,kind){
  const patterns={css:/^css\/[a-z0-9-]+\.css$/,js:/^js\/[a-z0-9-]+\.js$/,fixture:/^fixtures\/[a-z0-9-]+\.json$/};
  if(typeof path!=='string'||!patterns[kind].test(path)||seen.has(path))throw Error('Niepoprawna lub powtórzona ścieżka źródła: '+path);
  seen.add(path);return read(join(src,path));
 }
 function parts(paths,kind){if(!Array.isArray(paths)||!paths.length)throw Error('Brak sekcji '+kind);return paths.map(p=>part(p,kind)).join('')}
 const css=parts(manifest.css,'css'), fixture=part(manifest.fixture,'fixture'), js=parts(manifest.js,'js');
 for(const [dir,ext] of [['css','.css'],['js','.js']]){for(const entry of readdirSync(join(src,dir),{withFileTypes:true}))if(entry.name.endsWith(ext)&&(!entry.isFile()||!seen.has(dir+'/'+entry.name)))throw Error('Plik poza manifestem: '+dir+'/'+entry.name);}
 JSON.parse(fixture);new Function(js);
 if(/<\/style\b/i.test(css)||/<\/script\b/i.test(fixture)||/<\/script\b/i.test(js))throw Error('Niedozwolone zamknięcie osadzonej sekcji HTML');
 const template=read(join(src,'index.html'));
 if(!/^<!doctype html>/i.test(template)||!/<\/body><\/html>\s*$/i.test(template))throw Error('Niekompletny szablon HTML');
 for(const slot of slots)if(template.split(slot).length!==2)throw Error('Znacznik musi wystąpić dokładnie raz: '+slot);
 if(!template.includes('<style>'+slots[0]+'</style>')||!template.includes('<script type="application/json" id="dm-qa-fixture">'+slots[1]+'</script><script>'+slots[2]+'</script>'))throw Error('Niepoprawne osadzenie sekcji w szablonie');
 const version=JSON.parse(read(join(root,'package.json'))).version;
 const matches=[...js.matchAll(/const APP_VERSION='([^']+)';/g)];
 if(matches.length!==1||matches[0][1]!==version)throw Error('Niezgodna wersja APP_VERSION i package.json');
 const values=Object.fromEntries(slots.map((slot,i)=>[slot,[css,fixture,js][i]]));
 // Single replacement pass: content is literal, including $ sequences and markers.
 return Buffer.from(template.replace(/@@DM_(?:CSS|FIXTURE|JS)@@/g,slot=>values[slot]),'utf8');
}
export function verifyBuild(root=projectRoot){
 const expected=assemble(root), actual=readFileSync(join(root,'app/Drabinka_Master.html'));
 if(!actual.equals(expected))throw Error('HTML niezgodny ze źródłami; uruchom node scripts/build.mjs i sprawdź zmiany.');
 return {bytes:expected.length,sha256:hash(expected)};
}
export function build(root=projectRoot){
 const expected=assemble(root), out=join(root,'app/Drabinka_Master.html');
 mkdirSync(dirname(out),{recursive:true});
 // Write to a temporary sibling directory; failed assembly cannot truncate the previous app.
 const temp=mkdtempSync(join(dirname(out),'.dm-build-'));
 try{const file=join(temp,'app.html');writeFileSync(file,expected);renameSync(file,out)}finally{rmSync(temp,{recursive:true,force:true})}
 return verifyBuild(root);
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{const args=process.argv.slice(2);if(args.length>1||(args.length===1&&args[0]!=='--check'))throw Error('Użycie: node scripts/build.mjs [--check]');const result=args.length?verifyBuild():build();console.log('HTML OK',result.bytes,'B; SHA256',result.sha256)}catch(e){console.error(e.message);process.exitCode=1}
}
