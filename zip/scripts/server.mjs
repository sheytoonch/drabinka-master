import {verifyBuild} from './build.mjs';
import {createServer} from 'node:http';import {readFileSync} from 'node:fs';
verifyBuild();
const html=readFileSync(new URL('../app/Drabinka_Master.html',import.meta.url));
const port=Number(process.env.QA_PORT||4173);createServer((req,res)=>{if(req.url!=='/'&&req.url!=='/index.html'){res.writeHead(404).end();return}res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html)}).listen(port,'127.0.0.1',()=>console.log('QA HTTP: '+port));
