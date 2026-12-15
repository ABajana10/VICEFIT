import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const path=new URL('../index.html',import.meta.url);
let html=readFileSync(path,'utf8');const script=html.match(/<script>([\s\S]*)<\/script>/)?.[1];if(script===undefined)throw Error('Expected inline application script');const hash=createHash('sha256').update(script.replace(/\r\n?/g,'\n')).digest('base64');const pattern=/script-src 'sha256-[A-Za-z0-9+/=]+'/g;if([...html.matchAll(pattern)].length!==1)throw Error('Expected exactly one CSP script hash');html=html.replace(pattern,"script-src 'sha256-"+hash+"'");writeFileSync(path,html);console.log('CSP sealed: '+hash);
