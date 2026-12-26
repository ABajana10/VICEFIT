// Every core response must match the exact deployed release bytes.
// Unverified third-party scripts are never persisted by this service worker.
const CORE=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const ROOT=new URL('./',self.location.href),INDEX=new URL('./index.html',ROOT),RELEASE='<title>VICEFIT v13.106</title>',HTML_SHA256='c7ca455d22955991697058905acbb08fcb88b1b5163c1a1c25ad1d0d9f199a74';
const ASSET_SHA256={
 './manifest.webmanifest':'e454248b738ca4437b2818d75f6ac8cce2ab424af54f135510153740f9f9a01a',
 './icon-192.png':'699158492dd4805c1c754c7a195341bf48c4f118ec552bf0bf1b5e49917838c5',
 './icon-512.png':'062c8e124c96efc009bb989a45c19b096368e16f7c49f8fdb9a3f392d5691422'
};
const RELEASE_SHA256='71a9e1542c2ad8fd1e4d656d5ee8e9794d16a96989f749153811bb87b27ed238';
const CACHE='vicefit-v13106-'+RELEASE_SHA256;
function unavailable(){return new Response('VICEFIT offline files are unavailable or an update is incomplete. Reopen when online.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
async function matchingCore(r,expected){if(!r?.ok||r.type==='opaque'||r.redirected)return false;try{let bytes=await r.clone().arrayBuffer();if(bytes.byteLength>2000000)return false;let digest=await crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')===expected}catch{return false}}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const existed=(await caches.keys()).includes(CACHE);
 const entries=await Promise.all(CORE.map(async path=>{const url=new URL(path,ROOT),r=await fetch(url,{cache:'reload',redirect:'error'});if(!await matchingCore(r,path==='./index.html'?HTML_SHA256:ASSET_SHA256[path]))throw Error('Release integrity mismatch: '+path);return [url,r]}));
 // A failed new build may remove its incomplete cache, never an existing
 // cache for this exact build (for example after worker unregister/reinstall).
 try{const c=await caches.open(CACHE);for(const [url,r] of entries)await c.put(url,r)}catch(err){if(!existed)await caches.delete(CACHE).catch(()=>{});throw err}
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{try{let keys=await caches.keys();await Promise.allSettled(keys.filter(k=>(/^vicefit-v\d+(?:-[a-f0-9]{64})?$/.test(k)&&k!==CACHE)||/^vicefit-scanner-v\d+$/.test(k)).map(k=>caches.delete(k)))}finally{await self.clients.claim()}})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin)return;
 const navigation=[ROOT.pathname,INDEX.pathname].includes(u.pathname)&&e.request.mode==='navigate',core=CORE.map(f=>new URL(f,ROOT)).find(f=>f.pathname===u.pathname);
 if(!navigation&&!core)return;
 const isHTML=navigation||u.pathname===INDEX.pathname,key=isHTML?INDEX:core,expected=isHTML?HTML_SHA256:ASSET_SHA256[CORE.find(path=>new URL(path,ROOT).pathname===u.pathname)];
 e.respondWith((async()=>{
  try{const c=await caches.open(CACHE),hit=await c.match(key,{ignoreSearch:true});if(await matchingCore(hit,expected))return hit;if(hit)await c.delete(key,{ignoreSearch:true})}catch{}
  try{const r=await fetch(e.request,{cache:'reload',redirect:'error'});if(!await matchingCore(r,expected))return isHTML?unavailable():Response.error();
   // Repair a missing or corrupt core cache only from the verified same release.
   // Storage denial still permits verified online use.
   try{const c=await caches.open(CACHE);await c.put(key,r.clone())}catch{}
   return r
  }catch{return isHTML?unavailable():Response.error()}
 })());
});
// Query only this worker's exact cache without creating a cache or guessing a version.
self.addEventListener('message',e=>{
 if(e.data?.type==='VICEFIT_UPDATE251'&&e.ports?.[0]){
 e.waitUntil((async()=>{const p=e.ports[0];try{const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});  if(!windows.some(w=>w.id===e.source?.id&&w.url.startsWith(ROOT.href)))return p.postMessage('busy');
  // This inline release has the same storage schema and journal as 13.92.
  // Only the requesting window reloads. Other clients keep all in-memory work.
  const peers=windows.filter(w=>w.id!==e.source.id&&w.url.startsWith(ROOT.href));
  if(peers.length){
   const previous='vicefit-v1392-bea6d3c6fc036d829270fcdb6cf0d15463bd28ddb82fe97e3af34d63d2153fcd';
   const keys=await caches.keys();
   const compatible=keys.includes(previous)&&await matchingCore(await (await caches.open(previous)).match(INDEX.href),'a4118b24f92c1ff217d515d8fa26bd08166be7ee47519d6a1ff1215c02594b13');
   if(!compatible){
    const ready=await Promise.all(peers.map(w=>new Promise(resolve=>{
     const ch=new MessageChannel(),timer=setTimeout(()=>{ch.port1.close();resolve(false)},2400);
     ch.port1.onmessage=msg=>{clearTimeout(timer);ch.port1.close();resolve(msg.data==='vf-storage-13106')};
     w.postMessage('VICEFIT_SCHEMA255',[ch.port2])
    })));
    if(!ready.every(Boolean))return p.postMessage('busy')
   }
  }
await self.skipWaiting();p.postMessage('ready')}catch{p.postMessage('busy')}})())
 return;
 }
 if(e.data?.type!=='VICEFIT_CACHE_STATUS'||!e.ports?.[0])return;
 const port=e.ports[0];
 e.waitUntil((async()=>{
  let ready=false;
  try{if((await caches.keys()).includes(CACHE)){
   const c=await caches.open(CACHE);
   ready=(await Promise.all(CORE.map(async path=>matchingCore(await c.match(new URL(path,ROOT)),path==='./index.html'?HTML_SHA256:ASSET_SHA256[path])))).every(Boolean);
  }}catch{}
  port.postMessage({type:'VICEFIT_CACHE_STATUS',ready});
 })());
});

