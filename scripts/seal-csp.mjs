import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const digest=(value,encoding='hex')=>createHash('sha256').update(value).digest(encoding);
const path=new URL('../index.html',import.meta.url),workerPath=new URL('../sw.js',import.meta.url);
let html=readFileSync(path,'utf8'),sw=readFileSync(workerPath,'utf8');
const script=html.match(/<script>([\s\S]*)<\/script>/)?.[1];
if(script===undefined)throw Error('Expected inline application script');
const hash=digest(script.replace(/\r\n?/g,'\n'),'base64'),pattern=/script-src 'sha256-[A-Za-z0-9+/=]+'/g;
if([...html.matchAll(pattern)].length!==1)throw Error('Expected exactly one CSP script hash');
html=html.replace(pattern,"script-src 'sha256-"+hash+"'");
const offlinePattern=/HTML_SHA256='[a-f0-9]{64}'/g,releasePattern=/RELEASE_SHA256='[a-f0-9]{64}'/g;
if([...sw.matchAll(offlinePattern)].length!==1||[...sw.matchAll(releasePattern)].length!==1)throw Error('Expected one HTML hash and one release hash');
const htmlHash=digest(html);
sw=sw.replace(offlinePattern,"HTML_SHA256='"+htmlHash+"'").replace(releasePattern,"RELEASE_SHA256='"+'0'.repeat(64)+"'");
// Hash the worker with its own digest blanked, plus every core asset. A worker-
// only or icon-only deployment must not share the previous active cache.
const assetNames=['manifest.webmanifest','icon-192.png','icon-512.png'],assetHashes=assetNames.map(name=>digest(readFileSync(new URL('../'+name,import.meta.url))));
for(const [i,name] of assetNames.entries()){
 const literal="'./"+name+"':'";
 if(sw.split(literal).length!==2||!/^[a-f0-9]{64}'/.test(sw.split(literal)[1]))throw Error('Expected one hash for '+name);
 sw=sw.replace(literal+sw.split(literal)[1].slice(0,64),literal+assetHashes[i]);
}
const bundle=[digest(sw),htmlHash,...assetHashes];
const releaseHash=digest(bundle.join('\n'));
sw=sw.replace(releasePattern,"RELEASE_SHA256='"+releaseHash+"'");
writeFileSync(path,html);writeFileSync(workerPath,sw);
console.log('CSP sealed: '+hash+'; offline HTML sealed: '+htmlHash+'; release cache sealed: '+releaseHash);
