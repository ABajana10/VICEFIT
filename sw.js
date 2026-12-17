// Each offline HTML response must match the exact deployed release bytes.
// Unverified third-party scripts are never persisted by this service worker.
const CORE=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const ROOT=new URL('./',self.location.href),INDEX=new URL('./index.html',ROOT),RELEASE='<title>VICEFIT v13.72</title>',HTML_SHA256='5d96cb62eff9a056107e594ea0a2ba1ac44aae20719ad1d36e1644d6f3eed812';
const RELEASE_SHA256='72df4b0a8801f9137dd7f02abc82cf444f90b80afcb5b329f1b63dd1a8e53cfe';
const CACHE='vicefit-v1372-'+RELEASE_SHA256;
function unavailable(){return new Response('VICEFIT offline files are unavailable or an update is incomplete. Reopen when online.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
async function matchingHTML(r){if(!r?.ok||r.type==='opaque'||r.redirected)return false;try{let bytes=await r.clone().arrayBuffer();if(bytes.byteLength>2000000)return false;let digest=await crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')===HTML_SHA256}catch{return false}}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const existed=(await caches.keys()).includes(CACHE);
 const entries=await Promise.all(CORE.map(async path=>{const url=new URL(path,ROOT),r=await fetch(url,{cache:'reload',redirect:'error'});if(!r.ok||r.type==='opaque'||r.redirected)throw Error('Core asset unavailable: '+path);if(path==='./index.html'&&!await matchingHTML(r))throw Error('Release integrity mismatch');return [url,r]}));
 // A failed new build may remove its incomplete cache, never an existing
 // cache for this exact build (for example after worker unregister/reinstall).
 try{const c=await caches.open(CACHE);for(const [url,r] of entries)await c.put(url,r)}catch(err){if(!existed)await caches.delete(CACHE).catch(()=>{});throw err}
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{try{let keys=await caches.keys();await Promise.allSettled(keys.filter(k=>(/^vicefit-v\d+(?:-[a-f0-9]{64})?$/.test(k)&&k!==CACHE)||/^vicefit-scanner-v\d+$/.test(k)).map(k=>caches.delete(k)))}finally{await self.clients.claim()}})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin)return;
 const navigation=[ROOT.pathname,INDEX.pathname].includes(u.pathname)&&e.request.mode==='navigate',core=CORE.map(f=>new URL(f,ROOT)).find(f=>f.pathname===u.pathname);
 if(!navigation&&!core)return;
 const isHTML=navigation||u.pathname===INDEX.pathname,key=isHTML?INDEX:core;
 e.respondWith((async()=>{
  try{const c=await caches.open(CACHE),hit=await c.match(key,{ignoreSearch:true});if(hit&&hit.ok&&hit.type!=='opaque'&&!hit.redirected&&(!isHTML||await matchingHTML(hit)))return hit;if(hit)await c.delete(key,{ignoreSearch:true})}catch{}
  try{const r=await fetch(e.request,{cache:'reload',redirect:'error'});if(!r.ok||r.type==='opaque'||r.redirected||isHTML&&!await matchingHTML(r))return isHTML?unavailable():Response.error();
   // Repair a missing or corrupt core cache from verified same-release HTML
   // or a successful same-origin asset response. Storage denial still permits online use.
   try{const c=await caches.open(CACHE);await c.put(key,r.clone())}catch{}
   return r
  }catch{return isHTML?unavailable():Response.error()}
 })());
});
