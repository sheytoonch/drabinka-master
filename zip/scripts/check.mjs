import {checkTokenPolicy} from './token-policy.mjs';
import {source,fixture} from './source.mjs';
import {createHash} from 'node:crypto';
new Function(source);console.log('Składnia JavaScript OK; wydarzenia:',Object.keys(fixture.events).length);console.log('SHA256 JS:',createHash('sha256').update(source).digest('hex'));

console.log('Token policy OK',checkTokenPolicy());
