import { chromium, webkit } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(import.meta.dirname,'..');
const server=createServer(async(req,res)=>{try{const p=new URL(req.url,'http://localhost').pathname;const file=resolve(root,'.'+(p==='/'?'/index.html':p));if(!file.startsWith(root+'/')){res.writeHead(403).end();return}let data=await readFile(file);res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'application/javascript','.webmanifest':'application/manifest+json','.png':'image/png'})[extname(file)]||'application/octet-stream');res.end(data)}catch{res.writeHead(404).end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
const settle=async p=>{await p.waitForFunction(()=>dbReady9&&!pending9&&!guarded127()&&!exclusive129);assert.equal(await p.evaluate(()=>storageError9),'')};
try{for(const engine of [chromium,webkit]){const browser=await engine.launch({headless:true});try{
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'allow',bypassCSP:engine===webkit});
// WebKit Playwright injects evaluation code; bypass CSP in this test context only.
const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);await settle(p);
if(await p.locator('#tourSkip122').isVisible()){await p.locator('#tourSkip122').click();await p.locator('#tourOverlay122').waitFor({state:'detached'})}await settle(p);
const navigate=async name=>{if(['log','history','coach','settings'].includes(name)){await p.locator('.nav [data-page="more"]').click();await p.locator('[data-more12="'+name+'"]').click()}else await p.locator('.nav [data-page="'+name+'"]').click();assert.equal(await p.evaluate(()=>page),name)};
await navigate('log');await p.locator('#minutes').fill('25');await p.locator('#workform button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>state.workouts.length),1);
await p.locator('.nav [data-page="body"]').click();await p.locator('#foodName').fill('Browser test food');await p.locator('#f-calories').fill('250');await p.locator('#f-protein').fill('20');await p.locator('#foodForm button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>foodTotals(state.days[day()]).calories),250);
await p.locator('#body [data-water123="8"]:visible').click();await settle(p);assert.equal(await p.evaluate(()=>state.days[day()].water),8);
await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.workouts.length),1);assert.equal(await p.evaluate(()=>state.days[day()].water),8);
for(const name of ['planner','history','settings','coach','character','home'])await navigate(name);
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile layout overflow');
const p2=await context.newPage();p2.on('pageerror',e=>errors.push(e.message));p2.on('dialog',d=>d.accept());await p2.goto(url);await settle(p2);assert.equal(await p.evaluate(()=>storageMode9),'idb');
assert.ok(await p.evaluate(()=>mutation124(()=>{state.name='First writer'},null,'test saved')));
assert.equal(await p2.evaluate(()=>mutation124(()=>{state.name='Stale writer'},null,'test saved')),false);
await p2.reload();await settle(p2);assert.equal(await p2.evaluate(()=>state.name),'First writer');await p2.close();
if(engine===chromium){await p.evaluate(async()=>{await navigator.serviceWorker.ready});await p.waitForFunction(()=>!!navigator.serviceWorker.controller);await context.setOffline(true);await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.name),'First writer');await context.setOffline(false)}
assert.deepEqual(errors,[]);await context.close();console.log('PASS '+engine.name()+' UI, IndexedDB concurrency, persistence and mobile viewport');
}finally{await browser.close()}}}finally{server.close()}
