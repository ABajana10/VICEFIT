import { chromium, webkit } from 'playwright';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
import { installTestClock, testNoon } from './test-clock.mjs';
// Use the same advancing clock across pages and reloads, without overriding browser timers.
const clockOffset=testNoon()-Date.now();
async function testContext(browser,options){
 const context=await browser.newContext(options);
 await context.addInitScript({content:'('+installTestClock.toString()+')(Date.now()+('+clockOffset+'));'});
 return context;
}
const root=resolve(import.meta.dirname,'..');
let workerOverride236=null; // disposable worker-only release fixture
const server=createServer(async(req,res)=>{try{const p=new URL(req.url,'http://localhost').pathname;const file=resolve(root,'.'+(p==='/'?'/index.html':p));if(!file.startsWith(root+'/')){res.writeHead(403).end();return}let data=p==='/sw.js'&&workerOverride236!==null?Buffer.from(workerOverride236):await readFile(file);res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'application/javascript','.webmanifest':'application/manifest+json','.png':'image/png'})[extname(file)]||'application/octet-stream');res.end(data)}catch{res.writeHead(404).end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/';
const poll=async (predicate,label)=>{const deadline=Date.now()+15000;while(Date.now()<deadline){if(await predicate())return;await new Promise(r=>setTimeout(r,50))}throw Error('Timed out: '+label)};
const settle=async p=>{await poll(()=>p.evaluate(()=>dbReady9&&!pending9&&!guarded127()&&!exclusive129),'database idle');assert.equal(await p.evaluate(()=>storageError9),'')};
try{for(const engine of [chromium,webkit]){const browser=await engine.launch({headless:true});try{
const context=await testContext(browser,{viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:'allow',bypassCSP:true});
// Functional tests use a test-only CSP bypass; production CSP is unchanged.
if(engine===chromium){const strict=await testContext(browser,{viewport:{width:390,height:844},serviceWorkers:'block',bypassCSP:false});try{const q=await strict.newPage();await q.goto(url);await q.locator('#globalStorage9').waitFor({state:'visible'});await poll(async()=>/Saved locally|Local storage fallback/.test(await q.locator('#globalStorage9').textContent()),'production CSP boots application');assert.equal(await q.evaluate(()=>document.querySelector('meta[http-equiv="Content-Security-Policy"]').content.includes("script-src-attr 'none'")),true)}finally{await strict.close()}}
// Restart at every step. Never persist a partially filled profile.
{
 const trial=await testContext(browser,{viewport:{width:320,height:568},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 try{
  const page=await trial.newPage();await page.goto(url);await settle(page);
  const next=page.locator('#tourNext122'),back=page.locator('#tourBack122'),name=page.locator('#tourName122'),unit=page.locator('#tourUnits122');
  const profile=()=>page.evaluate(()=>[state.name,state.units.weight]);
  const initial=await profile();
  const step=async i=>{
   await next.waitFor({state:'visible',timeout:5000});
   assert.match(await page.locator('#tourOverlay122 .eyebrow').textContent(),new RegExp((i+1)+' / 6'));
   assert.ok(await page.evaluate(()=>document.querySelector('main').inert&&document.querySelector('.nav').inert&&document.querySelector('#tourOverlay122').contains(document.activeElement)));
  };
  for(let stop=0;stop<6;stop++){
   for(let i=0;i<=stop;i++){
    await step(i);
    if(i===1){await name.fill('Interrupted');await unit.selectOption('kg')}
    if(i<stop)await next.click()
   }
   await page.reload();await settle(page);await step(0);assert.deepEqual(await profile(),initial)
  }
  await next.click();await name.fill('Walkthrough QA');await unit.selectOption('kg');await back.click();await step(0);await next.click();
  assert.equal(await name.inputValue(),'Walkthrough QA');assert.equal(await unit.inputValue(),'kg');
  for(let i=1;i<6;i++){await step(i);await next.click()}
  await page.locator('#tourOverlay122').waitFor({state:'detached',timeout:5000});await settle(page);
  assert.deepEqual(await profile(),['Walkthrough QA','kg']);
  await page.reload();await settle(page);assert.deepEqual(await profile(),['Walkthrough QA','kg']);
  assert.equal(await page.locator('#tourOverlay122').count(),0);
  assert.ok(await page.evaluate(()=>!document.querySelector('main').inert&&!document.querySelector('.nav').inert));
  console.log('PASS',engine.name(),'six walkthrough interruptions, Back, finish, saved profile, reload and focus')
 }finally{await trial.close()}
}
const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);await settle(p);
if(await p.locator('#tourSkip122').isVisible()){assert.equal(await p.evaluate(()=>document.querySelector('main').inert&&document.querySelector('.nav').inert),true);await p.locator('#tourSkip122').focus();await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'tourNext122');await p.locator('#tourSkip122').click();await p.locator('#tourOverlay122').waitFor({state:'detached'})}await settle(p);
const navigate=async name=>{if(['log','history','coach','settings'].includes(name)){await p.locator('.nav [data-page="more"]').click();await p.locator('[data-more12="'+name+'"]').click()}else await p.locator('.nav [data-page="'+name+'"]').click();assert.equal(await p.evaluate(()=>page),name)};
// Guard all live Settings stages against dropped panels and duplicate controls during refactoring.
const assertUniqueControls=async (section,ids)=>{for(const id of ids)assert.equal(await p.locator('#'+section+' #'+id).count(),1,section+' must contain exactly one '+id)};
// AI routine guide uses the actual importer and does not transmit or mutate stored data.
await navigate('planner');
await assertUniqueControls('planner',['copyAIRoutine191','aiRoutinePrompt191','aiRoutineDetails191','importRoutine8']);
const prompt191=await p.locator('#aiRoutinePrompt191').inputValue(),example191=await p.evaluate(()=>aiRoutineExample191());
assert.ok(prompt191.includes(JSON.stringify(example191,null,2)));assert.ok(prompt191.includes('programMode: true'));
assert.equal(await p.locator('#aiRoutinePrompt191').getAttribute('readonly'),'');
const original191=await p.evaluate(()=>JSON.stringify(state));
await p.evaluate(()=>{window.clipboardOriginal191=Object.getOwnPropertyDescriptor(navigator,'clipboard');Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>{window.copied191=v}}})});
await p.locator('#copyAIRoutine191').click();await poll(()=>p.evaluate(()=>window.copied191===aiRoutinePrompt191()),'copy AI program prompt');
assert.match(await p.locator('#aiRoutineStatus191').textContent(),/Copied/);
await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('Clipboard unavailable')}}}));
await p.locator('#copyAIRoutine191').click();await poll(()=>p.evaluate(()=>$('aiRoutineDetails191').open&&$('aiRoutineStatus191').textContent.includes('manually')),'manual copy fallback');
assert.equal(await p.locator('#aiRoutinePrompt191').evaluate(el=>el.selectionStart===0&&el.selectionEnd===el.value.length),true);
// Version 2 is staged, but its exact copyable guide uses the same real controls and importer model.
assert.match(await p.locator('#aiRoutineFormat207').textContent(),/version 1/);
let chatGPTRequests207=0;const observe207=req=>{if(/(^|\.)chatgpt\.com$/.test(new URL(req.url()).hostname))chatGPTRequests207++};
p.on('request',observe207);
await p.locator('#aiVersion210').selectOption('2');await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async v=>{window.copied207=v}}})});
assert.match(await p.locator('#aiRoutineFormat207').textContent(),/Review and activate version 2/);
assert.equal(await p.locator('#aiRoutinePrompt191').getAttribute('data-routine-version207'),'2');
const stagedGuide207=await p.evaluate(()=>{
 const prompt=$('aiRoutinePrompt191').value,guide=aiRoutineGuide207(2),raw=prompt.split('EXAMPLE (structure and values only; not a recommended workout or target for me. Replace all sample values and dates with my reviewed program):\n\n')[1].split('\n\nEXACT VERSION 2 FILE CONTRACT:')[0];
 const before=JSON.stringify(state),review=trackingRoutinePreview206(state,raw,{today:day(),id:'guide-browser207'},exerciseLibrary()),practice=trackingRoutineDay206(state,review,2,'kg',exerciseLibrary()),next=JSON.parse(trackingRoutineActivate206(state,review,{today:day(),confirmed:true},exerciseLibrary()).next);
 return {promptMatches:prompt===guide.prompt,version:review.sourceVersion,practice:practice.exercises[0].rows.map(x=>[x.load,x.reps,x.seconds]),registered:next.v9.trackingModes['ammo-can lifts (timed-reps)'],unchanged:JSON.stringify(state)===before};
});
assert.deepEqual(stagedGuide207,{promptMatches:true,version:2,practice:[[13.608,12,15],[13.608,null,120]],registered:'timed-reps',unchanged:true});
await p.locator('#copyAIRoutine191').click();await poll(()=>p.evaluate(()=>window.copied207===$('aiRoutinePrompt191').value&&$('aiRoutineStatus191').textContent.includes('Copied')),'copy exact version 2 guide');
await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined}));
await p.locator('#copyAIRoutine191').click();await poll(()=>p.evaluate(()=>$('aiRoutineDetails191').open&&$('aiRoutineStatus191').textContent.includes('manually')),'version 2 clipboard absent fallback');
assert.equal(await p.locator('#aiRoutinePrompt191').evaluate(el=>el.selectionStart===0&&el.selectionEnd===el.value.length),true);
for(const width of [320,390,430]){await p.setViewportSize({width,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'expanded version 2 guide mobile layout '+width)}
// A pending copy from an earlier format may not announce success/failure or select the replacement guide.
for(const result of ['resolve','reject']){
 await p.evaluate(()=>{bindAIProgram191(2);window.pendingCopy207=null;Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>new Promise((resolve,reject)=>{window.pendingCopy207={resolve,reject}})}})});
 await p.locator('#copyAIRoutine191').click();await poll(()=>p.evaluate(()=>!!window.pendingCopy207),'pending guide copy');
 await p.evaluate(result=>{bindAIProgram191(1);$('aiRoutineDetails191').open=false;window.pendingCopy207[result](result==='reject'?Error('Clipboard lost'):undefined)},result);
 await p.evaluate(()=>Promise.resolve());assert.equal(await p.locator('#aiRoutineStatus191').textContent(),'');assert.equal(await p.locator('#aiRoutineDetails191').evaluate(e=>e.open),false);
}
assert.equal(await p.locator('#aiRoutinePrompt191').inputValue(),prompt191);assert.match(await p.locator('#aiRoutineFormat207').textContent(),/version 1/);
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191);assert.equal(chatGPTRequests207,0);p.off('request',observe207);
await p.evaluate(()=>{delete window.copied207;delete window.pendingCopy207});
await p.evaluate(()=>{if(window.clipboardOriginal191)Object.defineProperty(navigator,'clipboard',window.clipboardOriginal191);else delete navigator.clipboard;delete window.clipboardOriginal191;delete window.copied191});
for(const width of [320,390,430]){await p.setViewportSize({width,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'expanded AI guide mobile layout '+width)}
// Duplicate keys must fail in the actual file picker, even if the last value is valid.
const duplicate206=JSON.stringify(example191).replace('"version":1','"version":2,"version":1');
await p.locator('#importRoutine8').setInputFiles({name:'duplicate.json',mimeType:'application/json',buffer:Buffer.from(duplicate206)});
await poll(()=>p.evaluate(()=>$('toast').textContent.includes('Duplicate JSON property')&&$('importRoutine8').value===''),'duplicate property rejected');
assert.equal(await p.evaluate(()=>planMode),'overview');assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191);
const portable206=await p.evaluate(()=>{
 const input={format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan:{id:'browser-source206',name:'Mixed practice',start:day(),duration:2,programMode:true,cycle:['practice',''],templates:[{id:'practice',name:'Strength',exercises:[{name:'Ammo-can lifts (timed-reps)',sets:1,weight:30,reps:null,seconds:120}]}],trackingModes139:{'ammo-can lifts (timed-reps)':'timed-reps'},dayNotes:['Practice','Recovery']}};
 const before=JSON.stringify(state),preview=trackingRoutinePreview206(state,JSON.stringify(input),{today:day(),id:'browser-copy206'},exerciseLibrary()),d=trackingRoutineDay206(state,preview,0,'kg',exerciseLibrary()),next=JSON.parse(trackingRoutineActivate206(state,preview,{today:day(),confirmed:true},exerciseLibrary()).next);
 return {input,mode:d.exercises[0].mode,weight:d.exercises[0].rows[0].weight,reps:d.exercises[0].rows[0].reps,seconds:d.exercises[0].rows[0].seconds,registered:next.v9.trackingModes['ammo-can lifts (timed-reps)'],unchanged:JSON.stringify(state)===before};
});
assert.deepEqual([portable206.mode,portable206.weight,portable206.reps,portable206.seconds,portable206.registered,portable206.unchanged],['timed-reps',30,null,120,'timed-reps',true]);
await p.locator('#importRoutine8').setInputFiles({name:'routine-v2.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(portable206.input))});
// Stage 20A: the real picker now opens a non-activating draft/review screen.
await p.locator('#reviewTitle210').waitFor({state:'visible'});
assert.equal(await p.evaluate(()=>planMode),'review210');
assert.match(await p.locator('.tracking-review210 [role=note]').textContent(),/current plan stays active until you confirm/);
assert.equal(await p.locator('#createPlan,#activate121').count(),0);
assert.equal(await p.locator('#review210-0-weight').inputValue(),'30');
assert.equal(await p.locator('#review210-0-reps').inputValue(),'');
assert.equal(await p.locator('#review210-0-seconds').inputValue(),'120');
assert.equal(await p.locator('#review210-0-weight').getAttribute('inputmode'),'decimal');
assert.equal(await p.locator('#review210-0-seconds').getAttribute('inputmode'),'numeric');
assert.equal(await p.locator('#review210-0-reps').getAttribute('placeholder'),'No target');
assert.match(await p.locator('label[for="review210-0-reps"]').textContent(),/optional target/);
await p.locator('#reviewUnit210').selectOption('kg');assert.equal(await p.locator('#review210-0-weight').inputValue(),'13.608');
await p.locator('#review210-0-reps').fill('0');assert.equal(await p.locator('#review210-0-reps').evaluate(e=>e.validity.valid),false);
await p.locator('#review210-0-reps').fill('12');await p.locator('#review210-0-seconds').fill('15');
await p.locator('[data-review-target210="0"] button[type=submit]').click();assert.match(await p.locator('#reviewStatus210').textContent(),/Exercise targets applied/);
await p.locator('#reviewUnit210').selectOption('lb');assert.equal(await p.locator('#review210-0-weight').inputValue(),'30');assert.equal(await p.locator('#review210-0-reps').inputValue(),'12');assert.equal(await p.locator('#review210-0-seconds').inputValue(),'15');
await p.locator('#reviewNext210').click();assert.match(await p.locator('#reviewDayTitle210').textContent(),/Recovery/);assert.equal(await p.locator('[data-review-target210]').count(),0);
await p.locator('#reviewDayForm210 textarea').fill('Recovery & <img src=x onerror=alert(1)>');await p.locator('#reviewDayForm210 button[type=submit]').click();
assert.equal(await p.locator('#reviewDayForm210 textarea').inputValue(),'Recovery & <img src=x onerror=alert(1)>');assert.equal(await p.locator('.tracking-review210 img').count(),0);
await p.locator('#reviewPrev210').click();await p.locator('#reviewMode210').selectOption('timed');await p.locator('#reviewQuery210').fill('plank');
assert.equal(await p.locator('#reviewChoice210 option').first().textContent(),'Plank (timed) — Timed hold');await p.locator('#reviewChoice210').selectOption({label:'Plank (timed) — Timed hold'});await p.locator('#reviewAddExercise210').click();
assert.equal(await p.locator('[data-review-target210]').count(),2);assert.equal(await p.locator('#review210-1-weight,#review210-1-reps').count(),0);assert.ok(await p.locator('#review210-1-seconds').isVisible());
await p.locator('#reviewAdd210 details summary').click();await p.locator('#reviewAdd210 input[name=custom]').check();await p.locator('#reviewAdd210 input[name=customName]').fill('Long custom timed interval exercise (timed-reps)');await p.locator('#reviewAdd210 select[name=customMode]').selectOption('timed-reps');await p.locator('#reviewAddExercise210').click();assert.equal(await p.locator('[data-review-target210]').count(),3);
for(const width of [320,390,430]){await p.setViewportSize({width,height:844});await p.evaluate(()=>{document.documentElement.dataset.textSize='19';document.body.style.fontSize='19px'});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'review screen must reflow '+width);assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.tracking-review210 button')].every(b=>b.getBoundingClientRect().height>=44)),'review touch targets '+width)}
await p.evaluate(()=>applyAppearance9());await p.setViewportSize({width:390,height:844});
const [download210]=await Promise.all([p.waitForEvent('download'),p.locator('#reviewDownload210').click()]);
const [compatReview]=await Promise.all([p.waitForEvent('download'),p.locator('#reviewCompat270').click()]);
assert.equal(compatReview.suggestedFilename(),'VICEFIT-routine-13.93.json');
assert.equal(download210.suggestedFilename(),'VICEFIT-routine-v2.json');const exported210=JSON.parse(await readFile(await download210.path(),'utf8'));
assert.equal(exported210.version,2);assert.deepEqual(exported210.units,{weight:'lb',duration:'sec'});
assert.deepEqual(exported210.plan.templates.find(t=>t.id==='practice').exercises.map(e=>[e.name,e.reps,e.seconds??null]),[['Ammo-can lifts (timed-reps)',12,15],['Plank (timed)',30,null],['Long custom timed interval exercise (timed-reps)',null,15]]);
assert.equal(exported210.plan.dayNotes[1],'Recovery & <img src=x onerror=alert(1)>');
assert.ok(await p.evaluate(input=>trackingRoutineValidate206(state,input,exerciseLibrary()).version===2,exported210));
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'v2 editing/export does not change active state');
// Stage 20C: the live planner opens the same mode-aware renderer in an isolated practice diary.
await p.locator('#reviewPractice212').click();await p.locator('#sessionTitle212').waitFor({state:'visible'});
assert.match(await p.locator('.tracking-session212 [role=note]').first().textContent(),/Practice only/);
assert.equal(await p.locator('#session212-0-0-weight').inputValue(),'');assert.equal(await p.locator('#session212-0-0-reps').inputValue(),'');assert.equal(await p.locator('#session212-0-0-seconds').inputValue(),'');
assert.equal(await p.locator('#session212-0-0-reps').getAttribute('min'),'0');
await p.locator('#sessionRestSeconds212').fill('7');await p.locator('#sessionRestStart212').click();assert.notEqual(await p.locator('#sessionRestTime212').textContent(),'Not running');await p.locator('#sessionRestStop212').click();assert.equal(await p.locator('#sessionRestTime212').textContent(),'Not running');
const custom212=p.locator('[data-session-set212="2,0"]');await custom212.locator('details summary').click();await custom212.locator('input[name="target-seconds"]').fill('25');await custom212.locator('[data-session-target212]').click();assert.equal(await p.locator('#session212-2-0-seconds').inputValue(),'');assert.ok(await p.evaluate(()=>trackingSessionUI212.controller.snapshot().session.model.exercises[2].targets[0].seconds===25));

assert.equal(await p.locator('#session212-1-0-seconds').isVisible(),true);assert.equal(await p.locator('#session212-1-0-reps,#session212-1-0-weight').count(),0);
const set212=p.locator('[data-session-set212="0,0"]');
await set212.locator('input[name=done]').check();await set212.locator('button[type=submit]').click();assert.match(await p.locator('#sessionStatus212').textContent(),/Complete all actual measurements/);
await set212.locator('input[name=done]').uncheck();await set212.locator('input[name=weight]').fill('30');await set212.locator('input[name=reps]').fill('0');
await p.locator('#sessionSaveDraft212').click();assert.match(await p.locator('#sessionStatus212').textContent(),/Apply the edited set/);
await set212.locator('button[type=submit]').click();await p.locator('[data-session-timer212="0,0"]').click();await p.locator('#sessionStopInterval212').waitFor({state:'visible'});await p.waitForTimeout(1150);await p.locator('#sessionStopInterval212').click();await p.locator('#sessionApplyInterval212').click();
assert.ok(Number(await p.locator('#session212-0-0-seconds').inputValue())>=1);assert.equal(await set212.locator('input[name=done]').isChecked(),false);assert.equal(await p.locator('#session212-0-0-reps').inputValue(),'0');
await p.locator('#session212-0-0-seconds').fill('15');await set212.locator('select[name=rpe]').selectOption('8');await set212.locator('input[name=done]').check();await set212.locator('button[type=submit]').click();assert.match(await p.locator('#sessionCoverage212').textContent(),/1 \/ /);
await p.locator('#sessionUnit212').selectOption('kg');assert.equal(await p.locator('#session212-0-0-weight').inputValue(),'13.608');await p.locator('#sessionUnit212').selectOption('lb');assert.equal(await p.locator('#session212-0-0-weight').inputValue(),'30');
await p.locator('#sessionMeta212 input[name=minutes]').fill('20');await p.locator('#sessionMeta212 textarea').fill('Practice only & <img src=x onerror=alert(1)>');await p.locator('#sessionMeta212 button[type=submit]').click();
assert.equal(await p.locator('.tracking-session212 img').count(),0);
await p.locator('#sessionSaveDraft212').click();await poll(async()=>/Practice draft saved/.test(await p.locator('#sessionStatus212').textContent()),'practice draft acknowledged');
await p.locator('#sessionReopen212').click();await poll(async()=>/Saved practice reopened/.test(await p.locator('#sessionStatus212').textContent()),'practice reopen acknowledged');
// First use in the actual picker, including a replacement before checkpointing.
for(const [name,slot] of [['Push-ups (timed-reps)',''],['Burpees (timed-reps)','3'],['Easy Run (timed)','3']]){
 await p.locator('#sessionMode212').selectOption(name.endsWith('(timed)')?'timed':'timed-reps');
 await p.locator('#sessionSearch212').fill(name);
 assert.ok((await p.locator('#sessionChoice212 option').first().textContent()).includes(name));
 await p.locator('#sessionSubstitute212').selectOption(slot);
 await p.locator('#sessionAddExercise212').click();
 assert.equal(await p.evaluate(()=>trackingSessionUI212.controller.snapshot().session.model.exercises[3]?.name),name);
 assert.equal(await p.locator('#session212-3-0-seconds').count(),1);
}
assert.equal(await p.locator('#sessionMeta212 [name=runDistance263]').count(),1);
assert.equal(await p.locator('#sessionMeta212 [name=runTime263]').count(),1);
const duration108=p.locator('#session212-3-0-seconds');
await duration108.fill('1470');
assert.ok(await duration108.evaluate(el=>el.checkValidity()));
await p.locator('[data-session-set212="3,0"] button[type=submit]').click();
assert.equal(await p.evaluate(()=>trackingSessionUI212.controller.snapshot().session.model.exercises[3].rows[0].reps),1470);
await p.locator('#sessionReopen212').click();
await poll(async()=>await p.locator('#session212-3-0-seconds').count()===0,'discard unsaved timed exercises');
assert.equal(await p.evaluate(()=>trackingSessionUI212.controller.snapshot().session.model.exercises.length),3);
assert.equal(await p.locator('#session212-0-0-seconds').inputValue(),'15');assert.equal(await p.locator('#session212-0-0-reps').inputValue(),'0');assert.equal(await set212.locator('input[name=done]').isChecked(),true);
await p.locator('#sessionSaveWorkout212').click();await poll(async()=>/Partial practice workout saved/.test(await p.locator('#sessionStatus212').textContent()),'practice partial commit');
assert.deepEqual(await p.evaluate(()=>{const x=trackingSessionUI212.controller.snapshot().state.workouts[0];return [x.status124,x.minutes,x.exercises[0].weight,x.exercises[0].reps,x.exercises[0].seconds,x.xp]}),['partial',20,30,0,15,20]);
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'practice cannot change actual diary');
// Stage 20D1: actual session results dashboard uses committed measurements only.
await p.locator('#sessionResults213').click();await p.locator('#resultsTitle213').waitFor({state:'visible'});
assert.match(await p.locator('#resultsTitle213').textContent(),/Practice results/);
assert.equal(await p.locator('[data-history-workout213]').count(),1);
assert.match(await p.locator('[data-history-workout213]').textContent(),/30 lb · 0 reps · 15 sec/);
assert.match(await p.locator('[data-history-workout213]').textContent(),/partial/);
assert.equal(await p.locator(' .tracking-results213 img').count(),0);
await p.locator('[data-results-tab213="analytics"]').click();
await p.locator('#resultsExercise213').selectOption({label:'Ammo-can lifts (timed-reps) — Timed repetitions'});
await p.locator('#resultsMetric213').selectOption('timedReps');
assert.equal(await p.locator('[data-results-date213] strong').textContent(),'0');
await p.locator('#resultsMetric213').selectOption('timedSeconds');assert.equal(await p.locator('[data-results-date213] strong').textContent(),'15');
await p.locator('[data-results-tab213="records"]').click();assert.match(await p.locator('.tracking-results213').textContent(),/No qualifying records/);await p.locator('#resultsPRExercise213').selectOption({label:'Ammo-can lifts (timed-reps) — Timed repetitions'});
await p.locator('[data-results-tab213="rewards"]').click();assert.equal(await p.locator('[data-reward-total213="Total XP"]').textContent(),'20');
await p.locator('[data-results-tab213="military"]').click();assert.match(await p.locator('[data-cft-attempt213]').textContent(),/No official points or test count/);assert.equal(await p.locator('[data-cft-best213]').textContent(),'None');
await p.locator('#resultsUnit213').selectOption('kg');await p.locator('[data-results-tab213="history"]').click();
assert.match(await p.locator('[data-history-workout213]').textContent(),/13.608 kg · 0 reps · 15 sec/);
for(const width of [320,390,430]){await p.setViewportSize({width,height:844});for(const tab of ['history','diary','analytics','records','rewards','military','export']){await p.locator('[data-results-tab213="'+tab+'"]').click();assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'results mobile layout '+width+' '+tab)}}
await p.setViewportSize({width:390,height:844});await p.locator('[data-results-tab213="export"]').click();const [csv213]=await Promise.all([p.waitForEvent('download'),p.locator('#resultsCSV213').click()]);
assert.equal(csv213.suggestedFilename(),'VICEFIT-practice-workouts.csv');const csvText213=await readFile(await csv213.path(),'utf8');assert.match(csvText213,/"weight_lb","reps","type","RPE","tracking_mode","assistance_lb","seconds"/);assert.match(csvText213,/,"30","0","normal","8","timed-reps","","15",/);
await p.locator('#allCSV266').check();
const [all266]=await Promise.all([p.waitForEvent('download'),p.locator('#resultsCSV213').click()]);
assert.equal(await readFile(await all266.path(),'utf8'),csvText213);
await p.locator('[data-results-tab213="diary"]').click();
assert.match(await p.locator('.tracking-results213').innerText(),/Body & recovery log/);
// Save a verified sample backup while the original workout is still present.
await p.locator('[data-results-tab213="recovery"]').click();
await p.locator('#compat273').check();
const [legacy273]=await Promise.all([p.waitForEvent('download'),p.locator('#recoveryPlain215').click()]);
assert.equal(legacy273.suggestedFilename(),'VICEFIT-practice-backup-13.110.json');
assert.equal(JSON.parse(await readFile(await legacy273.path(),'utf8')).format,'VICEFIT-backup');
assert.equal(await p.locator('#compat273').isChecked(),false);
console.log('PASS',engine.name(),'compatibility backup and reset to standard export');
const [backup215]=await Promise.all([p.waitForEvent('download'),p.locator('#recoveryPlain215').click()]);
assert.equal(backup215.suggestedFilename(),'VICEFIT-practice-backup-v2.json');const backupBytes215=await readFile(await backup215.path());assert.equal(JSON.parse(backupBytes215.toString()).format,'VICEFIT-backup');
await p.locator('#recoveryPassword215').fill('sample-browser-pass-215');const [encrypted215]=await Promise.all([p.waitForEvent('download'),p.locator('#recoveryEncrypted215').click()]);
assert.equal(encrypted215.suggestedFilename(),'VICEFIT-practice-encrypted-v2.json');const encryptedBytes215=await readFile(await encrypted215.path());assert.equal(JSON.parse(encryptedBytes215.toString()).format,'VICEFIT-encrypted-v2');
await p.locator('[data-results-tab213="history"]').click();await p.locator('[data-results-delete213]').click();await poll(async()=>/Practice record deleted/.test(await p.locator('#resultsStatus213').textContent()),'practice deletion acknowledged');
assert.equal(await p.locator('[data-history-workout213]').count(),0);
assert.match(await p.locator('.tracking-results213').textContent(),/No saved workouts/);
assert.equal(await p.locator('#resultsUnit213').inputValue(),'kg');
await p.locator('[data-results-tab213="analytics"]').click();assert.equal(await p.locator('#resultsExercise213').inputValue(),'');assert.equal(await p.locator('#resultsExercise213 option').count(),1);
await p.locator('[data-results-tab213="records"]').click();assert.equal(await p.locator('#resultsPRExercise213').inputValue(),'');assert.match(await p.locator('.tracking-results213').textContent(),/No qualifying records/);
await p.locator('[data-results-tab213="rewards"]').click();assert.equal(await p.locator('[data-reward-total213="Total XP"]').textContent(),'0');
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'sample history, records, export and delete never change real primary data');
// Stage 20D2a: manual full CFT practice, official attestation and exact ledger deletion.
await p.locator('[data-results-tab213="military"]').click();await p.locator('#militaryAdd214').click();
const form214=p.locator('#militaryForm214'),field214=name=>form214.locator('[name="'+name+'"]');
assert.equal(await field214('kind').inputValue(),'full-practice');assert.equal(await p.locator('#militaryOfficial214').isVisible(),false);
await p.locator('#militaryReview214').click();assert.match(await p.locator('#militaryAssessment214').textContent(),/Enter/);
await field214('age').fill('21');await field214('sex').selectOption('male');await field214('mtc').fill('158');await field214('ammo').fill('115');await field214('manuf').fill('124');
await p.locator('#militaryReview214').click();assert.match(await p.locator('#militaryAssessment214').textContent(),/Confirm actual completion/);
await field214('confirmFull').check();await p.locator('#militaryReview214').click();assert.match(await p.locator('#militaryAssessment214').textContent(),/Training calculation \/ estimate.*300 total/);
for(const width of [320,390,430]){await p.setViewportSize({width,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'manual CFT form width '+width)}
await p.setViewportSize({width:390,height:844});
await form214.locator('button[type=submit]').click();await poll(()=>p.evaluate(()=>$('resultsStatus213')?.textContent.includes('Sample CFT saved')),'full practice saved');
assert.equal(await p.locator('[data-military-record214]').count(),1);assert.match(await p.locator('[data-military-record214]').textContent(),/full-practice/);
assert.match(await p.locator('.tracking-results213').textContent(),/0 confirmed full CFT\(s\) · 0 user-attested official/);
await p.locator('[data-military-edit214]').click();assert.equal(await field214('ammo').inputValue(),'115');assert.equal(await field214('confirmFull').isChecked(),false);
await field214('kind').selectOption('official-points');assert.equal(await p.locator('#militaryOfficial214').isVisible(),true);
await field214('officialSource').selectOption('navmc-11622');for(const key of ['mtcPoints','ammoPoints','manufPoints'])await field214(key).fill('100');
await field214('confirmFull').check();await p.locator('#militaryReview214').click();assert.match(await p.locator('#militaryAssessment214').textContent(),/Confirm official points/);
await field214('confirmOfficial').check();await p.locator('#militaryReview214').click();assert.match(await p.locator('#militaryAssessment214').textContent(),/User-attested official points \(not independently verified\).*300 total/);
await form214.locator('button[type=submit]').click();await poll(()=>p.evaluate(()=>$('resultsStatus213')?.textContent.includes('Sample CFT saved')),'official sample edit saved');
assert.equal(await p.locator('[data-military-record214]').count(),1);assert.match(await p.locator('[data-military-record214]').textContent(),/user-attested; not independently verified/);
assert.match(await p.locator('.tracking-results213').textContent(),/1 confirmed full CFT\(s\) · 1 user-attested official/);
await p.locator('[data-results-tab213="rewards"]').click();assert.equal(await p.locator('[data-reward-total213="Total XP"]').textContent(),'0');
await p.locator('[data-results-tab213="military"]').click();await p.locator('[data-military-delete214]').click();await poll(()=>p.evaluate(()=>$('resultsStatus213')?.textContent.includes('Sample CFT deleted')),'manual test deleted');
assert.equal(await p.locator('[data-military-record214]').count(),0);assert.match(await p.locator('.tracking-results213').textContent(),/0 confirmed full CFT\(s\) · 0 user-attested official/);
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'manual sample ledger is isolated from real diary');
// Stage 20D2b: actual file picker, wrong password, immutable review, backup
// acknowledgement, restore, undo/redo and reflow without changing primary data.
await p.locator('[data-results-tab213="recovery"]').click();
const chooseBackup215=async bytes=>p.locator('#recoveryFile215').setInputFiles({name:'practice-backup.json',mimeType:'application/json',buffer:bytes});
await chooseBackup215(Buffer.from('{"format":"invalid"}'));await p.locator('#recoveryReview215').click();
await poll(()=>p.evaluate(()=>$('recoveryStatus215')?.textContent.includes('Unsupported backup format')),'wrong format rejected');
await chooseBackup215(encryptedBytes215);await p.locator('#recoveryPassword215').fill('wrong-password');await p.locator('#recoveryReview215').click();
await poll(()=>p.evaluate(()=>$('recoveryStatus215')?.textContent.includes('incorrect')),'wrong backup password rejected');
await p.locator('#recoveryPassword215').fill('sample-browser-pass-215');await p.locator('#recoveryReview215').click();
await p.locator('#recoveryPrior215').waitFor({state:'visible'});assert.equal(await p.locator('#recoveryConfirm215').isDisabled(),true);assert.equal(await p.locator('#recoveryKeep215').isDisabled(),true);
assert.equal(await p.evaluate(()=>trackingSessionUI212.controller.snapshot().state.workouts.length),0);
for(const width of [320,390,430]){await p.setViewportSize({width,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'recovery review reflow '+width)}
await p.setViewportSize({width:390,height:844});await p.locator('#recoveryCancel215').click();assert.match(await p.locator('#resultsStatus213').textContent(),/Recovery cancelled/);
await chooseBackup215(backupBytes215);await p.locator('#recoveryReview215').click();await p.locator('#recoveryPrior215').waitFor({state:'visible'});
const confirmRecovery215=async()=>{
 const [prior]=await Promise.all([p.waitForEvent('download'),p.locator('#recoveryPrior215').click()]);assert.equal(prior.suggestedFilename(),'VICEFIT-practice-before-recovery-v2.json');
 await p.locator('#recoveryKeep215').check();await p.locator('#recoveryConfirm215').click();
 await poll(()=>p.evaluate(()=>$('resultsStatus213')?.textContent.includes('Sample recovery applied')),'recovery acknowledged');
};
await confirmRecovery215();
await p.locator('[data-results-tab213="history"]').click();assert.equal(await p.locator('[data-history-workout213]').count(),1);assert.match(await p.locator('[data-history-workout213]').textContent(),/13.608 kg · 0 reps · 15 sec/);
await p.locator('[data-results-tab213="rewards"]').click();assert.equal(await p.locator('[data-reward-total213="Total XP"]').textContent(),'20');
await p.locator('[data-results-tab213="recovery"]').click();await p.locator('#recoveryUndo215').click();await p.locator('#recoveryPrior215').waitFor({state:'visible'});await confirmRecovery215();
await p.locator('[data-results-tab213="history"]').click();assert.equal(await p.locator('[data-history-workout213]').count(),0);
await p.locator('[data-results-tab213="recovery"]').click();await p.locator('#recoveryUndo215').click();await p.locator('#recoveryPrior215').waitFor({state:'visible'});await confirmRecovery215();
await p.locator('[data-results-tab213="history"]').click();assert.equal(await p.locator('[data-history-workout213]').count(),1);
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'sample recovery cannot alter primary state');


await p.locator('#resultsBack213').click();await p.locator('#sessionTitle212').waitFor({state:'visible'});

for(const width of [320,390,430]){await p.setViewportSize({width,height:844});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'practice session mobile layout '+width);assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.tracking-session212 button')].filter(b=>b.getBoundingClientRect().height>0).every(b=>b.getBoundingClientRect().height>=44)),'practice touch targets '+width)}
await p.setViewportSize({width:390,height:844});await p.locator('#sessionBack212').click();await p.locator('#reviewTitle210').waitFor({state:'visible'});
assert.equal(await p.evaluate(()=>trackingSessionUI212),null);assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191);

await p.locator('#reviewClose210').click();await p.locator('#newTracking210').waitFor({state:'visible'});
await p.locator('#newTracking210').click();await p.locator('#reviewTitle210').waitFor({state:'visible'});
await p.locator('#reviewMeta210 input[name=name]').fill('Manual repeating draft');
await p.locator('#reviewMeta210 input[name=duration]').fill('180');await p.locator('#reviewMeta210 button.secondary').click();
await p.locator('#reviewDay210').selectOption('179');assert.equal(await p.locator('#reviewDay210 option').count(),180);
await p.locator('#review210-0-seconds').fill('20');await p.locator('[data-review-target210="0"] button[type=submit]').click();assert.equal(await p.locator('#review210-0-seconds').inputValue(),'20');
await p.locator('#reviewPrev210').click();assert.equal(await p.locator('#review210-0-seconds').inputValue(),'15');
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'manual draft remains separate');
await p.locator('#reviewReturn210').click();await p.locator('#importRoutine8').waitFor({state:'visible'});
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191);

await p.locator('#importRoutine8').setInputFiles({name:'VICEFIT-routine.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(example191))});
await p.locator('#activate121').waitFor({state:'visible'});assert.equal(await p.locator('#name121').inputValue(),'Example only');
await p.locator('#preview121').selectOption('2');assert.match(await p.locator('#previewBody121').textContent(),/Hamstring Stretch/);
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'AI import preview does not change stored state');
await p.locator('#cancel121').click();await p.locator('#copyAIRoutine191').waitFor({state:'visible'});
assert.equal(await p.evaluate(()=>JSON.stringify(state)),original191,'cancel AI program review preserves state');
// UI layout: primary navigation and section controls remain usable at narrow phone widths.
for(const width of [320,390,430]){await p.setViewportSize({width,height:844});for(const screen of ['home','planner','body','settings']){await navigate(screen);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,screen+' horizontal overflow at '+width);assert.equal(await p.evaluate(()=>[...document.querySelectorAll('.nav button:not([hidden])')].every(b=>b.getBoundingClientRect().height>=44)),true);}}
await p.setViewportSize({width:390,height:844});await navigate('home');
await navigate('body');await p.locator('#body [data-tab122="profile"]').click();await navigate('home');await p.locator('#home .vf-quick[data-goto="body"]').click();assert.equal(await p.locator('#body [data-tab122="diary"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#foodQuery').isVisible(),true);
await navigate('home');await p.locator('#quickWater181').click();assert.equal(await p.locator('#homeHydration181').isVisible(),true);await p.locator('#quickRecovery181').click();assert.equal(await p.locator('#coach [data-tab122="recovery"]').getAttribute('aria-pressed'),'true');await navigate('home');
// Verify visible hierarchy and retention of daily controls without changing saved state.
const beforeNode=async(a,b)=>assert.equal(await p.evaluate(([a,b])=>!!(document.querySelector(a).compareDocumentPosition(document.querySelector(b))&Node.DOCUMENT_POSITION_FOLLOWING),[a,b]),true,a+' precedes '+b);
await navigate('home');await beforeNode('#home .vf-training','#home .vf-quick-grid');await beforeNode('#home .vf-quick-grid','#dailyObjectives184');await beforeNode('#homeHydration181','#home .vf-rank');
await navigate('body');await p.locator('#body [data-tab122="diary"]').click();assert.equal(await p.locator('#parseLabel7').isVisible(),true);await beforeNode('#nutritionDate','#foodQuery');await beforeNode('#foodQuery','#foodForm');await beforeNode('#foodForm','#parseLabel7');
await navigate('history');await p.locator('#history [data-tab122="records"]').click();await beforeNode('#workPrev9','#dayPrev9');await p.locator('#history [data-tab122="analytics"]').click();await beforeNode('#chartMetric','#repRecords9');await p.locator('#history [data-tab122="records"]').click();
await navigate('coach');await p.locator('#coach [data-tab122="recovery"]').click();assert.equal(await p.locator('#saveCheckin').isVisible(),true);await p.locator('#coach [data-tab122="running"]').click();await beforeNode('#runMiles','#gpsStart8');await p.locator('#coach [data-tab122="recovery"]').click();await navigate('home');
// Direct navigation must select its intended subsection on the initial render.
await navigate('settings');await p.locator('#settings [data-tab122="profile"]').click();await p.locator('#editProfile122').click();assert.equal(await p.evaluate(()=>page),'body');assert.equal(await p.locator('#body [data-tab122="profile"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#nutritionProfile').isVisible(),true);
await p.locator('#fuelGoal235').selectOption('military');
assert.equal(await p.locator('#np-target').isEditable(),false);
await p.locator('#fuelGoal235').selectOption('lean');
assert.equal(await p.locator('#np-target').isEditable(),true);
await navigate('settings');await p.locator('#settings [data-tab122="profile"]').click();await p.locator('#personal122').click();assert.equal(await p.evaluate(()=>page),'character');assert.equal(await p.locator('#character [data-tab122="goals"]').getAttribute('aria-pressed'),'true');
await p.evaluate(()=>openSearch155({page:'coach',name:'Squat'}));assert.equal(await p.evaluate(()=>page),'coach');assert.equal(await p.locator('#coach [data-tab122="exercises"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#libraryQuery').inputValue(),'Squat');
await p.evaluate(()=>openObjective155('coach'));assert.equal(await p.locator('#coach [data-tab122="recovery"]').getAttribute('aria-pressed'),'true');
await p.evaluate(()=>openObjective155('body'));assert.equal(await p.locator('#body [data-tab122="diary"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#nutritionDate').inputValue(),await p.evaluate(()=>day()));await navigate('home');
// Theme-only preview: no stored preferences are changed.
await navigate('body');await p.locator('#body [data-tab122="diary"]').click();
for(const theme of ['light','dark']){await p.evaluate(t=>document.documentElement.dataset.theme=t,theme);let style=await p.evaluate(()=>{let t=$('labelText7'),c=getComputedStyle(t),probe=document.createElement('span');probe.style.color='var(--txt)';probe.style.backgroundColor='var(--input)';document.body.append(probe);let expected=getComputedStyle(probe),result={ink:c.color,bg:c.backgroundColor,expectedInk:expected.color,expectedBg:expected.backgroundColor};probe.remove();return result});assert.equal(style.ink,style.expectedInk);assert.equal(style.bg,style.expectedBg);assert.equal(await p.locator('#parseLabel7').isVisible(),true)}
await p.evaluate(()=>applyAppearance9());await navigate('home');assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('#home .vf-rank'),'::before').display),'none');
// Accessibility reflow across all workspaces at maximum in-app text size.
await p.setViewportSize({width:320,height:568});await p.evaluate(()=>{document.documentElement.dataset.textSize='19';document.body.style.fontSize='19px'});
for(const screen of ['home','log','planner','body','character','more','history','coach','settings']){await navigate(screen);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,screen+' large text overflow');let tabs=p.locator('#'+screen+' .tabs122 button');for(let i=0;i<await tabs.count();i++){await tabs.nth(i).click();assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,screen+' subsection large text overflow');assert.equal(await tabs.nth(i).getAttribute('aria-pressed'),'true')}}
await navigate('log');assert.equal(await p.evaluate(()=>parseFloat(getComputedStyle($('repCount182')).fontSize)),19);assert.equal(await p.evaluate(()=>parseFloat(getComputedStyle($('repCount182').closest('label')).fontSize)),17);
await p.evaluate(()=>applyAppearance9());await p.setViewportSize({width:390,height:844});
await navigate('settings');await p.locator('#settings [data-tab122="profile"]').click();await navigate('history');await p.locator('#history [data-tab122="records"]').click();await navigate('home');
// CFT calculator is read-only, requires the correct ammo-lift result, and distinguishes estimates.
await navigate('coach');
const cft204=await p.evaluate(()=>{
 const snapshot=JSON.stringify(state),set=(id,v)=>{$(id).value=String(v)},read=()=>{$('scoreCFT10').click();return $('cftResult10').textContent};
 set('scoreAge10',21);set('scoreSex10','male');set('grenade134','adjusted');set('cftRawMTC133',158);set('cftRawAL133',100);set('cftRawMANUF133',124);
 const training=read();$('cftAltitude134').checked=true;const altitude=read();
 set('cftRawMTC133',164);set('cftRawMANUF133',132);set('cftMTC10',100);set('cftAL10',80);set('cftMANUF10',100);const conflict=read();
 set('cftAL10',81);const confirmed=read();$('cftAltitude134').checked=false;
 for(const id of ['cftRawMTC133','cftRawAL133','cftRawMANUF133','cftMTC10','cftAL10','cftMANUF10'])set(id,'');
 return {training,altitude,conflict,confirmed,unchanged:JSON.stringify(state)===snapshot};
});
assert.match(cft204.training,/100 \+ 81 \+ 100 = 281.*Training calculation/);
assert.match(cft204.altitude,/altitude requires all three verified points/);
assert.match(cft204.conflict,/conflict/);
assert.match(cft204.confirmed,/281.*not independently verified/);
assert.equal(cft204.unchanged,true);
await navigate('home');
// Cross-workspace date context and stale UI controls cannot mutate unrelated records.
await navigate('body');await p.locator('#body [data-tab122="diary"]').click();assert.equal(await p.locator('#completeFoodDay').isVisible(),true);
let req188=await p.evaluate(()=>foodRequest);await p.locator('#body [data-tab122="meals"]').click();assert.ok(await p.evaluate(()=>foodRequest)>req188);
let priorDate188=await p.evaluate(()=>shiftDate(day(),-1));await p.locator('#nutritionDate').fill(priorDate188);await settle(p);assert.equal(await p.locator('#body [data-tab122="meals"]').getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#nutritionDate').inputValue(),priorDate188);
for(const tab of ['profile','insights','diary']){await p.locator('#body [data-tab122="'+tab+'"]').click();assert.equal(await p.locator('#nutritionDate').isVisible(),true);assert.equal(await p.locator('#nutritionDate').inputValue(),priorDate188)}
await p.locator('#todayNutrition').click();await settle(p);assert.equal(await p.locator('#nutritionDate').inputValue(),await p.evaluate(()=>day()));
await navigate('home');let waterBefore188=await p.evaluate(()=>JSON.stringify(state.days));await p.evaluate(()=>document.querySelector('#body [data-water123="8"]').click());await settle(p);assert.equal(await p.evaluate(()=>JSON.stringify(state.days)),waterBefore188,'inactive diary cannot save hydration');
await navigate('body');let rev188=await p.evaluate(()=>revision9);await p.evaluate(()=>document.querySelector('#home [data-water123="8"]').click());await settle(p);assert.equal(await p.evaluate(()=>revision9),rev188,'inactive home cannot save hydration');await navigate('home');
// Device acceptance: unconfigured targets must not masquerade as recommendations.
// v13.70: a newly backdated profile cannot retroactively personalize generic targets.
assert.deepEqual(await p.evaluate(()=>{let original=state;try{let base=defaults().goals,prior=shiftDate(day(),-2),today=day(),manual={...base,protein:150};state={...original,days:{},goalHistory:[{date:prior,goals:{...base}},{date:today,goals:{...base},configured189:true}],nutrition:{start:prior}};let out=[nutritionTargetsSet189(prior),nutritionTargetsSet189(today)];state.days[today]={targetSnapshot:{...base},targetEstimated:true};out.push(nutritionTargetsSet189(today));state.days={};state.nutrition=null;state.goalHistory=[{date:prior,goals:manual}];out.push(nutritionTargetsSet189(prior),nutritionTargetsSet189(shiftDate(prior,-1)));state.goalHistory=[{date:prior,goals:{...base}}];state.days[prior]={targetSnapshot:manual};out.push(nutritionTargetsSet189(prior));return out}finally{state=original}}),[false,true,false,true,false,false],'historical target provenance, explicit defaults and legacy custom targets');

await navigate('home');if(!await p.evaluate(()=>nutritionTargetsSet189(day()))){assert.equal(await p.locator('#setupNutrition189').isVisible(),true);assert.equal(await p.locator('#home .vf-cal-ring').count(),0);await p.locator('#setupNutrition189').click();assert.equal(await p.locator('#body [data-tab122="profile"]').getAttribute('aria-pressed'),'true');await p.locator('#body [data-tab122="diary"]').click();assert.equal(await p.locator('#body .metric').filter({hasText:'Target not set'}).count(),5)}
await navigate('home');let originalViewport189=p.viewportSize();for(const width of [320,390,600]){await p.setViewportSize({width,height:844});let layout=await p.locator('#home .focus-description189').evaluate(e=>({width:e.getBoundingClientRect().width,parent:e.parentElement.getBoundingClientRect().width,correct:e.parentElement.parentElement.matches('.vf-attr-row')}));assert.ok(layout.correct&&layout.width>100&&layout.width===layout.parent,'Focus description uses full content column at '+width)}if(originalViewport189)await p.setViewportSize(originalViewport189);
const settingsControls=['settingsform','export','restore7','storageStatus9','theme9','encryptedExport9','accent9','exportVerified10','editProfile122','carryDefault122','backupDays124'];
for(let round=0;round<3;round++){await navigate('settings');await assertUniqueControls('settings',settingsControls);await p.locator('#settings [data-tab122="data"]').click();assert.equal(await p.locator('#backupDays124').isVisible(),true);await p.locator('#settings [data-tab122="profile"]').click();assert.equal(await p.locator('#backupDays124').isVisible(),false);assert.equal(await p.locator('#editProfile122').isVisible(),true);await navigate('home')}
// Timers must not leave a polling loop running when idle, stopped or expired.
assert.equal(await p.evaluate(()=>restTick===null),true);
await p.evaluate(()=>startRestTimer(30));assert.equal(await p.evaluate(()=>restTick!==null),true);
await p.locator('#addRest').click();assert.ok(await p.evaluate(()=>restEnd-Date.now()>40000));
await p.locator('#stopRest').click();assert.equal(await p.evaluate(()=>restTick===null&&restEnd===0),true);
await p.evaluate(()=>startRestTimer(1));await poll(()=>p.evaluate(()=>restEnd===0&&restTick===null&&restFinished),'rest timer expires without idle polling');await p.locator('#dismissRest').click();
await p.evaluate(()=>{window.statusMutations180=0;window.statusObserver180=new MutationObserver(records=>{window.statusMutations180+=records.length});window.statusObserver180.observe($('globalStorage9'),{childList:true,subtree:true,characterData:true,attributes:true});for(let i=0;i<20;i++)status9()});assert.equal(await p.evaluate(()=>window.statusMutations180),0);await p.evaluate(()=>window.statusObserver180.disconnect());
await settle(p);assert.deepEqual(await p.evaluate(()=>delta9(committed9,records9(state)).map(([k,v])=>({key:k,fields:k==='meta'?Object.keys(JSON.parse(v)).filter(f=>JSON.stringify(JSON.parse(v)[f])!==JSON.stringify(JSON.parse(committed9.get(k))[f])):[]}))),[],'navigation must not mutate committed state');let unchanged180=await p.evaluate(()=>({rev:revision9,undo:JSON.stringify(undo9)}));await p.evaluate(()=>save());await settle(p);assert.deepEqual(await p.evaluate(()=>({rev:revision9,undo:JSON.stringify(undo9)})),unchanged180,'unchanged save preserves revision and undo');
await navigate('log');await p.locator('#repCount182').fill('3');assert.match(await p.locator('#repPreview182').textContent(),/\+1\.5 XP/);await p.locator('#repForm182 button[type=submit]').click();await poll(()=>p.evaluate(()=>state.workouts.some(w=>w.rep182===3)),'rep persisted');await settle(p);assert.equal(await p.evaluate(()=>state.workouts.find(w=>w.rep182===3).xp),1.5);await navigate('history');await p.locator('#history [data-edit124]').first().click();await p.locator('#editMinutes124').fill('5');await p.locator('#editActivity124 button[type=submit]').click();await poll(()=>p.evaluate(()=>state.workouts.some(w=>w.rep182===5)),'rep edit');await settle(p);assert.equal(await p.evaluate(()=>state.workouts.find(w=>w.rep182===5).xp),2.5);await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.workouts.find(w=>w.rep182===5).xp),2.5);await navigate('history');await p.locator('#history [data-delete]').first().click();await poll(()=>p.evaluate(()=>state.workouts.length===0),'rep deleted');await settle(p);
await navigate('log');await p.locator('#minutes').fill('25');await p.locator('#workform button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>state.workouts.length),1);
await p.locator('.nav [data-page="body"]').click();await p.locator('#foodName').fill('Browser test food');await p.locator('#f-calories').fill('250');await p.locator('#f-protein').fill('20');await p.locator('#foodForm button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>foodTotals(state.days[day()]).calories),250);
await p.locator('#body [data-water123="8"]:visible').click();await settle(p);assert.equal(await p.evaluate(()=>state.days[day()].water),8);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),4);
assert.equal(await p.evaluate(()=>state.workouts.length),1,'hydration does not create workouts');
await p.locator('#body [data-total123]:visible').fill('20');await p.locator('#body [data-savewater123]:visible').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),10,'manual total updates hydration reward');
await p.locator('#body [data-total123]:visible').fill('8');await p.locator('#body [data-savewater123]:visible').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),4,'water correction updates derived XP');
await p.locator('#body [data-tab122="profile"]').click();
await p.locator('#b-water').fill('12');await p.locator('#bodyform button[type=submit]').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),6,'body measurement form updates hydration XP');
await p.locator('#b-water').fill('8');await p.locator('#bodyform button[type=submit]').click();await settle(p);
await navigate('home');await p.locator('#homeHydration181 [data-water123="8"]').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),8,'home quick add updates hydration XP');
await p.locator('#homeHydration181 [data-total123]').fill('8');await p.locator('#homeHydration181 [data-savewater123]').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),4,'home manual correction updates hydration XP');
 assert.equal(await p.locator('#homeHydration181 [data-water-xp190]').textContent(),'4');assert.match(await p.locator('#homeHydration181 [data-hydration-reward190]').textContent(),/Total Focus: 4 \/ 60 XP/);
 await navigate('body');assert.equal(await p.locator('#body [data-water-xp190]').textContent(),'4');await navigate('home');
await navigate('log');await p.locator('#type').selectOption('Focus');await p.locator('#minutes').fill('60');assert.match(await p.locator('#manualXPPreview190').textContent(),/Hydration XP -4 · Net daily XP \+56/);await p.locator('#workform button[type=submit]').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),0,'full Focus activity takes priority over hydration');assert.match(await p.locator('#toast').textContent(),/Net daily XP \+56/);
await navigate('history');await p.locator('#history [data-tab122="records"]').click();
let focusID190=await p.evaluate(()=>state.workouts.find(w=>w.type==='Focus').id);
await p.locator('[data-edit124="'+focusID190+'"]').click();await p.locator('#editMinutes124').fill('58');await p.locator('#editActivity124 button[type=submit]').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),2,'Focus edit restores available hydration XP');
await p.locator('[data-delete="'+focusID190+'"]').click();await settle(p);
assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),4,'Focus deletion restores remaining hydration reward');
await navigate('history');await p.locator('#history [data-tab122="records"]').click();assert.equal(await p.locator('#historyWaterXP190').textContent(),'4');assert.equal(await p.locator('#csvProgression190').isVisible(),true);await p.locator('#history [data-tab122="analytics"]').click();await p.locator('#chartMetric').selectOption('hydrationXP');assert.equal(await p.locator('#chartMetric').inputValue(),'hydrationXP');assert.equal(await p.evaluate(()=>chartData('hydrationXP',7).at(-1).val),4);
assert.equal(await p.evaluate(()=>state.workouts.length),1,'no synthetic workouts after edits');
assert.equal(await p.evaluate(()=>metrics11().focusDays),0,'hydration does not count as Focus practice');
await navigate('character');await p.locator('#character [data-tab122="skills"]').click();
assert.equal(await p.evaluate(()=>tree11().find(x=>x.id==='focus').count),0,'hydration does not unlock Focus skill nodes');
await p.locator('#character [data-tab122="overview"]').click();

await navigate('body');await p.locator('#body [data-tab122="diary"]').click();

// Everyday diary: edit in place, undo hydration, preserve unsaved input, and isolate dates.
await p.locator('#body [data-editfood]:visible').first().click();await p.locator('#f-calories').fill('310');await p.locator('#foodForm button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>foodTotals(state.days[day()]).calories),310);assert.equal(await p.evaluate(()=>state.days[day()].foods.length),1);
await p.locator('#body [data-editfood]:visible').first().click();await p.locator('#f-calories').fill('250');await p.locator('#foodForm button[type=submit]').click();await settle(p);
await p.locator('#foodName').fill('Unsaved meal');await p.locator('#body [data-water123="16"]:visible').click();await settle(p);assert.equal(await p.evaluate(()=>state.days[day()].water),24);assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),12);assert.equal(await p.locator('#foodName').inputValue(),'Unsaved meal');await p.locator('#body [data-undowater124]').evaluate(e=>e.closest('details').open=true);await p.locator('#body [data-undowater124]:visible').click();await settle(p);assert.equal(await p.evaluate(()=>state.days[day()].water),8);assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),4,'water undo restores derived reward');assert.equal(await p.locator('#foodName').inputValue(),'Unsaved meal');
let yesterday173=await p.evaluate(()=>shiftDate(day(),-1));await p.locator('#nutritionDate').fill(yesterday173);await settle(p);await p.locator('#foodName').fill('Yesterday meal');await p.locator('#f-calories').fill('450');await p.locator('#foodForm button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(d=>foodTotals(state.days[d]).calories,yesterday173),450);assert.equal(await p.evaluate(()=>foodTotals(state.days[day()]).calories),250);
await p.locator('#body [data-removefood]:visible').first().click();await settle(p);assert.equal(await p.evaluate(d=>state.days[d].foods.length,yesterday173),0);await p.locator('#todayNutrition').click();await settle(p);assert.equal(await p.evaluate(()=>foodTotals(state.days[day()]).calories),250);

 // Pre-UI cross-feature acceptance: a delayed lookup cannot overwrite a newer input.
 await p.evaluate(()=>{window.originalFetch181=fetchFood;fetchFood=()=>new Promise(resolve=>{window.resolveFood181=resolve});lastFoodSearch=0});
 await p.locator('#foodQuery').fill('Pending lookup fixture');
 await p.evaluate(()=>{window.pendingFood181=searchFood()});
 await p.locator('#foodQuery').fill('New query');
 await p.evaluate(async()=>{window.resolveFood181({products:[{product_name:'STALE RESPONSE 181',nutriments:{'energy-kcal_100g':100,proteins_100g:5,carbohydrates_100g:10,fat_100g:2,fiber_100g:1}}]});await window.pendingFood181;fetchFood=window.originalFetch181;delete window.originalFetch181;delete window.pendingFood181;delete window.resolveFood181});
 assert.ok(!(await p.locator('#foodResults').textContent()).includes('STALE RESPONSE 181'));
 // A real imported custom food must retain scaled micros through the planned-meal and diary paths.
 await p.locator('#body [data-tab122="meals"]').click();
 const food181={id:'fixture181',name:'Acceptance imported food',meal:'Lunch',time:'12:00',grams:100,calories:200,protein:10,carbs:25,fat:6,fiber:2,micros:{sodium:100,iron:2},partialMicros137:['iron']};
 await p.locator('#importFoods9').setInputFiles({name:'acceptance-food.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'VICEFIT-food-v1',foods:[food181]}))});
 await poll(()=>p.evaluate(()=>Object.values(state.v9.customFoods).some(f=>f.name==='Acceptance imported food')),'custom food import');await settle(p);
 const foodId181=await p.evaluate(()=>Object.values(state.v9.customFoods).find(f=>f.name==='Acceptance imported food').id);
 await p.locator('#chooseCustom9').selectOption(foodId181);await p.locator('#portion9').fill('150');await p.locator('#portionUnit9').selectOption('g');await p.locator('#mealPlanDate9').fill(yesterday173);await p.locator('#addPlanned9').click();await settle(p);
 assert.deepEqual(await p.evaluate(d=>{let f=state.v9.mealPlans[d][0];return [f.calories,f.micros.sodium,f.micros.iron,f.partialMicros137[0]]},yesterday173),[300,150,3,'iron']);
 await p.locator('#body [data-eat9]:visible').first().click();await settle(p);
 assert.deepEqual(await p.evaluate(d=>{let f=state.days[d].foods[0];return [f.calories,f.micros.sodium,f.micros.iron,(state.v9.mealPlans[d]||[]).length]},yesterday173),[300,150,3,0]);
 await p.locator('#body [data-tab122="diary"]').click();await p.locator('#nutritionDate').fill(yesterday173);await settle(p);await p.locator('#body [data-removefood]:visible').first().click();await settle(p);await p.locator('#todayNutrition').click();await settle(p);assert.equal(await p.evaluate(()=>foodTotals(state.days[day()]).calories),250);

await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.workouts.length),1);assert.equal(await p.evaluate(()=>state.days[day()].water),8);
await p.evaluate(()=>mutation124(()=>{let q=preset('custom');q.start=day();q.duration=3;q.templates[0].exercises=[mkEx('Bench Press'),mkEx('Squat')];activateRoutine139(q)},null,'test campaign'));await settle(p);await navigate('planner');
// Verify active-campaign stages before entering the session. Repeated navigation must not duplicate panels.
const plannerControls=['shiftFrom7','shareRoutine8','importRoutine8','extraToday9','calendarExport9','folderName10','memorySearch121','memoryList121','loadName124','saveLoad124'];
for(let round=0;round<3;round++){await assertUniqueControls('planner',plannerControls);await navigate('home');await navigate('planner')}
await p.locator('#planner [data-slot="'+await p.evaluate(()=>day())+'"]').first().click();await p.locator('#setCards details.entry').first().evaluate(e=>e.open=true);await p.locator('#setCards [data-remove9="0"]').click();await settle(p);await p.locator('#addName9').fill('Bench Press');await p.locator('#addExercise9').click();await settle(p);assert.equal(await p.evaluate(()=>Object.values(state.sessionDrafts)[0].prescriptions125.includes('ex:bench press')),true);await navigate('coach');await p.locator('#coach [data-tab122="running"]').click();await p.locator('#runMiles').fill('2');await p.locator('#runMinutes').fill('20');await p.locator('#saveRun').click();await settle(p);assert.equal(await p.evaluate(()=>state.v6.runs.length),1);assert.equal(await p.evaluate(()=>xp('Cardio')),20);
await p.locator('#runManager161 [data-runedit161]').click();await p.locator('#runMiles161').fill('3');await p.locator('#runSeconds161').fill('1800');await p.locator('#runForm161 button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>state.v6.runs[0].miles),3);assert.equal(await p.evaluate(()=>xp('Cardio')),30);
await p.locator('#runManager161 [data-runedit161]').click();await p.locator('#runXP161').uncheck();await p.locator('#runForm161 button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>xp('Cardio')),0);assert.equal(await p.evaluate(()=>state.v6.runs.length),1);
await p.locator('#runManager161 [data-runedit161]').click();await p.locator('#runXP161').check();await p.locator('#runForm161 button[type=submit]').click();await settle(p);assert.equal(await p.evaluate(()=>xp('Cardio')),30);
await p.locator('#runManager161 [data-rundel161]').click();await settle(p);assert.equal(await p.evaluate(()=>state.v6.runs.length),0);assert.equal(await p.evaluate(()=>xp('Cardio')),0);assert.equal(await p.evaluate(()=>state.workouts.length),1);
await p.evaluate(()=>applyHealth({days:{},workouts:Array.from({length:51},(_,i)=>({id:'browser-health-'+i,date:day(),activity:'Imported walk',minutes:10}))}));await settle(p);await navigate('history');await p.locator('#history [data-tab122="records"]').click();await p.locator('#healthNext163').click();assert.equal(await p.locator('[data-healthdel163]').count(),1);await p.locator('[data-healthdel163]').click();await settle(p);assert.equal(await p.evaluate(()=>state.healthWorkouts.length),50);assert.equal(await p.locator('#healthNext163').isDisabled(),true);assert.equal(await p.evaluate(()=>state.workouts.length),1);
for(const name of ['planner','history','settings','coach','character','home'])await navigate(name);
assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile layout overflow');
const p2=await context.newPage();p2.on('pageerror',e=>errors.push(e.message));p2.on('dialog',d=>d.accept());await p2.goto(url);await settle(p2);assert.equal(await p.evaluate(()=>storageMode9),'idb');
assert.ok(await p.evaluate(()=>mutation124(()=>{state.name='First writer'},null,'test saved')));
assert.equal(await p2.evaluate(()=>mutation124(()=>{state.name='Stale writer'},null,'test saved')),false);
await p2.reload();await settle(p2);assert.equal(await p2.evaluate(()=>state.name),'First writer');await p2.close();
if(engine===chromium){await p.evaluate(async()=>{await navigator.serviceWorker.ready});await poll(()=>p.evaluate(()=>!!navigator.serviceWorker.controller),'service worker control');await navigate('settings');await poll(async()=>/Core files verified and app controlled/.test(await p.locator('#offlineStatus').textContent()),'verified offline settings readiness');assert.equal(await p.evaluate(async()=> (await caches.keys()).includes('vicefit-v12')),false,'offline status does not create obsolete cache');await context.setOffline(true);await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.name),'First writer');await navigate('body');await p.locator('#body [data-water123="8"]:visible').click();await settle(p);assert.equal(await p.evaluate(()=>state.days[day()].water),16);await p.reload();await settle(p);await navigate('body');assert.equal(await p.evaluate(()=>state.days[day()].water),16);await p.locator('#body [data-undowater124]').evaluate(e=>e.closest('details').open=true);await p.locator('#body [data-undowater124]:visible').click();await settle(p);assert.equal(await p.evaluate(()=>state.days[day()].water),8);await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.days[day()].water),8);await context.setOffline(false)}
await p.reload();await settle(p);await navigate('planner');await p.locator('#planner [data-slot="'+await p.evaluate(()=>day())+'"]').first().click();assert.equal(await p.locator('#setCards h3').count(),2);await p.locator('#setCards [data-done]').first().check();await settle(p);await p.locator('#sessionMinutes').fill('30');await settle(p);await p.locator('#sessionNotes').fill('Interrupted workout draft');await settle(p);await p.locator('#toggleClock124').click();await settle(p);assert.ok(await p.evaluate(()=>Object.values(state.sessionDrafts)[0].clock124.since>0));if(engine===chromium)await context.setOffline(true);await p.reload();await settle(p);await navigate('planner');await p.locator('#planner [data-slot="'+await p.evaluate(()=>day())+'"]').first().click();assert.equal(await p.locator('#sessionMinutes').inputValue(),'30');assert.equal(await p.locator('#sessionNotes').inputValue(),'Interrupted workout draft');assert.equal(await p.locator('#setCards [data-done]:checked').count(),1);assert.equal(await p.locator('#toggleClock124').textContent(),'Pause');await p.locator('#toggleClock124').click();await settle(p);await p.locator('#sessionForm button[type=submit]').click();await settle(p);if(engine===chromium)await context.setOffline(false);assert.equal(await p.evaluate(()=>state.workouts.find(w=>w.planId)?.status124),'partial');assert.equal(await p.evaluate(()=>state.workouts.find(w=>w.planId)?.minutes),30);await p.reload();await settle(p);await navigate('planner');await p.locator('#planner [data-slot="'+await p.evaluate(()=>day())+'"]').first().click();await p.locator('#editSaved124').click();assert.equal(await p.locator('#elapsed124').textContent(),'30:00');assert.equal(await p.locator('#setCards [data-done]:checked').count(),1);await p.locator('#useClock124').click();await settle(p);assert.equal(await p.locator('#sessionMinutes').inputValue(),'30');await p.locator('#clearDraft').click();await settle(p);assert.equal(await p.evaluate(()=>state.workouts.find(w=>w.planId)?.minutes),30);assert.equal(await p.evaluate(()=>Object.keys(state.sessionDrafts).length),0);
let result=await p.evaluate(async()=>{const name='vicefit-abuse-test-'+Date.now();let db=await new Promise((resolve,reject)=>{let r=indexedDB.open(name,1);r.onupgradeneeded=()=>{r.result.createObjectStore('records');r.result.createObjectStore('control')};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});try{let initial=await read9(db);await commit9(db,[['day:'+day(),JSON.stringify({water:8})]],0,null);let before=await read9(db),rejected=false;try{await commit9(db,[['day:'+day(),JSON.stringify({water:999})],['bad',()=>{}]],1,null)}catch{rejected=true}let after=await read9(db);let races=await Promise.allSettled([commit9(db,[['day:'+day(),JSON.stringify({water:10})]],1,null),commit9(db,[['day:'+day(),JSON.stringify({water:20})]],1,null)]);let raceState=await read9(db);let raceOK=races.filter(x=>x.status==='fulfilled').length===1&&raceState.revision===2&&[10,20].includes(JSON.parse(raceState.map.get('day:'+day())).water);await new Promise((resolve,reject)=>{let tx=db.transaction('control','readwrite');tx.objectStore('control').delete('revision');tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)});let corrupted=await read9(db),missingRejected=false;try{await commit9(db,[['day:'+day(),JSON.stringify({water:999})]],0,null)}catch{missingRejected=true}let missingPreserved=(await read9(db)).map.get('day:'+day())===raceState.map.get('day:'+day());await new Promise((resolve,reject)=>{let tx=db.transaction(['records','control'],'readwrite');tx.objectStore('records').clear();tx.objectStore('control').put(2,'revision');tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)});let emptied=await read9(db),emptyRejected=false;try{await commit9(db,[['day:'+day(),JSON.stringify({water:999})]],2,null)}catch{emptyRejected=true}return {raceOK,missingRejected,missingPreserved,emptyRejected,emptyRevision:emptied.revision,initial:initial.revision,rejected,unchanged:before.revision===after.revision&&before.map.size===after.map.size&&before.map.get('day:'+day())===after.map.get('day:'+day()),corruptRevision:corrupted.revision}}finally{db.close();indexedDB.deleteDatabase(name)}});assert.deepEqual(result,{raceOK:true,missingRejected:true,missingPreserved:true,emptyRejected:true,emptyRevision:null,initial:0,rejected:true,unchanged:true,corruptRevision:null});

// Stage 18 uses real IndexedDB connections in a disposable database, not the live diary.
const storage208=await p.evaluate(async()=>{
 const name='vicefit-stage18-'+Date.now(),today=day(),lib=exerciseLibrary(),opts={today,library:lib},open=()=>new Promise((resolve,reject)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>{r.result.createObjectStore('records');r.result.createObjectStore('control')};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 const a=await open(),b=await open(),out={},read=db=>trackingStorageRead208(db,today,lib),fails=async f=>{try{await f();return false}catch{return true}};
 const rawEqual=(x,y)=>x.revision===y.revision&&!delta9(x.map,y.map).length;
 try{
  const old=prepareBackup146(defaults());old.name='Storage fixture';old.days[today]={water:12};old.extra208={preserve:'unknown'};
  const map=records9(old);await commit9(a,delta9(new Map(),map),0,[['day:'+today,null]]);
  const first=await read(a),stale=await read(b),orig=await read9(a);
  out.legacy=first.ok&&first.ticket.version===1&&first.state.extra208.preserve==='unknown';
  out.unconfirmed=await fails(()=>trackingStorageWrite208(a,first.ticket,null,{...opts,migrate:true}));
  out.fakeTicket=await fails(()=>trackingStorageWrite208(a,{...first.ticket},null,{...opts,migrate:true,confirmed:true}));
  // After scheduling the metadata update, force a setup failure on the schema put.
  const fault={transaction(stores,mode){const tx=a.transaction(stores,mode);if(mode==='readwrite'){const get=tx.objectStore.bind(tx);tx.objectStore=k=>{const st=get(k);if(k==='records'){const put=st.put.bind(st);st.put=(value,key)=>{if(key===TRACKING_STORAGE_KEY208)throw Error('Injected migration write failure');return put(value,key)}}return st}}return tx}};
  out.failed=await fails(()=>trackingStorageWrite208(fault,first.ticket,null,{...opts,migrate:true,confirmed:true}));
  out.rollback=rawEqual(orig,await read9(a))&&orig.undo!==null&&JSON.stringify((await read9(a)).undo)===JSON.stringify(orig.undo);
  // Two tabs start from same legacy revision; exactly one may migrate.
  const races=await Promise.allSettled([trackingStorageWrite208(a,first.ticket,null,{...opts,migrate:true,confirmed:true}),trackingStorageWrite208(b,stale.ticket,null,{...opts,migrate:true,confirmed:true})]);
  out.migrationRace=races.filter(x=>x.status==='fulfilled').length===1;
  let current=await read(a),disk=await read9(a);
  out.migrated=current.ok&&current.ticket.version===2&&disk.revision===2&&disk.undo===null&&current.state.days[today].water===12&&current.state.extra208.preserve==='unknown';
  out.oldReader=await fails(()=>Promise.resolve().then(()=>unpack9(disk.map)))&&await fails(()=>commit9(b,[],stale.ticket.revision,null));
  await trackingStorageWrite208(a,current.ticket,null,{...opts,migrate:true,confirmed:true});out.unchanged=rawEqual(disk,await read9(a));
  // A version-2 routine proposal goes through the actual Stage 9 CAS callback.
  const sample=aiRoutineExample207(today);sample.plan.templates=[sample.plan.templates[1]];sample.plan.duration=1;sample.plan.cycle=[sample.plan.templates[0].id];sample.plan.dayNotes=[''];sample.plan.trackingModes139={'ammo-can lifts (timed-reps)':'timed-reps'};
  const review=trackingRoutinePreview206(current.state,JSON.stringify(sample),{today,id:'db208',start:today},lib),proposal=trackingRoutineActivate206(current.state,review,{today,confirmed:true},lib);
  const written=await trackingApply199(current.state,proposal,trackingAtomic208(a,current.ticket,opts));
  out.activated=written.ok;
  current=await read(b);out.reopen=current.ok&&current.state.plan.id==='db208'&&current.state.plan.templates[0].exercises[0].setDetails[1].reps===null;
  const session=trackingOpen199(current.state,today,today,'db-open208',lib);let m=session.model;
  for(const [field,v] of [['weight',30],['reps',0],['seconds',15],['done',true]])m=trackingSessionInput197(m,0,0,field,v,today);
  const t=Date.now(),draft=trackingDraftProposal199(current.state,m,{...session.meta,minutes:20},session.revision,session.base,today,t,lib);
  out.draft=(await trackingApply199(current.state,draft,trackingAtomic208(b,current.ticket,opts))).ok;
  current=await read(a);const resumed=trackingOpen199(current.state,today,today,'db-resume208',lib);
  out.draftReload=resumed.model.exercises[0].rows[0].reps===0&&resumed.model.exercises[0].rows[0].seconds===15&&resumed.model.exercises[0].rows[1].reps===null;
  const save=trackingCommitProposal199(current.state,today,resumed.revision,'db-workout208',today,t+1,true,lib);
  out.save=(await trackingApply199(current.state,save,trackingAtomic208(a,current.ticket,opts))).ok;
  const committed=await read(b);out.saved=committed.ok&&committed.state.workouts[0].exercises[0].seconds===15&&committed.state.workouts[0].exercises[0].reps===0&&committed.state.workouts[0].xp===20;
  out.stale=await fails(()=>trackingStorageWrite208(b,current.ticket,save.next,{...opts,confirmed:true}));
  let next=structuredClone(committed.state);next.v9.trackingReceipts208=['receipt208'];next.v9.militaryTests204={version:1,revision:0,records:[]};
  let receipt=await trackingStorageWrite208(b,committed.ticket,JSON.stringify(next),{...opts,confirmed:true});
  out.receipts=receipt.ok&&receipt.state.v9.trackingReceipts208[0]==='receipt208'&&receipt.state.v9.militaryTests204.version===1;
  // Stage 22: eight real IndexedDB write attempts from the same revision and
  // independent database connections; only one can publish, even in a burst.
  const burstBefore=receipt,burstTickets=await Promise.all(Array.from({length:8},(_,i)=>read(i%2?a:b)));
  const burst=await Promise.allSettled(burstTickets.map((entry,i)=>{
   const candidate=structuredClone(entry.state);candidate.name='Burst account '+i;
   return trackingStorageWrite208(i%2?a:b,entry.ticket,JSON.stringify(candidate),{...opts,confirmed:true})
  }));
  const burstWinner=burst.findIndex(x=>x.status==='fulfilled');receipt=await read(a);
  out.burstOneWinner=burst.filter(x=>x.status==='fulfilled').length===1&&receipt.ticket.revision===burstBefore.ticket.revision+1&&receipt.state.name==='Burst account '+burstWinner;
  out.burstPreservesEvidence=JSON.stringify(receipt.state.workouts)===JSON.stringify(burstBefore.state.workouts)&&JSON.stringify(receipt.state.days)===JSON.stringify(burstBefore.state.days)&&JSON.stringify(receipt.state.v9.trackingReceipts208)===JSON.stringify(burstBefore.state.v9.trackingReceipts208);
  const savedRaw=await read9(a);
  // Foreign same-revision write must not be overwritten (exact-byte CAS).
  await new Promise((resolve,reject)=>{const tx=a.transaction('records','readwrite');tx.objectStore('records').put('{"water":13}','day:'+today);tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)});
  out.rawConflict=await fails(()=>trackingStorageWrite208(b,receipt.ticket,JSON.stringify(next),{...opts,confirmed:true}));
  out.atomicRawConflict=await fails(()=>trackingCommitMap208(b,savedRaw.map,trackingPack208(next,today,lib),savedRaw.revision));
  out.foreignPreserved=(await read9(a)).map.get('day:'+today)==='{"water":13}';
  await new Promise((resolve,reject)=>{const tx=a.transaction('records','readwrite');tx.objectStore('records').put('{"version":99,"weight":"lb","duration":"sec"}',TRACKING_STORAGE_KEY208);tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)});
  const invalid=await read(b);out.quarantined=!invalid.ok&&JSON.parse(invalid.raw[TRACKING_STORAGE_KEY208]).version===99;
  out.noRecoveryWrite=(await read9(a)).revision===savedRaw.revision;
  return out;
 }finally{a.close();b.close();indexedDB.deleteDatabase(name)}
});
for(const [test,passed] of Object.entries(storage208))assert.equal(passed,true,'Stage 18 IndexedDB '+test);
// Stage 19: genuine encrypted backup/restore and durable undo/redo in an isolated IndexedDB.
const backup209=await p.evaluate(async()=>{
 const name='vicefit-stage19-'+Date.now(),today=day(),lib=exerciseLibrary(),opts={today,library:lib},open=()=>new Promise((resolve,reject)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>{r.result.createObjectStore('records');r.result.createObjectStore('control')};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 const a=await open(),b=await open(),out={},read=db=>trackingStorageRead208(db,today,lib),fails=async f=>{try{await f();return false}catch{return true}},same=(x,y)=>x.revision===y.revision&&!delta9(x.map,y.map).length&&JSON.stringify(x.undo208)===JSON.stringify(y.undo208);
 const conf={...opts,confirmed:true,priorExported:true,activateV2:true};
 try{
  const first=prepareBackup146(defaults());first.name='Original legacy';first.days[today]={water:12};
  const file=prepareBackup146(defaults());file.name='Backup profile';file.days[today]={water:20};
  const initial=records9(first),legacyFile=await trackingBackup209(records9(file),opts);
  await commit9(a,delta9(new Map(),initial),0,null);
  const old=await read9(a),review=await trackingRestorePreview209(a,legacyFile,opts);
  out.v1Review=review.sourceVersion===1&&review.currentVersion===1&&JSON.parse(review.priorBackup).name==='Original legacy';
  out.confirmRequired=await fails(()=>trackingRestoreConfirm209(a,review,{...conf,confirmed:false}));
  out.backupRequired=await fails(()=>trackingRestoreConfirm209(a,review,{...conf,priorExported:false}));
  out.activationRequired=await fails(()=>trackingRestoreConfirm209(a,review,{...conf,activateV2:false}));
  out.cancelPreserved=same(old,await read9(a));
  let current=await trackingRestoreConfirm209(b,review,conf);
  out.legacyRestore=current.ok&&current.ticket.version===2&&current.state.name==='Backup profile'&&current.state.days[today].water===20&&(await read9(a)).undo208===null;
  const originalMap=(await read9(a)).map,plain=await trackingBackup209(originalMap,opts);
  let next=structuredClone(current.state);next.name='New profile';next.days[today].water=25;next.v9.trackingReceipts208=['notice-209'];
  current=await trackingStorageWrite208(a,current.ticket,JSON.stringify(next),{...opts,confirmed:true});
  out.durableInverse=(await read9(b)).undo208?.revision===current.ticket.revision;
  const undo=await trackingUndoPreview209(b,opts);
  out.undoConfirmation=await fails(()=>trackingUndoConfirm209(b,undo,opts));
  let undone=await trackingUndoConfirm209(b,undo,{...opts,confirmed:true});
  out.undo=undone.ok&&undone.state.name==='Backup profile'&&undone.state.days[today].water===20&&undone.state.v9.trackingReceipts208[0]==='notice-209';
  out.undoReplay=await fails(()=>trackingUndoConfirm209(a,undo,{...opts,confirmed:true}));
  current=await trackingUndoConfirm209(a,await trackingUndoPreview209(a,opts),{...opts,confirmed:true});
  out.redo=current.ok&&current.state.name==='New profile'&&current.state.days[today].water===25&&current.ticket.revision>undone.ticket.revision;
  let disk=await read9(b),encrypted=await trackingEncrypt209(disk.map,'browser-backup-passphrase-209',opts);
  const decoded=await trackingBackupDecode209(encrypted,{...opts,password:'browser-backup-passphrase-209'});
  out.encryption=decoded.encrypted&&decoded.sourceVersion===2&&!delta9(disk.map,decoded.map).length;
  out.wrongPassword=await fails(()=>trackingRestorePreview209(a,encrypted,{...opts,password:'wrong-password-209'}));
  out.wrongPasswordPreserved=same(disk,await read9(a));
  // Capture review, then other tab writes before confirmation.
  const stale=await trackingRestorePreview209(a,plain,opts);
  next=structuredClone(current.state);next.name='Other tab';next.days[today].water=28;
  current=await trackingStorageWrite208(b,current.ticket,JSON.stringify(next),{...opts,confirmed:true});
  out.staleReview=await fails(()=>trackingRestoreConfirm209(a,stale,conf));
  out.otherTabPreserved=(await read(a)).state.name==='Other tab';
  // Simulate a failure after the metadata write is queued; real transaction must abort
  // both data and durable undo control record.
  const r=await trackingRestorePreview209(a,plain,opts),prior=await read9(a);
  const fault={transaction(stores,mode){const tx=a.transaction(stores,mode);if(mode==='readwrite'){const get=tx.objectStore.bind(tx);tx.objectStore=k=>{const st=get(k);if(k==='records'){const put=st.put.bind(st);st.put=(value,key)=>{if(key==='day:'+today)throw Error('Injected restore quota failure');return put(value,key)}}return st}}return tx}};
  out.failedRestore=await fails(()=>trackingRestoreConfirm209(fault,r,conf));
  out.failedRestorePreserved=same(prior,await read9(a));
  current=await trackingRestoreConfirm209(a,r,conf);
  out.restored=current.state.name==='Backup profile'&&current.state.days[today].water===20&&current.ticket.version===2;
  out.restoreRetainsReceipt=current.state.v9.trackingReceipts208.includes('notice-209')&&r.preservedReceipts===1;
  const repeat=await trackingRestorePreview209(b,plain,opts),beforeRepeat=await read9(a);
  await trackingRestoreConfirm209(b,repeat,conf);out.idempotent=same(beforeRepeat,await read9(a));
  // The most recent successful replacement remains undoable; compare expected control bytes.
  const validUndo=await trackingUndoPreview209(b,opts);
  const validRestore=await trackingRestorePreview209(b,plain,opts);
  const replaceControl=async(key,value)=>new Promise((resolve,reject)=>{const tx=b.transaction('control','readwrite');value===null?tx.objectStore('control').delete(key):tx.objectStore('control').put(value,key);tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)});
  await replaceControl('undo208',{version:99});
  out.undoTamper=await fails(()=>trackingUndoConfirm209(a,validUndo,{...opts,confirmed:true}));
  out.restoreUndoTamper=await fails(()=>trackingRestoreConfirm209(a,validRestore,conf));
  out.undoTamperPreserved=(await read(a)).state.name==='Backup profile';
  // Corrupt a schema record, retain its exact diagnostic export, and restore only after
  // an explicit acknowledgement. A corrupt original is not a usable undo target.
  await new Promise((resolve,reject)=>{const tx=b.transaction('records','readwrite');tx.objectStore('records').put('{"version":99}',TRACKING_STORAGE_KEY208);tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)});
  out.badSchema=!(await read(a)).ok;
  const recovery=await trackingRestorePreview209(a,plain,opts);
  out.rawPreserved=!recovery.validCurrent&&JSON.parse(recovery.priorBackup).records.find(x=>x[0]===TRACKING_STORAGE_KEY208)[1]==='{"version":99}';
  out.rawNotRestorable=await fails(()=>trackingBackupDecode209(recovery.priorBackup,opts));
  out.recoveryConfirmation=await fails(()=>trackingRestoreConfirm209(a,recovery,{...conf,priorExported:false}));
  out.unknownReceipts=recovery.unknownReceipts&&await fails(()=>trackingRestoreConfirm209(b,recovery,conf));
  current=await trackingRestoreConfirm209(b,recovery,{...conf,acknowledgeUnknownReceipts:true});
  out.recovered=current.ok&&current.state.name==='Backup profile'&&(await read9(a)).undo208===null;
  await replaceControl('revision',null);
  const damaged=await read9(a);out.invalidRevision=damaged.revision===null&&await fails(()=>trackingRestorePreview209(a,plain,opts));
  out.invalidRevisionPreserved=same(damaged,await read9(a));
  await replaceControl('revision',Number.MAX_SAFE_INTEGER-1);
  const exhausted=await read9(a);
  out.exhaustedRevision=await fails(()=>trackingCommitMap208(a,exhausted.map,exhausted.map,exhausted.revision));
  out.exhaustedPreserved=same(exhausted,await read9(a));

  return out;
 }finally{a.close();b.close();indexedDB.deleteDatabase(name)}
});
for(const [test,passed] of Object.entries(backup209))assert.equal(passed,true,'Stage 19 IndexedDB '+test);
// Stage 20C uses the identical controller against real version-2 IndexedDB transactions.
const storage212=await p.evaluate(async()=>{
 const name='vicefit-stage20c-'+Date.now(),today=day(),lib=exerciseLibrary(),open=()=>new Promise((resolve,reject)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>{r.result.createObjectStore('records');r.result.createObjectStore('control')};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 const a=await open(),b=await open(),out={},fail=async f=>{try{await f();return false}catch{return true}};let n=0,time=Date.now();
 try{
  const base=prepareBackup146(defaults()),map=records9(base);await commit9(a,delta9(new Map(),map),0,null);
  let seed=await trackingStorageRead208(a,today,lib);seed=await trackingStorageWrite208(a,seed.ticket,null,{today,library:lib,confirmed:true,migrate:true});
  const review=trackingReviewOpen210(base,JSON.stringify(aiRoutineExample207(today)),{today,id:'controller-stage212',start:today},lib),practice=trackingPracticeState212(base,review,2,today,lib);
  await trackingStorageWrite208(a,seed.ticket,JSON.stringify(practice),{today,library:lib,confirmed:true});
  const opts={date:today,today,library:lib,now:()=>time,newToken:()=>('durable-session212-'+(++n))};
  const first=await trackingSessionController212(trackingSessionDurable212(a,today,lib),{...opts,token:'durable-a212'}),stale=await trackingSessionController212(trackingSessionDurable212(b,today,lib),{...opts,token:'durable-b212'});
  first.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'0',seconds:'15',rpe:'8'},unit:'lb',done:true});first.change({action:'meta',values:{minutes:20,notes:'Durable partial'}});
  await first.saveDraft();stale.change({action:'meta',values:{notes:'Stale'}});out.stale=await fail(()=>stale.saveDraft())&&stale.snapshot().blocked;
  await stale.reopen(true);out.resume=stale.snapshot().session.model.exercises[0].rows[0].reps===0&&stale.snapshot().session.meta.notes==='Durable partial';
  const diskBefore=await read9(a);out.rejectPartial=await fail(()=>stale.saveWorkout({id:'durable-record212',confirmed:true}));out.unchanged=(await read9(a)).revision===diskBefore.revision;
  time++;await stale.saveWorkout({id:'durable-record212',confirmed:true,allowPartial:true});
  const reopened=await trackingSessionController212(trackingSessionDurable212(a,today,lib),{...opts,token:'durable-reload212'});out.partial=reopened.snapshot().session.source==='partial'&&reopened.snapshot().state.workouts[0].exercises[0].reps===0&&reopened.snapshot().state.workouts[0].xp===20;
  reopened.change({action:'set',i:0,j:1,changes:{weight:'30',reps:'12',seconds:'120'},unit:'lb',done:true});time++;await reopened.saveWorkout({id:'durable-record212',confirmed:true});
  const final=await trackingStorageRead208(b,today,lib),raw=await read9(b);out.complete=final.ok&&final.state.workouts.length===1&&final.state.workouts[0].status124==='complete'&&final.state.workouts[0].recordRevision199===2&&final.state.workouts[0].xp===20&&Object.keys(final.state.v9.trackingJournal199.drafts).length===0;
  out.undo=!!raw.undo208&&raw.undo===null;out.receipts=Array.isArray(final.state.v9.trackingReceipts208)&&final.state.v9.trackingReceipts208.length>0&&reopened.takeNotices().length===0;
  const military=trackingCFTForm214({date:today,kind:'full-practice',age:'21',sex:'male',altitude:false,recruit:false,grenade:'adjusted',mtc:'158',ammo:'115',manuf:'124',confirmFull:true,confirmOfficial:false},today);
  const record={action:'create',id:'durable-cft214',expectedRevision:0,confirmed:true,record:military.record,confirmFull:true,confirmOfficial:false};
  await reopened.militaryTest(record);const savedMil=await trackingStorageRead208(b,today,lib);
  out.militaryDurable=trackingMilitaryLedger204(savedMil.state).records.length===1&&savedMil.state.workouts.length===1&&savedMil.state.workouts[0].xp===20&&JSON.stringify(savedMil.state.v9.trackingReceipts208)===JSON.stringify(final.state.v9.trackingReceipts208);
  await reopened.militaryTest({action:'delete',id:'durable-cft214',expectedRevision:1,confirmed:true});const deletedMil=await trackingStorageRead208(b,today,lib);
  out.militaryDeleted=trackingMilitaryLedger204(deletedMil.state).revision===2&&trackingMilitaryLedger204(deletedMil.state).records.length===0&&deletedMil.state.workouts.length===1;
  const beforeRecovery=await reopened.backup(),undoMil=await reopened.reviewRecovery('undo');await reopened.confirmRecovery(undoMil,{confirmed:true,priorExported:true});
  const undoneMil=await trackingStorageRead208(b,today,lib);out.durableRecoveryUndo=trackingMilitaryLedger204(undoneMil.state).records.length===1&&trackingMilitaryLedger204(undoneMil.state).revision>2;
  const restoreMil=await reopened.reviewRecovery('restore',beforeRecovery);await reopened.confirmRecovery(restoreMil,{confirmed:true,priorExported:true});
  const restoredMil=await trackingStorageRead208(b,today,lib);out.durableRecoveryRestore=trackingMilitaryLedger204(restoredMil.state).records.length===0&&trackingMilitaryLedger204(restoredMil.state).revision>trackingMilitaryLedger204(undoneMil.state).revision&&JSON.stringify(restoredMil.state.v9.trackingReceipts208)===JSON.stringify(final.state.v9.trackingReceipts208)&&reopened.takeNotices().length===0;


  return out
 }finally{a.close();b.close();indexedDB.deleteDatabase(name)}
});
for(const [key,passed] of Object.entries(storage212))assert.equal(passed,true,'Stage 20C durable controller '+key);

// Stage 20E1: full root account route, not a single-session practice copy.
const root216=await p.evaluate(async()=>{
 const name='vicefit-stage20e1-'+Date.now(),today=day(),lib=exerciseLibrary(),open=()=>new Promise((resolve,reject)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>{r.result.createObjectStore('records');r.result.createObjectStore('control')};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 const a=await open(),b=await open(),out={},fail=async f=>{try{await f();return false}catch{return true}};let n=0;
 try{
  const base=prepareBackup146(defaults());base.name='Existing durable diary';base.days[today]={water:58};
  await commit9(a,delta9(new Map(),records9(base)),0,null);
  const seed=await trackingStorageRead208(a,today,lib),opts={today,library:lib,now:()=>Date.now(),newToken:()=>('durable-root216-'+(++n))};
  out.v1Fenced=await fail(()=>trackingRootController216(trackingSessionDurable212(a,today,lib),opts));
  await trackingStorageWrite208(a,seed.ticket,null,{today,library:lib,confirmed:true,migrate:true});
  const root=await trackingRootController216(trackingSessionDurable212(a,today,lib),opts),other=await trackingRootController216(trackingSessionDurable212(b,today,lib),opts);
  const source=aiRoutineExample207(today);source.plan.duration=180;source.plan.cycle=Array.from({length:180},(_,i)=>source.plan.cycle[i%4]);delete source.plan.dayNotes;
  const raw=JSON.stringify(source),start=shiftDate(today,-2),review=await root.reviewRoutine(raw,{id:'durable-campaign216',start}),stale=await other.reviewRoutine(raw,{id:'stale-campaign216',start}),before=await read9(a);
  out.review=review.trainingDays===135&&review.recoveryDays===45&&await fail(()=>root.activateRoutine({...review},true))&&await fail(()=>root.activateRoutine(review,false))&&(await read9(a)).revision===before.revision;
  await root.activateRoutine(review,true);const first=await trackingStorageRead208(b,today,lib);
  out.account=first.ok&&first.state.name===base.name&&first.state.days[today].water===58&&first.state.plan.id==='durable-campaign216';
  out.stale=await fail(()=>other.activateRoutine(stale,true))&&other.snapshot().blocked;
  await other.refresh(true);out.rest=await fail(()=>root.openSession(shiftDate(today,-1)));
  const c=await root.openSession(today);
  c.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'0',seconds:'15'},unit:'lb',done:true});c.change({action:'meta',values:{minutes:20,notes:'Root draft'}});
  out.dirty=await fail(()=>root.closeSession(c));await c.saveDraft();await root.closeSession(c);
  out.draftGuard=await fail(()=>root.reviewRoutine(raw,{id:'next-root216',start}))&&await fail(()=>c.saveDraft());
  const reopened=await trackingRootController216(trackingSessionDurable212(b,today,lib),opts),session=await reopened.openSession(today);
  out.reopen=session.snapshot().session.source==='draft'&&session.snapshot().session.model.exercises[0].rows[0].reps===0;
  await session.saveWorkout({confirmed:true,allowPartial:true,id:'root-real-workout216'});await reopened.closeSession(session);
  const newer=await reopened.reviewRoutine(raw,{id:'replacement216',start:today});await reopened.activateRoutine(newer,true);
  const disk=await trackingStorageRead208(a,today,lib);
  out.archived=disk.ok&&disk.state.plan.id==='replacement216'&&disk.state.v9.archives['durable-campaign216'].duration===180&&disk.state.workouts.length===1&&disk.state.workouts[0].id==='root-real-workout216'&&disk.state.days[today].water===58&&disk.state.name===base.name;
  out.staleSession=await fail(()=>root.openSession(today))&&root.snapshot().blocked;
  await root.refresh(true);out.reconcile=root.snapshot().revision===disk.ticket.revision&&root.snapshot().state.plan.id==='replacement216';
  return out
 }finally{a.close();b.close();indexedDB.deleteDatabase(name)}
});
for(const [key,passed] of Object.entries(root216))assert.equal(passed,true,'Stage 20E1 root durable '+key);

// Stage 20B: exercise the real primary database and startup in an isolated browser context.
const isolated211=await testContext(browser,{viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block',bypassCSP:true});
try{
 const q=await isolated211.newPage(),qErrors=[];q.on('pageerror',e=>qErrors.push(e.message));q.on('dialog',d=>d.accept());await q.goto(url);await settle(q);
 if(await q.locator('#tourSkip122').isVisible()){await q.locator('#tourSkip122').click();await settle(q)}
 assert.ok(await q.evaluate(()=>mutation124(()=>{state.name='Primary preflight fixture';state.days[day()]={water:12}},null,'fixture saved')));await settle(q);
 await q.evaluate(()=>show('settings'));
 await q.locator('#trackingPrepare211').click();await q.locator('#trackingPreflightBackup211').waitFor({state:'visible'});
 assert.match(await q.locator('#trackingReadiness211').textContent(),/Verified version 1 database/);
 const [preflight]=await Promise.all([q.waitForEvent('download'),q.locator('#trackingPreflightBackup211').click()]);
 assert.equal(preflight.suggestedFilename(),'VICEFIT-pre-upgrade-backup.json');
 const preflightText=await readFile(await preflight.path(),'utf8');
 assert.ok(await q.evaluate(async text=>{const a=await trackingBackupDecode209(text),b=await read9(db9);return a.sourceVersion===1&&!delta9(a.map,b.map).length&&a.state.days[day()].water===12},preflightText));
 const q2=await isolated211.newPage();q2.on('pageerror',e=>qErrors.push(e.message));await q2.goto(url);await settle(q2);
 assert.ok(await q2.evaluate(()=>mutation124(()=>{state.name='Other tab saved'},null,'fixture saved')));await settle(q2);
 await q.locator('#trackingPreflightBackup211').click();await poll(async()=>/Saved data changed/.test(await q.locator('#trackingPreflightStatus211').textContent()),'preflight stale after another tab writes');
 await q.reload();await settle(q);
 // Exact record byte conflicts count even without a revision increment.
 await q2.evaluate(async()=>{const raw=await read9(db9),meta=JSON.parse(raw.map.get('meta'));meta.name='Same revision outside edit';await new Promise((resolve,reject)=>{const tx=db9.transaction('records','readwrite');tx.objectStore('records').put(JSON.stringify(meta),'meta');tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)})});
 assert.equal(await q.evaluate(()=>mutation124(()=>{state.name='Should not overwrite'},null,'fixture saved')),false);
 assert.equal(await q.evaluate(async()=>JSON.parse((await read9(db9)).map.get('meta')).name),'Same revision outside edit');
 await q.reload();await settle(q);await q2.reload();await settle(q2);
 const migration=await q2.evaluate(async()=>{const first=await trackingStorageRead208(db9),before=await read9(db9),review=await trackingPrimaryReview211(db9,before.map,before.revision);let forged=false;try{await trackingPrimaryReviewCheck211(db9,{...review})}catch{forged=true}
  const exported=await trackingPrimaryReviewCheck211(db9,review),backup=await trackingBackupDecode209(exported);if(delta9(before.map,backup.map).length)throw Error('Backup mismatch');
  // Explicit migration ONLY in this isolated test database, never exposed in the UI.
  const next=await trackingStorageWrite208(db9,first.ticket,null,{confirmed:true,migrate:true});
  return {forged,version:next.ticket.version,revision:next.ticket.revision,records:next.ticket.records,priorRevision:before.revision};
 });
 assert.ok(migration.forged&&migration.version===2&&migration.revision===migration.priorRevision+1);
 assert.equal(await q.evaluate(()=>mutation124(()=>{state.name='Stale legacy write'},null,'fixture saved')),false);
 assert.ok(await q.evaluate(async()=>{const disk=await read9(db9);try{await commit9(db9,[],disk.revision,null);return false}catch(e){return /Newer tracking storage/.test(e.message)}}),'legacy writer cannot write even with current revision');
 await q.reload();await q.locator('#workspaceExit218').click();await q.locator('#trackingVerified211').waitFor({state:'visible'});
 assert.equal(await q.locator('#recoverFile9').count(),0);assert.equal(await q.locator('#trackingRaw211').isVisible(),true);
 assert.ok(await q.evaluate(()=>loadBlocked9&&!dbReady9&&trackingReadOnly211&&storageMode9==='readonly'&&document.querySelector('.nav').inert));
 await q.locator('#trackingResultsOpen213').click();await q.locator('#resultsTitle213').waitFor({state:'visible'});assert.match(await q.locator('#resultsTitle213').textContent(),/Read-only saved database snapshot/);
 assert.equal(await q.locator('[data-results-delete213]').count(),0);await q.locator('[data-results-tab213="military"]').click();assert.equal(await q.locator('#militaryAdd214').count(),0);assert.equal(await q.locator('[data-results-tab213="recovery"]').count(),0);await q.locator('[data-results-tab213="rewards"]').click();assert.ok(await q.locator('[data-reward-total213="Total XP"]').isVisible());
 await q.locator('[data-results-tab213="history"]').click();assert.match(await q.locator('.tracking-results213').textContent(),/No saved workouts/);await q.locator('#resultsBack213').click();assert.equal(await q.locator('#resultsTitle213').count(),0);
 assert.ok(await q.evaluate(async({revision,records})=>{const disk=await read9(db9);return disk.revision===revision&&!delta9(disk.map,new Map(JSON.parse(records))).length},migration),'read-only results leave database exactly unchanged');

 assert.ok(await q.evaluate(async()=>{try{await replaceDatabase127(prepareBackup146(defaults()));return false}catch(e){return /read-only/.test(e.message)}}),'direct legacy replacement rejected');
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'tracking recovery reflow '+width)}
 const [verified]=await Promise.all([q.waitForEvent('download'),q.locator('#trackingVerified211').click()]);
 assert.equal(verified.suggestedFilename(),'VICEFIT-verified-backup-v2.json');
 assert.ok(await q.evaluate(async ({text,records,revision})=>{const decoded=await trackingBackupDecode209(text),disk=await read9(db9);return decoded.sourceVersion===2&&decoded.state.name==='Same revision outside edit'&&decoded.state.days[day()].water===12&&disk.revision===revision&&!delta9(disk.map,decoded.map).length&&!delta9(disk.map,new Map(JSON.parse(records))).length},{text:await readFile(await verified.path(),'utf8'),records:migration.records,revision:migration.revision}));
 const [diagnostic]=await Promise.all([q.waitForEvent('download'),q.locator('#trackingRaw211').click()]);assert.equal(JSON.parse(await readFile(await diagnostic.path(),'utf8')).format,'VICEFIT-raw-recovery');
 // Unknown schema is quarantined, not eligible for the old restore pathway.
 await q2.evaluate(()=>new Promise((resolve,reject)=>{const tx=db9.transaction('records','readwrite');tx.objectStore('records').put('{"version":99}',TRACKING_STORAGE_KEY208);tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)}));
 await q.reload();await q.locator('#trackingRaw211').waitFor({state:'visible'});assert.equal(await q.locator('#trackingVerified211,#recoverFile9').count(),0);assert.match(await q.locator('#recovery9').textContent(),/recovery required/i);
 const [corrupt]=await Promise.all([q.waitForEvent('download'),q.locator('#trackingRaw211').click()]);const recovered=JSON.parse(await readFile(await corrupt.path(),'utf8'));assert.equal(new Map(recovered.records).get('schema:tracking208'),'{"version":99}');
 assert.ok(await q.evaluate(async ({revision})=>{const disk=await read9(db9);return disk.revision===revision&&disk.map.get(TRACKING_STORAGE_KEY208)==='{"version":99}'},migration));
 assert.deepEqual(qErrors,[]);
}finally{await isolated211.close()}
// One-time setup from a reviewed file uses the real primary storage guards.
const setup237=await testContext(browser,{viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'});
try{
 const q=await setup237.newPage();q.on('dialog',d=>d.accept());await q.goto(url);await settle(q);
 if(await q.locator('#tourSkip122').isVisible()){await q.locator('#tourSkip122').click();await settle(q)}
 await q.evaluate(()=>show('planner'));
 const tomorrow=await q.evaluate(()=>shiftDate(day(),1));
 await q.locator('#importRoutine8').setInputFiles({name:'routine.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(portable206.input))});
 await q.locator('#reviewMeta210 input[name=start]').fill(tomorrow);
 await q.locator('#startPlan237').click();await q.locator('#cancelSetup237').click();
 await q.locator('#startPlan237').click();
 const setupBackup=q.locator('#inlinetrackingPreflightBackup211');
 await setupBackup.waitFor({state:'visible'});
 assert.equal(await q.locator('#inlinetrackingActivate235').isEnabled(),false);
 const [backup]=await Promise.all([q.waitForEvent('download'),setupBackup.click()]);
 assert.equal(await backup.failure(),null);
 await q.locator('#inlinetrackingKeep235').check();await q.locator('#inlinetrackingActivate235').click();
 await q.locator('#workspaceActivate218').waitFor({state:'visible'});
 assert.equal(await q.locator('#workspaceStart218').inputValue(),tomorrow);
 await q.locator('#workspaceActivate218').click();await q.locator('#workspaceDay218').waitFor({state:'visible'});
 assert.ok((await q.locator('#workspaceDay218').textContent()).includes(tomorrow));
 // Use real controller, committed prior sets and a separate in-memory diary.
 await q.evaluate(async()=>{
 
 const today='2026-12-15',first='2026-12-08',lib=exerciseLibrary(),ck=(v,l)=>v||(()=>{throw Error(l)})();
 const initial=trackingMigration208(records9(prepareBackup146(defaults())),today,lib).state;
 const plan={id:'bench-source',name:'Bench week',start:first,duration:8,programMode:true,carryMode:'prescribed',cycle:['a','','','','','','','b'],templates:[12,10].map((reps,k)=>({id:k?'b':'a',name:'Strength',exercises:[{name:'Bench Press',sets:3,weight:0,reps}]})),trackingModes139:{'bench press':'weighted'}};
 const raw=JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan});
 const pv=trackingRoutinePreview206(initial,raw,{today,id:'bench-test',start:first},lib);
 const state=JSON.parse(trackingRoutineActivate206(initial,pv,{today,confirmed:true},lib).next);
 let n=0;const token=()=>'bench-token-'+(++n),store=trackingSessionMemory212(state,today,lib);
 const open=(date=today,adapter=store)=>trackingSessionController212(adapter,{date,today,token:token(),library:lib,newToken:token,now:()=>Date.parse(date+'T12:00:00Z')});
 const rows=c=>c.snapshot().session.model.exercises[0].rows;
 const a=await open(first);
 ck(rows(a).every(x=>x.weight===0)&&!a.progression(0).actionable,'first week has no invented history');
 a.change({action:'meta',values:{minutes:25}});
 for(let j=0;j<3;j++)a.change({action:'set',i:0,j,changes:{weight:'140',reps:'12'},unit:'lb',done:true});
 await a.saveWorkout({id:'bench-record',confirmed:true});

 const controller=await open(),host=document.createElement('div');
 document.querySelector('#primaryWorkspace235').replaceChildren(host);
 trackingRenderSession212(host,{primary:true,workspace:true,controller,today,library:lib,unit:'lb',message:'',pending:false},()=>{});
 });
 const bench=q.locator('[data-session-exercise212="0"]');
 assert.match(await bench.innerText(),/Previous weight\s+140 lb/);
 assert.match(await bench.innerText(),/Suggested weight\s+145 lb/);
 assert.equal(await q.locator('#session212-0-0-weight').inputValue(),'140');
 await q.locator('#sessionUnit212').selectOption('kg');
 assert.match(await bench.innerText(),/Suggested weight\s+65\.77\d? kg/);
 await q.locator('#sessionUnit212').selectOption('lb');
 await q.locator('[data-session-progress212="0"]').click();
 for(let j=0;j<3;j++){
  assert.equal(await q.locator('#session212-0-'+j+'-weight').inputValue(),'145');
  assert.equal(await q.locator('#session212-0-'+j+'-reps').inputValue(),'10');
 }
 assert.equal(await q.locator('[data-session-progress212]').count(),0);
 const details239=q.locator('#sessionMeta212');
 await details239.locator('[name=minutes]').fill('20');
 await details239.locator('[name=deload]').check();
 await details239.locator('button[type=submit]').click();
 assert.equal(await q.locator('#sessionCarry212').isDisabled(),true);
 for(let j=0;j<3;j++){
  assert.equal(await q.locator('#session212-0-'+j+'-weight').inputValue(),'0');
  assert.equal(await q.locator('#session212-0-'+j+'-reps').inputValue(),'10');
 }
 assert.doesNotMatch(await bench.innerText(),/Suggested weight|Previous weight/);
 await q.evaluate(async()=>{
  const today=day(),library=exerciseLibrary();
  const plan={id:'aerobic-source',name:'Easy aerobic',start:today,duration:2,cycle:['a',''],carryMode:'prescribed',templates:[{id:'a',name:'Easy aerobic endurance',exercises:[{name:'Easy Run',sets:1,reps:1,weight:0}]}],trackingModes139:{'easy run':'weighted'}};
  const raw=JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan});
  const initial=trackingMigration208(records9(prepareBackup146(defaults())),today,library).state;
  const preview=trackingRoutinePreview206(initial,raw,{today,start:today,id:'exercise240'},library);
  const saved=JSON.parse(trackingRoutineActivate206(initial,preview,{today,confirmed:true},library).next);
  const controller=await trackingSessionController212(trackingSessionMemory212(saved,today,library),{today,date:today,library,token:'cardio240'});
  const host=document.createElement('div');document.querySelector('#primaryWorkspace235').replaceChildren(host);
  trackingRenderSession212(host,{primary:true,workspace:true,controller,today,library,unit:'lb',message:'',pending:false},()=>{});
 });
 assert.equal(await q.locator('#sessionMeta212 select[name=activity]').inputValue(),'Cardio');
 const runner263=q.locator('#sessionMeta212');
 await runner263.locator('[name=minutes]').fill('25');
 await runner263.locator('[name=runDistance263]').fill('3');
 await runner263.locator('[name=runTime263]').fill('24:30');
 assert.match(await q.locator('#pace263').textContent(),/8:10/);
 await runner263.locator('button[type=submit]').click();
 assert.equal(await runner263.locator('[name=runTime263]').inputValue(),'24:30');
 assert.match(await q.locator('#sessionStatus212').textContent(),/Session details applied/);
 console.log('PASS',engine.name(),'planned distance, duration and pace');
 // A saved clock includes the final partial minute of a timed military run.
 await q.evaluate(async()=>{
  const today=day(),library=exerciseLibrary(),name='3-mile PFT run (timed)';
  const plan={id:'clock-source',name:'PFT',start:today,duration:2,cycle:['a',''],carryMode:'prescribed',templates:[{id:'a',name:'Test',exercises:[{name,sets:1,reps:1470,weight:0}]}],trackingModes139:{[name.toLowerCase()]:'timed'}};
  const raw=JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan});
  const initial=trackingMigration208(records9(prepareBackup146(defaults())),today,library).state;
  const preview=trackingRoutinePreview206(initial,raw,{today,start:today,id:'clock271'},library);
  const saved=JSON.parse(trackingRoutineActivate206(initial,preview,{today,confirmed:true},library).next);
  let now=Date.now();
  const controller=await trackingSessionController212(trackingSessionMemory212(saved,today,library),{today,date:today,library,token:'time271',now:()=>now});
  controller.change({action:'clock'});now+=1470000;controller.change({action:'clock'});
  const host=document.createElement('div');document.querySelector('#primaryWorkspace235').replaceChildren(host);
  trackingRenderSession212(host,{primary:true,workspace:true,controller,today,library,unit:'lb',message:'',pending:false},()=>{});
 });
 await q.locator('#sessionUseClock212').click();
 assert.equal(await runner263.locator('[name=minutes]').inputValue(),'25');
 assert.equal(await runner263.locator('[name=activity]').inputValue(),'Cardio');
 console.log('PASS',engine.name(),'military run and partial clock minute');
 await q.evaluate(async()=>{
  const today=day(),library=exerciseLibrary(),names=['Easy Run (timed)','Tempo Run (timed)'];
  const plan={id:'tie-source',name:'Two runs',start:today,duration:2,cycle:['a',''],carryMode:'prescribed',templates:[{id:'a',name:'Runs',exercises:names.map(name=>({name,sets:1,reps:600,weight:0}))}],trackingModes139:Object.fromEntries(names.map(n=>[n.toLowerCase(),'timed']))};
  const raw=JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan});
  const initial=trackingMigration208(records9(prepareBackup146(defaults())),today,library).state;
  const preview=trackingRoutinePreview206(initial,raw,{today,start:today,id:'runs272'},library);
  const saved=JSON.parse(trackingRoutineActivate206(initial,preview,{today,confirmed:true},library).next);
  const controller=await trackingSessionController212(trackingSessionMemory212(saved,today,library),{today,date:today,library,token:'match272'});
  for(let i=0;i<2;i++)controller.change({action:'set',i,j:0,unit:'lb',done:true,changes:{seconds:'600'}});
  const host=document.createElement('div');document.querySelector('#primaryWorkspace235').replaceChildren(host);
  trackingRenderSession212(host,{primary:true,workspace:true,controller,today,library,unit:'lb',message:'',pending:false},()=>{});
 });
 await runner263.locator('[name=minutes]').fill('20');
 await runner263.locator('[name=runDistance263]').fill('1');
 await runner263.locator('[name=runTime263]').fill('10:00');
 await runner263.locator('button[type=submit]').click();
 await q.locator('#sessionSaveWorkout212').click();
 assert.match(await q.locator('#sessionStatus212').textContent(),/Multiple runs/);
 await runner263.locator('[name=runName272]').selectOption('Tempo Run (timed)');
 await runner263.locator('button[type=submit]').click();
 assert.equal(await runner263.locator('[name=runName272]').inputValue(),'Tempo Run (timed)');
 assert.match(await q.locator('#sessionStatus212').textContent(),/Session details applied/);
 console.log('PASS',engine.name(),'equal times require a journal exercise selection');
 await q.evaluate(async()=>{
  const today=day(),library=exerciseLibrary(),names=['Plank (timed)','Easy Run (timed)'];
  const plan={id:'tie-source',name:'Two runs',start:today,duration:2,cycle:['a',''],carryMode:'prescribed',templates:[{id:'a',name:'Runs',exercises:names.map(name=>({name,sets:1,reps:600,weight:0}))}],trackingModes139:Object.fromEntries(names.map(n=>[n.toLowerCase(),'timed']))};
  const raw=JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan});
  const initial=trackingMigration208(records9(prepareBackup146(defaults())),today,library).state;
  const preview=trackingRoutinePreview206(initial,raw,{today,start:today,id:'runs272'},library);
  const saved=JSON.parse(trackingRoutineActivate206(initial,preview,{today,confirmed:true},library).next);
  const controller=await trackingSessionController212(trackingSessionMemory212(saved,today,library),{today,date:today,library,token:'match272'});
  window.partial274=controller;controller.change({action:'set',i:0,j:0,unit:'lb',done:true,changes:{seconds:'300'}});
  const host=document.createElement('div');document.querySelector('#primaryWorkspace235').replaceChildren(host);
  trackingRenderSession212(host,{primary:true,workspace:true,controller,today,library,unit:'lb',message:'',pending:false},()=>{});
 });

 const activity274=runner263.locator('[name=activity]');
 assert.equal(await activity274.inputValue(),'Automatic');
 await runner263.locator('[name=minutes]').fill('5');
 await activity274.selectOption('Focus');
 await runner263.locator('button[type=submit]').click();
 assert.equal(await activity274.inputValue(),'Focus');
 assert.equal(await q.evaluate(()=>window.partial274.previewCommit().parts123.Focus),5);
 await activity274.selectOption('Automatic');
 await runner263.locator('button[type=submit]').click();
 assert.equal(await q.evaluate(()=>window.partial274.previewCommit().parts123.Strength),5);
 console.log('PASS',engine.name(),'partial workout activity override and reset');
}finally{await setup237.close()}
// Stage 20E4: opt-in primary migration through actual controls, then integrated account.
const primary235=await testContext(browser,{viewport:{width:390,height:844},hasTouch:true,serviceWorkers:engine===chromium?'allow':'block',bypassCSP:true});
try{
 const q=await primary235.newPage(),errors235=[];q.on('pageerror',e=>errors235.push(e.message));q.on('dialog',d=>d.accept());await q.goto(url);await settle(q);
 if(await q.locator('#tourSkip122').isVisible()){await q.locator('#tourSkip122').click();await settle(q)}
 assert.ok(await q.evaluate(()=>mutation124(()=>{state.name='Primary migration fixture';state.days[day()]={water:24}},null,'fixture saved')));await settle(q);
 const old=await primary235.newPage();old.on('pageerror',e=>errors235.push(e.message));await old.goto(url);await settle(old);await q.bringToFront();
 await q.evaluate(()=>show('settings'));await q.locator('#trackingPrepare211').click();await q.locator('#trackingPreflightBackup211').waitFor({state:'visible'});
 assert.equal(await q.locator('#trackingActivate235').isEnabled(),false);
 const [backup]=await Promise.all([q.waitForEvent('download'),q.locator('#trackingPreflightBackup211').click()]);
 const text=await readFile(await backup.path(),'utf8');
 const initial=await q.evaluate(async text=>{const d=await trackingBackupDecode209(text),b=await read9(db9);if(d.sourceVersion!==1||delta9(d.map,b.map).length)throw Error('Backup mismatch');return {revision:b.revision,map:JSON.stringify([...b.map])}},text);
 await q.locator('#trackingKeep235').check();
 await q.evaluate(()=>localStorage.setItem('vicefit.restEnd',String(Date.now()+60000)));
 await q.locator('#trackingActivate235').click();await poll(async()=>/Finish or discard/.test(await q.locator('#trackingPreflightStatus211').textContent()),'active legacy timer blocks upgrade');
 assert.equal(await q.evaluate(async()=> (await read9(db9)).revision),initial.revision);
 await q.evaluate(()=>localStorage.removeItem('vicefit.restEnd'));
 await q.locator('#trackingActivate235').click();await q.locator('#workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const d=await read9(db9),changes=delta9(new Map(JSON.parse(before.map)),d.map);return d.revision===before.revision+1&&changes.length===2&&changes.every(([k])=>k==='meta'||k===TRACKING_STORAGE_KEY208)},initial));
 assert.equal(await old.evaluate(()=>mutation124(()=>{state.name='Stale legacy overwrite'},null,'fixture')),false);
 // Utility checkpoint compare-and-swap is independent from record revision.
 assert.ok(await q.evaluate(async()=>{const before=await read9(db9),empty=await trackingUtilityStore235(db9),raw=JSON.stringify({gps:null,timer:{start:Date.now(),pause:null,rounds:1,work:60,rest:0}});if(empty!==null)return false;await trackingUtilityStore235(db9,null,raw);let rejected=false;try{await trackingUtilityStore235(db9,null,null)}catch{rejected=true}await trackingUtilityStore235(db9,raw,null);const after=await read9(db9);return rejected&&before.revision===after.revision&&!delta9(before.map,after.map).length}));
 await q.locator('#workspaceTitle218').waitFor({state:'visible'});
 const host=q.locator('#primaryWorkspace235'),pick=id=>host.locator('#'+id),status=(id,re)=>poll(async()=>re.test(await pick(id).textContent()),id+' '+re);
 const tab244=async name=>{
  const b=host.locator('[data-tab244="'+name+'"]');
  await b.waitFor({state:'visible',timeout:6000});
  assert.ok(await b.evaluate(b=>{const r=b.getBoundingClientRect();return !b.closest('[inert]')&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}),name+' owns its tap target');
  await b.tap({timeout:4000});
  assert.equal(await b.getAttribute('aria-current'),'page');
  assert.equal(await pick('workspaceTitle218').getAttribute('data-current244'),name);
  const target={Today:'#todayTrain244',Train:'#workspaceReview218',Nutrition:'[data-open244="workspaceFood228"]',Character:'[data-open244="lab-character243"]',More:'#workspaceSettings223'}[name];
  assert.ok(await host.locator(target).isVisible(),name+' destination visible');
  assert.equal(await q.locator('.nav:visible').count(),1);
  assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' fits viewport')
 };
 const nav244=async()=>{
  const before=await q.evaluate(async()=>{const d=await read9(db9);return JSON.stringify([d.revision,[...d.map],d.undo208])});
  for(const width of [320,390,430]){
   await q.setViewportSize({width,height:844});
   await q.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
   for(const name of ['Train','Nutrition','Character','Today','More'])await tab244(name)
  }
  assert.equal(await q.evaluate(async()=>{const d=await read9(db9);return JSON.stringify([d.revision,[...d.map],d.undo208])}),before);
  await q.setViewportSize({width:390,height:844});
  console.log('PASS '+engine.name()+' saved navigation, 15 tap targets and unchanged storage')
 };
 assert.ok(await pick('todayTrain244').isVisible());
 await nav244();
 await tab244('More');await pick('toolQuery246').fill('water');await pick('toolHits246').locator('button').first().click();await pick('workspaceBodyTitle226').waitFor({state:'visible',timeout:4500});await pick('workspaceBodyBack226').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await tab244('More');await pick('quickStart245').locator('summary').click();assert.equal(await pick('quickStart245').locator('li').count(),6);
 await pick('tour259').click();
 for(let step=1;step<=6;step++){
  assert.match(await pick('tourBody259').locator('h3').textContent(),new RegExp('Step '+step+' of 6'));
  if(step<6)await pick('next259').click()
 }
 await pick('prev259').click();await pick('skip259').click();assert.ok(await pick('tour259').isVisible());
 await tab244('Nutrition');await host.locator('[data-open244="workspaceFood228"]').tap();await pick('workspaceFoodTitle228').waitFor({state:'visible'});
 await pick('workspaceFoodBack228').click();await tab244('Character');await host.locator('[data-open244="lab-character243"]').tap();await pick('back243').click();
 await tab244('Today');await pick('todayTrain244').tap();assert.ok(await pick('workspaceReview218').isVisible());await tab244('More');

 assert.match(await pick('workspaceTitle218').textContent(),/Saved account/);assert.equal(await pick('workspaceExit218').textContent(),'Close account');
 assert.match(await host.textContent(),/Changes are written to your saved account/);
 // Capture-phase integration: only the exact verified mount is exempt from
 // the legacy storage lock; legacy controls and ID lookalikes stay blocked.
 assert.deepEqual(await q.evaluate(()=>{
  const verified=$('primaryWorkspace235'),legacy=document.querySelector('main>section'),inside=document.createElement('div'),outside=document.createElement('div');
  outside.id='primaryWorkspace235';verified.append(inside);legacy.append(outside);
  const events=['click','submit','change','input'],fire=(el,type)=>el.dispatchEvent(new Event(type,{bubbles:true,cancelable:true}));
  try{
   const open=events.map(type=>fire(inside,type)),blocked=events.map(type=>fire(outside,type));
   const prior=exclusive129;exclusive129=true;let exclusive;try{exclusive=events.map(type=>fire(inside,type))}finally{exclusive129=prior}
   return {open,blocked,exclusive,legacyReady:dbReady9,legacyLocked:loadBlocked9}
  }finally{inside.remove();outside.remove()}
 }),{open:[true,true,true,true],blocked:[false,false,false,false],exclusive:[false,false,false,false],legacyReady:false,legacyLocked:true});

 const raw=await q.evaluate(()=>{
  const sample=aiRoutineExample207(day());
  sample.plan.templates[1].exercises.push({...sample.plan.templates[0].exercises[2]});
  return JSON.stringify(sample)
 }),today=await q.evaluate(()=>day()),start=await q.evaluate(()=>shiftDate(day(),-2));
 // Run the actual upgraded account controls and storage, separate from legacy tests.
 const tool243=async key=>{await pick('lab-'+key+'243').click();await pick('labTitle243').waitFor({state:'visible',timeout:5000})};
 const close243=async()=>{await pick('back243').click();await pick('workspaceTitle218').waitFor({state:'visible',timeout:5000})};
 const saved243=()=>status('note243',/Saved to your account/);
 await tool243('memory');await pick('lookup243').fill('zzznomatch');assert.match(await pick('result243').textContent(),/No matching working sets/);await close243();
 await tool243('storage');await pick('verify243').click();await status('note243',/Verified saved records/);await close243();
 await tool243('charts');await pick('metric243').selectOption('overall');assert.equal(await pick('plotArea243').locator('svg').count(),1);await close243();
 await tool243('rules');await pick('name243').fill('Goblet Squat');
 await pick('seconds243').fill('135');await pick('priority243').selectOption('favorite');await pick('prefs243').click();await saved243();await close243();
 await tool243('rules');await pick('name243').fill('Goblet Squat');assert.equal(await pick('seconds243').inputValue(),'135');assert.equal(await pick('priority243').inputValue(),'favorite');await close243();
 await tool243('rules');await pick('customName243').fill('Sample static hold');await pick('customMode243').selectOption('timed');
 await pick('register243').click();await saved243();await close243();
 console.log('PASS',engine.name(),'saved integrity report, XP chart, generator preference and exercise rest persistence');
 await tool243('gear');await pick('equipment243').selectOption('home');await pick('profile243').fill('Home 257');
 await pick('storeGear243').click();await saved243();await close243();
 await tool243('split');await pick('auto257').locator('summary').click();
 await pick('equipment243').selectOption({label:'Home 257'});await pick('build243').click();
 assert.equal(await pick('rotation243').locator('section').count(),7,await pick('note243').textContent());
 assert.equal(await pick('rotation243').getByPlaceholder('Bench Press').count(),15);
 const linked260=pick('rotation243').locator('section').nth(2);
 await linked260.locator('select').selectOption({index:1});
 assert.equal(await linked260.getByPlaceholder('Bench Press').first().isVisible(),false);
 await linked260.locator('select').selectOption({index:0});
 assert.equal(await linked260.getByPlaceholder('Bench Press').first().isVisible(),true);
 await close243();
 await tool243('pft');await pick('aim243').fill('21 pull-ups');await pick('storeGoal243').click();await saved243();
 assert.match(await pick('tool243').textContent(),/0 days remaining/);
 for(const [key,value] of Object.entries({scoreAge10:21,scorePull10:10,scorePlank10:180,scoreTime10:1440}))await pick(key+'saved').fill(String(value));
 await pick('scorePFT10saved').click();assert.match(await pick('pftResult10saved').textContent(),/ = /);
 await pick('storePft243').click();await saved243();await close243();
 await tool243('pft');assert.match(await pick('tool243').textContent(),/10 pull-ups/);await close243();
 await tool243('report');assert.match(await pick('tool243').textContent(),/28-day performance/);
 await pick('target243').fill('200');await pick('trend243').click();assert.match(await pick('result243').textContent(),/Relative strength/);await close243();
 console.log('PASS '+engine.name()+' saved gear, automatic split, PFT scoring and history, test countdown and training reports');
 await tool243('plates');await pick('plates243').click();await status('note243',/140 lb loaded/);assert.match(await pick('result243').textContent(),/Warm-up examples/);await close243();
 await tool243('plates');await pick('target243').fill('245');await pick('bar243').fill('45');await pick('inventory243').fill('45,10,5');await pick('plates243').click();await status('note243',/245 lb loaded/);await close243();
 await tool243('military');await pick('test243').selectOption('Both');await pick('generate243').click();assert.equal(await pick('result243').locator('section').count(),16);await close243();
 await tool243('rules');await pick('name243').fill('Bench Press');await pick('method243').selectOption('percent');await pick('setRule243').click();await saved243();assert.match(await pick('result243').textContent(),/75%/);await pick('result243').getByText('Remove',{exact:true}).click();await poll(async()=>!(await pick('result243').textContent()).includes('bench press'),'saved rule removed');await close243();
 await tool243('measure');await pick('waist243').fill('32');await pick('measure243').click();await saved243();assert.equal(await pick('waist243').inputValue(),'32');await close243();
 await tool243('ruck');await pick('minutes243').fill('60');await pick('load243').fill('35');await pick('distance243').fill('4');await pick('record243').click();await saved243();assert.match(await pick('result243').textContent(),/60 min/);await close243();
 await tool243('search');await pick('query243').fill('Bench Press');
 await pick('result243').getByRole('button',{name:/^Exercise · Bench Press ·/}).click();
 const detail262=pick('result243').locator('details');
 await detail262.locator('canvas').waitFor({state:'visible'});
 assert.match(await detail262.innerText(),/At home — Dumbbell Bench Press · No equipment — Push-up/);
 await close243();
 await tool243('search');await pick('query243').fill('ruck');await pick('find243').click();assert.match(await pick('result243').textContent(),/Ruck/);await close243();
 await tool243('character');await pick('equip243').click();await saved243();
 await pick('targets243').locator('summary').click();await pick('goalName243').fill('Personal best');await pick('goalTarget243').fill('30');await pick('addGoal243').click();
 await pick('clearPin243').waitFor({state:'attached',timeout:5000});await close243();
 await tool243('rules');await pick('name243').fill('Bench Press');await pick('tool243').getByText('Exercise preferences & renaming',{exact:true}).click();await pick('startLoad243').fill('110');await pick('range243').check();await pick('saveProfile243').click();await saved243();await pick('name243').fill('Bench Press');assert.equal(await pick('startLoad243').inputValue(),'110');assert.ok(await pick('range243').isChecked());await close243();
 await tool243('muscle');await host.locator('[data-muscle8="Chest"]').first().press('Enter');assert.match(await pick('detail243').textContent(),/Chest/);await close243();
 await tool243('photo');await pick('image243').setInputFiles(resolve(root,'icon-192.png'));await pick('upload243').click();await saved243();await pick('lastImg243').waitFor({state:'visible'});await pick('removePhoto243').click();await pick('lastImg243').waitFor({state:'detached'});await close243();
 await tool243('export');
 for(const type of ['food','activity','progression']){
  const [download]=await Promise.all([q.waitForEvent('download'),pick(type+'243').click()]);
  assert.match(await readFile(await download.path(),'utf8'),/^"date"/)
 }
 await close243();
 await tool243('split');await pick('rotation243').getByText('Add exercise',{exact:true}).click();await pick('rotation243').getByPlaceholder('Bench Press').fill('Bench Press');
 await pick('tool243').getByText('Deload and 1RM schedule',{exact:true}).click();await pick('deload243').check();await pick('interval243').fill('4');
 await pick('addTest243').click();await pick('tests243').locator('input').first().fill('3');await pick('tests243').locator('input').last().fill('Bench Press');
 await pick('day243').click();await pick('preview243').click();await pick('workspaceReviewSummary218').waitFor({state:'visible',timeout:5000});assert.match(await pick('workspaceReviewSummary218').textContent(),/28 workouts/);await pick('workspaceCancel218').click();await pick('workspaceActivate218').waitFor({state:'detached'});
 await tab244('More');
 await pick('guide242').locator('summary').click();
 assert.match(await pick('prompt242').inputValue(),/routine format version 2/);
 await pick('version242').selectOption('1');
 assert.equal(await pick('prompt242').inputValue(),await q.evaluate(()=>aiRoutineGuide207(1).prompt));
 await pick('version242').selectOption('2');
 await pick('copy242').click();await status('copied242',/Copied|selected/);
 await pick('apple242').locator('summary').click();
 const summary242={format:'vicefit-health-v1',days:{[today]:{waterFlOz:88}},workouts:[{id:'browser242',date:today,activity:'Health jog',minutes:20}]};
 await pick('healthFile242').setInputFiles({name:'summary.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(summary242))});
 await status('healthStatus242',/Added 0 measurements and 1 workout/);
 assert.match(await pick('healthRows242').textContent(),/Health jog/);
 await pick('healthRows242').getByText('Delete imported workout',{exact:true}).click();await status('healthStatus242',/Imported workout removed/);
 assert.equal(await pick('healthRows242').textContent(),'');
 await pick('healthFile242').setInputFiles({name:'again.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(summary242))});
 await status('healthStatus242',/Added 0 measurements and 1 workout/);
 await pick('clearHealth242').click();await status('healthStatus242',/Imported workouts cleared/);
 assert.equal(await pick('healthRows242').textContent(),'');
 // Prove the migrated real account can review the routine without mutating
 // anything, then independently exercise the actual textarea/date controls.
 assert.ok(await q.evaluate(async ({raw,start})=>{const before=await read9(db9),root=await trackingRootController216(trackingSessionDurable212(db9,day(),exerciseLibrary()),{today:day(),library:exerciseLibrary()});const review=await root.reviewRoutine(raw,{id:'primary-probe235',start});const after=await read9(db9);return review.trainingDays===3&&trackingPrimarySame211(before,after)}, {raw,start}));
 await q.bringToFront();
 // Stage 23: disconnect the actual primary account before routine import,
 // draft/commit, diary changes, rewards, backup and recovery. Chromium also
 // exercises genuine cached cold reloads; WebKit tests existing-page writes.
 if(engine===chromium)await poll(()=>q.evaluate(()=>!!navigator.serviceWorker.controller),'primary verified service worker control');
 await primary235.setOffline(true);
 assert.equal(await q.evaluate(async()=>{try{await fetch('/offline-probe-236',{cache:'no-store'});return false}catch{return true}}),true,'primary browser cannot reach the server');
 await q.locator('#primaryWorkspace235 details:has(#workspaceRoutine218) summary').click();await pick('workspaceRoutine218').fill('{');await pick('workspaceReview218').click();try{await status('workspaceStatus218',/Invalid JSON routine/)}catch(e){throw Error('Primary malformed review: '+await pick('workspaceStatus218').textContent()+'; page errors: '+JSON.stringify(errors235),{cause:e})}
 assert.equal(await pick('workspaceReviewSummary218').count(),0);
 const dir237=await mkdtemp(resolve(tmpdir(),'vicefit-'));
 try{
  const path=resolve(dir237,'plan.json');await writeFile(path,raw);
  await pick('planFile237').waitFor({state:'visible'});await poll(()=>pick('planFile237').isEnabled(),'picker enabled');await pick('planFile237').setInputFiles(path);
  await poll(async()=>await pick('workspaceRoutine218').inputValue()===raw||/Cannot read this routine/.test(await pick('workspaceStatus218').textContent()),'offline picker result');
  if(engine===webkit&&await pick('workspaceRoutine218').inputValue()!==raw){
   // WebKit's offline emulator can block local Blob reads as well as HTTP.
   // Require a clean rejection. Block all HTTP(S) independently during the retry.
   assert.equal(await pick('workspaceActivate218').count(),0);
   assert.equal(await pick('workspaceRoutine218').inputValue(),'');
   const block237=route=>route.abort('internetdisconnected');
   const http237=/^https?:/;
   await primary235.route(http237,block237);
   await primary235.setOffline(false);
   try{
    assert.ok(await q.evaluate(async()=>{try{await fetch('/offline-probe-237',{cache:'no-store'});return false}catch{return true}}));
    await pick('planFile237').setInputFiles([]);
    await pick('planFile237').setInputFiles(path);
    await poll(async()=>await pick('workspaceRoutine218').inputValue()===raw,'WebKit picker without HTTP');
    console.log('WebKit offline emulator blocked local reads. File import verified with all HTTP(S) blocked.');
   }finally{await primary235.setOffline(true);await primary235.unroute(http237,block237)}
  }
  assert.equal(await pick('workspaceRoutine218').inputValue(),raw);
 }catch(e){throw Error('Offline file picker: '+await pick('workspaceStatus218').textContent()+'; page errors: '+JSON.stringify(errors235),{cause:e})}
 finally{await rm(dir237,{recursive:true,force:true})}
 await pick('workspaceStart218').fill(start);
 assert.equal(await pick('workspaceRoutine218').inputValue(),raw);assert.equal(await pick('workspaceStart218').inputValue(),start);
 await pick('workspaceReview218').click();
 try{await pick('workspaceReviewSummary218').waitFor({state:'visible',timeout:5000})}
 catch(e){throw Error('Primary routine review: '+await pick('workspaceStatus218').textContent()+'; page errors: '+JSON.stringify(errors235),{cause:e})}
 await pick('workspaceActivate218').click();await status('workspaceStatus218',/Program activated and acknowledged/);
 await tab244('More');await tool243('manage');
 const [ics258]=await Promise.all([q.waitForEvent('download'),pick('ics243').click()]);
 assert.match(await readFile(await ics258.path(),'utf8'),/BEGIN:VEVENT/);
 await pick('policy243').selectOption('last');await pick('savePolicy243').click();await saved243();
 assert.equal(await pick('policy243').inputValue(),'last');
 await pick('policy243').selectOption('prescribed');await pick('savePolicy243').click();await saved243();
 await pick('copyName243').fill('Reusable test');await pick('copyPlan243').click();await saved243();await close243();
 await pick('programTools242').locator('summary').click();
 await pick('folder242').fill('Upper and lower');
 await pick('assign242').click();await status('workspaceStatus218',/Folder saved/);
 assert.equal(await pick('folder242').inputValue(),'Upper and lower');
 const [portableDownload]=await Promise.all([q.waitForEvent('download'),pick('export242').click()]);
 const exported242=JSON.parse(await readFile(await portableDownload.path(),'utf8'));
 assert.equal(exported242.version,2);assert.equal(exported242.plan.name,JSON.parse(raw).plan.name);assert.ok(!exported242.workouts&&!exported242.days);
 const [compatDownload]=await Promise.all([q.waitForEvent('download'),pick('exportCompat270').click()]);
 assert.deepEqual(JSON.parse(await readFile(await compatDownload.path(),'utf8')),exported242);
 const templateKey259=await pick('routine242').locator('option').filter({hasText:'Reusable test'}).first().getAttribute('value');
 await pick('routine242').selectOption(templateKey259);await pick('use259').click();
 await pick('workspaceReviewSummary218').waitFor({state:'visible',timeout:8000});
 assert.match(await pick('workspaceReviewSummary218').textContent(),/Reusable test/);
 await pick('workspaceCancel218').click();await status('workspaceStatus218',/Review cancelled/);
 console.log('PASS',engine.name(),'six-step walkthrough, registered custom exercise, reviewed template without activating');
 await pick('workspaceReviewSummary218').waitFor({state:'detached'});
 await pick('workspaceDay218').selectOption('0');await poll(async()=>await pick('workspaceDay218').inputValue()==='0'&&await pick('workspaceDay218').isEnabled(),'prior workout');
 await tab244('Today');await pick('todayTrain244').tap();
 await poll(async()=>await pick('workspaceDay218').inputValue()==='2'&&await q.evaluate(()=>document.activeElement?.id==='workspaceSession218'),'Today focuses current workout after changing days');
 console.log('PASS',engine.name(),'today shortcut restores current day and focuses workout');
 await host.locator('#guides252 > summary').click();await host.locator('#guides252 canvas').waitFor({state:'visible'});
 const guideSearch267=host.locator('#guides252 input[type=search]');
 for(const q267 of ['Pullups','Pushups','Barbell Twist']){
  await guideSearch267.fill(q267);
  assert.ok(await host.locator('#guides252 select:not(#muscle260) option').count()>0);
 }
 for(const [query,title] of [['Pullups','Pull-up'],['Pushups','Push-up'],['Reverse Wrist Curl','Reverse Wrist Curl'],['Hanging Knee Tucks','Hanging Knee Tuck']]){
  await guideSearch267.fill(query);
  assert.equal(await host.locator('#guides252 select:not(#muscle260) option:checked').textContent(),title)
 }
 await pick('muscle260').selectOption('Core');
 assert.equal(await host.locator('#guides252 select:not(#muscle260) option:checked').textContent(),'Hanging Knee Tuck');
 await guideSearch267.fill('');
 await pick('muscle260').selectOption('Chest');
 assert.ok(await host.locator('#guides252 select:not(#muscle260) option').count()>=70);
 console.log('PASS',engine.name(),'memory search, linked days, size-only plates, active policy and muscle filter');
 await host.locator('#guides252 > summary').click();
 await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});assert.equal(await pick('sessionTitle212').textContent(),'Workout session');
 assert.equal(await pick('sessionSaveWorkout212').textContent(),'Save workout');assert.equal(await pick('sessionReopen212').textContent(),'Reopen saved workout');assert.equal(await pick('sessionDiscardDraft212').textContent(),'Discard draft');
 const row=host.locator('[data-session-set212="0,0"]');
 await pick('next252').click();
 const firstTools=host.locator('[data-session-exercise212="0"] details.tools252').first();
 await firstTools.locator('summary').first().click();
 await host.locator('[data-rest261="0"]').fill('180');
 await host.locator('[data-save-rest261="0"]').click();await status('sessionStatus212',/Exercise rest saved/);
 assert.match(await firstTools.locator('summary').first().textContent(),/180 s rest/);
 const group261=i=>host.locator('[data-session-group212="'+i+'"]');
 await group261(0).selectOption('A');await group261(1).selectOption('A');
 await row.locator('[name=weight]').fill('30');await row.locator('[name=reps]').fill('12');await row.locator('[name=seconds]').fill('15');
 await row.locator('[name=done]').check();
 assert.equal(await pick('sessionRestTime212').textContent(),'Not running');
 await row.locator('[data-quick252]').click();
 assert.equal(await q.evaluate(()=>document.activeElement.dataset.sessionSet212),'1,0');
 assert.equal(await pick('sessionRestTime212').textContent(),'Not running');
 await row.locator('[name=done]').uncheck();await row.locator('button[type=submit]').click();
 await group261(0).selectOption('');await group261(1).selectOption('');
 console.log('PASS',engine.name(),'saved exercise rest, superset partner focus and deferred rest');
 const guide252=host.locator('[data-guide252="0"]'),chart252=host.locator('[data-graph252="0"]');
 await guide252.locator('summary').click();await guide252.locator('canvas').waitFor({state:'visible'});
 const size253=await guide252.locator('option').count();
 assert.ok(size253>=575);
 await guide252.evaluate(el=>{
  const select=el.querySelector('select'),canvas=el.querySelector('canvas'),ctx=canvas.getContext('2d');
  // Avoid allocating a full pixel buffer for every guide on WebKit.
  const drawn=()=>{
   for(let y=0;y<canvas.height;y+=32){
    const data=ctx.getImageData(0,y,canvas.width,Math.min(32,canvas.height-y)).data;
    for(let i=0;i<data.length;i+=4)if(data[i]>180)return true
   }
   return false
  };
  for(const opt of [...select.options]){
   select.value=opt.value;select.dispatchEvent(new Event('change'));
   if(!el.querySelector('p').textContent.startsWith(opt.textContent+' · ')||!drawn())throw Error('Missing guide '+opt.textContent);
  }
 });
 const find253=guide252.locator('input[type=search]');
 await find253.fill('zzznomatch');assert.equal(await guide252.locator('option').count(),0);
 await find253.fill('forearm twist');assert.equal(await guide252.locator('option').count(),1);
 await find253.fill('');assert.equal(await guide252.locator('option').count(),size253);
 assert.match(await guide252.locator('p').textContent(),/Barbell Forearm Twist/);
 await guide252.locator('button').click();await guide252.locator('summary').click();
 await chart252.locator(':scope > summary').click();await chart252.locator('select').selectOption('maxReps');assert.equal(await chart252.locator('select').inputValue(),'maxReps');await chart252.locator('select').selectOption('sets');
 await chart252.locator(':scope > summary').click();
 await row.locator('[name=weight]').fill('30');await row.locator('[name=reps]').fill('12');await row.locator('[name=seconds]').fill('15');
 await row.locator('[data-quick252]').click();await status('sessionStatus212',/Set applied/);
 assert.equal(await row.locator('[name=done]').isChecked(),true);
 assert.match(await row.locator('[data-rest247]').textContent(),/Rest · /);
 await row.locator('[name=done]').uncheck();await row.locator('button[type=submit]').click();
 console.log('PASS',engine.name(),size253,'movement guides, graph selector, quick log, rest and correction');
 await row.locator('[name=weight]').fill('30');await row.locator('[name=reps]').fill('12');await row.locator('[name=seconds]').fill('15');await row.locator('[name=done]').check();assert.match(await row.locator('[data-rest247]').textContent(),/Rest · /);assert.notEqual(await pick('sessionRestTime212').textContent(),'Not running');assert.equal(await row.locator('[name=reps]').inputValue(),'12');await row.locator('button[type=submit]').click();
 const meta=pick('sessionMeta212');await meta.locator('[name=minutes]').fill('10');await meta.locator('button[type=submit]').click();
 await pick('sessionSaveDraft212').click();await status('sessionStatus212',/Draft saved/);
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 if(engine===chromium){await q.reload();await pick('workspaceTitle218').waitFor({state:'visible'})}
 await pick('restDock261').waitFor({state:'visible',timeout:5000});
 assert.match(await pick('restDock261').textContent(),/Rest · [0-9]+:[0-9]{2}/);
 await nav244();await tab244('Train');
 await pick('workspaceDay218').selectOption('2');assert.match(await host.locator('.dayInstructions244').textContent(),/two distinct practice intervals/);await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 assert.equal(await row.locator('[name=reps]').inputValue(),'12');assert.equal(await row.locator('[name=seconds]').inputValue(),'15');assert.equal(await row.locator('[name=done]').isChecked(),true); 
 assert.match(await host.locator('.dayInstructions244').textContent(),/two distinct practice intervals/);
 assert.notEqual(await pick('sessionRestTime212').textContent(),'Not running');
 assert.match(await firstTools.locator('summary').first().textContent(),/180 s rest/);
 await pick('sessionSaveWorkout212').click();await status('sessionStatus212',/Partial.*workout saved/);
 assert.equal(await pick('sessionRestTime212').textContent(),'Not running');
 await chart252.locator(':scope > summary').click();await chart252.locator('select').selectOption('sets');
 await chart252.locator('svg').waitFor({state:'visible',timeout:4000});
 await chart252.locator('[data-group265]').click();assert.match(await chart252.innerText(),/By day/);
 await chart252.locator('[data-group265]').click();assert.match(await chart252.innerText(),/By session/);
 await chart252.locator('[data-scope254]').click();assert.match(await chart252.innerText(),/Sets · Working/);
 await chart252.locator('[data-scope254]').click();assert.match(await chart252.innerText(),/Sets · All/);
 await chart252.locator(':scope > summary').click();
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await tab244('Character');const month252=pick('month252');await month252.locator('summary').click();
 await month252.locator('[data-day252][aria-pressed=true]').click();
 assert.match(await pick('day252').textContent(),/partial/i);
 await month252.locator('[aria-label="Previous month"]').click();await month252.locator('[aria-label="Next month"]').click();
 assert.match(await month252.innerText(),/Current streak/);
 assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 console.log('PASS',engine.name(),'saved exercise graph, monthly highlights, partial day detail, calendar navigation and streaks');
 await tab244('More');
 await pick('workspaceBody226').click();await pick('workspaceBodyTitle226').waitFor({state:'visible'});
 const body=pick('workspaceBodyForm226');await body.locator('[name=water]').fill('40');await body.locator('button[type=submit]').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});await pick('workspaceBodyConfirm226').click();await status('workspaceBodyStatus226',/saved and acknowledged/);
 await pick('workspaceBodyBack226').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await tab244('Today');
 assert.equal(await host.locator('[data-xp246]').count(),3);
 const hydration246=async()=>q.evaluate(async()=>{const {state:s}=await trackingStorageRead208(db9),d=s.days[day()];return {water:d.water,weight:d.weight,sleep:d.sleep,xp:trackingReward205(s,{today:day()}).totals.Focus}});
 const before246=await hydration246();
 await host.locator('[data-water246="8"]').tap();await status('waterFeedback246',/Saved/);
 const after246=await hydration246();assert.equal(after246.water,48);assert.equal(after246.weight,before246.weight);assert.equal(after246.sleep,before246.sleep);
 await tab244('Nutrition');assert.match(await pick('waterTotal246').textContent(),/48 oz/);
 await host.locator('[data-water246="undo"]').tap();await status('waterFeedback246',/undone/);assert.deepEqual(await hydration246(),before246);
 await tab244('Today');await host.locator('[data-jump246]').tap();
 assert.equal(await host.locator('.nodes246 span').count(),144);
 const strength248=host.locator('.branch246').first();
 assert.match(await strength248.locator('summary').textContent(),/\/16/);
 assert.match(await strength248.locator('.nodes246').first().textContent(),/30 reps$/);
 assert.match(await strength248.locator('.nodes246').last().textContent(),/(285 lb|129.27 kg)$/);
 assert.ok(await host.locator('.branch246 summary').first().isVisible());
 await tab244('More');console.log('PASS',engine.name(),'3 XP bars, quick water, nutrition sync, undo, Focus rollback and 144 skill tiers');
 // Stage 21: exercise the real migrated account with both a workout and
 // same-day hydration already acknowledged, not a separate sample diary.
 await pick('workspaceFood228').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});
 const realMeal=pick('workspaceFoodForm228');await realMeal.locator('[name=name]').fill('Combined diary meal');await realMeal.locator('[name=meal]').selectOption('Lunch');
 await pick('label257').locator('summary').click();
 await pick('label257').locator('textarea').fill('Calories 400 Total Fat 10g Total Carbohydrate 50g Dietary Fiber 5g Protein 25g');
 await pick('label257').locator('button').click();
 assert.equal(await realMeal.locator('[name=protein]').inputValue(),'25');
 assert.match(await host.textContent(),/Adaptive energy expenditure/);
 for(const [key,value] of Object.entries({calories:'400',protein:'25',carbs:'50',fat:'10',fiber:'5'}))await realMeal.locator('[name='+key+']').fill(value);
 await realMeal.locator('button[type=submit]').click();await pick('workspaceFoodReview228').waitFor({state:'visible'});await pick('workspaceFoodConfirm228').click();await status('workspaceFoodStatus228',/saved and acknowledged/);
 assert.equal(await host.locator('[data-macro246]').count(),5);
 const goals246=await q.evaluate(async()=>trackingRoutineGoal206((await trackingStorageRead208(db9)).state,day()));
 for(const [k,val] of Object.entries({calories:400,protein:25,carbs:50,fat:10,fiber:5})){
  const rem=Number((goals246[k]-val).toFixed(2));
  assert.equal(await host.locator('[data-macro246="'+k+'"] strong').textContent(),rem===0?'Goal met':Math.abs(rem)+(k==='calories'?' kcal':' g')+(rem<0?' over':' left'))
 }
 console.log('PASS',engine.name(),'diary balances against saved daily targets');
 await pick('workspaceFoodComplete228').click();await pick('workspaceFoodReview228').waitFor({state:'visible'});await pick('workspaceFoodConfirm228').click();await status('workspaceFoodStatus228',/saved and acknowledged/);
 assert.deepEqual(await q.evaluate(async()=>{const {state:s}=await trackingStorageRead208(db9);return {water:s.days[day()].water,food:s.days[day()].foods[0].name,complete:s.v6.completeDays[day()],workouts:s.workouts.length}}),{water:40,food:'Combined diary meal',complete:true,workouts:1});
 await pick('workspaceFoodBack228').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await tab244('More');await tool243('search');await pick('query243').fill('Combined diary meal');
 await pick('result243').getByRole('button',{name:/Combined diary meal/}).click();
 await pick('workspaceFoodTitle228').waitFor({state:'visible'});
 assert.match(await q.evaluate(()=>document.activeElement.innerText),/Combined diary meal/);
 await pick('workspaceFoodBack228').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await tab244('More');await tool243('search');await pick('query243').fill('Ammo-can');
 await pick('result243').getByRole('button',{name:/^\d{4}-.*Ammo-can/}).click();
 await host.locator('[data-history-workout213]').waitFor({state:'visible'});
 assert.ok(await q.evaluate(()=>document.activeElement.hasAttribute('data-history-workout213')));
 await pick('resultsBack213').click();await pick('workspaceTitle218').waitFor({state:'visible'});await tab244('More');
 console.log('PASS',engine.name(),'search opens guide with alternatives, matching meal and workout');
 await pick('workspaceResults219').click();await pick('resultsTitle213').waitFor({state:'visible'});assert.match(await pick('resultsTitle213').textContent(),/Saved account results/);
 assert.match(await pick('adherence263').innerText(),/1 partial/);
 await host.locator('[data-edit263]').click();
 await pick('sessionTitle212').waitFor({state:'visible'});
 assert.equal(await row.locator('[name=done]').isChecked(),true);
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await tab244('More');await pick('workspaceResults219').click();await pick('resultsTitle213').waitFor({state:'visible'});
 console.log('PASS',engine.name(),'history edit reopens partial session and adherence');
 await host.locator('[data-results-tab213=rewards]').click();assert.ok(await host.locator('[data-reward-total213="Total XP"]').isVisible());
 await host.locator('[data-results-tab213=recovery]').click();
 const [offlineBackup236]=await Promise.all([q.waitForEvent('download'),pick('recoveryPlain215').click()]);
 const backup236=await readFile(await offlineBackup236.path(),'utf8');
 assert.ok(await q.evaluate(async raw=>{const saved=await read9(db9),decoded=await trackingBackupDecode209(raw);return decoded.sourceVersion===2&&!delta9(saved.map,decoded.map).length},backup236),'offline downloaded backup matches saved records');
 const confirm236=async()=>{await pick('recoveryPrior215').waitFor({state:'visible'});const [before]=await Promise.all([q.waitForEvent('download'),pick('recoveryPrior215').click()]);assert.equal(before.suggestedFilename(),'VICEFIT-before-recovery-v2.json');await pick('recoveryKeep215').check();await pick('recoveryConfirm215').click();await status('resultsStatus213',/Account recovery applied/)};
 await pick('recoveryUndo215').click();await confirm236();
 assert.equal(await q.evaluate(async()=>!!(await trackingStorageRead208(db9)).state.v6.completeDays[day()]),false,'offline recovery undo removes completion');
 await pick('recoveryUndo215').click();await confirm236();
 assert.equal(await q.evaluate(async()=>!!(await trackingStorageRead208(db9)).state.v6.completeDays[day()]),true,'offline recovery redo restores completion');
 await pick('resultsBack213').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 const saved=await q.evaluate(async()=>{const b=await trackingStorageRead208(db9);return {revision:b.ticket.revision,water:b.state.days[day()].water,workouts:b.state.workouts.length,name:b.state.name}});
 assert.equal(saved.water,40);assert.equal(saved.workouts,1);assert.equal(saved.name,'Primary migration fixture');
 // Durable foreground route and timer: recover stopped route and paused timer after reload.
 await pick('workspaceRun234').click();await pick('runTitle234').waitFor({state:'visible'});
 await pick('runTimerRest234').click();await poll(async()=>/Work/.test(await pick('runTimerStatus234').textContent()),'primary timer started');
 await pick('runTimerPause234').click();await poll(async()=>/Paused/.test(await pick('runTimerStatus234').textContent()),'primary timer paused');
 await q.evaluate(()=>Object.defineProperty(navigator,'geolocation',{configurable:true,value:{watchPosition(fn){window.primaryGeo235=fn;return 77},clearWatch(){}}}));
 await pick('runGPSStart234').click();await poll(()=>q.evaluate(()=>typeof window.primaryGeo235==='function'),'primary GPS started');
 await q.evaluate(()=>{const t=Date.now()-300000;for(const [longitude,timestamp] of [[0,t],[.004,t+180000]])window.primaryGeo235({coords:{latitude:0,longitude,accuracy:5},timestamp})});
 await poll(()=>q.evaluate(async()=>trackingUtilityData235(await trackingUtilityStore235(db9)).gps?.points.length===2),'primary GPS durably checkpointed');
 if(engine!==chromium)await primary235.setOffline(false);
 await q.reload();await pick('runTitle234').waitFor({state:'visible'});
 assert.match(await pick('runGPSStatus234').textContent(),/2 accepted locations.*Stopped/);assert.match(await pick('runTimerStatus234').textContent(),/Paused/);
 await pick('runGPSReview234').click();await pick('runReview234').waitFor({state:'visible'});await pick('runConfirm234').click();await status('runStatus234',/Run saved and acknowledged/);
 await pick('runTimerClear234').click();await poll(()=>q.evaluate(async()=>await trackingUtilityStore235(db9)===null),'checkpoint cleared after acknowledged save');
 await pick('runBack234').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await nav244();
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'primary account reflow '+width)}
 const final=await q.evaluate(async()=>{const d=await trackingStorageRead208(db9);return {name:d.state.name,water:d.state.days[day()].water,food:d.state.days[day()].foods[0].name,complete:d.state.v6.completeDays[day()],w:d.state.workouts.length,r:d.state.v6.runs.length}});
 assert.deepEqual(final,{name:saved.name,water:40,food:'Combined diary meal',complete:true,w:1,r:1});
 await pick('workspaceExit218').click();await q.locator('#trackingOpen235').waitFor({state:'visible'});assert.ok(await q.evaluate(async()=>{const d=await trackingStorageRead208(db9);return d.state.workouts.length===1&&d.state.v6.runs.length===1}));
 // Stale legacy page must stay fenced after offline writes and recovery.
 const beforeReconnect236=await q.evaluate(async()=>{const d=await read9(db9);return {revision:d.revision,records:JSON.stringify([...d.map]),undo:JSON.stringify(d.undo208)}});
 assert.equal(await old.evaluate(()=>mutation124(()=>{state.name='Stale offline writer'},null,'fixture')),false);
 const exact236=()=>q.evaluate(async prior=>{const d=await read9(db9);return d.revision===prior.revision&&!delta9(d.map,new Map(JSON.parse(prior.records))).length&&JSON.stringify(d.undo208)===prior.undo},beforeReconnect236);
 await primary235.setOffline(false);await q.reload();await q.locator('#workspaceTitle218').waitFor({state:'visible'});assert.ok(await exact236(),'reconnection preserves exact records and undo');
 if(engine===chromium){
  // A verified network repair must reconstruct a missing HTML cache, and
  // a worker-only rebuild must activate its distinct cache without losing IDB.
  const worker=await readFile(resolve(root,'sw.js'),'utf8'),release=worker.match(/RELEASE_SHA256='([a-f0-9]{64})'/)[1],oldCache='vicefit-v13126-'+release;
  const htmlURL=new URL('index.html',url).href;
  await q.evaluate(async ({oldCache,htmlURL})=>{const c=await caches.open(oldCache);await c.delete(htmlURL)}, {oldCache,htmlURL});
  await q.reload();await q.locator('#workspaceTitle218').waitFor({state:'visible'});assert.ok(await exact236(),'online core cache repair preserves account');
  assert.equal(await q.evaluate(async ({oldCache,htmlURL})=>!!(await (await caches.open(oldCache)).match(htmlURL)),{oldCache,htmlURL}),true,'network HTML repair persisted');
  await primary235.setOffline(true);await q.reload();await q.locator('#workspaceTitle218').waitFor({state:'visible'});assert.ok(await exact236(),'repaired cache supports offline reload');await primary235.setOffline(false);
  const digest=x=>createHash('sha256').update(x).digest('hex'),canonical=worker.replace(/RELEASE_SHA256='[a-f0-9]{64}'/,"RELEASE_SHA256='"+'0'.repeat(64)+"'")+'\n// disposable Stage 23 worker-only update\n';
  const releaseFiles=await Promise.all(['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(name=>readFile(resolve(root,name))));
  const newRelease=digest([digest(canonical),...releaseFiles.map(digest)].join('\n')),newCache='vicefit-v13126-'+newRelease;
  workerOverride236=canonical.replace(/RELEASE_SHA256='[a-f0-9]{64}'/,"RELEASE_SHA256='"+newRelease+"'");
  assert.notEqual(newCache,oldCache);
  await q.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg.update()});
  await poll(()=>q.evaluate(async()=> (await navigator.serviceWorker.getRegistration())?.waiting?.state==='installed'),'worker-only update installed and waiting');
  assert.ok(await q.evaluate(async ({oldCache,newCache})=>{const keys=await caches.keys();return keys.includes(oldCache)&&keys.includes(newCache)}, {oldCache,newCache}));
  assert.ok(await exact236(),'waiting update preserves exact database and old release cache');
  await old.evaluate(()=>{const field=document.createElement('input');field.id='peer255';field.value='unsaved';document.body.append(field)});
  assert.equal(await q.evaluate(async()=>{
   const w=(await navigator.serviceWorker.getRegistration()).waiting;
   return new Promise(resolve=>{const c=new MessageChannel();c.port1.onmessage=e=>resolve(e.data);w.postMessage({type:'VICEFIT_UPDATE251'},[c.port2]);setTimeout(()=>resolve('timeout'),6500)})
  }),'ready');
  await poll(()=>q.evaluate(async()=> (await navigator.serviceWorker.getRegistration()).active?.state==='activated'&&!(await navigator.serviceWorker.getRegistration()).waiting),'compatible tabs activate');
  assert.equal(await old.locator('#peer255').inputValue(),'unsaved');
  assert.ok(await exact236(),'two-window activation preserves journal');
  console.log('PASS two-window update retains unsaved peer input and verified account');
  await old.close();await q.goto('about:blank');
  await poll(async()=>{for(const w of primary235.serviceWorkers()){try{if(await w.evaluate(async ({oldCache,newCache})=>{const k=await caches.keys();return k.includes(newCache)&&!k.includes(oldCache)}, {oldCache,newCache}))return true}catch{}}return false},'updated worker activates only after old clients close');
  await q.goto(url);await q.locator('#workspaceTitle218').waitFor({state:'visible'});assert.ok(await exact236(),'activated update preserves exact database');
  await poll(()=>q.evaluate(()=>!!navigator.serviceWorker.controller),'updated worker controls page');
  await primary235.setOffline(true);await q.reload();await q.locator('#workspaceTitle218').waitFor({state:'visible'});assert.ok(await exact236(),'updated worker offline database roundtrip');
  await primary235.setOffline(false);
 }
 await tab244('Today');
 const extra247=pick('extra247'),choice247=extra247.locator('select');
 for(const name of ['Push-ups','Pull-ups','Plank','Squats','Crunches']){
  await choice247.selectOption({label:name});assert.equal(await pick('unit247').textContent(),name==='Plank'?'Seconds':'Reps')
 }
 await extra247.locator('input').fill('11');await extra247.locator('button[type=submit]').click();
 await status('result247',/Saved Crunches/);
 await q.reload();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async()=> (await trackingStorageRead208(db9)).state.workouts.filter(x=>x.activity==='Crunches'&&x.rep182===11).length===1));
 await tab244('Today');await choice247.selectOption({label:'Squats'});await extra247.locator('input').fill('3');
 await extra247.locator('button[type=submit]').click();await status('result247',/Saved Squats/);
 await host.locator('[data-open244="lab-muscle243"]:visible').click();await pick('labTitle243').waitFor({state:'visible'});
 for(const [group,expected] of [['Core','Crunches · 11 reps'],['Quads','Squats · 3 reps']]){
  const region=host.locator('path[data-muscle8="'+group+'"]');
  assert.notEqual(await region.getAttribute('fill'),'#615970');
  assert.ok((await region.getAttribute('aria-label')).includes(expected));
  await region.press('Enter');assert.ok((await pick('detail243').textContent()).includes(expected));
  await host.locator('button[data-muscle8="'+group+'"]').tap();assert.ok((await pick('detail243').textContent()).includes(expected))
 }
 await close243();console.log('PASS',engine.name(),'saved crunches and three squats on weekly map');
 await tab244('More');await pick('workspaceSettings223').click();
 const form250=pick('workspaceProfileForm223'),field250=k=>form250.locator('[name='+k+']');
 await field250('configured').check();
 const date250=await q.evaluate(()=>day()),future250=await q.evaluate(()=>shiftDate(day(),3));
 for(const [k,v] of Object.entries({initial:'140',target:'140',height:'64',age:'22',duration:'116',start:future250}))await field250(k).fill(v);
 await field250('sex').selectOption('male');await field250('activity').selectOption('1.55');
 await form250.locator('button[type=submit]').click();await status('profileError250',/future/);
 assert.ok(await pick('profileError250').isVisible());assert.equal(await pick('workspaceSettingsReview223').count(),0);
 await pick('profileToday250').click();assert.equal(await field250('start').inputValue(),date250);
 await form250.locator('button[type=submit]').click();await pick('workspaceSettingsConfirm223').click();
 await status('workspaceSettingsStatus223',/saved and acknowledged/);
 await q.reload();await pick('workspaceTitle218').waitFor({state:'visible'});
 const saved250=await q.evaluate(async()=> (await trackingStorageRead208(db9)).state.nutrition);
 assert.deepEqual([saved250.initial,saved250.target,saved250.height,saved250.age,saved250.sex,saved250.activity,saved250.start,saved250.duration],[140,140,64,22,'male',1.55,date250,116]);
 console.log('PASS',engine.name(),'future date warning, profile correction and reload');
 const visible251=async(id,re)=>{
  await status(id,re);
  await poll(()=>pick(id).evaluate(n=>{const r=n.getBoundingClientRect();return r.top>=0&&r.bottom<innerHeight&&n.getAttribute('role')==='alert'}),'visible error '+id)
 };
 await tab244('Train')
 await pick('workspaceReview218').click();await visible251('workspaceStatus218',/Choose a workout plan/);
 await tab244('Today');assert.equal(await pick('workspaceStatus218').textContent(),'');
 await tab244('More');await pick('workspaceFood228').click();
 const meal251=pick('workspaceFoodForm228');
 await meal251.locator('button[type=submit]').click();await visible251('workspaceFoodStatus228',/food name/);
 await meal251.locator('[name=name]').fill('Unsaved meal');
 await pick('workspaceFoodBack228').click();const dlg251=host.locator('dialog[open]');
 await dlg251.getByText('Keep editing').click();assert.equal(await meal251.locator('[name=name]').inputValue(),'Unsaved meal');
 await pick('workspaceFoodBack228').click();await dlg251.getByText('Discard and leave').click();
 await pick('workspaceTitle218').waitFor({state:'visible'});assert.doesNotMatch(await pick('workspaceStatus218').textContent(),/discarded/i);
 await tab244('More');await pick('workspaceBody226').click();
 const body251=pick('workspaceBodyForm226');await body251.locator('[name=water]').fill('999999');
 await body251.locator('button[type=submit]').click();await visible251('workspaceBodyStatus226',/Water.*supported limits/);
 await pick('workspaceBodyBack226').click();await dlg251.getByText('Discard and leave').click();
 await tab244('More');await pick('workspaceGoals224').click();
 const gf251=pick('workspaceGoalForm224');await gf251.locator('[name=calories]').fill('-1');
 await gf251.locator('button[type=submit]').click();await visible251('workspaceGoalsStatus224',/Calories.*15000/);
 await pick('workspaceGoalsBack224').click();await dlg251.getByText('Discard and leave').click();
 await tab244('More');await pick('workspaceSettings223').click();
 await pick('workspaceDashboard234').locator('[name=backupDays]').selectOption('7');
 await pick('workspaceSettingsBack223').click();await dlg251.getByText('Review before saving').click();
 await pick('workspaceSettingsConfirm223').click();await status('workspaceSettingsStatus223',/saved and acknowledged/);
 await q.evaluate(()=>localStorage.removeItem('vicefit.ui251.backup'));
 await pick('workspaceSettingsBack223').click();await tab244('Today');
 const [export251]=await Promise.all([q.waitForEvent('download'),pick('alerts251').getByText('Download verified backup').click()]);
 assert.equal(export251.suggestedFilename(),'VICEFIT-backup-v2.json');
 await status('alerts251',/Download requested/);await tab244('More');await tab244('Today');assert.doesNotMatch(await pick('alerts251').textContent(),/Backup reminder/);
 const after251=await q.evaluate(async()=> (await trackingStorageRead208(db9)).state);
 assert.deepEqual(after251.nutrition,saved250);assert.ok(!JSON.stringify(after251).includes('Unsaved meal'));
 console.log('PASS',engine.name(),'visible validation, clean tab navigation, keep edits, discard, review and verified backup reminder');

 await tab244('Character');await pick('filter254').selectOption('next');await pick('filter254').selectOption('all');
 await tab244('Nutrition');await pick('find247').click();await pick('catalogScan231').waitFor({state:'visible'});await pick('qr254').waitFor({state:'visible'});
 await q.evaluate(()=>{
  Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:async()=>({getTracks:()=>[]})}});
  Object.defineProperty(window,'BarcodeDetector',{configurable:true,value:class {
   static async getSupportedFormats(){return ['qr_code']}
   async detect(){return [{rawValue:'https://id.gs1.org/01/09506000134352'}]}
  }});
  Object.defineProperty(document.querySelector('#barcodeVideo231'),'srcObject',{value:null,writable:true,configurable:true});document.querySelector('#barcodeVideo231').play=async()=>{};
 });
 await pick('qr254').click();await poll(async()=>await pick('catalogBarcode231').inputValue()==='09506000134352','QR product code populated without auto lookup');
 assert.equal(await pick('cameraBox231').isVisible(),false);
 console.log('PASS QR product recognition with simulated detector and camera shutdown');
 console.log('PASS saved home extra workout, persistence, barcode shortcut and checkbox rest');
 assert.deepEqual(errors235,[]);console.log('PASS '+engine.name()+' primary offline writes, backup and recovery'+(engine===chromium?' plus cached launch, repair and worker-only upgrade':' plus reconnect'));
}finally{workerOverride236=null;await primary235.close()}

// Stage 20E2a: real version-2 primary reader and account/planner UI.
// Only this disposable browser context performs fixture migration/activation.
const accountContext217=await testContext(browser,{viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block',bypassCSP:true});
try{
 const q=await accountContext217.newPage(),errs=[];q.on('pageerror',e=>errs.push(e.message));q.on('dialog',d=>d.accept());await q.goto(url);await settle(q);
 if(await q.locator('#tourSkip122').isVisible()){await q.locator('#tourSkip122').click();await settle(q)}
 assert.ok(await q.evaluate(()=>mutation124(()=>{state.name='Root account fixture';state.days[day()]={water:58}},null,'fixture saved')));await settle(q);
 const seeded=await q.evaluate(async()=>{
  const today=day(),lib=exerciseLibrary(),seed=await trackingStorageRead208(db9,today,lib);
  await trackingStorageWrite208(db9,seed.ticket,null,{today,library:lib,confirmed:true,migrate:true});
  const root=await trackingRootController216(trackingSessionDurable212(db9,today,lib),{today,library:lib}),source=aiRoutineExample207(today);
  source.plan.duration=180;source.plan.cycle=Array.from({length:180},(_,i)=>source.plan.cycle[i%4]);delete source.plan.dayNotes;const raw=JSON.stringify(source);
  await root.activateRoutine(await root.reviewRoutine(raw,{id:'account-archive217',start:shiftDate(today,-2)}),true);
  const c=await root.openSession(today);c.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'0',seconds:'15'},unit:'lb',done:true});c.change({action:'meta',values:{minutes:20,notes:'Archived partial'}});await c.saveWorkout({confirmed:true,allowPartial:true,id:'account-partial217'});await root.closeSession(c);
  await root.activateRoutine(await root.reviewRoutine(raw,{id:'account-active217',start:today}),true);
  const draft=await root.openSession(today);draft.change({action:'meta',values:{notes:'Preserved draft'}});await draft.saveDraft();await root.closeSession(draft);
  const disk=await read9(db9),view=trackingAccountView217(root.snapshot().state,{today,library:lib});
  return {revision:disk.revision,records:JSON.stringify([...disk.map]),xp:trackingNumber213(view.totalXP)}
 });
 await q.reload();await q.locator('#workspaceExit218').click();await q.locator('#trackingAccountOpen217').waitFor({state:'visible'});
 await q.locator('#trackingAccountOpen217').click();await q.locator('#accountTitle217').waitFor({state:'visible'});
 const panel=q.locator('#trackingAccountPanel217');
 assert.match(await panel.textContent(),/Root account fixture/);
 assert.equal(await panel.locator('[data-account-stat217="Total XP"]').textContent(),seeded.xp);
 assert.equal(await panel.locator('#accountDay217 option').count(),180);
 assert.match(await panel.locator('[data-account-day-status217]').textContent(),/Saved draft/);
 assert.match(await panel.textContent(),/Protected drafts \(1\)/);
 await panel.locator('#accountPlan217').selectOption('account-archive217');
 await poll(async()=>/Partial workout/.test(await panel.locator('[data-account-day-status217]').textContent()),'archived partial');
 assert.match(await panel.textContent(),/12 reps · 15 sec/);assert.match(await panel.textContent(),/Planned targets only/);
 await panel.locator('#accountUnit217').selectOption('kg');
 await poll(async()=>/kg · 12 reps · 15 sec/.test(await panel.textContent()),'metric planned target');
 await panel.locator('#accountDay217').selectOption('1');
 await poll(async()=>/Recovery day/.test(await panel.locator('[data-account-day-status217]').textContent()),'archived rest day');
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'account reflow '+width)}
 await panel.locator('#accountHistory217').click();await q.locator('#resultsTitle213').waitFor({state:'visible'});
 assert.match(await q.locator('#trackingResultsPanel213').textContent(),/0 reps · 15 sec/);
 await q.locator('[data-results-tab213="rewards"]').click();
 assert.ok(await q.locator('[data-reward-total213="Total XP"]').isVisible());
 await q.locator('#resultsBack213').click();
 assert.ok(await q.evaluate(async({revision,records})=>{const disk=await read9(db9);return disk.revision===revision&&!delta9(disk.map,new Map(JSON.parse(records))).length},seeded),'all primary account views preserve exact bytes and revision');
 await q.locator('#trackingAccountOpen217').click();await panel.locator('#accountTitle217').waitFor({state:'visible'});
 await q.evaluate(async()=>{const root=await trackingRootController216(trackingSessionDurable212(db9,day(),exerciseLibrary())),c=await root.openSession(day());c.change({action:'meta',values:{notes:'Other writer changed draft'}});await c.saveDraft();await root.closeSession(c)});
 await panel.locator('#accountDay217').selectOption('1');
 await poll(async()=>/reopen before reviewing/i.test(await panel.textContent()),'stale account reader refuses update');
 assert.equal(await panel.locator('#accountDay217').count(),0);
 assert.deepEqual(errs,[]);
}finally{await accountContext217.close()}

// Stage 20E2b1: complete UI transaction route in an isolated durable workspace.
// Mount the same renderer in a dedicated browser fixture, never the primary app.
const workspaceContext218=await testContext(browser,{viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block',bypassCSP:true});
try{
 const q=await workspaceContext218.newPage(),errs=[];q.on('pageerror',e=>errs.push(e.message));q.on('dialog',d=>d.accept());await q.goto(url);await settle(q);
 if(await q.locator('#tourSkip122').isVisible()){await q.locator('#tourSkip122').click();await settle(q)}
 const primary=await q.evaluate(async()=>{
  const before=await read9(db9),today=day(),workspace=await trackingWorkspace218({today,library:exerciseLibrary()});window.workspaceFixture218=workspace;
  const el=document.createElement('div');el.id='workspaceFixturePanel218';document.querySelector('main').prepend(el);
  document.querySelectorAll('main>section').forEach(x=>x.classList.add('hidden'));
  await trackingMountWorkspace218(el,workspace,{raw:JSON.stringify(aiRoutineExample207(today))});
  return {map:JSON.stringify([...before.map]),revision:before.revision,start:shiftDate(today,-2),today}
 });
 const panel=q.locator('#workspaceFixturePanel218'),pick=id=>panel.locator('#'+id),waitStatus=(id,re)=>poll(async()=>re.test(await pick(id).textContent()),id+' '+re);
 await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.match(await panel.textContent(),/Separate sample database only/);
 await pick('workspaceStart218').fill(primary.start);await pick('workspaceReview218').click();await pick('workspaceReviewSummary218').waitFor({state:'visible'});
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.plan),null);
 await pick('workspaceCancel218').click();await waitStatus('workspaceStatus218',/Review cancelled/);
 await pick('workspaceReview218').click();await pick('workspaceReviewSummary218').waitFor({state:'visible'});
 await pick('workspaceActivate218').click();await waitStatus('workspaceStatus218',/activated and acknowledged/);
 assert.match(await pick('workspaceDayStatus218').textContent(),/Not logged/);
 const firstId=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.plan.id);
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'workspace planner reflow '+width)}
 await pick('workspaceDay218').selectOption('1');await waitStatus('workspaceDayStatus218',/Recovery day/);assert.equal(await pick('workspaceSession218').count(),0);
 await pick('workspaceDay218').selectOption('2');await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 assert.match(await pick('sessionTitle212').textContent(),/Isolated account workout/);
 const set=(i,j)=>panel.locator('[data-session-set212="'+i+','+j+'"]');
 await set(0,0).locator('input[name=weight]').fill('30');await set(0,0).locator('input[name=reps]').fill('0');await set(0,0).locator('input[name=seconds]').fill('15');await set(0,0).locator('input[name=done]').check();await set(0,0).locator('button[type=submit]').click();
 await pick('sessionMeta212').locator('input[name=minutes]').fill('20');await pick('sessionMeta212').locator('textarea').fill('Durable sample');await pick('sessionMeta212').locator('button[type=submit]').click();
 await pick('sessionSaveDraft212').click();await waitStatus('sessionStatus212',/Practice draft saved/);
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.match(await pick('workspaceDayStatus218').textContent(),/Saved draft/);
 await pick('workspaceReview218').click();await waitStatus('workspaceStatus218',/Resolve stored workout drafts/);
 await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 assert.equal(await pick('session212-0-0-reps').inputValue(),'0');assert.equal(await pick('session212-0-0-seconds').inputValue(),'15');
 await pick('sessionSaveWorkout212').click();await waitStatus('sessionStatus212',/Partial practice workout saved/);
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.match(await pick('workspaceDayStatus218').textContent(),/Partial workout/);assert.match(await panel.textContent(),/20 sample XP/);
 await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 await set(0,1).locator('input[name=weight]').fill('30');await set(0,1).locator('input[name=reps]').fill('115');await set(0,1).locator('input[name=seconds]').fill('120');await set(0,1).locator('input[name=done]').check();await set(0,1).locator('button[type=submit]').click();
 await pick('sessionSaveWorkout212').click();await waitStatus('sessionStatus212',/Complete practice workout saved/);
 await pick('sessionResults213').click();await pick('resultsTitle213').waitFor({state:'visible'});
 assert.match(await panel.locator('[data-history-workout213]').textContent(),/complete/);assert.match(await panel.locator('[data-history-workout213]').textContent(),/0 reps · 15 sec/);
 await panel.locator('[data-results-tab213="military"]').click();await pick('militaryAdd214').click();
 const f=pick('militaryForm214'),field=n=>f.locator('[name="'+n+'"]');await field('age').fill('21');await field('sex').selectOption('male');await field('mtc').fill('158');await field('ammo').fill('115');await field('manuf').fill('124');await field('confirmFull').check();
 await f.locator('button[type=submit]').click();await waitStatus('resultsStatus213',/Sample CFT saved/);
 assert.equal(await panel.locator('[data-military-record214]').count(),1);
 await pick('resultsBack213').click();await pick('sessionTitle212').waitFor({state:'visible'});
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.match(await pick('workspaceDayStatus218').textContent(),/Completed workout/);
 await pick('workspaceStart218').fill(primary.today);await pick('workspaceReview218').click();await pick('workspaceReviewSummary218').waitFor({state:'visible'});await pick('workspaceActivate218').click();await waitStatus('workspaceStatus218',/activated and acknowledged/);
 assert.ok(await q.evaluate(id=>{const s=window.workspaceFixture218.root.snapshot().state;return s.plan.id!==id&&s.v9.archives[id]&&s.workouts.length===1&&s.workouts[0].planId===id&&trackingMilitaryLedger204(s).records.length===1},firstId));
 const secondId=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.plan.id);
 await poll(async()=>await pick('workspacePlan218').inputValue()===secondId,'new activation rendered before archived selection');
 await pick('workspacePlan218').selectOption(firstId);await waitStatus('workspaceStatus218',/Campaign selected/);
 assert.equal(await pick('workspacePlan218').inputValue(),firstId);await poll(async()=>/Completed workout/.test(await pick('workspaceDayStatus218').textContent()),'archived completed record shown');assert.equal(await pick('workspaceSession218').count(),0);
 // 20E2b2a: review/resume the original archive, then create a separate
 // same-day workout from its planned targets. Keep actual record identity.
 await pick('workspaceArchiveReview219').click();await pick('workspaceArchiveSummary219').waitFor({state:'visible'});
 await pick('workspaceArchiveCancel219').click();await waitStatus('workspaceStatus218',/Archive review cancelled/);
 await pick('workspaceArchiveReview219').click();await pick('workspaceArchiveSummary219').waitFor({state:'visible'});
 await pick('workspaceArchiveConfirm219').click();await waitStatus('workspaceStatus218',/Original archived program resumed/);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.plan.id),firstId);
 assert.match(await pick('workspaceDayStatus218').textContent(),/Completed workout/);
 // Stage 20E2b2b1: standalone account backup before switching to another campaign.
 await pick('workspaceResults219').click();await pick('resultsTitle213').waitFor({state:'visible'});
 await panel.locator('[data-results-tab213="recovery"]').click();
 const [accountBackup220]=await Promise.all([q.waitForEvent('download'),pick('recoveryPlain215').click()]);
 const accountBytes220=await readFile(await accountBackup220.path());
 await pick('resultsBack213').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceAdditional219').click();await pick('workspaceReviewSummary218').waitFor({state:'visible'});
 assert.match(await panel.textContent(),/separate same-day campaign/);
 await pick('workspaceActivate218').click();await waitStatus('workspaceStatus218',/activated and acknowledged/);
 const extraId=await q.evaluate(()=>{const s=window.workspaceFixture218.root.snapshot().state;return s.plan.id});
 assert.notEqual(extraId,firstId);
 await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 assert.equal(await pick('session212-0-0-reps').inputValue(),'');
 await set(0,0).locator('input[name=weight]').fill('30');await set(0,0).locator('input[name=reps]').fill('4');await set(0,0).locator('input[name=seconds]').fill('15');await set(0,0).locator('input[name=done]').check();await set(0,0).locator('button[type=submit]').click();
 await pick('sessionMeta212').locator('input[name=minutes]').fill('10');await pick('sessionMeta212').locator('button[type=submit]').click();
 await pick('sessionSaveWorkout212').click();await waitStatus('sessionStatus212',/Partial practice workout saved/);
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.match(await panel.textContent(),/30 sample XP/);
 const recordIds=await q.evaluate(({firstId,extraId})=>{const snap=window.workspaceFixture218.root.snapshot(),s=snap.state;return {open:snap.sessionOpen,dates:s.workouts.map(x=>x.date),ids:[s.workouts.find(x=>x.planId===extraId).id,s.workouts.find(x=>x.planId===firstId).id]}},{firstId,extraId});
 assert.equal(recordIds.open,false);assert.deepEqual(recordIds.dates,[primary.today,primary.today]);
 // Independent result writes are not routed through a fabricated open workout.
 await pick('workspaceResults219').click();await pick('resultsTitle213').waitFor({state:'visible'});
 assert.equal(await panel.locator('[data-history-workout213]').count(),2);
 await panel.locator('[data-results-delete213="'+recordIds.ids[0]+'"]').click();await waitStatus('resultsStatus213',/Practice record deleted/);
 await panel.locator('[data-results-tab213="rewards"]').click();assert.equal(await panel.locator('[data-reward-total213="Total XP"]').textContent(),'20');
 await panel.locator('[data-results-tab213="history"]').click();await panel.locator('[data-results-delete213="'+recordIds.ids[1]+'"]').click();await waitStatus('resultsStatus213',/Practice record deleted/);
 assert.equal(await panel.locator('[data-history-workout213]').count(),0);
 await panel.locator('[data-results-tab213="rewards"]').click();assert.equal(await panel.locator('[data-reward-total213="Total XP"]').textContent(),'0');
 await panel.locator('[data-results-tab213="military"]').click();await panel.locator('[data-military-delete214]').click();await waitStatus('resultsStatus213',/Sample CFT deleted/);
 assert.equal(await panel.locator('[data-military-record214]').count(),0);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().sessionOpen),false);
 await panel.locator('[data-results-tab213="recovery"]').click();
 const select220=async bytes=>pick('recoveryFile215').setInputFiles({name:'isolated-account.json',mimeType:'application/json',buffer:bytes});
 const unissued220=await q.evaluate(()=>window.workspaceFixture218.root.backup());
 await select220(Buffer.from(unissued220));await pick('recoveryReview215').click();await waitStatus('recoveryStatus215',/created by this isolated account/);
 await select220(accountBytes220);await pick('recoveryReview215').click();await pick('recoveryPrior215').waitFor({state:'visible'});
 assert.match(await panel.textContent(),new RegExp(firstId));assert.match(await panel.textContent(),new RegExp(extraId));
 assert.equal(await pick('recoveryConfirm215').isDisabled(),true);assert.equal(await pick('recoveryKeep215').isDisabled(),true);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.workouts.length),0);
 const confirm220=async()=>{
  const [prior]=await Promise.all([q.waitForEvent('download'),pick('recoveryPrior215').click()]);assert.equal(prior.suggestedFilename(),'VICEFIT-practice-before-recovery-v2.json');
  await pick('recoveryKeep215').check();await pick('recoveryConfirm215').click();await waitStatus('resultsStatus213',/Sample recovery applied/);
 };
 await confirm220();
 assert.ok(await q.evaluate(({firstId,ids})=>{const {state:s,sessionOpen}=window.workspaceFixture218.root.snapshot();return !sessionOpen&&s.plan.id===firstId&&s.workouts.length===1&&s.workouts[0].id===ids[1]&&trackingMilitaryLedger204(s).records.length===1},{firstId,ids:recordIds.ids}));
 await panel.locator('[data-results-tab213="rewards"]').click();assert.equal(await panel.locator('[data-reward-total213="Total XP"]').textContent(),'20');
 await panel.locator('[data-results-tab213="recovery"]').click();await pick('recoveryUndo215').click();await pick('recoveryPrior215').waitFor({state:'visible'});await confirm220();
 assert.ok(await q.evaluate(id=>{const {state:s,sessionOpen}=window.workspaceFixture218.root.snapshot();return !sessionOpen&&s.plan.id===id&&s.workouts.length===0&&trackingMilitaryLedger204(s).records.length===0},extraId));
 await pick('recoveryUndo215').click();await pick('recoveryPrior215').waitFor({state:'visible'});await confirm220();
 assert.ok(await q.evaluate(id=>{const {state:s,sessionOpen}=window.workspaceFixture218.root.snapshot();return !sessionOpen&&s.plan.id===id&&s.workouts.length===1},firstId));
 await pick('resultsBack213').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by isolated durable UI');
 await pick('workspaceExit218').click();await poll(async()=>await pick('workspaceTitle218').count()===0,'isolated database disposed');
 assert.ok(await q.evaluate(async()=>{try{await window.workspaceFixture218.root.readVerified();return false}catch{return true}}),'disposed database cannot write/read through root');
 // Stage 20E2b2b2a: synthetic legacy account only, using the same real durable adapter.
 const legacyBefore221=await q.evaluate(async()=>{
  const workspace=await trackingWorkspace218({today:day(),library:exerciseLibrary(),legacyFixture:true});window.workspaceFixture218=workspace;
  await trackingMountWorkspace218(document.getElementById('workspaceFixturePanel218'),workspace);
  const {state:s}=workspace.root.snapshot();return {drafts:s.sessionDrafts,workouts:s.workouts,key:s.plan.id+'|'+day(),conflict:s.plan.id+'|'+shiftDate(day(),-1)}
 });
 await pick('workspaceTitle218').waitFor({state:'visible'});assert.match(await pick('workspaceDayStatus218').textContent(),/Legacy draft/);
 await pick('workspaceLegacyKey221').selectOption(legacyBefore221.key);await pick('workspaceLegacyReview221').click();await pick('workspaceLegacySummary221').waitFor({state:'visible'});
 assert.match(await pick('workspaceLegacySummary221').textContent(),/Compatible exact draft/);assert.equal(await pick('workspaceLegacyResume221').isDisabled(),true);
 assert.equal(await pick('workspaceLegacyKeep221').isDisabled(),true);
 await pick('workspaceLegacyCancel221').click();await waitStatus('workspaceStatus218',/Legacy review cancelled/);
 await pick('workspaceLegacyKey221').selectOption(legacyBefore221.key);await pick('workspaceLegacyReview221').click();await pick('workspaceLegacySummary221').waitFor({state:'visible'});
 const savePrior221=async()=>{
  const [prior]=await Promise.all([q.waitForEvent('download'),pick('workspaceLegacyBackup221').click()]);assert.equal(prior.suggestedFilename(),'VICEFIT-practice-before-legacy-recovery-v2.json');
  await pick('workspaceLegacyKeep221').check();
 };
 await savePrior221();await pick('workspaceLegacyResume221').click();await waitStatus('workspaceStatus218',/Exact legacy draft recovered/);
 assert.match(await pick('workspaceDayStatus218').textContent(),/Saved draft/);
 assert.ok(await q.evaluate(before=>{const {state:s}=window.workspaceFixture218.root.snapshot();return JSON.stringify(s.legacy135.drafts.at(-1).record)===JSON.stringify(before.drafts[before.key])&&JSON.stringify(s.workouts)===JSON.stringify(before.workouts)},legacyBefore221));
 await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 assert.equal(await pick('session212-0-0-reps').inputValue(),'7');assert.equal(await pick('session212-0-1-reps').inputValue(),'');
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceLegacyKey221').selectOption(legacyBefore221.conflict);await pick('workspaceLegacyReview221').click();await pick('workspaceLegacySummary221').waitFor({state:'visible'});
 assert.match(await pick('workspaceLegacySummary221').textContent(),/already occupies/);assert.equal(await pick('workspaceLegacyResume221').count(),0);
 await savePrior221();await pick('workspaceLegacyPreserve221').click();await waitStatus('workspaceStatus218',/Legacy original preserved separately/);
 assert.ok(await q.evaluate(before=>{const {state:s}=window.workspaceFixture218.root.snapshot();return Object.keys(s.sessionDrafts).length===0&&JSON.stringify(s.legacy135.drafts.at(-1).record)===JSON.stringify(before.drafts[before.conflict])&&JSON.stringify(s.workouts)===JSON.stringify(before.workouts)&&trackingReward205(s,{today:day()}).totals.overall===10},legacyBefore221));
 await pick('workspaceDay218').selectOption('0');await poll(async()=>/Legacy workout/.test(await pick('workspaceDayStatus218').textContent()),'legacy workout remains historical protected');assert.equal(await pick('workspaceSession218').count(),0);
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by legacy recovery workbench');
 await pick('workspaceExit218').click();await poll(async()=>await pick('workspaceTitle218').count()===0,'legacy test database disposed');
 // Stage 20E2b2b2b: exact complete workout recovery vs summary-only preservation.
 const before222=await q.evaluate(async()=>{
  const workspace=await trackingWorkspace218({today:day(),library:exerciseLibrary(),legacyWorkoutFixture:true});window.workspaceFixture218=workspace;
  await trackingMountWorkspace218(document.getElementById('workspaceFixturePanel218'),workspace);
  const {state:s}=workspace.root.snapshot();return {workouts:s.workouts,history:trackingHistory203(s,{today:day()}),pr:trackingPREvidence202(s,day()),reward:trackingReward205(s,{today:day()})}
 });
 await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceLegacyWorkoutKey222').selectOption('legacy-summary222');await pick('workspaceLegacyWorkoutReview222').click();await pick('workspaceLegacyWorkoutSummary222').waitFor({state:'visible'});
 assert.match(await pick('workspaceLegacyWorkoutSummary222').textContent(),/per-set/);assert.equal(await pick('workspaceLegacyWorkoutRecover222').count(),0);
 const [original222]=await Promise.all([q.waitForEvent('download'),pick('workspaceLegacyWorkoutOriginal222').click()]);assert.equal(original222.suggestedFilename(),'VICEFIT-legacy-workout-original.json');
 assert.deepEqual(JSON.parse(await readFile(await original222.path(),'utf8')),before222.workouts.find(w=>w.id==='legacy-summary222'));
 await pick('workspaceLegacyWorkoutCancel222').click();await waitStatus('workspaceStatus218',/kept unchanged/);
 await pick('workspaceLegacyWorkoutKey222').selectOption('legacy-detailed222');await pick('workspaceLegacyWorkoutReview222').click();await pick('workspaceLegacyWorkoutSummary222').waitFor({state:'visible'});
 assert.match(await pick('workspaceLegacyWorkoutSummary222').textContent(),/Exact detailed workout is compatible/);
 assert.equal(await pick('workspaceLegacyWorkoutRecover222').isDisabled(),true);assert.equal(await pick('workspaceLegacyWorkoutKeep222').isDisabled(),true);
 const [prior222]=await Promise.all([q.waitForEvent('download'),pick('workspaceLegacyWorkoutBackup222').click()]);assert.equal(prior222.suggestedFilename(),'VICEFIT-practice-before-legacy-workout-v2.json');
 await pick('workspaceLegacyWorkoutKeep222').check();await pick('workspaceLegacyWorkoutRecover222').click();await waitStatus('workspaceStatus218',/Exact legacy workout recovered/);
 assert.ok(await q.evaluate(before=>{const {state:s}=window.workspaceFixture218.root.snapshot(),w=s.workouts.find(x=>x.id==='legacy-detailed222'),original=before.workouts.find(x=>x.id===w.id);return w.completedAt===original.completedAt&&w.recordRevision199===1&&JSON.stringify(s.legacy135.workouts.at(-1).record)===JSON.stringify(original)&&JSON.stringify(trackingHistory203(s,{today:day()}))===JSON.stringify(before.history)&&JSON.stringify(trackingPREvidence202(s,day()))===JSON.stringify(before.pr)&&JSON.stringify(trackingReward205(s,{today:day()}))===JSON.stringify(before.reward)},before222));
 await pick('workspaceDay218').selectOption('1');await poll(async()=>/Completed workout/.test(await pick('workspaceDayStatus218').textContent()),'recovered workout can reopen');
 await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 assert.equal(await pick('session212-0-0-reps').inputValue(),'8');assert.equal(await pick('session212-0-1-weight').inputValue(),'35');
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceDay218').selectOption('0');await poll(async()=>/Legacy workout/.test(await pick('workspaceDayStatus218').textContent()),'summary remains protected');assert.equal(await pick('workspaceSession218').count(),0);
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by legacy workout review');
 // Stage 20E3a1: reviewed profile and canonical display preferences.
 const settingsBefore223=await q.evaluate(()=>{const {state:s,revision}=window.workspaceFixture218.root.snapshot();return {revision,workouts:s.workouts,days:s.days,goals:s.goals,goalHistory:s.goalHistory,reward:trackingReward205(s,{today:day()}),primaryTheme:document.documentElement.dataset.theme}});
 await pick('workspaceSettings223').click();await pick('workspaceSettingsTitle223').waitFor({state:'visible'});
 assert.match(await pick('workspaceProfileStatus223').textContent(),/personalized macro calculations unavailable/);
 const pf223=pick('workspaceProfileForm223'),sf223=pick('workspacePreferencesForm223');
 assert.equal(await pf223.locator('[name=initial]').isDisabled(),true);
 await pf223.locator('[name=configured]').check();await pf223.locator('[name=initial]').fill('140.123456');
 await pf223.locator('button[type=submit]').click();await waitStatus('workspaceSettingsStatus223',/numeric value|profile field/);
 for(const [key,value] of [['name','Sample profile'],['target','140.123456'],['height','64.33333'],['age','21'],['duration','90']])await pf223.locator('[name='+key+']').fill(value);
 await pf223.locator('[name=sex]').selectOption('male');await pf223.locator('[name=activity]').selectOption('1.55');
 await pf223.locator('button[type=submit]').click();await pick('workspaceSettingsReview223').waitFor({state:'visible'});
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.nutrition),null);
 await pick('workspaceSettingsConfirm223').click();await waitStatus('workspaceSettingsStatus223',/saved and acknowledged/);
 assert.match(await pick('workspaceProfileStatus223').textContent(),/separate nutrition goal review required/);
 const profileSaved223=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.nutrition);
 assert.equal(profileSaved223.initial,140.123456);assert.equal(profileSaved223.height,64.33333);
 await sf223.locator('[name=weight]').selectOption('kg');await sf223.locator('button[type=submit]').click();await pick('workspaceSettingsReview223').waitFor({state:'visible'});
 await pick('workspaceSettingsCancel223').click();await waitStatus('workspaceSettingsStatus223',/cancelled/);
 assert.equal(await sf223.locator('[name=weight]').inputValue(),'lb');
 for(const [key,value] of [['weight','kg'],['water','ml'],['height','cm'],['distanceUnit','km'],['carryDefault','prescribed'],['theme','light'],['textSize','19']])await sf223.locator('[name='+key+']').selectOption(value);
 await sf223.locator('[name=restSeconds]').fill('120');await sf223.locator('[name=contrast]').check();
 await sf223.locator('button[type=submit]').click();await pick('workspaceSettingsReview223').waitFor({state:'visible'});
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.units.weight),'lb');
 await pick('workspaceSettingsConfirm223').click();await waitStatus('workspaceSettingsStatus223',/saved and acknowledged/);
 assert.equal(await panel.getAttribute('data-sample-theme223'),'light');assert.equal(await panel.getAttribute('data-sample-text223'),'19');
 assert.equal(await pf223.locator('[name=initial]').inputValue(),await q.evaluate(n=>trackingProfileDisplay223(n.initial,'kg','weight'),profileSaved223));
 assert.ok(await q.evaluate(({original,profile})=>{const {state:s,revision}=window.workspaceFixture218.root.snapshot();return revision===original.revision+2&&JSON.stringify(s.nutrition)===JSON.stringify(profile)&&['workouts','days','goals','goalHistory'].every(k=>JSON.stringify(s[k])===JSON.stringify(original[k]))&&JSON.stringify(trackingReward205(s,{today:day()}))===JSON.stringify(original.reward)&&document.documentElement.dataset.theme===original.primaryTheme},{original:settingsBefore223,profile:profileSaved223}));
 await pf223.locator('button[type=submit]').click();await pick('workspaceSettingsReview223').waitFor({state:'visible'});
 await pick('workspaceSettingsConfirm223').click();await waitStatus('workspaceSettingsStatus223',/no write/);
 await pick('workspaceSettingsBack223').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceDay218').selectOption('1');await poll(async()=>/Completed workout/.test(await pick('workspaceDayStatus218').textContent()),'account units retain completed workout');
 await pick('workspaceSession218').click();await pick('sessionTitle212').waitFor({state:'visible'});
 assert.equal(await pick('session212-0-1-weight').inputValue(),await q.evaluate(()=>String(trackingWeightDisplay193(35,'kg'))));
 assert.equal(await pick('sessionRestSeconds212').inputValue(),'120');
 await pick('sessionBack212').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'profile and preferences never touch primary account');
 await pick('workspaceExit218').click();await poll(async()=>await pick('workspaceTitle218').count()===0,'legacy workout test database disposed');
 // Stage 20E3a2a: separate reviewed goals and cycling sample.
 await q.evaluate(async()=>{
  const workspace=await trackingWorkspace218({today:day(),library:exerciseLibrary()});window.workspaceFixture218=workspace;
  await trackingMountWorkspace218(document.getElementById('workspaceFixturePanel218'),workspace,{raw:JSON.stringify(aiRoutineExample207(day()))});
 });
 await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceStart218').fill(primary.today);await pick('workspaceReview218').click();await pick('workspaceReviewSummary218').waitFor({state:'visible'});await pick('workspaceActivate218').click();await waitStatus('workspaceStatus218',/activated and acknowledged/);
 const goalBefore224=await q.evaluate(()=>{const x=window.workspaceFixture218.root.snapshot();return {revision:x.revision,goals:x.state.goals,profile:x.state.nutrition,workouts:x.state.workouts,reward:trackingReward205(x.state,{today:day()})}});
 await pick('workspaceGoals224').click();await pick('workspaceGoalsTitle224').waitFor({state:'visible'});
 const gf224=pick('workspaceGoalForm224'),bf224=pick('workspaceBasicCycleForm224'),mf224=pick('workspaceMacroCycleForm224');
 await gf224.locator('[name=water]').fill('0');await gf224.locator('button[type=submit]').click();await waitStatus('workspaceGoalsStatus224',/positive/);
 await gf224.locator('[name=water]').fill('110');await gf224.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.goals.water),goalBefore224.goals.water);
 await pick('workspaceGoalsCancel224').click();await waitStatus('workspaceGoalsStatus224',/cancelled/);
 await gf224.locator('[name=water]').fill('110');await gf224.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});
 await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/saved and acknowledged/);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.goals.water),110);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.nutrition),goalBefore224.profile);
 await gf224.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/no write/);
 await bf224.locator('[name=enabled]').check();await bf224.locator('[name=training]').fill('100');await bf224.locator('[name=rest]').fill('-100');await bf224.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/saved and acknowledged/);
 assert.equal(await q.evaluate(()=>trackingRoutineGoal206(window.workspaceFixture218.root.snapshot().state,day()).calories),goalBefore224.goals.calories+100);
 await mf224.locator('[name=enabled]').check();
 for(const [key,val] of [['train-calories','2400'],['train-protein','130'],['train-carbs','290'],['train-fat','80'],['rest-calories','2300'],['rest-protein','130'],['rest-carbs','265'],['rest-fat','80']])await mf224.locator('[name='+key+']').fill(val);
 await mf224.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/saved and acknowledged/);
 assert.deepEqual(await q.evaluate(()=>{const s=window.workspaceFixture218.root.snapshot().state;return [trackingRoutineGoal206(s,day()).calories,trackingRoutineGoal206(s,shiftDate(day(),1)).calories]}),[2400,2300]);
 await mf224.locator('[name=enabled]').uncheck();await mf224.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/saved and acknowledged/);
 assert.ok(await q.evaluate(before=>{const x=window.workspaceFixture218.root.snapshot(),s=x.state;return x.revision===before.revision+4&&trackingRoutineGoal206(s,day()).calories===before.goals.calories&&!s.v9.cycling.enabled&&JSON.stringify(s.workouts)===JSON.stringify(before.workouts)&&JSON.stringify(trackingReward205(s,{today:day()}))===JSON.stringify(before.reward)},goalBefore224));
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'goal settings reflow '+width)}
 await pick('workspaceGoalsBack224').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by goal changes');
 await pick('workspaceExit218').click();await poll(async()=>await pick('workspaceTitle218').count()===0,'goal sample disposed');
 // Stage 20E3a2b: separate synthetic sample, explicit estimate and approval.
 await q.evaluate(async()=>{
  const workspace=await trackingWorkspace218({today:day(),library:exerciseLibrary()});window.workspaceFixture218=workspace;
  await trackingMountWorkspace218(document.getElementById('workspaceFixturePanel218'),workspace);
 });
 await pick('workspaceTitle218').waitFor({state:'visible'});
 const before225=await q.evaluate(()=>window.workspaceFixture218.root.snapshot());
 await pick('workspaceGoals224').click();await pick('workspaceGoalsTitle224').waitFor({state:'visible'});
 const ef225=pick('workspaceMaintenanceForm225');
 assert.equal(await ef225.locator('[name=water]').inputValue(),'');assert.equal(await ef225.locator('[name=sleep]').inputValue(),'');
 await ef225.locator('button[type=submit]').click();await waitStatus('workspaceGoalsStatus224',/eligibility/);
 const enter225=async()=>{await ef225.locator('[name=eligible]').check();await ef225.locator('[name=current]').check();if(await ef225.locator('[name=water]').count()){await ef225.locator('[name=water]').fill('110.123456789');await ef225.locator('[name=sleep]').fill('8')}};
 await enter225();await ef225.locator('button[type=submit]').click();await waitStatus('workspaceGoalsStatus224',/complete, current adult profile/);
 assert.equal(await pick('workspaceGoalsReview224').count(),0);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().revision),before225.revision);
 await pick('workspaceGoalsBack224').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceSettings223').click();await pick('workspaceSettingsTitle223').waitFor({state:'visible'});
 const pf225=pick('workspaceProfileForm223');
 await pf225.locator('[name=configured]').check();
 for(const [key,val] of [['name','Synthetic estimate sample'],['initial','170'],['target','165'],['height','70'],['age','30'],['duration','90']])await pf225.locator('[name='+key+']').fill(val);
 await pf225.locator('[name=sex]').selectOption('male');await pf225.locator('[name=activity]').selectOption('1.55');
 await pf225.locator('button[type=submit]').click();await pick('workspaceSettingsReview223').waitFor({state:'visible'});await pick('workspaceSettingsConfirm223').click();await waitStatus('workspaceSettingsStatus223',/saved and acknowledged/);
 await pick('workspaceSettingsBack223').click();await pick('workspaceTitle218').waitFor({state:'visible'});await pick('workspaceGoals224').click();await pick('workspaceGoalsTitle224').waitFor({state:'visible'});
 await pick('fuelGoal235').selectOption('cut');
 await pick('fuelWater235').fill('105');await pick('fuelSleep235').fill('8');await pick('fuelOK235').check();
 await pick('fuelForm235').locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});
 assert.match(await pick('workspaceGoalsReview224').locator('..').textContent(),/retain muscle/);
 await pick('workspaceGoalsCancel224').click();await waitStatus('workspaceGoalsStatus224',/cancelled/);
 await enter225();await ef225.locator('button[type=submit]').click();await waitStatus('workspaceGoalsStatus224',/weight maintenance only/);
 await pick('workspaceGoalsBack224').click();await pick('workspaceTitle218').waitFor({state:'visible'});await pick('workspaceSettings223').click();await pick('workspaceSettingsTitle223').waitFor({state:'visible'});
 await pf225.locator('[name=target]').fill('170');await pf225.locator('button[type=submit]').click();await pick('workspaceSettingsReview223').waitFor({state:'visible'});await pick('workspaceSettingsConfirm223').click();await waitStatus('workspaceSettingsStatus223',/saved and acknowledged/);
 const complete225=await q.evaluate(()=>window.workspaceFixture218.root.snapshot());assert.deepEqual(complete225.state.goals,before225.state.goals);
 await pick('workspaceSettingsBack223').click();await pick('workspaceTitle218').waitFor({state:'visible'});await pick('workspaceGoals224').click();await pick('workspaceGoalsTitle224').waitFor({state:'visible'});
 await enter225();await ef225.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});
 assert.match(await pick('workspaceGoalsReview224').textContent(),/maintenance reference/);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().revision),complete225.revision);
 await pick('workspaceGoalsCancel224').click();await waitStatus('workspaceGoalsStatus224',/cancelled/);
 await enter225();await ef225.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});
 await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/saved and acknowledged/);
 const confirmed225=await q.evaluate(()=>window.workspaceFixture218.root.snapshot());
 assert.equal(confirmed225.revision,complete225.revision+1);assert.equal(confirmed225.state.goals.water,110.123456789);assert.deepEqual(confirmed225.state.nutrition,complete225.state.nutrition);
 assert.deepEqual(confirmed225.state.workouts,before225.state.workouts);assert.equal(await ef225.locator('[name=water]').count(),0);
 assert.equal(await ef225.locator('[name=eligible]').isChecked(),false);
 await enter225();await ef225.locator('button[type=submit]').click();await pick('workspaceGoalsReview224').waitFor({state:'visible'});await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/no write/);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().revision),confirmed225.revision);
 await pick('fuelGoal235').selectOption('military');
 await pick('fuelOK235').check();
 await pick('fuelForm235').locator('button[type=submit]').click();
 await pick('workspaceGoalsReview224').waitFor({state:'visible'});
 await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/saved and acknowledged/);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.nutrition.focus235),'military');
 assert.match(await pick('workspaceGoalsTitle224').locator('xpath=../..').textContent(),/Military performance/);
 await pick('workspaceGoalForm224').locator('[name=calories]').fill('2200');
 await pick('workspaceGoalForm224').locator('button[type=submit]').click();
 await pick('workspaceGoalsReview224').waitFor({state:'visible'});
 await pick('workspaceGoalsConfirm224').click();await waitStatus('workspaceGoalsStatus224',/saved and acknowledged/);
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.goals.calories),2200);
 assert.match(await pick('workspaceGoalsTitle224').locator('xpath=../..').textContent(),/Manual targets/);
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'maintenance settings reflow '+width)}
 await pick('workspaceGoalsBack224').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by maintenance estimate');
 await pick('workspaceExit218').click();await poll(async()=>await pick('workspaceTitle218').count()===0,'maintenance sample disposed');
 // Stage 20E3b1a: reviewed diary body measurements, exact hydration XP and historical dates.
 await q.evaluate(async()=>{
  const workspace=await trackingWorkspace218({today:day(),library:exerciseLibrary()});window.workspaceFixture218=workspace;
  await trackingMountWorkspace218(document.getElementById('workspaceFixturePanel218'),workspace);
 });
 await pick('workspaceTitle218').waitFor({state:'visible'});const bodyBefore226=await q.evaluate(()=>window.workspaceFixture218.root.snapshot());
 // Stage 20E3b1b: issue the older backup through the actual workbench UI.
 await pick('workspaceResults219').click();await pick('resultsTitle213').waitFor({state:'visible'});
 await panel.locator('[data-results-tab213="recovery"]').click();
 const [oldDownload227]=await Promise.all([q.waitForEvent('download'),pick('recoveryPlain215').click()]);
 const oldBytes227=await readFile(await oldDownload227.path());
 await pick('resultsBack213').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceBody226').click();await pick('workspaceBodyTitle226').waitFor({state:'visible'});
 const f226=pick('workspaceBodyForm226'),fill226=async values=>{for(const [k,v] of Object.entries(values))await f226.locator('[name='+k+']').fill(v)};
 await fill226({water:'501',weight:'170',sleep:'7'});await f226.locator('button[type=submit]').click();await waitStatus('workspaceBodyStatus226',/supported limits/);
 await fill226({water:'42.25',weight:'170.123456',sleep:'7.25'});await f226.locator('button[type=submit]').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});
 assert.match(await panel.textContent(),/21.12/);assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().revision),bodyBefore226.revision);
 await pick('workspaceBodyCancel226').click();await waitStatus('workspaceBodyStatus226',/cancelled/);
 await fill226({water:'42.25',weight:'170.123456',sleep:'7.25'});await f226.locator('button[type=submit]').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});await pick('workspaceBodyConfirm226').click();await waitStatus('workspaceBodyStatus226',/saved and acknowledged/);
 const firstBody226=await q.evaluate(()=>{const x=window.workspaceFixture218.root.snapshot();return {revision:x.revision,day:x.state.days[day()],view:trackingBodyView226(x.state,day(),day())}});
 assert.equal(firstBody226.day.water,42.25);assert.equal(firstBody226.day.weight,170.123456);assert.equal(firstBody226.view.hydrationXP,21.12);
 await pick('workspaceBodyBack226').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceResults219').click();await pick('resultsTitle213').waitFor({state:'visible'});
 await panel.locator('[data-results-tab213="recovery"]').click();
 const confirm227=async()=>{
  await pick('recoveryPrior215').waitFor({state:'visible'});
  assert.equal(await pick('recoveryConfirm215').isDisabled(),true);
  const [prior]=await Promise.all([q.waitForEvent('download'),pick('recoveryPrior215').click()]);
  assert.equal(prior.suggestedFilename(),'VICEFIT-practice-before-recovery-v2.json');
  await pick('recoveryKeep215').check();await pick('recoveryConfirm215').click();await waitStatus('resultsStatus213',/Sample recovery applied/);
 };
 const body227=()=>q.evaluate(()=>{const s=window.workspaceFixture218.root.snapshot().state;return {actual:s.days[day()],view:trackingBodyView226(s,day(),day())}});
 await pick('recoveryUndo215').click();await pick('recoveryPrior215').waitFor({state:'visible'});
 assert.match(await panel.textContent(),/Suspended days: 1/);assert.match(await panel.textContent(),/Hydration XP: 0/);
 await pick('recoveryCancel215').click();assert.equal((await body227()).view.hydrationXP,21.12);
 await pick('recoveryUndo215').click();await confirm227();
 const suspended227=await body227();assert.equal(suspended227.view.hydrationXP,0);assert.equal(suspended227.view.frozenWater,100);assert.equal(suspended227.view.suspended,true);assert.equal(suspended227.view.values.water,null);
 await pick('recoveryUndo215').click();await confirm227();assert.deepEqual((await body227()).actual,firstBody226.day);
 await pick('recoveryFile215').setInputFiles({name:'older-sample.json',mimeType:'application/json',buffer:oldBytes227});
 await pick('recoveryReview215').click();await confirm227();assert.equal((await body227()).view.hydrationXP,0);assert.equal((await body227()).view.suspended,true);
 await pick('recoveryUndo215').click();await confirm227();assert.deepEqual((await body227()).actual,firstBody226.day);
 await pick('resultsBack213').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceBody226').click();await pick('workspaceBodyTitle226').waitFor({state:'visible'});
 await f226.locator('button[type=submit]').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});await pick('workspaceBodyConfirm226').click();await waitStatus('workspaceBodyStatus226',/no write/);
 await fill226({water:'80',sleep:'0'});await f226.locator('button[type=submit]').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});await pick('workspaceBodyConfirm226').click();await waitStatus('workspaceBodyStatus226',/saved and acknowledged/);
 await pick('workspaceWaterUndo226').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});await pick('workspaceBodyConfirm226').click();await waitStatus('workspaceBodyStatus226',/saved and acknowledged/);
 assert.deepEqual(await q.evaluate(()=>{const d=window.workspaceFixture218.root.snapshot().state.days[day()];return [d.water,d.weight,d.sleep]}),[42.25,170.123456,0]);
 await pick('workspaceBodyDate226').fill(primary.start);await waitStatus('workspaceBodyStatus226',/Diary date selected/);
 await fill226({water:'65',weight:'169',sleep:'6'});await f226.locator('button[type=submit]').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});await pick('workspaceBodyConfirm226').click();await waitStatus('workspaceBodyStatus226',/saved and acknowledged/);
 assert.equal(await q.evaluate(d=>{const s=window.workspaceFixture218.root.snapshot().state;return trackingBodyView226(s,d,day()).hydrationXP},primary.start),0);
 await pick('workspaceBodyRecent226').selectOption(primary.today);await waitStatus('workspaceBodyStatus226',/Diary date selected/);assert.equal(await f226.locator('[name=water]').inputValue(),'42.25');
 await fill226({water:'',weight:'',sleep:''});await f226.locator('button[type=submit]').click();await pick('workspaceBodyReview226').waitFor({state:'visible'});await pick('workspaceBodyConfirm226').click();await waitStatus('workspaceBodyStatus226',/saved and acknowledged/);
 assert.deepEqual(await q.evaluate(()=>{const d=window.workspaceFixture218.root.snapshot().state.days[day()];return [d.water,d.weight,d.sleep,d.hydrationFocusGoal190]}),[null,null,null,100]);
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'body diary reflow '+width)}
 await pick('workspaceBodyBack226').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by diary body measurements');
 // Stage 20E3b2a: reviewed food diary in the same durable hydration sample.
 const beforeFood228=await q.evaluate(()=>window.workspaceFixture218.root.snapshot());
 await pick('workspaceFood228').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});
 const food228=pick('workspaceFoodForm228'),manual228=pick('workspaceFoodManual228');
 const enterFood228=async(name,values)=>{await food228.locator('[name=name]').fill(name);await food228.locator('[name=meal]').selectOption('Lunch');for(const [k,v] of Object.entries(values))await food228.locator('[name='+k+']').fill(v)};
 const values228={calories:'400.5',protein:'25',carbs:'50',fat:'10',fiber:'5'};
 const confirmFood228=async()=>{await pick('workspaceFoodReview228').waitFor({state:'visible'});await pick('workspaceFoodConfirm228').click();await waitStatus('workspaceFoodStatus228',/saved and acknowledged/)};
 assert.equal(await pick('workspaceFoodComplete228').isDisabled(),true);
 await enterFood228('Lunch sample',{...values228,fiber:''});await food228.locator('button[type=submit]').click();await waitStatus('workspaceFoodStatus228',/valid numeric value/);
 await enterFood228('Lunch sample',values228);await food228.locator('button[type=submit]').click();await pick('workspaceFoodReview228').waitFor({state:'visible'});
 assert.match(await panel.textContent(),/400.5/);assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().revision),beforeFood228.revision);
 await pick('workspaceFoodCancel228').click();await waitStatus('workspaceFoodStatus228',/cancelled/);
 await enterFood228('Lunch sample',values228);await food228.locator('button[type=submit]').click();await confirmFood228();
 const savedFood228=await q.evaluate(()=>window.workspaceFixture218.root.snapshot());assert.equal(savedFood228.state.days[primary.today].foods[0].calories,400.5);
 await pick('workspaceFoodComplete228').click();await confirmFood228();
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v6.completeDays[day()]),true);
 await manual228.locator('[name=calories]').fill('25.5');await manual228.locator('button[type=submit]').click();await confirmFood228();
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v6.completeDays[day()]),undefined);
 assert.equal(await q.evaluate(()=>foodTotals(window.workspaceFixture218.root.snapshot().state.days[day()]).calories),426);
 await panel.locator('[data-food-edit228]').first().click();await waitStatus('workspaceFoodStatus228',/selected for editing/);
 await food228.locator('[name=meal]').selectOption('Dinner');await food228.locator('button[type=submit]').click();await confirmFood228();
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.days[day()].foods[0].meal),'Dinner');
 await pick('workspaceFoodDate228').fill(primary.start);await waitStatus('workspaceFoodStatus228',/date selected/);
 await pick('workspaceFoodCopyDate228').selectOption(primary.today);await pick('copyMeal259').selectOption('Dinner');await pick('workspaceFoodCopy228').click();await confirmFood228();
 const copiedFood228=await q.evaluate(d=>window.workspaceFixture218.root.snapshot().state.days[d].foods[0],primary.start);
 assert.notEqual(copiedFood228.id,savedFood228.state.days[primary.today].foods[0].id);assert.equal(copiedFood228.copiedFrom228.date,primary.today);
 await panel.locator('[data-food-delete228]').first().click();await confirmFood228();
 assert.equal(await q.evaluate(d=>window.workspaceFixture218.root.snapshot().state.days[d].foods.length,primary.start),0);
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'food diary reflow '+width)}
 await pick('workspaceFoodBack228').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 const foodAfter228=await q.evaluate(()=>window.workspaceFixture218.root.snapshot());
 assert.deepEqual(foodAfter228.state.workouts,beforeFood228.state.workouts);assert.equal(foodAfter228.state.days[primary.today].hydrationFocusGoal190,beforeFood228.state.days[primary.today].hydrationFocusGoal190);
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by food diary');
 // Stage 20E3b2b: actual reusable food and recipe workbench controls.
 await pick('workspaceFood228').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});await pick('workspaceFoodLibrary229').click();await pick('sourceTitle229').waitFor({state:'visible'});
 const confirm229=async()=>{await pick('sourceReview229').waitFor({state:'visible'});await pick('sourceConfirm229').click();await waitStatus('sourceStatus229',/saved and acknowledged/)};
 const customForm229=pick('sourceCustom229'),fillCustom229=async()=>{for(const [k,v] of Object.entries({name:'Label sample',grams:'100',calories:'250',protein:'20',carbs:'30',fat:'5',fiber:'2',sodium:'100',calcium:'0'}))await customForm229.locator('[name='+k+']').fill(v);await customForm229.locator('[name=meal]').selectOption('Lunch')};
 await fillCustom229();await customForm229.locator('button[type=submit]').click();await pick('sourceReview229').waitFor({state:'visible'});
 assert.match(await panel.textContent(),/Label sample/);await pick('sourceCancel229').click();await waitStatus('sourceStatus229',/cancelled/);
 await fillCustom229();await customForm229.locator('button[type=submit]').click();await confirm229();
 const customId229=await q.evaluate(()=>Object.values(window.workspaceFixture218.root.snapshot().state.v9.customFoods).find(f=>f.name==='Label sample').id);
 await pick('sourceSelect229').selectOption(JSON.stringify(['custom',customId229]));await waitStatus('sourceStatus229',/selected/);
 const logForm229=pick('sourceLog229');
 assert.equal(await logForm229.locator('[name=mass263] option').count(),3);
 await logForm229.locator('[name=mass263]').selectOption('serving');await logForm229.locator('[name=amount]').fill('0.75');await logForm229.locator('button[type=submit]').click();await confirm229();
 const firstPortion229=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.days[day()].foods.at(-1));assert.equal(firstPortion229.calories,187.5);assert.equal(firstPortion229.micros.sodium,75);assert.equal(firstPortion229.micros.potassium,undefined);
 await pick('sourceDelete229').click();await confirm229();assert.equal(await q.evaluate(k=>window.workspaceFixture218.root.snapshot().state.v9.customFoods[k],customId229),undefined);
 const portionForm229=pick('sourcePortion229');await portionForm229.locator('[name=amount]').fill('125');await portionForm229.locator('button[type=submit]').click();await confirm229();
 const correctedBrowser229=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.days[day()].foods.at(-1));assert.equal(correctedBrowser229.id,firstPortion229.id);assert.equal(correctedBrowser229.calories,312.5);assert.deepEqual(correctedBrowser229.source229,firstPortion229.source229);
 await pick('sourceFavoritePick229').selectOption(correctedBrowser229.id);await pick('sourceFavoriteSave229').click();await confirm229();
 const favId229=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.favorites.at(-1).id);
 await pick('sourceSelect229').selectOption(JSON.stringify(['favorite',favId229]));await waitStatus('sourceStatus229',/selected/);await logForm229.locator('[name=amount]').fill('0.5');await logForm229.locator('button[type=submit]').click();await confirm229();
 const favPortion229=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.days[day()].foods.at(-1));assert.equal(favPortion229.calories,156.25);
 const recipeForm229=pick('sourceRecipe229');await recipeForm229.locator('[name=name]').fill('Batch sample');await recipeForm229.locator('[name=servings]').fill('2');await recipeForm229.locator('[name=ingredient]').first().check();await recipeForm229.locator('[name=ingredient]').last().check();await recipeForm229.locator('button[type=submit]').click();await confirm229();
 const recipeId229=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v6.recipes.at(-1).id);
 await pick('sourceSelect229').selectOption(JSON.stringify(['recipe',recipeId229]));await waitStatus('sourceStatus229',/selected/);await logForm229.locator('[name=amount]').fill('1');await logForm229.locator('button[type=submit]').click();await confirm229();
 const recipePortion229=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.days[day()].foods.at(-1));assert.equal(recipePortion229.calories,(400.5+156.25)/2);assert.ok(recipePortion229.partialMicros137.includes('sodium'));
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'reusable food library reflow '+width)}
 await pick('sourceBack229').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});await pick('workspaceFoodBack228').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by reusable foods');
 await pick('workspaceMealPlan230').click();await pick('mealPlanTitle230').waitFor({state:'visible'});
 const planToday230=await q.evaluate(()=>day()),planFuture230=await q.evaluate(()=>shiftDate(day(),1));
 const confirm230=async()=>{await pick('mealPlanReview230').waitFor({state:'visible'});await pick('mealPlanConfirm230').click();await waitStatus('mealPlanStatus230',/saved and acknowledged/)};
 await pick('mealPlanDate230').fill(planFuture230);await waitStatus('mealPlanStatus230',/Plan date selected/);
 await pick('mealPlanSource230').selectOption(JSON.stringify(['favorite',favId229]));await waitStatus('mealPlanStatus230',/Meal source selected/);
 const addForm230=pick('mealPlanAdd230');await addForm230.locator('[name=amount]').fill('1');await addForm230.locator('[name=time]').fill('12:30');await addForm230.locator('button[type=submit]').click();
 await pick('mealPlanReview230').waitFor({state:'visible'});await pick('mealPlanCancel230').click();await waitStatus('mealPlanStatus230',/cancelled/);
 await addForm230.locator('button[type=submit]').click();await confirm230();
 const planned230=await q.evaluate(date=>window.workspaceFixture218.root.snapshot().state.v9.mealPlans[date].at(-1),planFuture230);
 assert.equal(planned230.calories,312.5);assert.equal(planned230.planned230,true);
 await pick('mealPlanPick230').selectOption(planned230.id);await waitStatus('mealPlanStatus230',/Planned entry selected/);assert.ok(await pick('mealPlanEat230').isDisabled());
 assert.match(await pick('mealGroceryRows230').textContent(),/125 known g/);
 const mealCopy230=pick('mealPlanCopy230');await mealCopy230.locator('[name=destination]').fill(planToday230);await mealCopy230.locator('button[type=submit]').click();await confirm230();
 await pick('mealPlanDate230').fill(planToday230);await waitStatus('mealPlanStatus230',/Plan date selected/);
 const mealCopied230=await q.evaluate(date=>window.workspaceFixture218.root.snapshot().state.v9.mealPlans[date].at(-1),planToday230);
 assert.notEqual(mealCopied230.id,planned230.id);
 await pick('mealPlanPick230').selectOption(mealCopied230.id);await waitStatus('mealPlanStatus230',/Planned entry selected/);
 const mealEdit230=pick('mealPlanEdit230');await mealEdit230.locator('[name=amount]').fill('0.5');await mealEdit230.locator('button[type=submit]').click();await confirm230();
 await pick('mealPlanPick230').selectOption(mealCopied230.id);await waitStatus('mealPlanStatus230',/Planned entry selected/);await pick('mealPlanEat230').click();await confirm230();
 const mealActual230=await q.evaluate(date=>{const s=window.workspaceFixture218.root.snapshot().state;return {food:s.days[date].foods.at(-1),plans:s.v9.mealPlans[date]??[]}},planToday230);
 assert.equal(mealActual230.food.plannedFrom230.id,mealCopied230.id);assert.equal(mealActual230.food.calories,156.25);assert.ok(!mealActual230.plans.some(x=>x.id===mealCopied230.id));
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'meal planning reflow '+width)}
 await pick('mealPlanBack230').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by meal planning');
 await pick('workspaceFood228').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});await pick('workspaceFoodLibrary229').click();await pick('sourceTitle229').waitFor({state:'visible'});
 let catalogRequests231=0;
 await q.route('https://world.openfoodfacts.org/**',route=>{
  catalogRequests231++;const u=new URL(route.request().url());
  assert.equal(route.request().method(),'GET');
  const product={code:'0123456789012',product_name:'Browser label drink',nutriments:{'energy-kcal_100g':48,proteins_100g:2,carbohydrates_100g:9,fat_100g:0}};
  if(u.pathname==='/cgi/search.pl')assert.equal(u.searchParams.get('search_terms'),'label drink');
  else assert.equal(u.pathname,'/api/v2/product/0123456789012.json');
  return route.fulfill({status:200,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:JSON.stringify(u.pathname==='/cgi/search.pl'?{products:[product,product]}:{product})})
 });
 await pick('sourceCatalog231').click();await pick('catalogTitle231').waitFor({state:'visible'});
 // Simulate camera permission denial. A failed scan must leave manual lookup usable.
 await q.evaluate(()=>{
   window.savedCamera244=Object.getOwnPropertyDescriptor(navigator,'mediaDevices');
   window.savedDetector244=Object.getOwnPropertyDescriptor(window,'BarcodeDetector');
   Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:async()=>{throw new DOMException('Denied','NotAllowedError')}}});
   Object.defineProperty(window,'BarcodeDetector',{configurable:true,value:class {static async getSupportedFormats(){return ['ean_13']}}})
 });
 await pick('catalogScan231').click();await waitStatus('catalogStatus231',/Camera scanning unavailable/);
 assert.ok(await pick('catalogBarcode231').isEnabled());assert.equal(await pick('cameraBox231').isVisible(),false);
 await q.evaluate(()=>{
   if(window.savedCamera244)Object.defineProperty(navigator,'mediaDevices',window.savedCamera244);else delete navigator.mediaDevices;
   if(window.savedDetector244)Object.defineProperty(window,'BarcodeDetector',window.savedDetector244);else delete window.BarcodeDetector
 });
 await pick('catalogQuery231').fill('chicken breast');await pick('catalogLocal231').click();await waitStatus('catalogStatus231',/Local results shown/);
 assert.equal(catalogRequests231,0);assert.match(await pick('catalogResults231').textContent(),/Chicken breast, cooked/);
 await panel.locator('[data-catalog231]').first().click();const catalogForm231=pick('catalogReviewForm231');await catalogForm231.locator('[name=verified]').check();await catalogForm231.locator('button[type=submit]').click();await confirm229();
 assert.match(await pick('sourceSelect229').locator('option:checked').textContent(),/Chicken breast/);
 await pick('sourceCatalog231').click();await pick('catalogTitle231').waitFor({state:'visible'});
 await pick('catalogQuery231').fill('label drink');await pick('catalogOnline231').click();await waitStatus('catalogStatus231',/Online products found/);assert.equal(await panel.locator('[data-catalog231]').count(),1);
 await pick('catalogBarcode231').fill('0123456789012');await pick('catalogLookup231').click();await waitStatus('catalogStatus231',/Online products found/);
 await panel.locator('[data-catalog231]').first().click();await catalogForm231.locator('[name=basis]').selectOption('ml');await catalogForm231.locator('[name=fiber]').fill('0');await catalogForm231.locator('[name=verified]').check();await catalogForm231.locator('button[type=submit]').click();await confirm229();
 const sourceBrowser231=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.favorites.at(-1));
 assert.equal(sourceBrowser231.catalog231.basis,'ml');assert.equal(sourceBrowser231.fiber,0);assert.ok(!Object.hasOwn(sourceBrowser231,'grams'));
 await pick('sourceCatalog231').click();await pick('catalogTitle231').waitFor({state:'visible'});
 await pick('catalogBarcode231').fill('0123456789012');await pick('catalogLookup231').click();await waitStatus('catalogStatus231',/Local results shown/);
 assert.equal(catalogRequests231,2);await panel.locator('[data-catalog231]').first().click();await pick('sourceTitle229').waitFor({state:'visible'});await waitStatus('sourceStatus229',/Saved source selected/);
 assert.equal(await pick('sourceSelect229').inputValue(),JSON.stringify(['favorite',sourceBrowser231.id]));
 await logForm229.locator('[name=amount]').fill('2');await logForm229.locator('button[type=submit]').click();await confirm229();
 const sourceActual231=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.days[day()].foods.at(-1));assert.equal(sourceActual231.calories,96);assert.ok(!Object.hasOwn(sourceActual231,'grams'));assert.equal(sourceActual231.source229.items[0].catalog231.key,'0123456789012');
 await pick('sourceCatalog231').click();await pick('catalogTitle231').waitFor({state:'visible'});
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'catalog reflow '+width)}
 await pick('catalogBack231').click();await pick('sourceTitle229').waitFor({state:'visible'});await pick('sourceBack229').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});await pick('workspaceFoodBack228').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by catalog lookups and imports');
 await q.unroute('https://world.openfoodfacts.org/**');
 await pick('workspaceFood228').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});await pick('workspaceNutritionExtra232').click();await pick('nutritionExtraTitle232').waitFor({state:'visible'});
 const confirm232=async()=>{await pick('nutritionExtraReview232').waitFor({state:'visible'});await pick('nutritionExtraConfirm232').click();await waitStatus('nutritionExtraStatus232',/saved and acknowledged/)};
 const mf232=pick('nutritionMicros232');await mf232.locator('[name=sodium]').fill('120');await mf232.locator('[name=calcium]').fill('0');await mf232.locator('button[type=submit]').click();await confirm232();
 const microBrowser232=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.days[day()].micros);assert.equal(microBrowser232.sodium,120);assert.equal(microBrowser232.calcium,0);
 const tf232=pick('nutritionTargets232');await tf232.locator('[name=calcium]').fill('1000');await tf232.locator('button[type=submit]').click();await confirm232();
 const sf232=pick('nutritionSupplement232');await sf232.locator('[name=name]').fill('Label sample');await sf232.locator('[name=dose]').fill('Recorded amount');await sf232.locator('[name=time]').fill('08:30');await sf232.locator('button[type=submit]').click();await confirm232();
 const suppBrowser232=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v9.supplements[day()].at(-1));await panel.locator('[data-supp-edit232="'+suppBrowser232.id+'"]').click();await waitStatus('nutritionExtraStatus232',/Supplement selected/);await sf232.locator('[name=dose]').fill('Corrected recorded amount');await sf232.locator('button[type=submit]').click();await confirm232();
 assert.equal(await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v9.supplements[day()].at(-1).dose),'Corrected recorded amount');
 await panel.locator('[data-supp-delete232="'+suppBrowser232.id+'"]').click();await confirm232();
 await pick('nutritionPhotoMeal232').selectOption('Lunch');await pick('nutritionPhoto232').setInputFiles({name:'meal.jpg',mimeType:'image/jpeg',buffer:Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAACAAIDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDZooorwD1T/9k=','base64')});await confirm232();
 const photoBrowser232=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v9.mealAttachments[day()].at(-1));assert.equal(photoBrowser232.meal,'Lunch');assert.ok(photoBrowser232.data.startsWith('data:image/jpeg;base64,'));
 await poll(async()=>await panel.locator('img[alt="Lunch reference"]').evaluate(img=>img.complete&&img.naturalWidth>0),'meal photo decoded after durable save');
 await panel.locator('[data-photo-delete232="'+photoBrowser232.id+'"]').click();await confirm232();
 const lib232={format:'VICEFIT-food-v1',foods:[{id:'browser-library232',name:'Browser custom import',meal:'Lunch',time:'12:00',grams:100,calories:100,protein:10,carbs:10,fat:2,fiber:1,micros:{sodium:20}}]};
 await pick('nutritionImportFoods232').setInputFiles({name:'foods.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(lib232))});await confirm232();
 const [download232]=await Promise.all([q.waitForEvent('download'),pick('nutritionExportFoods232').click()]);
 const exported232=JSON.parse(await readFile(await download232.path(),'utf8'));assert.equal(exported232.format,'VICEFIT-food-v1');assert.ok(exported232.foods.some(x=>x.name==='Browser custom import'&&x.micros.sodium===20&&x.id!=='browser-library232'));
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'nutrition details reflow '+width)}
 await pick('nutritionExtraBack232').click();await pick('workspaceFoodTitle228').waitFor({state:'visible'});await pick('workspaceFoodBack228').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by nutrition detail imports and photos');

 await pick('workspaceActivity233').click();await pick('activityTitle233').waitFor({state:'visible'});
 const confirm233=async()=>{await pick('activityReview233').waitFor({state:'visible'});await pick('activityConfirm233').click();await waitStatus('activityStatus233',/saved and acknowledged/)};
 const form233=pick('activityForm233'),check233=pick('activityCheckin233'),mission233=pick('activityMission233');
 const beforeActivity233=await q.evaluate(()=>trackingReward205(window.workspaceFixture218.root.snapshot().state,{today:day()}).days.find(x=>x.date===day())?.Strength??0);
 await form233.locator('[name=activity]').selectOption('Pull-ups');await form233.locator('[name=count]').fill('11');await form233.locator('button[type=submit]').click();await confirm233();
 const repBrowser233=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.workouts.at(-1));assert.equal(repBrowser233.rep182,11);assert.equal(repBrowser233.xp,Math.min(5.5,60-beforeActivity233));
 await panel.locator('[data-activity-edit233="'+repBrowser233.id+'"]').click();await waitStatus('activityStatus233',/Activity selected/);await form233.locator('[name=count]').fill('13');await form233.locator('button[type=submit]').click();await confirm233();
 assert.equal(await q.evaluate(id=>window.workspaceFixture218.root.snapshot().state.workouts.find(w=>w.id===id).rep182,repBrowser233.id),13);
 await panel.locator('[data-activity-delete233="'+repBrowser233.id+'"]').click();await confirm233();
 await pick('activityKind233').selectOption('minutes');await waitStatus('activityStatus233',/Activity type selected/);await form233.locator('[name=type]').selectOption('Focus');await form233.locator('[name=activity]').fill('Breathing practice');await form233.locator('[name=count]').fill('5');await form233.locator('button[type=submit]').click();await confirm233();
 const focusBrowser233=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.workouts.at(-1));assert.equal(focusBrowser233.minutes,5);assert.equal(focusBrowser233.type,'Focus');
 await check233.locator('[name=energy]').fill('2');await check233.locator('[name=soreness]').fill('4');await check233.locator('button[type=submit]').click();await confirm233();
 await mission233.locator('[name=name]').fill('Browser recovery mission');await mission233.locator('[name=kind]').selectOption('recovery');await mission233.locator('[name=target]').fill('1');await mission233.locator('button[type=submit]').click();await confirm233();
 assert.match(await panel.textContent(),/Browser recovery mission · Recovery check-ins · 1\/1 · Complete/);
 await pick('activityCheckinClear233').click();await confirm233();assert.match(await panel.textContent(),/Browser recovery mission · Recovery check-ins · 0\/1/);
 const beforeRest233=await q.evaluate(()=>!!window.workspaceFixture218.root.snapshot().state.days[day()]?.rest);
 await pick('activityRest233').click();await confirm233();assert.equal(await q.evaluate(()=>!!window.workspaceFixture218.root.snapshot().state.days[day()]?.rest),!beforeRest233);
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'activity/recovery reflow '+width)}
 await pick('activityBack233').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 // Stage 20E3d actual run, GPS and timer controls in the isolated account.
 await pick('workspaceRun234').click();await pick('runTitle234').waitFor({state:'visible'});
 const runForm234=pick('runForm234'),confirm234=async()=>{await pick('runReview234').waitFor({state:'visible'});await pick('runConfirm234').click();await waitStatus('runStatus234',/Run saved and acknowledged/)};
 const unit234=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v6.distanceUnit??'mi');
 const factor234=unit234==='km'?1.609344:1;
 await runForm234.locator('[name=distance]').fill(String(factor234));await runForm234.locator('[name=seconds]').fill('610');await runForm234.locator('[name=xp]').check();await runForm234.locator('[name=separate]').check();
 await runForm234.locator('button[type=submit]').click();await confirm234();
 const allRuns264=panel.locator('[data-run-day264]');
 assert.ok((await allRuns264.allTextContents()).some(x=>x.includes(unit234==='km'?'6:19/km':'10:10/mi')));
 assert.match(await panel.innerText(),/total time[\s\S]*Best average pace/);
 await allRuns264.first().click();
 const manual234=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v6.runs.at(-1));assert.equal(manual234.seconds,610);assert.equal(manual234.miles,1);
 assert.ok(await q.evaluate(id=>window.workspaceFixture218.root.snapshot().state.workouts.some(w=>w.runId123===id&&w.minutes===10),manual234.id));
 await panel.locator('[data-run-edit234="'+manual234.id+'"]').click();await poll(async()=>/Correct run/.test(await runForm234.locator('h3').textContent()),'correct run form rendered');
 await runForm234.locator('[name=xp]').uncheck();await runForm234.locator('button[type=submit]').click();await confirm234();
 assert.equal(await q.evaluate(id=>window.workspaceFixture218.root.snapshot().state.workouts.some(w=>w.runId123===id),manual234.id),false);
 await panel.locator('[data-run-delete234="'+manual234.id+'"]').click();await confirm234();
 assert.equal(await q.evaluate(id=>window.workspaceFixture218.root.snapshot().state.v6.runs.some(w=>w.id===id),manual234.id),false);
 const beforeTimer234=await q.evaluate(()=>JSON.stringify(window.workspaceFixture218.root.snapshot()));
 await pick('runTimerRest234').click();await poll(async()=>/Work/.test(await pick('runTimerStatus234').textContent()),'timer started');
 await pick('runTimerPause234').click();await poll(async()=>/Paused/.test(await pick('runTimerStatus234').textContent()),'timer paused');
 await pick('runBack234').click();await waitStatus('runStatus234',/Clear or finish/);
 await pick('runTimerResume234').click();await poll(async()=>!/Paused/.test(await pick('runTimerStatus234').textContent()),'timer resumed');
 await pick('runTimerClear234').click();await poll(async()=>/No active timer/.test(await pick('runTimerStatus234').textContent()),'timer cleared');
 assert.equal(await q.evaluate(()=>JSON.stringify(window.workspaceFixture218.root.snapshot())),beforeTimer234);
 // Deterministic accepted GPS readings; no real location or external request.
 await q.evaluate(()=>{window.geoOrig234=Object.getOwnPropertyDescriptor(navigator,'geolocation');Object.defineProperty(navigator,'geolocation',{configurable:true,value:{watchPosition(fn){window.geoCallback234=fn;return 41},clearWatch(id){window.geoStopped234=id}}})});
 await pick('runGPSStart234').click();await poll(()=>q.evaluate(()=>typeof window.geoCallback234==='function'),'GPS watch created');
 await q.evaluate(()=>{const t=Date.now()-300000;for(const [longitude,timestamp] of [[0,t],[.004,t+180000]])window.geoCallback234({coords:{latitude:0,longitude,accuracy:5},timestamp})});
 await poll(async()=>/2 accepted locations/.test(await pick('runGPSStatus234').textContent()),'GPS samples accepted');
 await pick('runBack234').click();await waitStatus('runStatus234',/unfinished GPS route/);
 await pick('runGPSStop234').click();assert.equal(await q.evaluate(()=>window.geoStopped234),41);
 await pick('runGPSReview234').click();await confirm234();
 const gps234=await q.evaluate(()=>window.workspaceFixture218.root.snapshot().state.v6.runs.at(-1));assert.equal(gps234.route.length,2);assert.equal(gps234.seconds,180);
 assert.equal(await q.evaluate(id=>window.workspaceFixture218.root.snapshot().state.workouts.some(w=>w.runId123===id),gps234.id),false);
 await q.evaluate(()=>{if(window.geoOrig234)Object.defineProperty(navigator,'geolocation',window.geoOrig234);else delete navigator.geolocation;delete window.geoOrig234;delete window.geoCallback234;delete window.geoStopped234});
 for(const width of [320,390,430]){await q.setViewportSize({width,height:844});assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'runs/timers reflow '+width)}
 await pick('runBack234').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 await pick('workspaceSettings223').click();await pick('workspaceSettingsTitle223').waitFor({state:'visible'});
 const dashboard234=pick('workspaceDashboard234');await dashboard234.locator('[name=accent]').selectOption('amber');await dashboard234.locator('[name=compact]').check();await dashboard234.locator('[name=backupDays]').selectOption('7');await dashboard234.locator('button[type=submit]').click();await pick('workspaceSettingsReview223').waitFor({state:'visible'});await pick('workspaceSettingsConfirm223').click();await waitStatus('workspaceSettingsStatus223',/saved and acknowledged/);
 assert.deepEqual(await q.evaluate(()=>{const p=window.workspaceFixture218.root.snapshot().state.v9.preferences;return [p.accent,p.compactHome,p.backupDays124]}),['amber',true,7]);
 await pick('workspaceSettingsBack223').click();await pick('workspaceTitle218').waitFor({state:'visible'});
 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by runs, GPS and timers');

 assert.ok(await q.evaluate(async before=>{const disk=await read9(db9);return disk.revision===before.revision&&!delta9(disk.map,new Map(JSON.parse(before.map))).length},primary),'primary untouched by standalone rewards and missions');
 await pick('workspaceExit218').click();await poll(async()=>await pick('workspaceTitle218').count()===0,'body, food and reusable source sample disposed');



 assert.deepEqual(errs,[]);
}finally{await workspaceContext218.close()}

// A previously migrated app with inaccessible IndexedDB must not boot stale localStorage.
const unavailable211=await testContext(browser,{viewport:{width:390,height:844},serviceWorkers:'block',bypassCSP:true});
try{
 await unavailable211.addInitScript(()=>{localStorage.setItem('vicefit.primary9','1');localStorage.setItem('vicefit.v1','{"name":"Stale older copy"}');Object.defineProperty(indexedDB,'open',{configurable:true,value:()=>{throw Error('Injected unavailable primary')}})});
 const q=await unavailable211.newPage();await q.goto(url);await q.locator('#trackingLegacyRaw211').waitFor({state:'visible'});
 assert.equal(await q.locator('#recoverFile9').count(),0);assert.match(await q.locator('#recovery9').textContent(),/No fallback or replacement/);
 assert.ok(await q.evaluate(()=>trackingReadOnly211&&!dbReady9&&loadBlocked9&&localStorage.getItem('vicefit.v1')==='{"name":"Stale older copy"}'));
 const [old]=await Promise.all([q.waitForEvent('download'),q.locator('#trackingLegacyRaw211').click()]);assert.equal(await readFile(await old.path(),'utf8'),'{"name":"Stale older copy"}');
}finally{await unavailable211.close()}



await navigate('settings');await p.evaluate(async()=>{let legacy=defaults();legacy.name='Legacy recovery fixture';await dbAction('readwrite',s=>s.put({raw:JSON.stringify(legacy),at:'2025-01-01'},'latest'))});await p.locator('#restore7').evaluate(e=>{let q=e.closest('[data-group122]');if(q){let b=document.querySelector('#settings [data-tab122="'+q.dataset.group122+'"]');if(b)b.click()}});await p.locator('#restore7').click();await poll(()=>p.evaluate(()=>state.name==='Legacy recovery fixture'),'legacy snapshot restoration completes');await settle(p);assert.equal(await p.evaluate(()=>state.name),'Legacy recovery fixture');assert.equal(await p.evaluate(()=>state.workouts.length),0);assert.equal(await p.evaluate(()=>Object.keys(state.v9.archives).length),0);await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.name),'Legacy recovery fixture');assert.equal(await p.locator('#tourSkip122').isVisible(),true,'legacy backup without walkthrough preference opens setup');await p.locator('#tourSkip122').click();await settle(p);await p.locator('#tourOverlay122').waitFor({state:'detached'});assert.equal(await p.evaluate(()=>state.name),'Legacy recovery fixture');
await navigate('settings');await p.evaluate(async()=>{await mutation124(()=>{state.name='Sensitive reset fixture';state.days[day()]={water:50}},null,'reset fixture');await dbAction('readwrite',s=>s.put({raw:JSON.stringify(state),at:new Date().toISOString()},'previous'));localStorage.setItem('vicefit.gps9',JSON.stringify({points:[]}));localStorage.setItem('vicefit.restEnd','123')});await settle(p);assert.equal(await p.evaluate(()=>resetLocal148()),true);await settle(p);assert.equal(await p.evaluate(async()=>{let q=await read9(db9);return q.undo===null&&state.workouts.length===0&&Object.keys(state.days).length===0&&state.name==='Athlete'&&localStorage.getItem('vicefit.gps9')===null&&localStorage.getItem('vicefit.restEnd')===null&&!(await dbAction('readonly',s=>s.get('previous')))}),true);await p.reload();await settle(p);assert.equal(await p.evaluate(()=>state.name),'Athlete');
if(await p.locator('#tourSkip122').isVisible()){await p.locator('#tourSkip122').click();await p.locator('#tourOverlay122').waitFor({state:'detached'})}await navigate('settings');
await p.locator('#healthFile').evaluate(e=>{let q=e.closest('[data-group122]');if(q){let btn=document.querySelector('#settings [data-tab122="'+q.dataset.group122+'"]');if(btn)btn.click()}});
const healthDate190=await p.evaluate(()=>day()),healthFile190={name:'hydration-summary.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'vicefit-health-v1',days:{[healthDate190]:{waterFlOz:80}},workouts:[]}))};
await p.locator('#healthFile').setInputFiles(healthFile190);await poll(()=>p.evaluate(()=>state.days[day()]?.water===80),'imported water persisted');await settle(p);assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),40);assert.equal(await p.evaluate(()=>state.workouts.length),0);
await p.locator('#healthFile').setInputFiles(healthFile190);await poll(async()=>/Water totals preserved: 1/.test(await p.locator('#healthStatus').textContent()),'repeat import preserves water');await settle(p);assert.equal(await p.evaluate(()=>progressionTotals190(state,day()).hydrationXP),40);
// Stage 11: confirm hydration provenance survives a real IndexedDB restart.
 const persistedHydration190=await p.evaluate(()=>({water:state.days[day()].water,goal:state.days[day()].hydrationFocusGoal190,start:state.v9.hydrationFocusStart190,xp:progressionTotals190(state).hydrationXP,trail:state.days[day()].waterTrail124,workouts:state.workouts.length}));
 await p.reload();await settle(p);
 assert.deepEqual(await p.evaluate(()=>({water:state.days[day()].water,goal:state.days[day()].hydrationFocusGoal190,start:state.v9.hydrationFocusStart190,xp:progressionTotals190(state).hydrationXP,trail:state.days[day()].waterTrail124,workouts:state.workouts.length})),persistedHydration190,'real IndexedDB restart preserves hydration provenance and XP');
 assert.equal(await p.evaluate(async()=>{const snapshot=structuredClone(state),encrypted=await encryptBackup9(snapshot,'browser-hydration-test-190'),decoded=await decryptBackup9(encrypted,'browser-hydration-test-190');return delta9(records9(snapshot),records9(decoded)).length}),0,'browser encrypted hydration backup round trips every record');
 // Stage 15: mobile reflow, touch targets and canonical XP across display units.
 for(const width of [320,390,430]){
   await p.setViewportSize({width,height:568});await navigate('home');
   assert.equal(await p.locator('#homeHydration181 [data-water-xp190]').textContent(),'40');
   assert.ok(await p.locator('#homeHydration181 [data-water123]').evaluateAll(bs=>bs.every(b=>{const r=b.getBoundingClientRect();return r.height>=44&&r.width>=44})), 'hydration quick-add targets at '+width);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'hydration home reflow '+width);
   await navigate('body');await p.locator('#body [data-tab122="diary"]').click();
   assert.equal(await p.locator('#body [data-water-xp190]').textContent(),'40');
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'hydration diary reflow '+width);
 }
 await p.setViewportSize({width:390,height:844});
 if(engine===chromium){
   await p.evaluate(async()=>{await navigator.serviceWorker.ready});await poll(()=>p.evaluate(()=>!!navigator.serviceWorker.controller),'hydration offline service worker control');
   await context.setOffline(true);
   try{
     await p.reload();await settle(p);await navigate('home');
     assert.equal(await p.locator('#homeHydration181 [data-water-xp190]').textContent(),'40');
     await p.locator('#homeHydration181 [data-water123="8"]').click();await settle(p);
     assert.equal(await p.locator('#homeHydration181 [data-water-xp190]').textContent(),'44');
     await navigate('settings');await p.locator('#settings [data-tab122="profile"]').click();await p.locator('#u-water').selectOption('ml');await settle(p);
     await navigate('home');assert.equal(await p.locator('#homeHydration181 [data-water-xp190]').textContent(),'44');
     assert.equal(await p.evaluate(()=>state.days[day()].water),88);
     await p.locator('#homeHydration181 [data-savewater123]').click();await settle(p);
     assert.equal(await p.evaluate(()=>state.days[day()].water),88,'offline unchanged metric input preserves canonical water');
     const reopened=await context.newPage();try{await reopened.goto(url);await settle(reopened);assert.equal(await reopened.evaluate(()=>state.units.water),'ml');assert.equal(await reopened.evaluate(()=>progressionTotals190(state).hydrationXP),44);assert.equal(await reopened.evaluate(()=>state.workouts.length),0)}finally{await reopened.close()}
     await p.locator('#homeHydration181 [data-undowater124]').evaluate(e=>e.closest('details').open=true);
     await p.locator('#homeHydration181 [data-undowater124]').click();await settle(p);
     await p.reload();await settle(p);
     assert.equal(await p.evaluate(()=>state.days[day()].water),80);assert.equal(await p.evaluate(()=>progressionTotals190(state).hydrationXP),40);
   }finally{await context.setOffline(false)}
 }
 console.log('PASS '+engine.name()+' mobile hydration controls and reflow'+(engine===chromium?' plus offline hydration XP, unit conversion, reopen and undo':''));
 assert.deepEqual(errors,[]);await context.close();console.log('PASS '+engine.name()+' UI, run CRUD, linked XP, IndexedDB concurrency, persistence and mobile viewport');
}finally{await browser.close()}}}finally{server.close()}
