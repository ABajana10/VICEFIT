import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { installTestClock, testNoon } from './test-clock.mjs';
installTestClock(testNoon());
async function runSuite(html,sw){
const tests=[];const check=(v,label)=>{if(!v)throw Error(label);tests.push(label)};
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
check(!js.includes("caches.open('vicefit-v12')")&&js.includes("controller.postMessage({type:'VICEFIT_CACHE_STATUS'}"),'offline status asks controlling worker for exact release readiness');
const hydrationCore=js.match(/function hydrationFocus190\([\s\S]*?\n\}/)?.[0];if(!hydrationCore)throw Error('Hydration core missing');
new Function('check',hydrationCore+"// Stage 2: pure hydration XP engine; no persisted rewards or workout mutation.\nconst hf=hydrationFocus190;\nconst eqHyd=(w,g,a,e,expected,label)=>{const r=hf(w,g,a,e);check(r.activityXP===expected[0]&&r.potentialHydrationXP===expected[1]&&r.hydrationXP===expected[2]&&r.focusXP===expected[3]&&r.remainingXP===expected[4],label)};\neqHyd(8,100,0,true,[0,4,4,4,56],'hydration 8 oz');\neqHyd(16,100,0,true,[0,8,8,8,52],'hydration 16 oz');\neqHyd(80,100,20,true,[20,40,40,60,0],'hydration combined cap exact');\neqHyd(80,100,40,true,[40,40,20,60,0],'hydration activity priority');\neqHyd(100,100,60,true,[60,50,0,60,0],'hydration cap preserves activity');\neqHyd(120,100,0,true,[0,50,50,50,10],'hydration goal cap');\neqHyd(500,500,0,true,[0,250,60,60,0],'hydration hard cap');\neqHyd(1.239,100,0,true,[0,.61,.61,.61,59.39],'hydration fractions floor to cents');\neqHyd(0.02,100,59.5,true,[59.5,.01,.01,59.51,.49],'hydration fractional remaining capacity');\neqHyd(80,100,20,false,[20,0,0,20,40],'hydration ineligible date');\neqHyd(80,100,20,undefined,[20,0,0,20,40],'hydration absent eligibility fails closed');\nfor(const invalid of [null,undefined,-1,NaN,Infinity,501,'80',{},[]])eqHyd(invalid,100,10,true,[10,0,0,10,50],'hydration invalid water fails closed '+String(invalid));\nfor(const invalid of [null,undefined,0,-1,NaN,Infinity,501,'100',{},[]])eqHyd(80,invalid,10,true,[10,0,0,10,50],'hydration invalid goal fails closed '+String(invalid));\nfor(const invalid of [null,undefined,-1,NaN,Infinity,60.5,1.1,'20',{},[]]){let rejected=false;try{hf(80,100,invalid,true)}catch{rejected=true}check(rejected,'hydration invalid activity rejected '+String(invalid))}\nfor(const water of [0,0.001,.019,.02,.03,1.25,8,16,40,80,100,120,500])for(const goal of [1,35.25,80,100,120,500])for(const activity of [0,.5,1,15,20,40,59.5,60]){const r=hf(water,goal,activity,true);const p=Math.floor(Math.min(water,goal)*50+1e-9),c=Math.round(activity*100),h=Math.min(p,6000-c);check(r.potentialHydrationXP===p/100&&r.hydrationXP===h/100&&r.focusXP===(h+c)/100&&r.remainingXP===(6000-c-h)/100,'hydration bounded grid '+[water,goal,activity].join('/'))}\nfor(const water of [8,16,32,80,100,120])for(const factor of [1,29.5735295625,.0295735295625]){const v=water*factor/factor;check(hf(v,120,0,true).hydrationXP===hf(water,120,0,true).hydrationXP,'hydration canonical unit conversion '+water+'/'+factor)}\nconst a190=hf(80,100,20,true),b190=hf(40,100,20,true),c190=hf(80,100,20,true);check(a190.focusXP===60&&b190.focusXP===40&&JSON.stringify(a190)===JSON.stringify(c190),'hydration repeated edit/re-add idempotent');\n")(check);
const trackingCore192=js.match(/\/\/ V13\.73 stage 2: dormant measurement architecture\.[\s\S]*?\/\/ End V13\.73 stage 2 measurement architecture\./)?.[0];if(!trackingCore192)throw Error('Tracking core missing');
new Function('check',trackingCore192+"\nconst eq192=(a,b,label)=>check(JSON.stringify(a)===JSON.stringify(b),label);\nconst reject192=(fn,label)=>{let rejected=false;try{fn()}catch{rejected=true}check(rejected,label)};\nconst cases192=[\n ['weighted',{weight:100,reps:8},{mode:'weighted',weight:100,reps:8,seconds:null}],\n ['weighted',{weight:0,reps:10},{mode:'weighted',weight:0,reps:10,seconds:null}],\n ['assisted',{weight:35,reps:8},{mode:'assisted',weight:35,reps:8,seconds:null}],\n ['timed',{weight:0,reps:180},{mode:'timed',weight:0,reps:null,seconds:180}],\n ['timed-reps',{weight:30,reps:12,seconds:15},{mode:'timed-reps',weight:30,reps:12,seconds:15}],\n ['timed-reps',{weight:30,reps:100,seconds:120},{mode:'timed-reps',weight:30,reps:100,seconds:120}],\n ['timed-reps',{weight:30,reps:0,seconds:15},{mode:'timed-reps',weight:30,reps:0,seconds:15}]\n];\nconst mixed192=cases192.map(([mode,row])=>({mode,row:Object.freeze({...row})}));\nconst original192=JSON.stringify(mixed192);\nfor(const [mode,row,expected] of cases192){eq192(trackingRead192(mode,row),expected,'measurement reader '+mode+' '+JSON.stringify(row));eq192(trackingStorage192(mode,row),row,'measurement roundtrip '+mode+' '+JSON.stringify(row))}\nfor(const entry of mixed192)trackingRead192(entry.mode,entry.row);\ncheck(JSON.stringify(mixed192)===original192,'mixed modes read without mutation');\nfor(const mode of Object.keys(TRACKING192)){\n const target=trackingDefaults192(mode),draft=trackingDefaults192(mode,'draft');\n eq192(trackingStorage192(mode,target,'prescription'),target,'prescription default '+mode);\n eq192(trackingStorage192(mode,draft,'draft'),draft,'draft default '+mode);\n reject192(()=>trackingDefaults192(mode,'actual'),'no fabricated actual default '+mode);\n}\neq192(trackingRead192('timed-reps',{weight:30,seconds:15},'prescription'),{mode:'timed-reps',weight:30,reps:null,seconds:15},'optional prescription reps absent');\neq192(trackingRead192('timed-reps',{weight:30,reps:null,seconds:15},'draft'),{mode:'timed-reps',weight:30,reps:null,seconds:15},'draft blank reps not zero');\nfor(const row of [{weight:30,seconds:15},{weight:30,reps:null,seconds:15},{weight:30,reps:12},{weight:30,reps:12,seconds:0},{weight:30,reps:-1,seconds:15},{weight:30,reps:12,seconds:1.5}])reject192(()=>trackingRead192('timed-reps',row),'invalid completed measurements '+JSON.stringify(row));\nreject192(()=>trackingRead192('timed',{weight:0,reps:180,seconds:180}),'legacy seconds field conflict');\nreject192(()=>trackingRead192('timed',{weight:30,reps:15}),'legacy timed load rejected');\nreject192(()=>trackingRead192('weighted',{weight:30,reps:12,seconds:15}),'normal reps not silently reinterpreted');\nreject192(()=>trackingRead192('constructor',{weight:30,reps:12}),'unsupported mode rejected');\nreject192(()=>trackingRead192('timed-reps',{weight:30,reps:12,seconds:15},'unknown'),'unknown context rejected');\ncheck(trackingCapabilities192('assisted').load==='assistance'&&trackingCapabilities192('timed').legacy&&trackingCapabilities192('timed-reps').duration,'capabilities distinguish assistance and legacy time');\n")(check);
const trackingValidation193=js.match(/\/\/ V13\.73 stage 3: strict validation[\s\S]*?\/\/ End V13\.73 stage 3 strict validation\./)?.[0];if(!trackingValidation193)throw Error('Tracking validation missing');
new Function('check',trackingCore192+trackingValidation193+"\nconst ck193=(v,l)=>check(v,'tracking validation '+l);\nconst throws193=(fn,l)=>{let bad=false;try{fn()}catch{bad=true}ck193(bad,l)};\nfor(const mode of Object.keys(TRACKING192)){\n const p=trackingDefaults192(mode),d=trackingDefaults192(mode,'draft');\n ck193(trackingRowOK193(mode,p,'prescription'),mode+' target default');\n ck193(trackingRowOK193(mode,{...d,done:false},'draft'),mode+' blank draft');\n ck193(!trackingRowOK193(mode,{...d,done:true},'draft'),mode+' blank completed draft rejected');\n}\nconst good={weight:30,reps:12,seconds:15},mode='timed-reps';\nfor(const [field,values] of Object.entries({weight:[0,.125,2000],reps:[0,1,500],seconds:[1,120,14400]}))for(const v of values){ck193(trackingRowOK193(mode,{...good,[field]:v}),field+' valid '+v);ck193(trackingInput193(mode,field,String(v))===v,field+' UI valid '+v)}\nfor(const [field,values] of Object.entries({weight:[-1,2000.001],reps:[-1,.5,501],seconds:[-1,0,1.5,14401]}))for(const v of [...values,NaN,Infinity,-Infinity,null,undefined,'12',true,{},[]])ck193(!trackingRowOK193(mode,{...good,[field]:v}),field+' invalid saved '+String(v));\nfor(const field of ['weight','reps','seconds'])for(const v of [null,undefined,'',' ','abc','0x10','1e2','1,000','-1','Infinity',true,{},[],NaN,Infinity])throws193(()=>trackingInput193(mode,field,v),field+' invalid input '+String(v));\nfor(const [field,vals] of Object.entries({weight:[2000.001],reps:[.1,501],seconds:[0,1.5,14401]}))for(const v of vals)throws193(()=>trackingInput193(mode,field,v),field+' UI boundary '+v);\nck193(trackingInput193(mode,'reps','','prescription')===null,'unspecified target');\nck193(trackingInput193(mode,'reps','0','actual')===0,'zero actual');\nthrows193(()=>trackingInput193(mode,'reps','0','prescription'),'zero target');\nthrows193(()=>trackingInput193('timed','weight',30),'hold weight field');\nthrows193(()=>trackingInput193('weighted','seconds',30),'weighted seconds field');\nthrows193(()=>trackingInput193(mode,'weight',30,'actual','stone'),'unknown unit');\nfor(const v of [0,.125,30,66,1000,1500,2000])for(const u of ['lb','kg'])ck193(trackingInput193(mode,'weight',trackingWeightDisplay193(v,u),'actual',u,v)===v,'unchanged unit roundtrip '+v+'/'+u);\nck193(trackingInput193(mode,'weight',907.185,'actual','kg')===2000,'rounded kg maximum');\nthrows193(()=>trackingInput193(mode,'weight',907.186,'actual','kg'),'overweight kg not clamped');\nck193(Math.abs(trackingInput193(mode,'weight','13.6077711','actual','kg')-30)<1e-8,'metric conversion');\nfor(const metadata of [{done:true},{rpe:4},{rpe:11},{rpe:'8'},{kind:'bad'},{slot135:-1},{slot135:60}])ck193(!trackingRowOK193(mode,{...good,...metadata}),'invalid metadata '+JSON.stringify(metadata));\nck193(trackingRowOK193(mode,{...good,kind:'normal',rpe:8,slot135:0,done:true},'draft'),'completed draft metadata');\nfor(const row of [JSON.parse('{\"weight\":30,\"reps\":12,\"seconds\":15,\"__proto__\":{}}'),Object.create(good),Object.defineProperty({...good},'weight',{get(){throw Error('getter')}})])ck193(!trackingRowOK193(mode,row),'unsafe record shape');\nconst e={name:'Ammo-can lifts (timed-reps)',sets:2,...good,setDetails:[{...good,reps:10,slot135:0},{...good,slot135:1}]};\nck193(trackingExerciseOK193(mode,e),'valid actual summary');\nfor(const x of [{...e,seconds:16},{...e,reps:13},{...e,weight:31},{...e,sets:3},{...e,sets:0},{...e,sets:61},{...e,name:'__proto__'},{...e,group:'Z'},{...e,setDetails:[e.setDetails[0],{...good,slot135:0}]},{...e,setDetails:[e.setDetails[0],good]},{...e,setDetails:new Array(2)}])ck193(!trackingExerciseOK193(mode,x),'invalid summary or set layout '+JSON.stringify(x));\nconst target={name:'Ammo-can lifts (timed-reps)',sets:2,weight:30,reps:null,seconds:15,setDetails:[{weight:30,reps:null,seconds:15},{weight:10,reps:5,seconds:5,kind:'drop'}]};\nck193(trackingExerciseOK193(mode,target,'prescription'),'prescription summary uses last working set');\nck193(!trackingExerciseOK193(mode,target,'actual'),'target cannot become completed actual');\nck193(trackingExerciseOK193('timed',{name:'Plank (timed)',sets:1,weight:0,reps:180}),'legacy static hold');\nck193(trackingExerciseOK193('weighted',{name:'Bench press',sets:1,weight:100,reps:8}),'legacy weighted');\nck193(trackingExerciseOK193('assisted',{name:'Pull-up (assisted)',sets:1,weight:30,reps:8}),'legacy assistance');\n")(check);
const trackingIdentityCore194=js.match(/\/\/ V13\.73 stage 4: isolated identity guards[\s\S]*?\/\/ End V13\.73 stage 4 identity guards\./)?.[0];const trackingKey194=js.match(/function exKey\([^\n]+/)?.[0],trackingNorm194=js.match(/const normalized122=[^\n]+/)?.[0];if(!trackingIdentityCore194||!trackingKey194||!trackingNorm194)throw Error('Tracking identity source missing');
new Function('check',trackingKey194+'\n'+trackingNorm194+'\n'+trackingCore192+trackingValidation193+trackingIdentityCore194+"\nconst ck194=(v,l)=>check(v,'tracking identity '+l);\nconst eq194=(a,b,l)=>ck194(JSON.stringify(a)===JSON.stringify(b),l);\nconst bad194=(fn,l)=>{let b=false;try{fn()}catch{b=true}ck194(b,l)};\nconst oldHold={name:'Light Ammo-can Practice (timed)',sets:2,weight:0,reps:15,setDetails:[{weight:0,reps:15},{weight:0,reps:15}]};\nconst s194={v9:{aliases:{'old plank (timed)':'ex:plank (timed)'},trackingModes:{'custom tempo':'timed','new custom':'timed-reps'}},workouts:[{exercises:[{name:'Plank (timed)',weight:0,reps:180,sets:1}]}],plan:{templates:[{exercises:[oldHold]}]},sessionDrafts:{a:{names:['Draft-only (timed)'],rows:[[]]}},legacy135:{futureRecords:[{items:[{kind:'workout',record:{exercises:[{name:'Quarantined (timed)'}]}}]}]}};\nconst before194=JSON.stringify(s194);\neq194(trackingIdentity194(s194,' PLANK (timed) '),{key:'plank (timed)',id:'ex:plank (timed)',mode:'timed'},'legacy hold');\neq194(trackingIdentity194(s194,'Old Plank (timed)'),trackingIdentity194(s194,'Plank (timed)')&&{key:'old plank (timed)',id:'ex:plank (timed)',mode:'timed'},'legacy alias');\nck194(trackingIdentity194(s194,'Plank (timed-reps)').id!==trackingIdentity194(s194,'Plank (timed)').id,'separate identities');\nck194(trackingIdentity194(s194,'custom tempo').mode==='timed'&&trackingIdentity194(s194,'new custom').mode==='timed-reps','registered modes');\nck194(trackingIdentity194(s194,'Barbell Bench Press').id===trackingIdentity194(s194,'Bench Press').id,'legacy synonyms');\nfor(const name of ['Plank (timed)','Light Ammo-can Practice (timed)','Draft-only (timed)','Quarantined (timed)','Old Plank (timed)'])bad194(()=>trackingDistinct194(s194,name,'timed'),'existing '+name);\nbad194(()=>trackingDistinct194(s194,'custom tempo','timed-reps'),'custom registry collision');\nbad194(()=>trackingDistinct194(s194,'new custom','timed-reps'),'existing new registry');\nbad194(()=>trackingDistinct194(s194,'pull up','weighted',['Pull-up']),'library synonym collision');\nbad194(()=>trackingDistinct194(s194,'Plank (timed)','timed-reps'),'suffix conflict');\nfor(const name of ['','__proto__','constructor','prototype','a'.repeat(81),'bad\\nname'])bad194(()=>trackingIdentity194(s194,name),'invalid name '+name);\nfor(const [alias,mode] of [['ex:plank (timed)','timed-reps'],['broken','timed'],['ex:plank (timed-reps)','timed']])bad194(()=>trackingIdentity194({v9:{aliases:{alias},trackingModes:{alias:mode}}},'alias'),'conflicting alias '+alias);\nbad194(()=>trackingIdentity194({v9:{trackingModes:{'plank (timed)':'weighted'}}},'plank (timed)'),'suffix override rejected');\nbad194(()=>trackingIdentity194({v9:{aliases:{a:'ex:b',b:'ex:c'}}},'a'),'alias chain rejected');\nbad194(()=>trackingRenameGuard194(s194,'Plank (timed)','Plank (timed-reps)'),'no mode reinterpretation');\nbad194(()=>trackingRenameGuard194(s194,'Plank (timed)','Draft-only (timed)'),'draft name collision');\nbad194(()=>trackingRenameGuard194(s194,'Plank (timed)','Quarantined (timed)'),'quarantine name collision');\neq194(trackingRenameGuard194(s194,'Plank (timed)','New plank'),{id:'ex:plank (timed)',mode:'timed',key:'new plank'},'rename retains mode');\nbad194(()=>trackingFutureVariant194(s194,oldHold,'Ammo-can lifts (timed-reps)'), 'conversion confirmation required');\nbad194(()=>trackingFutureVariant194(s194,oldHold,'Ammo-can lifts (timed-reps)',{confirmed:true,context:'actual'}),'actual conversion rejected');\nbad194(()=>trackingFutureVariant194(s194,oldHold,'Ammo-can lifts (timed)',{confirmed:true}),'distinct suffix required');\nconst variant194=trackingFutureVariant194(s194,oldHold,'Ammo-can lifts (timed-reps)',{confirmed:true,weight:30});\neq194(variant194.exercise,{name:'Ammo-can lifts (timed-reps)',sets:2,weight:30,reps:null,seconds:15,setDetails:[{weight:30,reps:null,seconds:15},{weight:30,reps:null,seconds:15}]},'future target conversion never fabricates reps');\nck194(trackingExerciseOK193('timed-reps',variant194.exercise,'prescription'),'converted prescription valid');\nck194(!trackingExerciseOK193('timed-reps',variant194.exercise,'actual'),'converted target not actual');\nck194(JSON.stringify(s194)===before194,'identity and conversion never mutate source');\n")(check);
const trackingLibraryCore195=js.match(/\/\/ V13\.73 stage 5: staged library[\s\S]*?\/\/ End V13\.73 stage 5 library architecture\./)?.[0];if(!trackingLibraryCore195)throw Error('Tracking library missing');
new Function('check',trackingKey194+'\n'+trackingNorm194+'\n'+trackingCore192+trackingValidation193+trackingIdentityCore194+trackingLibraryCore195+"\nconst ck195=(v,l)=>check(v,'tracking library '+l);\nconst bad195=(fn,l)=>{let b=false;try{fn()}catch{b=true}ck195(b,l)};\nconst legacy195=[['Push-up','Chest','minimal','Push-up','Push-up','Control form'],['Plank (timed)','Core','minimal','Plank (timed)','Plank (timed)','Stable hold'],['Pull-up (assisted)','Back','gym','Pull-up (assisted)','Pull-up (assisted)','Controlled assistance']];\nconst s195={v9:{trackingModes:{'custom hold':'timed','custom sprint (timed-reps)':'timed-reps'},aliases:{}}};\nconst before195=JSON.stringify([s195,legacy195]),entries195=trackingCatalog195(s195,legacy195);\nck195(entries195.length===11,'six variants plus three legacy and two custom');\nck195(new Set(entries195.map(x=>trackingName194(x.name))).size===entries195.length,'unique names');\nfor(const n of TIMED_LIBRARY195){const e=entries195.find(x=>x.name===n.name);ck195(e?.mode==='timed-reps','variant '+n.name);ck195(e.pattern!=='hold','no false static hold demo '+n.name);ck195(trackingExerciseOK193(e.mode,trackingTarget195(e),'prescription'),'valid selectable target '+n.name)}\nck195(entries195.find(x=>x.name==='Plank (timed)').mode==='timed','legacy hold unchanged');\nck195(entries195.find(x=>x.name==='Push-up').mode==='weighted','legacy reps unchanged');\nck195(entries195.find(x=>x.name==='Pull-up (assisted)').mode==='assisted','legacy assistance unchanged');\nck195(trackingSearch195(entries195,{mode:'timed-reps'}).length===7,'mode filter includes custom');\nck195(trackingSearch195(entries195,{query:' AMMO ',muscle:'Shoulders',mode:'timed-reps'}).length===1,'combined search');\nck195(trackingSearch195(entries195,{mode:'timed-reps',equipment:[]}).length===4,'bodyweight and known equipment only');\nck195(trackingSearch195(entries195,{mode:'timed-reps',equipment:['ammo-can','pullup']}).length===6,'required equipment');\nck195(trackingSearch195(entries195,{equipment:['gym']}).every(x=>Array.isArray(x.equipment)),'unknown gear excluded');\nconst ammo195=entries195.find(x=>x.name.startsWith('Ammo-can'));\nconst target195=trackingTarget195(ammo195,{sets:2,weight:30,seconds:15});\nck195(target195.reps===null&&target195.seconds===15&&target195.weight===30&&target195.sets===2,'optional target and exact load');\nck195(trackingAlternatives195(entries195,ammo195,[]).length===0,'no unrelated or unavailable substitute');\nbad195(()=>trackingTarget195(ammo195,{seconds:0}),'invalid target');\nbad195(()=>trackingTarget195(entries195[0],{seconds:15}),'normal exercise duration rejected');\nbad195(()=>trackingTarget195(entries195[1],{reps:12}),'hold repetitions rejected');\nck195(trackingTarget195(entries195[1],{seconds:180}).reps===180,'legacy hold still stores duration');\nconst result195=trackingCustom195(s195,'Jumping jacks (timed-reps)','timed-reps',legacy195);\nck195(result195.trackingModes['jumping jacks (timed-reps)']==='timed-reps'&&!Object.hasOwn(s195.v9.trackingModes,'jumping jacks (timed-reps)'),'pure custom registration proposal');\nconst custom195=trackingCatalog195({v9:{aliases:{},trackingModes:result195.trackingModes}},legacy195).find(x=>x.name==='jumping jacks (timed-reps)');\nck195(custom195?.mode==='timed-reps'&&custom195.source==='custom','registered custom searchable');\nck195(trackingRenameGuard194({v9:{aliases:{},trackingModes:result195.trackingModes}},custom195.name,'Jumping jacks test (timed-reps)',legacy195).mode==='timed-reps','custom rename preserves mode');\nfor(const n of ['Ammo-can lifts (timed-reps)','Push-ups (timed-reps)','custom sprint (timed-reps)','new custom','Plank (timed)'])bad195(()=>trackingCustom195(s195,n,'timed-reps',legacy195),'reject invalid or duplicate registration '+n);\nconst legacyCollision195={v9:{aliases:{},trackingModes:{}},workouts:[{exercises:[{name:'Ammo-can lifts (timed-reps)',weight:20,reps:10,sets:1}]}]};\nck195(!trackingCatalog195(legacyCollision195,legacy195).some(x=>x.name==='Ammo-can lifts (timed-reps)'),'pre-upgrade stored name not silently reclassified');\nconst explicitCollision195={v9:{aliases:{},trackingModes:{'ammo-can lifts (timed-reps)':'weighted'}}};\nck195(trackingCatalog195(explicitCollision195,legacy195).find(x=>x.name==='ammo-can lifts (timed-reps)')?.mode==='weighted','explicit old mode collision preserved');\nck195(trackingCustom195(explicitCollision195,'New jumping (timed-reps)','timed-reps',legacy195).identity.mode==='timed-reps','unrelated old collision does not block custom registration');\nck195(trackingCatalog195({v9:{aliases:{},trackingModes:{'ammo-can lifts (timed-reps)':'timed-reps'}}},legacy195).find(x=>x.name.startsWith('Ammo-can'))?.mode==='timed-reps','explicit new registration retains built-in');\nck195(JSON.stringify([s195,legacy195])===before195,'catalog never modifies state or base library');\nbad195(()=>trackingSearch195(entries195,{mode:'unknown'}),'unknown mode filter');\nbad195(()=>trackingSearch195(entries195,{equipment:'gym'}),'invalid gear filter');\n")(check);
new Function(js);new Function(sw);check(true,'both scripts parse');check(html.includes("script-src 'sha256-"+createHash('sha256').update(js.replace(/\r\n?/g,'\n')).digest('base64')+"'")&&html.includes("script-src-attr 'none'")&&!/script-src[^;]*'unsafe-inline'/.test(html),'CSP hash matches exact application script and blocks inline handlers');
const store=new Map();let count=0,failWrite=false;
function harness(){
const element=()=>({dataset:{},classList:{add(){},remove(){},toggle(){}},style:{},append(){},appendChild(){},addEventListener(){},insertAdjacentHTML(){},querySelectorAll(){return []},setAttribute(){},removeAttribute(){},remove(){},innerHTML:""});
const nav=["home","log","planner","body","history","settings"].map(p=>({...element(),dataset:{page:p}})),nodes=new Map();
const document={getElementById(id){if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)},querySelector(sel){if(sel===".nav")return {...element(),querySelectorAll:()=>nav};let m=sel.match(/\.nav \[data-page="([^"]+)"\]/);if(m)return nav.find(x=>x.dataset.page===m[1]);return element()},querySelectorAll(sel){return sel===".nav button"?nav:[]},createElement:element,addEventListener(){},body:element(),head:element(),documentElement:element()};
const storage={getItem:k=>store.get(k)??null,setItem(k,v){if(failWrite&&k==="vicefit.v1")throw Error("Quota exceeded");store.set(k,v)},removeItem:k=>store.delete(k)};
const end="boot9();if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{toast251('Offline installation failed. Reopen online and keep a backup.')});";
if(!js.includes(end))throw Error("Entry point changed; update harness");
let code=js.replace(end,"show=p=>{page=p};render=()=>{};applyAppearance9=()=>{};initTimer=()=>{};restoreTimers9=()=>{};settings=()=>{};clearReplacementDrafts147=()=>[];uid=()=>nextID();return {compatible270,diary266,lab243,trackingLegacyMode195,same256,identity126,guideGroup268,guideChoices268,trackingSearch195,exerciseMatch267,journal264,sessions265,trackingBodyChange226,trackingNutritionWeek232,macros246,pace264,runInput263,weightReport263,adherence263,plot258,portion263,target262,alternatives262,round261,add261,bands261,rest258,plateCalc,trackingProfile200,substitute260,trackingTarget195,trackingFoodChange228,fuelForm235,trackingOpen238,rest258,trackingSessionEstimate197,trackingSessionChange212,trackingSnapshot199,trackingDraftProposal199,trackingJournal199,calendar9,chartNames258,trends258,profiles257,generate257,splits257,gear8,options8,tdeeEstimate,report257,strength257,accountChange242,muscleFor,guide253,mastery255,qr255,display255,edit254,TRACKING_STORAGE_SCHEMA208,draw253,pose253,demos252,get:()=>structuredClone(state),recovery138,dayInstructions244,trackingEventBlocked235,trackingPrimaryEventAllowed235,trackingCommitReceipts213,trackingRestoreTarget215,trackingRestorePlan215,trackingNoticeIndex215,trackingResultsModel213,trackingResultsAfterMutation213,trackingCFTForm214,trackingHistoryLabel213,trackingMetricLabel213,trackingRecordLabel213,trackingNoticeLabel213,trackingPracticeState212,trackingSessionMemory212,trackingSessionDurable212,split243,volume243,find243,csv243,exactPlates9,militaryPlan10,cardioName240,routines242,portable242,trackingSessionController212,trackingRootController216,trackingAccountView217,trackingWorkspaceDay218,trackingLegacyFixture221,trackingLegacyWorkoutFixture222,trackingAccountPreferences223,trackingProfileDisplay223,trackingGoalView224,trackingGoalWaterDisplay224,trackingMaintenanceEstimate225,trackingActivityView233,trackingRunView234,trackingRunChange234,trackingUtilityTimer234,trackingUtilityData235,trackingLegacyUtilityBusy235,trackingActivityChange233,trackingNutritionExtraView232,trackingNutritionPhoto232,trackingCatalogLocal231,trackingCatalogProduct231,trackingCatalogCandidate231,trackingMealPlanView230,trackingMealGrocery230,trackingMealPlanStateOK230,trackingFoodLibraryView229,trackingFoodReference229,trackingFoodPortion229,trackingFoodSourceRowOK229,trackingFoodView228,trackingBodyView226,trackingBodyDisplay226,trackingRoutineGoal206,trackingArchiveSwap219,trackingAdditionalRaw219,trackingSessionChange212,trackingPrimaryStateFence211,trackingPrimaryFence211,trackingPrimaryLocalFence211,trackingPrimaryInspect211,trackingPrimarySame211,trackingPrimaryReview211,trackingPrimaryReviewCheck211,exerciseLibrary,trackingCatalog195,trackingPlanOK196,trackingPlanPreview196,trackingEditTarget196,trackingFutureDay196,trackingClonePlan196,trackingSessionStart197,trackingSessionShape197,trackingSessionInput197,trackingSessionFields197,trackingIntervalStart197,trackingIntervalStop197,trackingIntervalSuggestion197,trackingIntervalApply197,trackingSessionEstimate197,trackingSessionResult197,trackingLayoutApply198,trackingRecordedSet198,trackingRecordedProposal198,trackingOpen199,trackingRecover199,trackingDraftProposal199,trackingCommitProposal199,trackingDiscardDraft199,trackingApply199,trackingUndoProposal199,trackingWorkingHistory200,trackingCarryExercise200,trackingCarryPlan200,trackingCarrySession200,trackingPerformance201,trackingCompare201,trackingPerformanceSeries201,trackingObservations201,trackingProgression201,trackingApplyProgression201,trackingPREvidence202,trackingPRSeries202,trackingPRRecords202,trackingRepRecords202,trackingRelativeStrength202,trackingPRNotices202,trackingArchiveEvidence203,trackingHistory203,trackingExerciseAnalytics203,trackingDailyAnalytics203,trackingChart203,trackingRecordTrend203,trackingCFTStandards204,trackingAmmoScore204,trackingCFTAssessment204,trackingMilitaryPractice204,trackingLegacyMilitary204,trackingMilitaryLedger204,trackingMilitaryTestProposal204,trackingMilitaryApply204,trackingMilitaryUndo204,trackingMilitaryEvidence204,trackingReward205,trackingRewardReport205,trackingCharacter205,trackingMissions205,trackingRewardNotices205,trackingRewardDelete205,trackingRoutineParse206,trackingRoutineValidate206,trackingRoutineExport206,trackingRoutinePreview206,trackingRoutineDay206,trackingRoutineActivate206,aiRoutineExample207,aiRoutinePrompt207,aiRoutineGuide207,trackingRequires208,trackingValidate208,trackingPack208,trackingReadMap208,trackingMigration208,trackingStorageRead208,trackingStorageWrite208,trackingAtomic208,trackingBackup209,trackingBackupDecode209,trackingEncrypt209,trackingRecordEntries209,trackingDigest209,trackingUndoEntry209,trackingUndoTarget209,trackingWorkoutCSV209,trackingParseBackup209,trackingRestorePreview209,trackingRestoreConfirm209,trackingUndoPreview209,trackingUndoConfirm209,trackingReviewOpen210,trackingReviewNew210,trackingReviewCheck210,trackingReviewDay210,trackingReviewFile210,trackingReviewEdit210,trackingTargetFields210,trackingModeLabel210,testResults128,cftEstimate133,adjustedManuf134,day,valid,repOK182,recalc123,demand182,metrics11,tree11,treeFromMetrics205,evidence12,snapshot12,diffUnlock12,emblem12,title12,allGoals12,monthly12,committedPR151,rank12,progressionTotals190,activityCounts190,hydrationEligible190,hydrationView190,progressionDays190,progressionReport190,progressionCSV190,manualHydration190,undoHydration190,saveBodyMeasurements190,hydrationMarkersOK190,splitDeferred141,withDay190:(date,fn)=>{let old=day;try{day=()=>date;return fn()}finally{day=old}},workoutXPPreview190,workoutPreviewText190,progressionView190:s=>{let old=state;try{state=s;return {xp:xp('Focus'),today:todayXP('Focus'),summary:xpSummary11()}}finally{state=old}},weeklyReport9,recoveryInfo,chartData,repAdd183:(activity,n,date)=>mutation124(()=>appendRep182(activity,n,date),null,'rep fixture'),prepareBackup146,defaults,records9,unpack9,delta9,boot9,status:()=>({dbReady9,storageMode9,loadBlocked9,storageError9,locked:guarded127()}),profile:n=>mutation124(()=>{state.name=n},null,'profile'),daily173:(date,minutes,water,calories)=>mutation124(()=>{for(let i=0;i<minutes.length;i++)appendActivity157({type:['Strength','Cardio','Focus','Strength'][i],date,minutes:minutes[i],activity:'Daily fixture',notes:''});let d=state.days[date]??={};d.foods=[{id:uid(),name:'Daily meal',meal:'Lunch',calories,protein:100,carbs:200,fat:60,fiber:25}];d.targetSnapshot={...goalsAt(date)};d.targetEstimated=!knownGoal(date);recordWater124(d,water)},null,'daily fixture'),stress176:(op)=>mutation124(()=>{if(op.action==='add')appendActivity157({type:op.type,date:op.date,minutes:op.minutes,activity:'Stress fixture',notes:''});else if(op.action==='edit'){let w=state.workouts.find(w=>w.id===op.id);if(!w)throw Error('Missing fixture');w.minutes=op.minutes;recalc123(state)}else if(op.action==='delete'){state.workouts=state.workouts.filter(w=>w.id!==op.id);recalc123(state)}else{let d=state.days[op.date]??={};recordWater124(d,op.water)}},null,'stress fixture'),manual:(type,minutes)=>mutation124(()=>appendActivity157({type,date:day(),minutes,activity:type,notes:''}),null,'activity'),activate:()=>mutation124(()=>{let p=preset('custom');p.duration=3;p.start=day();activateRoutine139(p)},null,'plan'),planWorkout:()=>mutation124(()=>{let p=state.plan,t=structuredClone(slots(p)[0].template);let exercises=t.exercises.map(e=>({...e,prescription125:identity126(state,e.name),setDetails:Array.from({length:e.sets},(_,i)=>({weight:0,reps:e.reps,slot135:i}))}));state.workouts.push({id:uid(),type:'Strength',date:day(),minutes:45,xp:0,activity:t.name,notes:'',planId:p.id,slot:day(),exercises,status124:'complete',prescription126:t});recalc123(state)},null,'workout'),complete:()=>full124(state.plan,day()),nutrition:()=>mutation124(()=>{let d=state.days[day()]??={};d.foods=[{id:uid(),name:'Test meal',meal:'Lunch',calories:400,protein:30,carbs:40,fat:10,fiber:5}];d.targetSnapshot={...goalsAt(day())};d.targetEstimated=!knownGoal(day());recordWater124(d,32);state.v6.completeDays[day()]=true},null,'nutrition'),totals:()=>foodTotals(state.days[day()]),water:n=>mutation124(()=>recordWater124(state.days[day()],n),null,'water'),xp,undoLast9,restoreBackup147,csvCell,classify10,runScore10,plankScore9,pullScore10,level11,intervalStatus,restoreInterval174,recoveredGPSDate174,waterInput190:(unit,value,prior)=>{let before=state.units;try{state.units={...before,water:unit};return {displayMax:waterDisplay(500),canonical:readWater(value,prior)}}finally{state.units=before}},unitRoundtrip174:(units,values)=>{let before=state.units;try{state.units=units;return values.map(([kind,value])=>kind==='weight'?[weightDisplay(value),readWeight(weightDisplay(value),value)]:kind==='water'?[waterDisplay(value),readWater(waterDisplay(value),value)]:[heightDisplay(value),readHeight(heightDisplay(value),value)])}finally{state.units=before}},dateOK,shiftDate,trendStats159,runStats8,encryptedShape154,revisionOK154,readRevision169,undoShape154,repairWaterClock158,importRoutine8,portable8,aiRoutineExample191,aiRoutinePrompt191,goalProgress12,encryptBackup9,decryptBackup9,checkKeys128,changeRun161,from64_9,boundedFoodJSON160,routePoints162,applyHealth,validateHealthImport190,hydrationEdit190:(date,n)=>mutation124(()=>manualHydration190(state,date,n),null,'water fixture'),hydrationUndo190:date=>mutation124(()=>undoHydration190(state,date),null,'undo water fixture'),parseHealthJSON,balance237,dayChange237,demand236,trackingProfileChange223,manualMode236,trackingGoalChange224,replan236,trend236,adjust236,fuelStatus236,target236,fuelChange235,fuelPlan235,macroCalc,exactPlates9,healthSlice163,deleteHealth163,goalsAt,nutritionAdvice,safeBackupTree172,latestGoal171,slotAt171,weightTrend171,latestWeight179,microOK10,nutrientFields,directLinks179,migrate137,parseFoodLibrary150,scaleFood9,slots,nextSet166,applyTrainingProposal166,prescriptionFor125,completion124,initialClock167,clockElapsed167,calendar9,escapeICS9,foldICS168,validGPSDraft168,activityCSV168,archiveBack167:()=>mutation124(()=>switchCampaign167(Object.values(init9(state).archives)[0]),null,'archive test'),cycleTest164:()=>mutation124(()=>{let p=preset('custom');p.start=day();p.duration=3;activateRoutine139(p);state.days[day()]={water:12};let prev=shiftDate(day(),-1);state.days[prev]={water:20,targetSnapshot:{...state.goals}};init9(state).cycling={enabled:true,training:200,rest:-200,start:day()};state.goals.calories=2400;state.goals.carbs=290;recordGoals()},null,'cycle test'),changeGoal164:()=>mutation124(()=>{snapshotPast9();state.goals.calories=2500;state.goals.carbs=315;recordGoals()},null,'goal test'),independent164:()=>mutation124(()=>{init10().cycles=[{date:day(),planId:state.plan.id,enabled:true,train:{calories:2000,protein:130,carbs:190,fat:80},rest:{calories:1800,protein:130,carbs:140,fat:80}}];refreshTodayGoal149()},null,'independent test'),shiftToday165:()=>mutation124(()=>{if(!shiftRemaining(state.plan,day(),1))throw Error('Shift rejected')},null,'shift test'),newPlan165:()=>mutation124(()=>{let p=preset('custom');p.start=shiftDate(day(),-1);p.duration=3;activateRoutine139(p)},null,'switch test'),expiry164:()=>mutation124(()=>{state.nutrition={initial:140,target:140,height:64,age:21,sex:'male',activity:1.55,duration:1,start:shiftDate(day(),-2)}},null,'expiry test')};");
return new Function("document","window","navigator","localStorage","structuredClone","matchMedia","clearInterval","setInterval","setTimeout","clearTimeout","confirm","nextID",code)(document,{addEventListener(){}},{},storage,x=>JSON.parse(JSON.stringify(x)),()=>({matches:false}),()=>{},()=>0,()=>0,()=>{},()=>true,()=>"regression-"+(++count));
}
let r=harness();await r.boot9();
{
 // Independent digests of published event scores, ordered by increasing time.
 const ranges=[
  ["run", 0, 1080, 1660, "16293f5acb1c59d56af70a31d881511fad057f7ca2bce85a0c36ff5b7de3a362"],
  ["run", 1, 1080, 1660, "16293f5acb1c59d56af70a31d881511fad057f7ca2bce85a0c36ff5b7de3a362"],
  ["run", 2, 1080, 1680, "2aeab557a4a8843c8d4ea65fb745d55ec0d3a96342c067656526c03880674c69"],
  ["run", 3, 1080, 1700, "dd18c28dfa7aabf05ad8d532631d5caf087b3a1c43fb69e8cc38b1b93eb41d8c"],
  ["run", 4, 1080, 1720, "983fc2c75f49f9c76fb4972b97f715799b7bf5dd0b0d68ddbf02869535b16864"],
  ["run", 5, 1110, 1760, "9ab54e55b90771a34c5b0d5b16e6fe0f279691da14280d3a4cd22091b7ab494b"],
  ["run", 6, 1140, 1800, "145326200906bb0d116001b4a2e3452bdb2a9e618bf1a0580a66b6c749cba2dc"],
  ["run", 7, 1170, 1980, "a6a0087ed58e3e8d13f6ffde9511b26259a93ce625eccac0fa13fca756b0b241"],
  ["run", 8, 1260, 1850, "748d8ff7b33440ac47b828ff8ea2e5d5f1d1662915bd3ec32f692445addf9b39"],
  ["run", 9, 1260, 1850, "748d8ff7b33440ac47b828ff8ea2e5d5f1d1662915bd3ec32f692445addf9b39"],
  ["run", 10, 1260, 1870, "04e7477f76e7269e4b296bb9aeb94605947da77f689b8d90928683e1bff03504"],
  ["run", 11, 1260, 1890, "a38c0bfd93d692b1bf33b71dac291a42892e5bc51c95a7d6a7b0d5f9d60be316"],
  ["run", 12, 1260, 1910, "9ab54e55b90771a34c5b0d5b16e6fe0f279691da14280d3a4cd22091b7ab494b"],
  ["run", 13, 1290, 1950, "f114290880dd6dfbd9ee22195f4ff12793f2bc2f0ce0a9e00503fb120c7618c9"],
  ["run", 14, 1320, 2010, "f8d5e8d0673c1fd9d450faf71b45a61bdc91ab51e43b68e3f4235de9fd5dc1d3"],
  ["run", 15, 1350, 2160, "a6a0087ed58e3e8d13f6ffde9511b26259a93ce625eccac0fa13fca756b0b241"],
  ["mtc", 0, 160, 225, "9ab54e55b90771a34c5b0d5b16e6fe0f279691da14280d3a4cd22091b7ab494b"],
  ["mtc", 1, 158, 225, "c5091c8dc249690a0b4f8b9b70d4263a2e1b2989985d6045ce276ee79cd860e5"],
  ["mtc", 2, 159, 228, "f8d5e8d0673c1fd9d450faf71b45a61bdc91ab51e43b68e3f4235de9fd5dc1d3"],
  ["mtc", 3, 162, 231, "f8d5e8d0673c1fd9d450faf71b45a61bdc91ab51e43b68e3f4235de9fd5dc1d3"],
  ["mtc", 4, 165, 238, "3b5f63c701aad916e78d63f42524d2f8f44e4c33c3b3577d05b2586f6112b24b"],
  ["mtc", 5, 172, 251, "4f567298f3457f47d966b9a762ffaf0d792a904715a2bf1baca5bd1e1b27cefd"],
  ["mtc", 6, 181, 268, "b681714fc6cfa522dcae9e65b2397eeb3191e4988572ccd48b5283fb2ceed343"],
  ["mtc", 7, 185, 307, "1723df17f49775073d38835d3c5936138fd6ab9a61b79ab7a494ac43a381aa11"],
  ["mtc", 8, 199, 276, "46cc053f0ce7e0e2921206f81a56aff580c0f9704c17411e753230ee768b2be6"],
  ["mtc", 9, 193, 281, "d8f7275bb848a30b42bcf90b4c1b2466fdf14e43b1369d9d816cc21adfa46dd3"],
  ["mtc", 10, 190, 285, "39e79b1d419a0430eec696887c70fe16c61d094204d996b15d72422f28a1951b"],
  ["mtc", 11, 192, 286, "e1e1a060646e2ff73d5d810533910e373516c6be4d3af74226ee3dfc79ac43f7"],
  ["mtc", 12, 198, 295, "1f0cddeb538f63d60eb9bf3f7ab0bafeec5b2fa72e4358bde9759049c856a37d"],
  ["mtc", 13, 205, 298, "025d826961d09874576301d9fa5310819dcd0cf0359549b241459f4958eb6925"],
  ["mtc", 14, 219, 326, "90b8e7800549b095b274b4b1c61267f474a7136e546128b289bc3fb1d2fe1a06"],
  ["mtc", 15, 235, 352, "cabba5861a541d99a79ba0509d17379ba81906279f29d1cd1186f7d78f56d7cb"],
  ["manuf", 0, 127, 197, "2255ea4d008a4c67ca6488bda32f14fee0abc7c032c03980cbfecdacf76d07f3"],
  ["manuf", 1, 124, 198, "4cd17afba04ccd11fe1b9e3b595eca108a7ea6d0df0f065a0a0224c70035c6f1"],
  ["manuf", 2, 125, 202, "46cc053f0ce7e0e2921206f81a56aff580c0f9704c17411e753230ee768b2be6"],
  ["manuf", 3, 130, 210, "be0268b461a8dd08318d6724577e28cd38de6c47e78b0c6f8d84455e1d4099a0"],
  ["manuf", 4, 136, 222, "c9bc75d1fc3d4b6e89728d8c9af6aa21a755a46ba410bdbebcabf3b375d65ffe"],
  ["manuf", 5, 143, 239, "bce4acbbd9dc9bbd7a358f1541d509fb330128679fd5a9a8cce980285add4436"],
  ["manuf", 6, 160, 254, "e1e1a060646e2ff73d5d810533910e373516c6be4d3af74226ee3dfc79ac43f7"],
  ["manuf", 7, 172, 369, "49fb9bc051ae6376a0c1c4d4909db8407c39688a63763c7e5069f35c46b3a263"],
  ["manuf", 8, 175, 293, "b2c0df13e72aa7c1e4042e671ea0671601fe615111750314d4ebcef4f5461a46"],
  ["manuf", 9, 165, 274, "a94f0bd3dd62388af742a735bf55231b705afc28bbcc682ad875863ea928d7e4"],
  ["manuf", 10, 162, 280, "b2c0df13e72aa7c1e4042e671ea0671601fe615111750314d4ebcef4f5461a46"],
  ["manuf", 11, 169, 284, "2fb3f7a50f30000f1da5628b1d8b42dbb14a1fce6fb787f88e4b518d4ba5b503"],
  ["manuf", 12, 173, 296, "fba374316c5c3cbe03224245bf405bd9acd81451f57fad7ae75414833abbffb1"],
  ["manuf", 13, 177, 301, "2d9d4cd9d74468abeac2dc3d22712cb5433ddda110cd921efb7cd63be9cdd084"],
  ["manuf", 14, 215, 306, "4dd6cbfb9e911a9a626717a497e89efc5b5f03623ef2dfac7dfbfb7d33e0d54c"],
  ["manuf", 15, 224, 393, "1a648bfb7183ffd8e627c9fcb6a50c0e050458a84b84d038abee17e67388be09"]
 ];
 for(const [event,band,start,end,digest] of ranges){
  const age=[17,21,26,31,36,41,46,51][band%8],sex=band<8?'male':'female';
  const score=n=>event==='run'?r.runScore10(age,sex,n):event==='mtc'?r.cftEstimate133(age,sex,[n,100,150])[0]:r.cftEstimate133(age,sex,[180,100,n])[2];
  const values=[];
  for(let t=start;t<=end;t+=event==='run'?10:1)values.push(score(t));
  check(createHash('sha256').update(Uint8Array.from(values)).digest('hex')===digest,event+' published points '+band);
  check(score(start-1)===100&&score(end+1)===0,event+' outer boundaries '+band);
 }
 const points=[r.pullScore10(26,'female',8),r.plankScore9(143),r.runScore10(26,'female',1400)];
 check(points.join()=== '80,68,87'&&r.classify10(points,[60,40,40]).classification==='First class','235-point PFT boundary');
 check(r.runScore10(26,'female',1401)===r.runScore10(26,'female',1410)&&r.runScore10(41,'female',1460)===84,'run row transition and second corrected age band');
 for(const [age,seconds] of [[36,174],[40,174],[41,178],[45,178]]){
  const input={age,sex:'female',values:[210,55,seconds]};
  const result=r.trackingCFTAssessment204(input);
  check(result.points[2]===100&&!result.officialResult,'detailed MANUF 100 point row '+age);
  for(const points of [99,100]){
   const a=r.trackingCFTAssessment204({...input,verifiedPoints:[null,null,points]});
   check(a.points[2]===points&&a.sources[2]==='user-entered-points','preserve attested MANUF '+age+' '+points)
  }
  check(r.trackingCFTAssessment204({...input,grenade:'hit',values:[210,55,seconds+5]}).points[2]===100,'adjust once before MANUF lookup '+age);
 }
}

{
 const today=r.day(),date=r.shiftDate(today,-1),lib=r.exerciseLibrary();
 const init=r.trackingMigration208(r.records9(r.prepareBackup146(r.defaults())),today,lib).state;
 const name='Bench Press',days=[name,'Barbell Row'].map((n,i)=>({name:'Upper',exercises:[{name:n,sets:3,reps:6,weight:i?120:100}]}));
 const raw=r.split243(init,days,7,'Test split',date,lib);
 const start=JSON.parse(r.trackingRoutineActivate206(init,r.trackingRoutinePreview206(init,raw,{today,id:'verification',start:date},lib),{today,confirmed:true},lib).next);
 const db=r.trackingSessionMemory212(start,today,lib);
 let seq=0;const open=date=>r.trackingSessionController212(db,{today,date,library:lib,token:'sample-'+(++seq)});
 const c=await open(date);c.change({action:'meta',values:{minutes:20}});
 for(const [j,reps] of [8,10,7].entries())c.change({action:'set',i:0,j,unit:'lb',changes:{weight:100,reps,rpe:7},done:true});
 const saved=(await c.saveWorkout({id:'audit-test-log',confirmed:true})).state;
 const graph=metric=>r.trackingChart203(saved,{name,mode:'weighted',metric,today,from:date})[0].value;
 check(graph('maxReps')===10&&graph('reps')===25,'separate best and total reps');
 const t=await open(today),entry=r.trackingCatalog195(saved,lib).find(e=>e.name===name),exercise=r.substitute260(saved,t.snapshot().session,0,entry,today);
 check(exercise.sets===3&&exercise.weight===100&&exercise.reps===6,'replacement inherits 3x6 and own weight');
 const added=r.add261(saved,t.snapshot().session,entry,today);
 const temp=await open(today);
 temp.change({action:'layout',op:{action:'addExercise',exercise:added,mode:entry.mode}});
 const appended=temp.snapshot().session.model.exercises.at(-1).rows;
 check(appended.length===3&&appended.every((x,j)=>x.weight===100&&x.reps===[8,10,7][j]&&!x.done&&x.rpe==null),'add remembers targets only');
 const bands=r.bands261([{date:today,rows:[{weight:55,reps:8}]},{date,rows:[3,6,10,15,20,21].map((reps,i)=>({reps,weight:100-i}))}]);
 check(bands.map(x=>x.weight).join()==='100,99,55,97,96,95','six independent rep bands');
 const model={exercises:['A','A','B','A'].map((group,i)=>({group,rows:Array.from({length:i?1:2},()=>({done:false}))}))};
 check(r.round261(model,0,0).key==='1,0'&&r.round261(model,1,0).pending,'round wraps to unfinished partner');
 model.exercises[0].rows[0].done=true;
 check(!r.round261(model,1,0).pending&&r.round261(model,1,0).key==='0,1'&&!r.round261(model,0,1).pending&&!r.round261(model,3,0),'uneven rounds and nonadjacent groups');
 await t.rest261(0,125);
 const restored=(await open(today)).snapshot();
 check(r.rest258(restored.state,restored.session.model.exercises[0],90)===125,'saved rest reopens');
 let invalidRest=false;try{await t.rest261(0,901)}catch{invalidRest=true}
 check(invalidRest,'reject invalid rest');
 await t.rest261(0,null);
 check(r.rest258(t.snapshot().state,restored.session.model.exercises[0],90)===90,'clear exercise rest');
 for(const policy of ['last','prescribed']){
  const account=structuredClone(init);account.v9.preferences={carryDefault122:policy};
  check(JSON.parse(r.split243(account,days,7,'Split',date,lib)).plan.carryMode===policy,'builder default '+policy)
 }
 const recovery=t.snapshot().session;recovery.meta.deload=true;
 check(!r.add261(saved,recovery,entry,today).weight,'add skips regular history on recovery');
 check(r.substitute260(saved,recovery,0,entry,today).weight===0,'no normal load in recovery');
 t.change({action:'layout',op:{action:'substitute',exercise,mode:entry.mode,i:0,confirmed:true}});
 await t.saveDraft();
 const draft=(await open(today)).snapshot(),rows=draft.session.model.exercises[0].rows;
 check(rows.length===3&&rows.every(x=>x.weight===100&&x.reps===6&&!x.done),'reopen replacement');
 const apply=(s,q)=>JSON.parse(r.accountChange242(s,q,today,lib).proposal.next);
 const last=apply(draft.state,{action:'policy260',id:start.plan.id,mode:'last'});
 check(last.plan.carryMode==='last'&&JSON.stringify(last.workouts)===JSON.stringify(saved.workouts),'switch active policy without editing history');
 check(JSON.stringify(r.trackingOpen238(last,today,today,'new-token',lib).model.exercises[0].rows)===JSON.stringify(rows),'draft unchanged after policy switch');
 const p=apply(last,{action:'preference254',name:'Pullups',weight:25,range:true});
 const carry=n=>r.trackingCarryExercise200(p,{name:n,sets:3,weight:0,reps:8},'weighted',{before:today,today}).exercise.weight;
 check(['Pull-up','Pull-ups','Pullups'].every(n=>carry(n)===25),'shared starting weight');
 const older=structuredClone(p);older.v9.loadProfiles124={'ex:pullups':{weight:35,repRange:true}};
 check(r.trackingProfile200(older,'ex:pull-up').weight===35&&r.trackingProfile200(older,'ex:pull-up').repRange,'older profiles work without migration');
 const linked=[days[0],{exercises:[]},{repeat:0}];
 const plan=JSON.parse(r.split243(init,linked,14,'Linked',today,lib)).plan;
 check(plan.templates.length===1&&plan.cycle[0]===plan.cycle[2]&&!plan.cycle[1],'reuse one workout on two days');
 const expanded=JSON.parse(r.split243(init,linked,28,'Linked',today,lib,{deload:true,interval:4})).plan;
 check(expanded.templates.some(t=>t.deload124)&&expanded.cycle[2],'linked deload schedule');
 let invalid=false;try{r.split243(init,[days[0],{repeat:1}],14,'Bad',today,lib)}catch{invalid=true}
 check(invalid,'reject circular day link');
 check(r.plateCalc(245,45,[45,10,5]).loaded===245,'sizes alone');
}

{
 const today='2026-12-20',lib=r.exerciseLibrary(),tomorrow=r.shiftDate(today,1);
 let s=structuredClone(r.get());
 s.v9.trackingStorage208={...r.TRACKING_STORAGE_SCHEMA208};
 s.plan=JSON.parse(r.split243(s,[{name:'Push',exercises:[{name:'Bench Press',sets:3,reps:6,weight:100}]}],7,'Sample',today,lib,{blocks:true})).plan;
 const save=q=>s=JSON.parse(r.accountChange242(s,q,today,lib).proposal.next);
 const bad=q=>{let rejected=false;try{save(q)}catch{rejected=true}check(rejected,'invalid '+q.action)};
 for(const [name,canonical] of [['Pullups','Pull-up'],['Pull-ups','Pull-up'],['Pushups','Push-up'],['Push-ups','Push-up']]){
  save({action:'prefs258',name,rest:180,choice:'exclude'});
  check(!r.generate257(s,'full',['pullup'],'strength',50,'new').some(d=>d.exercises.some(e=>e.name===canonical)),name+' exclusion');
  check(r.rest258(s,{id:'ex:'+canonical.toLowerCase()},90)===180,name+' timer');
  save({action:'prefs258',name:canonical,rest:null,choice:'normal'})
 }
 const legacy={v9:{restByExercise:{'ex:pullups':170}}};
 check(r.rest258(legacy,{id:'ex:pull-ups'},60)===170,'old spelling preference');
 save({action:'tour259',name:'Test athlete',weight:'kg'});
 check(s.name==='Test athlete'&&s.units.weight==='kg','guided profile');
 save({action:'tour259',name:'Test athlete',weight:'lb'});
 for(const mode of ['timed','weighted','assisted','timed-reps']){
  save({action:'register259',name:'Sample '+mode,mode});
  check(Object.values(s.v9.trackingModes).includes(mode),'registered '+mode)
 }
 bad({action:'register259',name:'Bench Press',mode:'timed'});
 bad({action:'register259',name:'Sample timed',mode:'weighted'});
 const fixture=structuredClone(s),y=r.shiftDate(today,-1);
 fixture.days[y]={foods:['Breakfast','Lunch'].map((meal,i)=>({name:'Item '+i,id:'food'+i,meal,calories:150,protein:10,fat:4,carbs:15,fiber:1}))};
 const copied=r.trackingFoodChange228(fixture,{action:'copy',date:today,sourceDate:y,meal:'Lunch'},today,()=>'copy259');
 check(copied.days[today].foods.length===1&&copied.days[today].foods[0].copiedFrom228.id==='food1'&&fixture.days[y].foods.length===2,'filtered copy');
 fixture.units.water='l';fixture.days[today]={water:80,targetEstimated:true};
 const point=r.trends258(fixture,today,today,today,'water').points[0];
 check(point.value===2.3659&&point.goal===null,'liters and estimated goal');
 check(r.trends258(fixture,today,today,today,'protein').points[0].goal===null,'hide uncertain historic macros');
 save({action:'prefs258',name:'Bench Press',rest:180,choice:'exclude'});
 bad({action:'prefs258',name:'Bench Press',rest:2,choice:'normal'});
 const session=r.trackingOpen238(s,today,today,'sample258',lib),m=session.model;
 check(r.rest258(s,m.exercises[0],45)===180&&r.trackingSessionEstimate197(m,s.v9.restByExercise,45).totalSeconds===414,'individual timer and estimate');
 check(!r.generate257(s,'full',r.gear8,'strength',40,'new').some(d=>d.exercises.some(e=>e.name==='Bench Press')),'exercise excluded');
 const edit259=(x,q)=>r.trackingSessionChange212(s,x,q,today,Date.now(),lib);
 const entered=edit259(session,{action:'set',i:0,j:0,changes:{weight:115,reps:8},done:true,unit:'lb'});
 const completed=edit259(entered,{action:'set',i:0,j:2,changes:{weight:95,reps:7},done:true,unit:'lb'});
 const filled=edit259(completed,{action:'fill259',i:0,confirmed:true}),rows259=filled.model.exercises[0].rows;
 check(rows259[1].weight===115&&rows259[1].reps===8&&!rows259[1].done&&rows259[2].weight===95&&filled.model.exercises[0].targets[1].weight===100,'fill preserves completed and prescribed sets');
 check(!!r.trackingSnapshot199(s,filled.model,filled.meta,today,Date.now(),lib),'filled draft roundtrip');
 const adjust=kind=>r.trackingSessionChange212(s,session,{action:'adjust258',kind,i:0,confirmed:true},today,Date.now(),lib);
 const phase=adjust('phase'),light=adjust('light'),reduced=adjust('reduce');
 check(phase.model.exercises[0].targets[0].reps===8&&light.meta.deload&&light.model.exercises[0].targets[0].weight===90&&reduced.model.exercises[0].targets.length===2,'phase, recovery load and fatigue reduction');
 for(const x of [phase,light,reduced])check(!!r.trackingSnapshot199(s,x.model,x.meta,today,Date.now(),lib),'replay adjusted targets');
 save({action:'template258',name:'Repeat'});
 check(s.v7.templates.at(-1).name==='Repeat','reusable template');
 const raw259=r.portable242(s,r.routines242(s).at(-1).key,lib);
 check(JSON.parse(r.trackingRoutinePreview206(s,raw259,{today,id:'template-reuse259',start:tomorrow},lib).plan).start===tomorrow,'use saved template on new date');
 s=JSON.parse(r.trackingDraftProposal199(s,phase.model,phase.meta,r.trackingJournal199(s).revision,null,today,Date.now(),lib).next);
 bad({action:'shift258',date:today,count:1});
 bad({action:'shift258',date:tomorrow,count:31});
 save({action:'layout258',date:today});
 check(s.plan.templates.at(-1).exercises[0].reps===8&&s.plan.templates[0].exercises[0].reps===6,'saved layout affects future repeats only');
 save({action:'shift258',date:tomorrow,count:2});
 check(s.plan.duration===9&&s.plan.schedule[1]===''&&s.plan.schedule[3]===s.plan.templates.at(-1).id&&r.calendar9(s.plan).split('BEGIN:VEVENT').length===8,'postpone and calendar');
 check(r.trackingOpen238(s,today,today,'resume258',lib).source==='draft','draft survives layout and postponement');
 s.days[today]={weight:140,calories:2000,water:80};
 for(const k of Object.keys(r.chartNames258))check(r.trends258(s,today,today,today,k).points.length===1,'chart '+k);
 check(r.trends258(s,today,today,today,'water').points[0].value===80,'logged hydration');
 s.healthWorkouts=['a','b'].map(id=>({id,date:today,activity:'Walk',minutes:10}));
 save({action:'deleteHealth258',id:'a'});
 check(s.healthWorkouts.length===1&&s.healthWorkouts[0].id==='b','remove selected health import');
 bad({action:'reset258',phrase:'NO'});
 save({action:'reset258',phrase:'RESET'});
 check(!s.plan&&!s.workouts.length&&!s.healthWorkouts.length&&!Object.keys(r.trackingJournal199(s).drafts).length&&r.trackingReadMap208(r.trackingPack208(s,today,lib),today,lib).state.name==='Athlete','clean test account round trip');
}
{
 const today='2026-12-20',lib=r.exerciseLibrary(),s=structuredClone(r.get());
 s.v9.trackingStorage208={...r.TRACKING_STORAGE_SCHEMA208};
 const save=q=>Object.assign(s,JSON.parse(r.accountChange242(s,q,today,lib).proposal.next));
 const reject=q=>{let failed=false;try{save(q)}catch{failed=true}check(failed,'reject invalid '+q.action)};
 s.v7.profiles=[{name:'Travel',mode:'minimal'},{name:'Base gym',mode:'gym'},{name:'House',mode:'home'}];
 save({action:'gear257',name:'Gym',gear:['bench','dumbbell']});
 check(r.profiles257(s).map(p=>p.gear.length).join(',')==='2,0,8,1','legacy and exact equipment profiles coexist');
 save({action:'gear257',remove:1});
 check(s.v7.profiles.length===2&&s.v8.equipment.length===1,'remove only selected legacy profile');
 reject({action:'gear257',name:'Gym',gear:[]});
 reject({action:'gear257',name:'Bad',gear:['bad']});
 save({action:'target257',type:'PFT',date:'2027-02-01',goal:'21 pull-ups'});
 save({action:'pft257',date:today,values:[10,180,1440]});
 reject({action:'pft257',date:today,values:[10,180,1440]});
 reject({action:'pft257',date:'2026-12-21',values:[11,180,1440]});
 const restored=r.trackingReadMap208(r.trackingPack208(s,today,lib),today,lib).state;
 check(restored.v6.tests.at(-1).values[2]===1440&&restored.v9.military.goal==='21 pull-ups'&&restored.v8.equipment.at(-1).gear[0]==='bench','PFT, goal and equipment survive storage');
 check(r.trackingCharacter205(restored,today).m.pull===10,'manual PFT updates character');
 save({action:'removePft257',index:s.v6.tests.length-1});save({action:'gear257',remove:s.v8.equipment.length-1});
 for(const split of Object.keys(r.splits257))for(const gear of [[],['dumbbell'],r.gear8])for(const goal of ['strength','growth','endurance']){
  const rotation=r.generate257(s,split,gear,goal,45,'new');
  const exercises=rotation.flatMap(d=>d.exercises);
  check(exercises.length&&exercises.every(e=>e.sets===2&&e.reps===({strength:6,growth:10,endurance:15})[goal]&&r.options8.find(x=>x[0]===e.name)[2].every(k=>gear.includes(k))),'equipment and goal '+split+' '+goal);
  check(JSON.parse(r.split243(s,rotation,56,'My split',today,lib)).plan.cycle.length===7,'review generated '+split);
 }
 check(!r.tdeeEstimate(s,today),'withhold sparse estimate');
 s.days={};s.v6.completeDays={};s.workouts=[];
 for(let i=0;i<28;i++){
  const date=r.shiftDate(today,-i);s.days[date]={calories:2200,weight:140};s.v6.completeDays[date]=true;
  if(i<4)s.workouts.push({date,id:'lift'+i,type:'Strength',activity:'Bench',status124:'complete',minutes:15,xp:15,notes:'',exercises:[{name:'Bench Press',sets:1,reps:5,weight:140-i*5,setDetails:[{reps:5,weight:140-i*5}]}]})
 }
 check(r.tdeeEstimate(s,today).estimate===2200,'complete days adaptive estimate');
 s.v6.checkins[today]={energy:2,soreness:1};
 const later=r.report257(s,r.shiftDate(today,40));
 check(later.groups.some(g=>g.group==='Chest'&&g.last===today&&!g.primary&&!g.dates.size)&&later.windows.every(x=>!x.sets),'last trained outside 28 days');
 const x=r.report257(s,today),lift=r.strength257(s,today,'Bench Press',150);
 check(x.windows.every(row=>row.sets===4&&row.minutes===60)&&x.average===2200&&x.advice.includes('easier'),'workload and recovery');
 check(x.groups.some(g=>g.group==='Triceps'&&g.secondary===4)&&x.groups.some(g=>g.group==='Chest'&&g.primary===4&&g.dates.size===4),'primary and secondary involvement');
 check(lift.records[5]===140&&lift.relative.ratio===1&&lift.trend.includes('2 days'),'rep records, ratio and forecast');
}
{
 const today='2026-12-20',lib=r.exerciseLibrary(),s=structuredClone(r.get());
 s.v9.trackingStorage208={...r.TRACKING_STORAGE_SCHEMA208};
 const name='Ammo-can lifts (timed-reps)',key=name.toLowerCase();
 s.v9.trackingModes={...(s.v9.trackingModes??{}),[key]:'timed-reps'};
 r.edit254(s,{action:'rename254',name,alias:'Timed can record'},today);
 check(r.display255(s,name)==='Timed can record (timed-reps)'&&s.v9.trackingModes['timed can record (timed-reps)']==='timed-reps','timed rename preserves mode');
 const restored=r.trackingReadMap208(r.trackingPack208(s,today,lib),today,lib).state;
 check(r.display255(restored,name)==='Timed can record (timed-reps)','timed label survives storage');
 const days=[{name:'Upper',exercises:[{name:'Bench Press',weight:0,sets:3,reps:10,drop:true},{name:'Back Squat',weight:100,sets:3,reps:10,drop:true,dropPct:65}]}];
 const build=tests=>JSON.parse(r.split243(s,days,56,'Periodized',today,lib,{tests,deload:true,interval:3,weeks:[8],setsPct:25,loadPct:75})).plan.templates;
 const rows=build([{day:1,lift:'Bench Press'},{day:12,lift:'Back Squat'}]);
 check(rows[0].exercises[0].reps===1&&rows[11].exercises[0].reps===1&&rows[11].exercises[0].name==='Back Squat','multiple scheduled tests');
 check(rows[1].exercises[0].setDetails.at(-1).weight===0&&rows[1].exercises[1].setDetails.at(-1).weight===65,'manual and percentage drops');
 check(rows.filter(t=>t.deload124).length===21&&rows.at(-1).exercises[1].weight===75&&rows.at(-1).exercises[1].sets===1,'custom recovery interval and week');
 for(const tests of [[{day:17,lift:'Back Squat'}],[{day:1,lift:'Bench Press'},{day:1,lift:'Back Squat'}]]){
  let error;try{build(tests)}catch(e){error=e}check(!!error,'reject test conflict')
 }
 for(const [key,value,target,next,low] of [['pull',30,30,35,false],['bench',290,285,295,false],['runTime',1075,1080,1070,true]])check(r.mastery255({key,value,low,nodes:[{target,unlocked:true}]}).target===next,'beyond mastery '+key);
 check(r.qr255('https://id.gs1.org/01/09506000134352/10/ABC').value==='09506000134352'&&r.qr255('javascript:alert(1)').kind==='text'&&r.qr255('{"format":"VICEFIT-routine"}').kind==='routine','QR product and routine recognition without executing links');
}

{
 for(const [base,variant,group] of [['Push-ups','Pushup','Chest'],['Pull-ups','Pull ups','Back'],['Squats','Squat','Quads'],['Burpees','Burpee','Full body'],['Sit-ups','Situps','Core']]){
  const guide=base+' (timed-reps)';
  for(const name of [base+' (timed)',variant+' (timed)']){
   check(r.guide253(name)===guide&&r.demos252.includes(guide),'duration guide '+name);
   check(r.muscleFor(name)===group,'duration muscle '+name);
   check(r.trackingLegacyMode195(r.get(),name)==='timed','duration stays in seconds '+name);
   check(!r.same256('ex:'+name.toLowerCase(),'ex:'+guide.toLowerCase()),'separate timed-rep history '+name)
  }
 }
 check(!r.guide253('Custom sit-ups (timed)'),'unrelated duration name retains fallback');
 for(const n of ['Dead Hang','Bodyweight Back Squat','Tricep Pushdown','Cable Tricep Pushdown'])check(!!r.guide253(n),'recovered guide '+n);
 for(const [a,b] of [['Arnold Press','Dumbbell Shoulder Press'],['Leg Press Calf Raise','Calf Raise'],['Barbell Sumo Deadlift','Conventional Deadlift'],['Side-lying Crunch','Crunch'],['Bodyweight Curtsy Lunge','Bodyweight Forward Lunge'],['Barbell Front Squat','Barbell Back Squat']]){
  const frames=n=>Array.from({length:9},(_,i)=>{const {H,S,F,W,knee,elbow,leg}=r.pose253(n,i/8);return JSON.stringify([H,S,F,W,knee,elbow,leg])});
  const other=frames(b);check(frames(a).filter((x,i)=>x!==other[i]).length>=7,'distinct joint paths '+a)
 }
 const today='2026-12-20',sample=(name,extra=false)=>{const s=structuredClone(r.get());s.workouts=[{id:'test',date:today,minutes:extra?0:20,type:'Strength',activity:name,xp:0,notes:'',...(extra?{rep182:30}:{exercises:[{name,sets:1,reps:10,weight:140}],status124:'complete'})}];s.days={};s.plan=null;r.recalc123(s);return s};
 const library=r.trackingCatalog195(r.get(),r.exerciseLibrary());
 const flyNames=library.filter(e=>/ Fly$/i.test(e.name));
 const downNames=library.filter(e=>/(?:pull|push)down$/i.test(e.name));
 check(flyNames.length>=24&&downNames.length>=25,'fly and cable movement catalog coverage');
 for(const {name,muscle,mode} of [...flyNames,...downNames]){
  const variants=/ Fly$/i.test(name)?['Flies','Flyes','Flys'].map(end=>name.slice(0,-3)+end):[name+'s'];
  for(const variant of variants){
   check(r.trackingSearch195(library,{query:variant})[0]?.name===name,'workout search '+variant);
   check(r.guideChoices268(variant,muscle)[0]?.title===name&&r.guide253(variant)===name,'filtered guide '+variant);
   check(r.find243(r.get(),variant,true).some(x=>x.route?.name===name),'global search '+variant);
   check(r.muscleFor(variant)===muscle,'primary muscle '+variant);
   const s=sample(variant),e=s.workouts[0].exercises[0];
   e.exerciseId='ex:'+variant.toLowerCase();e.setDetails=[{weight:140,reps:10,rpe:7}];
   const original=JSON.stringify(s.workouts);
   check(r.trackingPRRecords202(s,today,name,mode).some(x=>x.metric==='fixed-reps-load'&&x.value===140),'record '+variant);
   check(r.trackingWorkingHistory200(s,name,mode,{today,before:today}).length===1,'working history '+variant);
   check(r.trackingObservations201(s,name,mode,{today,before:today})[0]?.reason===null,'progression '+variant);
   check(JSON.stringify(s.workouts)===original,'stored exercise identity preserved '+variant)
  }
 }
 for(const alias of ['Tricep Pushdowns','Cable Tricep Pushdowns']){
  check(r.trackingSearch195(library,{query:alias})[0]?.name==='Triceps Pushdown'&&r.guide253(alias)==='Triceps Pushdown','tricep guide and lookup '+alias)
 }
 for(const other of ['Cable Fly','Incline Dumbbell Fly','Dumbbell Fly (timed)','Custom Dumbbell Flyes'])
  check(!r.same256('ex:dumbbell flyes','ex:'+other.toLowerCase()),'separate fly records '+other);
 for(const [name,group] of [['Pull-ups','Back'],['Pullups','Back'],['Pushups','Chest'],['Military Press','Shoulders'],['Sit-ups (timed-reps)','Core'],['Burpees (timed-reps)','Full body'],['Dead Hang','Back'],['Barbell Twist','Forearms'],['Reverse Wrist Curl','Forearms']]){
  check(r.muscleFor(name)===group,'movement group '+name);
  check(r.demos252.includes(r.guide253(name)),'playable movement '+name);
 }
 for(const name of ['Pull-ups','Pullups','Pull ups','PULL‑UPS']){
  const s=sample(name),e=s.workouts[0].exercises[0];
  e.weight=0;e.setDetails=[{weight:0,reps:10,rpe:7}];e.exerciseId='ex:'+name.toLowerCase();
  check(r.trackingCharacter205(s,today).m.pull===10,'measured mastery '+name);
  const opts={today,from:today,metric:'sets',scope:'working',mode:'weighted'};
  check(r.trackingChart203(s,{...opts,name:'Pull-up'})[0].value===1,'unified chart '+name);
  check(r.trackingWorkingHistory200(s,'Pull-up','weighted',{today,before:today}).length===1,'carry '+name);
  check(r.trackingObservations201(s,'Pull-up','weighted',{today,before:today})[0]?.reason===null,'progression observes spelling '+name);
  check(r.trackingPRRecords202(s,today,'Pull-up','weighted').some(x=>x.value===10),'PR matches '+name);
  s.workouts[0].status124='partial';
  check(r.trackingObservations201(s,'Pull-up','weighted',{today,before:today})[0]?.reason==='partial','partial still blocks '+name);
  s.workouts[0].status124='complete';
  check(r.trackingWorkingHistory200(s,'Weighted Pull-up','weighted',{today,before:today}).length===0,'keep weighted separate '+name);
 }
 const mixed=sample('Pullups'),second=structuredClone(mixed.workouts[0]);
 second.id='second';second.exercises[0].name='Pull-up';mixed.workouts.push(second);
 const combined=r.trackingResultsModel213(mixed,{today,from:today,selection:JSON.stringify(['ex:pullups','weighted']),metric:'sets'});
 check(combined.exercises.length===1&&combined.chart[0].value===2,'one results entry across spelling changes');
 const old=sample('Bench Press');old.workouts[0].exercises[0].sets=3;
 check(!r.volume243(old,today).counts.Chest,'no inferred multi-set volume');
 for(const [n,k] of [['Cable Wrist Curl','Forearms'],['Reverse Cable Wrist Curl','Forearms'],['Barbell Forearm Twist','Forearms'],['Hanging Knee Tuck','Core'],['Tibialis Raise','Shins']])check(r.volume243(sample(n),today).counts[k]===1,'weekly muscle '+n);
 const c=r.trackingCharacter205(sample('Pull-ups',true),today);
 check(c.m.pull===30&&c.attributes[0].todayXP===15,'extra pull mastery and XP');
 for(const n of ['Bench Press','Barbell Flat Bench Press'])check(r.trackingCharacter205(sample(n),today).m.bench===140,'bench mastery '+n);
 for(const kind of ['normal','drop','warmup','failure','partial']){
  const s=sample('Bench Press'),w=s.workouts[0];if(kind==='partial')w.status124='partial';
  else if(kind!=='normal')w.exercises[0].setDetails=[{kind,reps:10,weight:140}];
  const chart=workingOnly254=>r.trackingChart203(s,{today,from:today,metric:'externalVolumeLbReps',scope:workingOnly254?'working':'all',name:'Bench Press',mode:'weighted'})[0]?.value;
  for(const name of [null,'Bench Press']){
   const selection=name?JSON.stringify(['ex:bench press','weighted']):null;
   const results=r.trackingResultsModel213(s,{today,from:today,selection,metric:'externalVolumeLbReps',scope:'working'});
   check((results.chart[0].value??0)===(kind==='normal'?1400:0),'account results working '+kind+' '+name)
  }
  check(chart(false)===1400&&(chart(true)??0)===(kind==='normal'?1400:0)&&(r.volume243(s,today).counts.Chest??0)===(kind==='normal'?1:0),'volume scope '+kind)
 }
}

{
 const catalog=r.trackingCatalog195(r.get(),r.exerciseLibrary());
 check(catalog.length>=575,'movement catalog baseline');
 for(const {name} of catalog)check(r.guide253(name)===name,'direct movement match '+name);
 for(const n of r.demos252.filter(n=>/crunch/i.test(n)))check(!/alternate steps/.test(r.pose253(n,0).cue),'crunch never selects running '+n);
 check(r.pose253('Cable Crunch',0).prop==='high'&&r.pose253('Cable Crunch',1).S[1]>r.pose253('Cable Crunch',0).S[1],'cable crunch kneels and flexes');
 check(r.pose253('Leg Press Calf Raise',1).prop==='calf','calf press uses ankle movement');
 for(const n of ['Wrist Flexion Stretch (timed)','Wrist Extension Stretch (timed)']){
  const q=r.pose253(n,0);check(q.hold&&q.prop==='stretch'&&!q.load,'static wrist stretch '+n)
 }
 check(r.pose253('Cable Wrist Curl',0).prop==='wrist','wrist curl remains dynamic');
 check(r.pose253('Ammo Can Lift',0).front&&r.pose253('Ammo Can Lift',1).W[1]<r.pose253('Ammo Can Lift',0).W[1],'two-hand ammo can lift');
 for(const [x,y] of [['Bayesian Cable Curl','Curl'],['High Cable Curl','Curl'],['Cable Hip Abduction','Standing Hip Extension'],['Goblet Squat','Back Squat'],['Reverse Crunch','Bent-knee Leg Raise'],['Wide-grip Pull-up','Pull-up']]){
  const path=n=>JSON.stringify([0,.5,1].map(t=>{const {S,H,F,D,W,elbow,knee}=r.pose253(n,t);return [S,H,F,D,W,elbow,knee]}));
  check(path(x)!==path(y),'distinct guide paths '+x)
 }
 check(!r.guide253('User custom movement'),'no false custom guide');
 for(const name of r.demos252){
  const frames=new Set();
  for(let i=0;i<=8;i++){
   const t=i/8,points=[];
   const point=(x,y)=>{if(!Number.isFinite(x+y)||x< -8||x>308||y< -11||y>237)throw Error(name+' outside frame '+[x,y]);if(y!==230)points.push(x,y)};
   const g={setTransform(){},beginPath(){},stroke(){},fillRect(){},moveTo:point,lineTo:point,arc(x,y,r){point(x,y);points.push(r)}};
   r.draw253(g,name,t);
   frames.add(points.join(','));
  }
  check(frames.size>=4,'animated movement geometry or breathing cue '+name);
 }
}

{
 const today=r.day(),p={initial:140,target:140,height:64,age:22,sex:'male',activity:1.55,start:today,duration:112};
 const plan={id:'fuel',start:today,duration:7,cycle:['a','a','','a','','a',''],templates:[{id:'a'}]};
 const sample=r.get();sample.plan=plan;sample.nutrition=p;sample.days={};sample.goalHistory=[];sample.v9??={};sample.v10??={};sample.v10.cycles=[];sample.v9.cycling={enabled:false};sample.v6??={};
 const original=JSON.stringify(sample);
 for(const [focus,delta] of Object.entries({auto:0,lose:-4,cut:-4,fat:-4,maintain:0,recomp:0,lean:4,gain:4,military:0})){
  const q={date:today,focus,days:'112',target:String(140+delta),water:'100',sleep:'8',split:true,eligible:true};
  const x=r.fuelChange235(sample,q,today),c=x.v10.cycles.at(-1);
  check(x.nutrition.focus235===focus&&x.goals.protein>0&&c.train.calories>c.rest.calories&&c.train.carbs>c.rest.carbs&&c.train.protein===c.rest.protein,'goal plan split '+focus);
  check(Math.abs((4*c.train.calories+3*c.rest.calories)/7-x.goals.calories)<=2&&JSON.stringify(sample)===original,'goal review preserves average and original '+focus);
  check(r.trackingRoutineGoal206(x,today).calories===c.train.calories&&r.trackingRoutineGoal206(x,r.shiftDate(today,2)).calories===c.rest.calories,'effective nutrition by scheduled date '+focus);
 }
 for(const [focus235,target,split235] of [['cut',145,false],['lean',130,false],['maintain',140,true],['fat',75,false]]){
  let blocked=false;try{r.fuelPlan235({...p,focus235,target,split235},null,today)}catch{blocked=true}
  check(blocked,'invalid goal or schedule blocked '+focus235);
 }
}
{
 const d=r.day(),past=r.shiftDate(d,-14),s=r.get(),plan={id:'original',start:past,duration:42,cycle:['t',''],templates:[{id:'t',name:'Training'}]};
 Object.assign(s,{goalHistory:[],plan,days:{},nutrition:{initial:140,target:140,height:64,age:22,sex:'male',activity:1.55,start:past,duration:100}});
 s.v9??={};s.v10??={};s.v10.cycles=[];s.v9.cycling={enabled:false};s.v6??={};s.v6.completeDays={};
 const q={date:past,focus:'military',split:true,eligible:true,target:'140',days:'112',water:'100',sleep:'8'};
 const n=r.fuelChange235(s,q,past),c=n.v10.cycles.at(-1);
 n.v9.archives={original:plan};n.plan={...plan,id:'second',cycle:['','t']};
 check(r.trackingRoutineGoal206(n,d).calories===c.rest.calories,'archived workout cannot turn active rest into training');
 r.replan236(n,d);check(n.v10.cycles.at(-1).planId==='second','generated cycling follows replacement plan');
 const old=JSON.stringify(n.v10.cycles[0]);
 for(let i=0;i<14;i++){
  const date=r.shiftDate(d,-i),target=r.trackingRoutineGoal206(n,date);
  n.days[date]={weight:140,foods:[{calories:target.calories}],targetSnapshot:{...target},targetEstimated:false};
  n.v6.completeDays[date]=true;
 }
 check(r.trend236(n,d).text.includes('close to'),'two weeks on alternating targets qualifies');
 const saved=JSON.stringify(n.days[r.shiftDate(d,-1)]);
 for(const sign of [-1,1]){
  const z=structuredClone(n);
  for(let i=0;i<7;i++)z.days[r.shiftDate(d,-i)].weight=140+sign;
  check(r.trend236(z,d).delta===-100*sign,'two-week matched adjustment '+sign);
  check(r.fuelForm235(z,{date:d}).includes('id="adjust236"'),'adaptive calorie review available before confirmation');
  const a=r.adjust236(z,d);
  check(a.goals.calories===n.goals.calories-sign*100&&a.days[d].targetSnapshot.calories===a.v10.cycles.at(-1).rest.calories,'adjustment updates base and scheduled day '+sign);
  check(a.v6.lastAdjustment===d&&!r.trend236(a,d).delta,'no duplicate adjustment '+sign);
 }
 const req={date:d,waterUnit:n.units.water,targets:Object.fromEntries(Object.entries({...n.goals,calories:2200,protein:110,carbs:305,fat:60}).map(([k,v])=>[k,String(v)]))};
 const m=r.trackingGoalChange224(n,'goals',req,d);
 check(m.days[d].targetSnapshot.calories===2200&&!m.v10.cycles.at(-1).enabled&&r.manualMode236(m,d),'manual override beats cycling');
 check(JSON.stringify(m.days[r.shiftDate(d,-1)])===saved&&JSON.stringify(m.v10.cycles[0])===old,'manual override preserves snapshots and prior rules');
 const a=r.fuelChange235(n,{...q,date:d,average236:true},d);
 check(a.nutrition.initial===140&&a.nutrition.split235,'weekly average selected without disconnecting split');
 const future247=structuredClone(n);future247.plan.start=r.shiftDate(d,3);future247.v10.cycles=[{...c,date:future247.plan.start}];
 const before247=r.fuelStatus236(future247,d);
 check(before247.includes('Program starts '+future247.plan.start)&&before247.includes('Schedule matching starts')&&!before247.includes('Matching is off'),'upcoming program distinguishes future matching from disabled rules');
 check(r.fuelStatus236(n,r.shiftDate(d,110)).includes('timeline ended'),'expired timeline reminder');
 const kcal=['Deload','Easy run','1RM','Training','Heavy','Conditioning'].map(name=>r.target236(c,{name}).calories);
 check(kcal.every((v,i)=>v>(i?kcal[i-1]:c.rest.calories)),'workout demand tiers');
 const cycle={...c,matched236:false};
 check(r.target236(cycle,{name:'Easy run'}).calories===cycle.train.calories,'manual day targets retain exact values');
}
{
 const today=r.day(),p={initial:140,target:140,height:64,age:22,sex:'male',activity:1.55,duration:112,start:today};
 let s=r.get();s.v9??={};s.v6??={};s.v10??={};s.v10.cycles=[];s.v9.cycling={enabled:false};s.goalHistory=[];s.days={};s.nutrition=p;
 s.plan={start:today,id:'first',duration:14,cycle:['a',''],templates:[{id:'a',name:'Strength'}]};
 s=r.fuelChange235(s,{date:today,focus:'military',split:true,eligible:true,target:'140',days:'112',water:'100',sleep:'8'},today);
 const start=r.trackingRoutineGoal206(s,today),tomorrow=r.shiftDate(today,1),rest=r.trackingRoutineGoal206(s,tomorrow);
 const m=r.dayChange237(s,today,1);
 check(r.trackingRoutineGoal206(m,today).calories===rest.calories&&r.trackingRoutineGoal206(m,tomorrow).calories===rest.calories,'missed workout today only');
 const extra=r.dayChange237(m,today,7);
 check(r.trackingRoutineGoal206(extra,today).calories>start.calories&&r.trackingRoutineGoal206(extra,tomorrow).calories===rest.calories,'extra training day override expires');
 check(r.trackingRoutineGoal206(r.dayChange237(extra,today,0),today).calories===start.calories,'reset override');
 const basic=r.trackingGoalChange224(s,'basic-cycle',{date:today,planId:'first',enabled:true,training:'100',rest:'-100'},today);
 check(!basic.v10.cycles.at(-1).enabled&&r.trackingRoutineGoal206(basic,today).calories===s.goals.calories+100,'basic replaces schedule matching');
 const original=structuredClone(s.plan);s.plan.cycle=['a'];r.replan236(s,today);
 check(s.v10.cycles.at(-1).paused237,'single type pauses');
 s.plan=original;r.replan236(s,today);
 check(s.v10.cycles.at(-1).enabled&&r.trackingRoutineGoal206(s,today).calories===start.calories,'mixed schedule resumes');
 const edited=r.trackingProfileChange223(s,{name:'Test',weightUnit:s.units.weight,heightUnit:s.units.height,profile:{...Object.fromEntries(Object.entries(p).map(([k,v])=>[k,String(v)])),target:'135'}},today);
 check(edited.nutrition.focus235==='lose'&&edited.nutrition.review237&&r.trend236(edited,today).text.includes('edited profile'),'maintenance to loss requires review');
 for(const vals of [{calories:2200},{protein:125},{carbs:311},{fat:65}]){
  const g={...s.goals,...vals};r.balance237(g,s.goals);check(Math.abs(g.calories-g.protein*4-g.carbs*4-g.fat*9)<=2,'reconciled '+Object.keys(vals)[0]);
 }
 let reject=false;try{r.balance237({...s.goals,calories:2200,protein:150},s.goals)}catch{reject=true}
 check(reject,'conflicting calories and grams rejected');
 check(r.demand236({name:'Workout',exercises:[{name:'Easy Run'}]})[0]==='Easy aerobic','exercise evidence');
}

{const base=r.exerciseLibrary(),catalog=r.trackingCatalog195(r.get(),base);check(catalog.length>=base.length&&catalog.filter(x=>x.source==='timed-library').length===6,'new catalog integrates real offline exercise library without altering it');check(base.every(x=>!x[0].endsWith('(timed-reps)')),'live library remains unchanged until release integration');}
{
 const ck=(v,l)=>check(v,'stage 6 planner '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const s=r.get(),initial=JSON.stringify(s),lib=r.exerciseLibrary(),today='2026-12-15',name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),timed={name,sets:3,weight:30,reps:null,seconds:15,setDetails:[{weight:10,reps:null,seconds:10,kind:'warmup'},{weight:30,reps:null,seconds:15},{weight:20,reps:10,seconds:10,kind:'drop'}]};
 const exercises=[{name:'Bench Press',sets:3,weight:100,reps:8},{name:'Pull-up (assisted)',sets:2,weight:20,reps:6},{name:'Plank (timed)',sets:1,weight:0,reps:180},timed];
 const p={id:'mixed196',name:'180-day mixed program',start:today,duration:180,programMode:true,carryMode:'prescribed',phaseStyle:'classic',templates:[{id:'work',name:'Strength',exercises:structuredClone(exercises)},{id:'light',name:'Recovery technique',deload124:true,exercises:[{name,sets:1,weight:0,reps:5,seconds:15}]}],cycle:Array.from({length:180},(_,i)=>i%7===0?'light':i%3===0?'':'work'),dayNotes:Array.from({length:180},(_,i)=>'Day '+(i+1)+' notes'),trackingModes139:{[key]:'timed-reps'}};
 const snap=JSON.stringify(p);
 ck(r.trackingPlanOK196(s,p,lib),'mixed 180-day program valid');
 ck(r.trackingPlanOK196(s,JSON.parse(snap),lib),'mixed 180-day JSON draft roundtrip');
 eq(JSON.parse(JSON.stringify(p)),p,'all draft data preserved');
 for(const i of [0,1,2,3,7,178,179]){
   let d=r.trackingPlanPreview196(s,p,i,'lb',lib);
   ck(d.index===i&&d.note===p.dayNotes[i]&&d.recovery===(p.cycle[i]!=='work'),'day-specific notes and recovery '+i);
   if(p.cycle[i]==='work'){let rows=d.exercises;ck(rows[0].rows[0].label==='100 lb · 8 reps'&&rows[1].rows[0].label==='20 lb assistance · 6 reps'&&rows[2].rows[0].label==='180 sec'&&rows[3].rows[1].label==='30 lb · Reps: no target · 15 sec','four distinct tracking labels '+i)}
 }
 let metric=r.trackingPlanPreview196(s,p,1,'kg',lib).exercises[3].rows[1];ck(metric.load===13.608&&metric.weight===30&&metric.seconds===15,'metric preview preserves canonical load');
 let edit=r.trackingEditTarget196('timed-reps',timed,{reps:'12',seconds:'20',weight:'35'});
 ck(edit.reps===12&&edit.seconds===20&&edit.weight===35&&edit.setDetails[1].reps===12&&edit.setDetails[1].seconds===20,'independent editable targets');
 eq(edit.setDetails[0],timed.setDetails[0],'warmup unchanged');eq(edit.setDetails[2],timed.setDetails[2],'drop unchanged');
 const optional=r.trackingEditTarget196('timed-reps',edit,{reps:''});
 ck(optional.reps===null&&optional.seconds===20&&optional.setDetails[1].reps===null,'blank target is not zero');
 const grown=r.trackingEditTarget196('timed-reps',timed,{sets:'5',seconds:'25'});
 ck(grown.sets===5&&grown.setDetails.length===5&&grown.setDetails[3].seconds===25&&grown.setDetails[3].reps===null&&grown.setDetails[4].kind==='drop','additional working sets before drop');
 const shrunk=r.trackingEditTarget196('timed-reps',timed,{sets:1});
 ck(shrunk.setDetails.length===1&&shrunk.seconds===15&&shrunk.weight===30,'reduce count retains working target');
 const special={name,sets:2,weight:20,reps:null,seconds:10,setDetails:[{weight:10,reps:4,seconds:5,kind:'warmup'},{weight:20,reps:null,seconds:10,kind:'drop'}]};
 const specialEdit=r.trackingEditTarget196('timed-reps',special,{sets:1,seconds:25,reps:8});
 ck(specialEdit.seconds===25&&specialEdit.reps===8,'explicit edits survive removing only nonworking rows');
 const metricEdit=r.trackingEditTarget196('timed-reps',timed,{weight:'13.608'},'kg');ck(metricEdit.weight===30,'rounded kg unchanged canonical value');
 const hold=r.trackingEditTarget196('timed',exercises[2],{seconds:'120'});ck(hold.reps===120&&!Object.hasOwn(hold,'seconds'),'legacy hold duration field stays compatible');
 for(const changes of [{reps:0},{seconds:0},{seconds:1.5},{seconds:14401},{weight:-1},{weight:'Infinity'},{sets:0},{sets:61},{sets:''},{name:'Other'},{done:true}])bad(()=>r.trackingEditTarget196('timed-reps',timed,changes),'reject edit '+JSON.stringify(changes));
 bad(()=>r.trackingEditTarget196('timed',exercises[2],{reps:1}),'reject reps input for static hold');bad(()=>r.trackingEditTarget196('weighted',exercises[0],{seconds:15}),'reject duration on normal sets');
 const next=r.trackingFutureDay196(s,p,'2026-12-16',{exerciseIndex:3,changes:{seconds:30,reps:20},note:'Updated day only',newTemplateId:'work-16'},today,lib);
 ck(next.templates.length===3&&next.schedule[1]==='work-16'&&next.dayNotes[1]==='Updated day only'&&next.cycle[1]==='work','split repeated template for future day only');
 ck(next.templates.find(x=>x.id==='work-16').exercises[3].seconds===30&&next.templates.find(x=>x.id==='work').exercises[3].seconds===15,'future target independent of shared template');
 for(let i=0;i<180;i++)if(i!==1)ck((next.schedule[i]===p.cycle[i])&&next.dayNotes[i]===p.dayNotes[i],'unrelated day preserved '+i);
 const recovery=r.trackingFutureDay196(s,p,'2026-12-18',{note:'Rest and recover'},today,lib);ck(recovery.dayNotes[3]==='Rest and recover'&&recovery.cycle[3]==='','recovery note without fabricated exercise');
 bad(()=>r.trackingFutureDay196(s,p,today,{note:'wrong'},today,lib),'today locked to protect current workout');
 bad(()=>r.trackingFutureDay196(s,p,'2026-12-18',{exerciseIndex:0,changes:{reps:10},newTemplateId:'bad'},today,lib),'no target on recovery day');
 bad(()=>r.trackingFutureDay196(s,p,'2026-12-16',{exerciseIndex:3,changes:{seconds:30},newTemplateId:'work'},today,lib),'duplicate template id rejected');
 const captured={...s,workouts:[...(s.workouts??[]),{id:'logged',planId:p.id,slot:'2026-12-16',date:'2026-12-16',exercises:[{name:'Plank (timed)',sets:1,weight:0,reps:180}]}]},record=JSON.stringify(captured.workouts);
 bad(()=>r.trackingFutureDay196(captured,p,'2026-12-16',{note:'blocked'},today,lib),'saved future record blocks edit');eq(JSON.stringify(captured.workouts),record,'saved history byte-equivalent');
 const draft={...s,sessionDrafts:{[p.id+'|2026-12-16']:{names:['Bench Press'],rows:[[{weight:100,reps:8,done:true}]]}}},draftRaw=JSON.stringify(draft);
 bad(()=>r.trackingFutureDay196(draft,p,'2026-12-16',{note:'blocked'},today,lib),'unfinished workout blocks edit');eq(JSON.stringify(draft),draftRaw,'draft unchanged');
 const copy=r.trackingClonePlan196(s,p,'new196','2027-01-01',lib);ck(copy.id==='new196'&&copy.start==='2027-01-01'&&r.trackingPlanOK196(s,copy,lib),'clone full program');eq(copy.templates,p.templates,'cloned targets identical');eq(copy.dayNotes,p.dayNotes,'cloned notes align');copy.templates[0].exercises[3].setDetails[1].seconds=60;ck(p.templates[0].exercises[3].setDetails[1].seconds===15,'clone not aliased');
 bad(()=>r.trackingClonePlan196(s,p,p.id,'2027-01-01',lib),'clone identity collision');
 bad(()=>r.trackingClonePlan196({...s,v9:{...s.v9,archives:{archive196:p}}},p,'archive196','2027-01-01',lib),'clone archive collision');
 for(const [label,mut] of [
 ['duration zero',x=>x.duration=0],['duration over 180',x=>x.duration=181],['missing day notes',x=>x.dayNotes.pop()],['sparse notes',x=>delete x.dayNotes[1]],['unknown cycle template',x=>x.cycle[1]='missing'],['duplicate template id',x=>x.templates[1].id='work'],['sparse cycle',x=>delete x.cycle[1]],['missing timed mode',x=>delete x.trackingModes139],['unknown mode key',x=>x.trackingModes139['unknown']='timed-reps'],['invalid mode',x=>x.trackingModes139[key]='weighted'],['no duration',x=>delete x.templates[0].exercises[3].seconds],['optional target zero',x=>x.templates[0].exercises[3].reps=0],['mismatched summary',x=>x.templates[0].exercises[3].seconds=20],['duplicate identity',x=>x.templates[0].exercises.push({name:'Barbell Bench Press',sets:1,weight:100,reps:8})],['actual completion in plan',x=>x.templates[0].exercises[3].setDetails[1].done=true],['invalid schedule ref',x=>x.schedule=Array(180).fill('missing')],['invalid start',x=>x.start='2026-02-30'],['unsafe nested key',x=>Object.defineProperty(x.templates[0].exercises[0],'constructor',{value:'bad',enumerable:true})]
 ]){const x=structuredClone(p);mut(x);ck(!r.trackingPlanOK196(s,x,lib),'reject '+label)}
 const legacyCollision={...s,workouts:[...(s.workouts??[]),{exercises:[{name,sets:1,weight:30,reps:10}]}]};
 ck(!r.trackingPlanOK196(legacyCollision,p,lib),'pre-upgrade occupied suffix cannot be reclassified');
 const registeredState={...s,v9:{...s.v9,trackingModes:{...s.v9?.trackingModes,[key]:'timed-reps'}}};
 const registeredPlan=structuredClone(p);delete registeredPlan.trackingModes139;ck(r.trackingPlanOK196(registeredState,registeredPlan,lib),'registered timed-rep mode works without portable registry');
 const one={...structuredClone(p),duration:1,cycle:['work'],dayNotes:['only day'],start:'2026-12-17'};
 const oneEdit=r.trackingFutureDay196(s,one,'2026-12-17',{exerciseIndex:3,changes:{seconds:40}},today,lib);
 ck(oneEdit.templates.length===one.templates.length&&oneEdit.templates[0].exercises[3].seconds===40,'unique day edit does not allocate unnecessary template');
 const max=structuredClone(p);max.templates=Array.from({length:180},(_,i)=>({id:'t'+i,name:'Day '+i,exercises:structuredClone(exercises)}));max.cycle=max.templates.map(t=>t.id);
 ck(r.trackingPlanOK196(s,max,lib),'180 distinct templates supported');
 const maxEdited=r.trackingFutureDay196(s,max,'2026-12-16',{exerciseIndex:3,changes:{seconds:40}},today,lib);ck(maxEdited.templates.length===180&&maxEdited.templates[1].exercises[3].seconds===40&&maxEdited.templates[0].exercises[3].seconds===15,'edit unique template at capacity');
 const split=structuredClone(p);split.programMode=false;split.templates=Array.from({length:14},(_,i)=>({id:'spl'+i,name:'Split '+i,exercises:structuredClone(exercises)}));split.cycle=split.templates.map(t=>t.id);delete split.dayNotes;
 const promoted=r.trackingFutureDay196(s,split,'2026-12-16',{exerciseIndex:3,changes:{seconds:40},newTemplateId:'day-split'},today,lib);ck(promoted.programMode&&promoted.templates.length===15&&promoted.schedule.length===180&&promoted.schedule[1]==='day-split','shared split at 14-template cap promotes to explicit day schedule');
 const legacyExample=r.aiRoutineExample191().plan;
 ck(r.trackingPlanOK196(s,legacyExample,lib),'existing real portable example still accepted by staged planner');
 const oldSuffixPlan=structuredClone(p);delete oldSuffixPlan.trackingModes139;
 for(const t of oldSuffixPlan.templates)for(const e of t.exercises)if(e.name===name){delete e.seconds;e.reps=10;if(e.setDetails)for(const row of e.setDetails){delete row.seconds;row.reps=10}}
 ck(r.trackingPlanOK196(legacyCollision,oldSuffixPlan,lib),'existing occupied weighted suffix keeps legacy interpretation');
 const withRPE=structuredClone(timed);withRPE.setDetails[1].rpe=8;withRPE.setDetails[0].rpe=6;
 const rpeEdit=r.trackingEditTarget196('timed-reps',withRPE,{seconds:20});
 ck(rpeEdit.setDetails[1].rpe===undefined&&rpeEdit.setDetails[0].rpe===6,'changed target clears only affected RPE');
 const archiveState={...registeredState,v9:{...registeredState.v9,archives:{[p.id]:structuredClone(p)}},v10:{folders:{['routine:'+p.id]:'Military'}}},archiveRaw=JSON.stringify(archiveState);
 const archivedCopy=r.trackingClonePlan196(archiveState,archiveState.v9.archives[p.id],'new-archive-copy','2027-01-05',lib);
 ck(archivedCopy.id==='new-archive-copy'&&archivedCopy.templates[0].exercises[3].seconds===15,'clone from archive keeps timed target');eq(JSON.stringify(archiveState),archiveRaw,'clone leaves archive and folder metadata unchanged');
 const futureRecorded={...registeredState,plan:structuredClone(p),workouts:[{planId:p.id,slot:today,date:today,exercises:[{name,weight:30,reps:12,seconds:15,sets:1}]}]},historyRaw=JSON.stringify(futureRecorded);
 const futureEdit=r.trackingFutureDay196(futureRecorded,futureRecorded.plan,'2026-12-16',{exerciseIndex:3,changes:{seconds:45},newTemplateId:'one-future'},today,lib);
 ck(futureEdit.templates.find(t=>t.id==='one-future').exercises[3].seconds===45,'future proposal against registered active plan');eq(JSON.stringify(futureRecorded),historyRaw,'future edit does not modify active plan or prior completed record');
 const overflow=structuredClone(p);overflow.start='9999-12-31';ck(!r.trackingPlanOK196(s,overflow,lib),'calendar overflow rejected');
 eq(JSON.stringify(p),snap,'all proposals leave source plan unchanged');eq(JSON.stringify(s),initial,'all proposals leave state unchanged');
}
{
 const ck=(v,l)=>check(v,'stage 7 session '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',base=r.get(),lib=r.exerciseLibrary(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),p={id:'session197',name:'Mixed session',start:today,duration:3,cycle:['work','work',''],templates:[{id:'work',name:'Strength practice',exercises:[{name:'Bench Press',weight:100,reps:8,sets:1},{name:'Pull-up (assisted)',weight:20,reps:6,sets:1},{name:'Plank (timed)',weight:0,reps:30,sets:1},{name,weight:30,reps:null,seconds:15,sets:2,group:'A'}]}]};
 const s={...base,plan:p,workouts:[],sessionDrafts:{},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'}}},rawS=JSON.stringify(s),parts={Strength:20,Cardio:0,Focus:0};
 const start=()=>r.trackingSessionStart197(s,today,today,'token197',lib),edit=(m,i,j,k,v,u='lb')=>r.trackingSessionInput197(m,i,j,k,v,today,u),fill=(m,j,w,reps,sec)=>edit(edit(edit(m,3,j,'weight',w),3,j,'reps',reps),3,j,'seconds',sec),finish=(m,i,j)=>edit(m,i,j,'done',true),project=(m,minutes=20,split=parts,state=s)=>r.trackingSessionResult197(state,m,minutes,split,today,lib);
 const m=start(),original=JSON.stringify(m);
 ck(r.trackingSessionShape197(m)&&m.editable&&m.exercises.length===4,'mixed mode session opens');
 eq(m.exercises[3].rows[0],{weight:null,reps:null,seconds:null,done:false},'timed-rep actual starts blank');
 eq(m.exercises[3].targets[0],{weight:30,reps:null,seconds:15},'target remains separate');
 ck(m.exercises[0].rows[0].weight===100&&m.exercises[2].rows[0].reps===30,'legacy prefills preserved');
 for(const row of [{},{weight:30},{reps:12},{seconds:15},{weight:30,reps:12},{weight:30,seconds:15},{reps:12,seconds:15}]){
   let n=m;for(const [k,v] of Object.entries(row))n=edit(n,3,0,k,v);
   bad(()=>finish(n,3,0),'reject incomplete actual '+JSON.stringify(row));bad(()=>project(n),'cannot save without checked set '+JSON.stringify(row));
 }
 let n=fill(m,0,30,12,15);n=edit(n,3,0,'kind','failure');n=edit(n,3,0,'rpe','10');n=finish(n,3,0);
 ck(n.exercises[3].rows[0].done&&n.exercises[3].rows[0].kind==='failure'&&n.exercises[3].rows[0].rpe===10,'actual row complete with metadata');
 let result=project(n),e=result.exercises[0],row=e.setDetails[0];
 ck(result.exercises.length===1&&result.status124==='partial'&&result.minutes===20&&result.xp===20,'partial workout projection only checked set');
 ck(e.weight===30&&e.reps===12&&e.seconds===15&&row.weight===30&&row.reps===12&&row.seconds===15&&row.slot135===0&&row.kind==='failure'&&row.rpe===10,'30 lb 12 reps 15 seconds independently projected');
 ck(e.exerciseId==='ex:'+key&&e.group==='A'&&e.sets===1&&!Object.hasOwn(row,'done'),'identity group and actual slot retained, no draft marker');
 ck(result.prescription126.exercises[3].reps===null&&result.prescription126.exercises[3].seconds===15,'original prescribed targets retained');
 const withZero=finish(fill(n,1,30,0,15),3,1),zero=project(withZero).exercises[0];
 ck(zero.reps===0&&zero.seconds===15&&zero.sets===2&&zero.setDetails[1].reps===0,'zero actual reps distinct from blank');
 let all=withZero;for(let i=0;i<3;i++)all=finish(all,i,0);
 const complete=project(all);
 ck(complete.status124==='complete'&&complete.exercises.length===4&&complete.exercises[0].reps===8&&complete.exercises[1].weight===20&&complete.exercises[2].reps===30&&!Object.hasOwn(complete.exercises[2],'seconds'),'all four modes complete with legacy data unchanged');
 for(const sec of [1,15,120,14400])for(const reps of [0,1,12,500]){
   const x=finish(fill(m,0,30,reps,sec),3,0),w=project(x);
   ck(w.minutes===20&&w.xp===20&&w.exercises[0].seconds===sec&&w.exercises[0].reps===reps,'measurement independence and XP '+sec+'/'+reps);
 }
 const capped={...s,workouts:[{id:'earlier',date:today,type:'Strength',minutes:55,xp:55,activity:'Other',notes:''}]};
 ck(project(n,20,parts,capped).xp===5,'existing daily activity XP cap respected');
 const mixed=project(n,20,{Strength:10,Focus:5,Cardio:5});
 ck(mixed.minutes===20&&mixed.xp===20&&mixed.xpParts123.Strength===10&&mixed.xpParts123.Focus===5&&mixed.xpParts123.Cardio===5,'mixed actual minutes counted once');
 for(const v of [0,241,1.5,'20',NaN,Infinity])bad(()=>project(n,v),'reject invalid actual session minutes '+String(v));
 for(const v of [{Strength:21,Cardio:0,Focus:0},{Strength:0,Cardio:0,Focus:0},{Strength:20,Cardio:0,Focus:0,Extra:0},{Strength:20,Cardio:0},{Strength:'20',Cardio:0,Focus:0}])bad(()=>project(n,20,v),'reject invalid attribute split '+JSON.stringify(v));
 for(const [field,values] of Object.entries({weight:[-1,2001,'NaN',true],reps:[-1,501,1.2,'Infinity'],seconds:[0,-1,14401,1.1],rpe:[4,11,5.5,'x'],kind:['unknown',null],done:['true',1]}))for(const v of values)bad(()=>edit(m,3,0,field,v),'reject '+field+' '+String(v));
 for(const k of ['weight','reps','seconds']){
   const x=edit(n,3,0,k,'');ck(!x.exercises[3].rows[0].done&&x.exercises[3].rows[0][k]===null&&!Object.hasOwn(x.exercises[3].rows[0],'rpe'),'clearing '+k+' unchecks completed set');bad(()=>finish(x,3,0),'cannot recheck missing '+k);
 }
 const changed=edit(n,3,0,'seconds',20);ck(!changed.exercises[3].rows[0].done&&changed.exercises[3].rows[0].seconds===20,'changed completed measurement requires reconfirmation');
 const same=edit(n,3,0,'weight','13.608','kg');ck(same.exercises[3].rows[0].done&&same.exercises[3].rows[0].weight===30&&same.exercises[3].rows[0].rpe===10,'metric display round trip retains checked exact load');
 ck(edit(m,2,0,'seconds','45').exercises[2].rows[0].reps===45,'legacy hold seconds map to legacy field');bad(()=>edit(m,2,0,'reps',12),'hold cannot accept rep count');bad(()=>edit(m,0,0,'seconds',15),'weighted exercise cannot have seconds');
 const est=r.trackingSessionEstimate197(m);
 ck(est.totalSeconds===372&&est.remainingSeconds===372&&est.total===7&&est.remaining===7,'four-mode estimate separates duration, reps, rest and transitions');
 const est2=r.trackingSessionEstimate197(finish(fill(m,0,30,500,15),3,0));ck(est2.totalSeconds===372&&est2.remainingSeconds===267,'timed reps uses duration not rep count');
 const est3=r.trackingSessionEstimate197(finish(fill(m,0,30,12,120),3,0));ck(est3.totalSeconds===477&&est3.remainingSeconds===267,'actual interval updates estimate but not estimated remaining sets');
 const rest=r.trackingSessionEstimate197(m,{['ex:'+key]:30});ck(rest.totalSeconds===312,'per-exercise rest independent of interval');
 bad(()=>r.trackingSessionEstimate197(m,{['ex:'+key]:901}),'invalid rest preference rejected');
 const timer=r.trackingIntervalStart197(m,3,0,1000,today),timerRaw=JSON.stringify(timer);
 ck(r.trackingIntervalSuggestion197(m,timer,today)===null,'running timer is not an actual duration');
 const stop=r.trackingIntervalStop197(m,timer,16899,today);ck(r.trackingIntervalSuggestion197(m,stop,today)===15&&JSON.stringify(timer)===timerRaw,'elapsed seconds floor and timer source immutable');
 bad(()=>r.trackingIntervalApply197(m,stop,today),'timer requires explicit accept');
 const suggestion=r.trackingIntervalApply197(m,stop,today,true);
 ck(suggestion.exercises[3].rows[0].seconds===15&&suggestion.exercises[3].rows[0].reps===null&&suggestion.exercises[3].rows[0].weight===null&&!suggestion.exercises[3].rows[0].done,'accepted elapsed time only, no fake reps/load/completion');
 bad(()=>finish(suggestion,3,0),'elapsed time alone cannot complete set');
 bad(()=>r.trackingIntervalStop197(m,timer,999,today),'clock rollback rejected');
 bad(()=>r.trackingIntervalStop197(m,stop,20000,today),'stopped timer cannot stop again');
 for(const ms of [0,999,14401000]){const t=r.trackingIntervalStop197(m,timer,1000+ms,today);ck(r.trackingIntervalSuggestion197(m,t,today)===null,'out-of-range interval not clamped '+ms);bad(()=>r.trackingIntervalApply197(m,t,today,true),'reject invalid interval apply '+ms)}
 const legacyTimer=r.trackingIntervalStop197(m,r.trackingIntervalStart197(m,2,0,0,today),14401000,today);ck(r.trackingIntervalSuggestion197(m,legacyTimer,today)===null,'timed timer rejects over four hours');
 bad(()=>r.trackingIntervalStart197(m,0,0,0,today),'no interval timer for normal rep set');
 bad(()=>r.trackingIntervalStart197(n,3,0,0,today),'no timer for checked set');
 bad(()=>r.trackingIntervalApply197({...m,token:'new-token'},stop,today,true),'stale session token rejected');
 const future=r.trackingSessionStart197(s,'2026-12-16',today,'future197',lib);
 ck(!future.editable&&future.exercises[3].targets[0].seconds===15&&!future.exercises[3].rows[0].done,'future targets read-only');
 bad(()=>edit(future,3,0,'weight',30),'future input blocked');bad(()=>r.trackingIntervalStart197(future,3,0,0,today),'future timer blocked');bad(()=>project(future),'future result blocked');
 bad(()=>edit({...future,editable:true},3,0,'weight',30),'future date guard despite changed editable flag');
 bad(()=>r.trackingSessionStart197(s,'2026-12-17',today,'rest197',lib),'rest day cannot synthesize workout');
 const logged={...s,workouts:[{id:'logged197',planId:p.id,slot:today,date:today}]};
 bad(()=>r.trackingSessionStart197(logged,today,today,'same197',lib),'existing session requires edit/resume');bad(()=>project(n,20,parts,logged),'duplicate session save rejected');
 const drafted={...s,sessionDrafts:{[p.id+'|'+today]:{names:[name],rows:[[{done:false}]]}}};bad(()=>r.trackingSessionStart197(drafted,today,today,'draft197',lib),'existing draft requires resume');bad(()=>project(n,20,parts,drafted),'save blocked while another draft exists');
 const changedPlan=structuredClone(s);changedPlan.plan.templates[0].exercises[3].seconds=20;bad(()=>project(n,20,parts,changedPlan),'stale plan prescription rejected at projection');
 for(const [label,mut] of [['mode',x=>x.exercises[3].mode='weighted'],['identity',x=>x.exercises[3].id='ex:other'],['target',x=>x.exercises[3].targets[0].seconds=60],['order',x=>x.exercises.reverse()],['extra row',x=>x.exercises[3].rows.push({...x.exercises[3].rows[0]})],['fake completed',x=>x.exercises[3].rows[1].done=true]]){const x=structuredClone(n);mut(x);bad(()=>project(x),'tampered session rejected '+label)}
 const fieldView=r.trackingSessionFields197(m,3,0,today,'kg');
 ck(fieldView.fields.length===3&&fieldView.fields[0].target===13.608&&fieldView.fields[0].value===null&&fieldView.fields[0].inputMode==='decimal','three distinct input fields with canonical metric conversion');
 ck(fieldView.fields[1].min===0&&fieldView.fields[1].target===null&&fieldView.fields[1].value===null&&fieldView.fields[1].inputMode==='numeric','optional target and blank actual rep count distinct in rendering model');
 ck(fieldView.fields[2].target===15&&fieldView.fields[2].value===null&&fieldView.fields[2].max===14400&&!fieldView.canComplete&&fieldView.timerAvailable,'duration field and completion gate');
 const filledView=r.trackingSessionFields197(n,3,0,today,'lb');
 ck(filledView.fields.map(x=>x.value).join('/')==='30/12/15'&&filledView.done&&filledView.canComplete&&!filledView.timerAvailable,'checked set displays exact actuals');
 const zeroView=r.trackingSessionFields197(withZero,3,1,today);
 ck(zeroView.fields[1].value===0&&zeroView.canComplete,'zero actual reps rendered rather than blank');
 const holdView=r.trackingSessionFields197(m,2,0,today),assistView=r.trackingSessionFields197(m,1,0,today),weightView=r.trackingSessionFields197(m,0,0,today);
 ck(holdView.fields.length===1&&holdView.fields[0].key==='seconds'&&holdView.fields[0].max===14400&&holdView.fields[0].value===30,'legacy hold renderer only duration');
 ck(assistView.fields[0].label==='Assistance (lb)'&&assistView.fields.length===2&&!assistView.timerAvailable&&weightView.fields[0].label==='Weight (lb)'&&weightView.fields[1].min===1,'assisted and weighted renderer distinct');
 const futureView=r.trackingSessionFields197(future,3,0,today);
 ck(!futureView.editable&&!futureView.canComplete&&!futureView.timerAvailable&&futureView.fields.every(x=>x.readOnly)&&futureView.fields[2].target===15,'future inputs read-only and targets remain visible');
 bad(()=>r.trackingSessionFields197(m,3,0,today,'oz'),'reject unsupported weight display unit');
 const secondOnly=finish(fill(m,1,25,7,25),3,1),secondResult=project(secondOnly);
 ck(secondResult.exercises[0].setDetails[0].slot135===1&&secondResult.exercises[0].sets===1&&secondResult.exercises[0].seconds===25,'partial session retains original checked slot rather than renumbering');
 const capTimer=r.trackingIntervalStop197(m,timer,1000+14400000,today);
 ck(r.trackingIntervalSuggestion197(m,capTimer,today)===14400,'maximum interval exact boundary accepted');
 const legacyGood=r.trackingIntervalStop197(m,r.trackingIntervalStart197(m,2,0,0,today),500000,today);
 ck(r.trackingIntervalApply197(m,legacyGood,today,true).exercises[2].rows[0].reps===500,'legacy timed timer accepts bound without new duration field');
 const xpCheck=r.withDay190(today,()=>r.workoutXPPreview190(s,today,parts));ck(xpCheck.awards.Strength===result.xp&&xpCheck.netXP===20,'staged session awards reconcile to existing progression preview');
 eq(JSON.stringify(s),rawS,'session operations never mutate active state');eq(JSON.stringify(m),original,'session operations never mutate original draft');
}
{
 const ck=(v,l)=>check(v,'stage 8 layout '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',base=r.get(),lib=r.exerciseLibrary(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),alt='Push-ups (timed-reps)',altKey=alt.toLowerCase();
 const p={id:'layout198',name:'Layout practice',start:today,duration:2,cycle:['work'],templates:[{id:'work',name:'Strength',exercises:[{name:'Bench Press',weight:100,reps:8,sets:1},{name,weight:30,reps:null,seconds:15,sets:3,group:'A',setDetails:[{weight:10,reps:5,seconds:10,kind:'warmup'},{weight:30,reps:null,seconds:15,rpe:8},{weight:20,reps:10,seconds:10,kind:'drop'}]}]}]};
 const s={...base,plan:p,workouts:[],sessionDrafts:{},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps',[altKey]:'timed-reps'}}},source=JSON.stringify(s);
 const start=()=>r.trackingSessionStart197(s,today,today,'layout-token',lib),op=(m,x)=>r.trackingLayoutApply198(s,m,x,today,lib),input=(m,i,j,k,v,u='lb')=>r.trackingSessionInput197(m,i,j,k,v,today,u),fill=(m,i,j,w,reps,sec)=>input(input(input(m,i,j,'weight',w),i,j,'reps',reps),i,j,'seconds',sec),done=(m,i,j)=>input(m,i,j,'done',true),rec=m=>r.trackingSessionResult197(s,m,20,{Strength:20,Cardio:0,Focus:0},today,lib);
 const m=start(),raw=JSON.stringify(m),checked=done(input(fill(m,1,1,30,12,15),1,1,'rpe',9),1,1);
 const cp=op(checked,{action:'copy',i:1,j:1});
 ck(cp.exercises[1].rows.length===4&&cp.exercises[1].targets[2].seconds===15&&cp.exercises[1].targets[2].reps===null,'copy planned seconds and optional reps');
 ck(cp.exercises[1].rows[1].done&&cp.exercises[1].rows[1].reps===12&&!cp.exercises[1].rows[2].done&&cp.exercises[1].rows[2].reps===null&&cp.exercises[1].rows[2].seconds===null,'copy does not fabricate actuals or completion');
 ck(cp.exercises[1].targets[2].rpe===undefined&&cp.exercises[1].rows[2].rpe===undefined&&cp.exercises[1].rows[1].rpe===9,'copy resets copied RPE only');
 const added=op(checked,{action:'add',i:1,j:2});
 ck(added.exercises[1].targets[3].seconds===10&&added.exercises[1].targets[3].reps===10&&!added.exercises[1].targets[3].kind&&!added.exercises[1].rows[3].done,'add normal set from explicit target without copying completion');
 const reordered=op(cp,{action:'move',i:1,j:1,to:3});
 ck(reordered.exercises[1].rows[3].done&&reordered.exercises[1].rows[3].reps===12&&reordered.exercises[1].targets[3].seconds===15&&reordered.exercises[1].rows[3].rpe===9,'reorder preserves actuals, planned values and completion together');
 ck(rec(reordered).exercises[0].setDetails[0].slot135===3&&rec(reordered).exercises[0].seconds===15,'reordered checked set projects exact row and independent duration');
 const timer=r.trackingIntervalStart197(cp,1,0,1000,today),stop=r.trackingIntervalStop197(cp,timer,16000,today);
 bad(()=>r.trackingIntervalApply197(reordered,stop,today,true),'stale timer on reordered layout rejected');
 const sibling=op(cp,{action:'group',i:1,group:'B'});bad(()=>r.trackingIntervalApply197(sibling,stop,today,true),'stale timer on changed group layout rejected');
 const branchA=op(m,{action:'copy',i:1,j:0}),branchB=op(m,{action:'copy',i:1,j:1}),branchTimer=r.trackingIntervalStart197(branchA,1,0,0,today);
 bad(()=>r.trackingIntervalStop197(branchB,branchTimer,15000,today),'different operation histories at same revision cannot reuse timer');
 const copiedTo=op(checked,{action:'copyTo',i:1,j:1,to:2,confirmed:true});
 ck(copiedTo.exercises[1].targets[2].seconds===15&&copiedTo.exercises[1].targets[2].reps===null&&copiedTo.exercises[1].targets[2].kind==='drop'&&!copiedTo.exercises[1].rows[2].done,'copy target to unchecked row preserves destination kind');
 bad(()=>op(checked,{action:'copyTo',i:1,j:0,to:1,confirmed:true}),'cannot overwrite checked destination');
 bad(()=>op(checked,{action:'copyTo',i:1,j:1,to:2}),'copy replacement requires confirmation');
 const target=op(checked,{action:'target',i:1,j:0,changes:{seconds:20,reps:8,weight:15},confirmed:true});
 ck(target.exercises[1].targets[0].seconds===20&&target.exercises[1].targets[0].reps===8&&target.exercises[1].rows[0].seconds===null&&target.exercises[1].rows[1].done,'quick adjustment affects only unchecked prescription');
 bad(()=>op(checked,{action:'target',i:1,j:1,changes:{seconds:20},confirmed:true}),'checked target adjustment rejected');
 bad(()=>op(m,{action:'target',i:1,j:0,changes:{seconds:0},confirmed:true}),'invalid target time rejected');
 bad(()=>op(m,{action:'target',i:1,j:0,changes:{seconds:20}}),'target replacement requires confirmation');
 bad(()=>op(checked,{action:'remove',i:1,j:1}),'remove checked row requires confirmation');
 const removed=op(checked,{action:'remove',i:1,j:1,confirmed:true});
 ck(removed.exercises[1].rows.length===2&&removed.exercises[1].targets[1].kind==='drop'&&!removed.exercises[1].rows.some(x=>x.done),'explicit checked row removal');
 bad(()=>rec(removed),'removed sole checked row cannot save empty actuals');
 bad(()=>op(m,{action:'remove',i:0,j:0,confirmed:true}),'cannot remove last set');
 const grouped=op(checked,{action:'group',i:0,group:'A'});ck(grouped.exercises[0].group==='A'&&grouped.exercises[1].group==='A'&&grouped.exercises[1].rows[1].done,'superset group preserved independently');
 const movedExercise=op(checked,{action:'moveExercise',i:1,to:0});
 ck(movedExercise.exercises[0].id==='ex:'+key&&movedExercise.exercises[0].rows[1].done&&rec(movedExercise).exercises[0].prescription125==='ex:'+key,'exercise reorder preserves source linkage');
 let deleted=op(m,{action:'remove',i:1,j:1});
 deleted=done(fill(deleted,1,0,10,5,10),1,0);deleted=done(fill(deleted,1,1,20,10,10),1,1);deleted=done(deleted,0,0);
 ck(rec(deleted).status124==='partial','all remaining checked sets cannot falsely satisfy removed original working prescription');
 const missing=done(op(m,{action:'removeExercise',i:1}),0,0);ck(rec(missing).status124==='partial','removed planned exercise leaves session partial');
 bad(()=>op(checked,{action:'removeExercise',i:1}),'checked exercise removal requires confirmation');
 bad(()=>op(missing,{action:'removeExercise',i:0,confirmed:true}),'cannot remove last exercise');
 const fresh={name:alt,weight:0,reps:null,seconds:20,sets:1};
 bad(()=>op(m,{action:'substitute',i:0,exercise:fresh,mode:'timed-reps'}),'substitution requires confirmation');
 const substituted=op(m,{action:'substitute',i:0,exercise:fresh,mode:'timed-reps',confirmed:true});
 ck(substituted.exercises[0].mode==='timed-reps'&&substituted.exercises[0].prescription125==='ex:bench press'&&substituted.exercises[0].targets[0].seconds===20,'weighted-to-timed reps fresh target and original source linkage');
 eq(substituted.exercises[0].rows[0],{weight:null,reps:null,seconds:null,done:false},'cross-mode replacement does not carry old measurements');
 const crossed=done(fill(substituted,0,0,0,6,20),0,0);
 ck(rec(crossed).exercises[0].exerciseId==='ex:'+altKey&&rec(crossed).exercises[0].prescription125==='ex:bench press'&&rec(crossed).exercises[0].seconds===20,'substituted actual retains distinct identity and prescription link');
 const back=op(checked,{action:'substitute',i:1,exercise:{name:'Squat',weight:50,reps:8,sets:2},mode:'weighted',confirmed:true});
 ck(back.exercises[1].mode==='weighted'&&back.exercises[1].targets[0].reps===8&&!Object.hasOwn(back.exercises[1].targets[0],'seconds')&&!back.exercises[1].rows.some(x=>x.done),'timed-rep-to-weighted explicit fresh target, no inherited completion');
 bad(()=>op(m,{action:'substitute',i:1,exercise:{name:'Bench Press',weight:50,reps:8,sets:1},mode:'weighted',confirmed:true}),'duplicate exercise identity rejected');
 bad(()=>op(m,{action:'substitute',i:0,exercise:{...fresh,seconds:0},mode:'timed-reps',confirmed:true}),'invalid replacement targets rejected');
 bad(()=>op(m,{action:'substitute',i:0,exercise:{name:'Unlisted Test (timed-reps)',weight:0,reps:8,seconds:15,sets:1},mode:'timed-reps',confirmed:true}),'unlisted timed-rep replacement requires registration');
 const extra=op(checked,{action:'addExercise',exercise:fresh,mode:'timed-reps'});
 ck(extra.exercises.length===3&&extra.exercises[2].prescription125===null&&extra.exercises[2].targets[0].seconds===20,'additional exercise has no claimed prescription');
 const extraDone=done(fill(extra,2,0,0,4,20),2,0);
 ck(rec(extraDone).exercises.at(-1).prescription125===null,'additional actual cannot satisfy original prescription by fabricated linkage');
 for(const [label,mut] of [['target',x=>x.exercises[1].targets[0].seconds=60],['link',x=>x.exercises[1].prescription125='ex:bench press'],['layout',x=>x.layoutOps198=[]],['fake operation',x=>x.layoutOps198.push({action:'move',i:1,j:0,to:99})],['order',x=>x.exercises.reverse()]]){let x=structuredClone(cp);mut(x);bad(()=>rec(x),'tampered layout rejected '+label)}
 let max=m;for(let i=3;i<60;i++)max=op(max,{action:'add',i:1,j:0});ck(max.exercises[1].rows.length===60,'60 set layout supported');bad(()=>op(max,{action:'add',i:1,j:0}),'61st set rejected');
 for(const [label,o] of [['negative index',{action:'move',i:-1,j:0,to:1}],['bad destination',{action:'move',i:1,j:0,to:3}],['extra key',{action:'add',i:1,j:0,done:true}],['invalid type',{action:'group',i:1,group:'X'}],['no-op move',{action:'move',i:1,j:1,to:1}],['unsupported action',{action:'deleteEverything'}]])bad(()=>op(m,o),'reject '+label);
 const future=r.trackingSessionStart197(s,'2026-12-16',today,'future198',lib);bad(()=>op(future,{action:'copy',i:1,j:1}),'future session layout is read-only');
 // Detailed saved records: pure atomic proposals preserve original state and set slots.
 const record={name,sets:2,weight:30,reps:10,seconds:15,setDetails:[{weight:20,reps:0,seconds:10,slot135:2},{weight:30,reps:10,seconds:15,slot135:4,rpe:8}]},recordRaw=JSON.stringify(record);
 const corrected=r.trackingRecordedSet198('timed-reps',record,1,{action:'edit',changes:{seconds:20,reps:12,weight:35}});
 ck(corrected.seconds===20&&corrected.reps===12&&corrected.weight===35&&corrected.setDetails[1].slot135===4&&corrected.setDetails[1].rpe===undefined,'saved actual edit updates summary and clears stale RPE');
 const correctedZero=r.trackingRecordedSet198('timed-reps',record,1,{action:'edit',changes:{reps:0,rpe:10}});
 ck(correctedZero.reps===0&&correctedZero.setDetails[1].rpe===10,'saved zero reps and explicitly revised RPE allowed');
 const correctedEarlier=r.trackingRecordedSet198('timed-reps',record,0,{action:'edit',changes:{seconds:25}});
 ck(correctedEarlier.seconds===15&&correctedEarlier.setDetails[0].seconds===25,'editing nonlast actual does not overwrite last summary');
 const metric=r.trackingRecordedSet198('timed-reps',record,1,{action:'edit',changes:{weight:'13.608'}},'kg');ck(metric.weight===30&&metric.setDetails[1].rpe===8,'metric display no-op preserves exact canonical actual and RPE');
 const deletedRecord=r.trackingRecordedSet198('timed-reps',record,1,{action:'delete',confirmed:true});
 ck(deletedRecord.sets===1&&deletedRecord.setDetails[0].slot135===2&&deletedRecord.seconds===10&&deletedRecord.reps===0,'actual set deletion recomputes summary without renumbering surviving original slot');
 bad(()=>r.trackingRecordedSet198('timed-reps',record,1,{action:'delete'}),'saved deletion confirmation required');
 bad(()=>r.trackingRecordedSet198('timed-reps',deletedRecord,0,{action:'delete',confirmed:true}),'last set deletion needs explicit exercise/workout removal');
 for(const changes of [{seconds:null},{seconds:0},{reps:null},{reps:-1},{weight:2001},{rpe:4},{kind:'bad'},{done:true},{slot135:0}])bad(()=>r.trackingRecordedSet198('timed-reps',record,1,{action:'edit',changes}),'invalid recorded edit '+JSON.stringify(changes));
 bad(()=>r.trackingRecordedSet198('timed-reps',{name,sets:1,weight:30,reps:12,seconds:15},0,{action:'edit',changes:{seconds:20}}),'legacy summary-only cannot fabricate detail rows');
 let limit=m;for(let i=0;i<200;i++)limit=op(limit,{action:'group',i:1,group:i%2?'A':'B'});
 ck(limit.layoutOps198.length===200&&limit.exercises[1].group==='A','bounded operation log accepts 200 edits');
 bad(()=>op(limit,{action:'group',i:1,group:'C'}),'operation log fails closed at limit');
 const saved={id:'record198',date:today,planId:p.id,slot:today,type:'Strength',minutes:20,xp:20,status124:'partial',resume135:{names:[name]},exercises:[record],prescription126:structuredClone(p.templates[0])},savedState={...s,workouts:[saved]},savedRaw=JSON.stringify(savedState),expected=JSON.stringify(saved);
 const proposal=r.trackingRecordedProposal198(savedState,saved.id,expected,0,1,{action:'edit',changes:{seconds:45}},today);
 ck(proposal.record.exercises[0].seconds===45&&proposal.record.minutes===20&&proposal.record.xp===20&&proposal.record.id===saved.id&&proposal.requiresCoverageReview&&proposal.requiresRecoveryReview&&proposal.requiresRewardReview,'whole-record edit proposal preserves metadata and flags dependent reconciliation');
 const deleteProposal=r.trackingRecordedProposal198(savedState,saved.id,expected,0,1,{action:'delete',confirmed:true},today);
 ck(deleteProposal.record.exercises[0].sets===1&&deleteProposal.record.exercises[0].seconds===10&&deleteProposal.record.prescription126.exercises.length===2,'whole-record delete proposal preserves prescription and remaining actual');
 bad(()=>r.trackingRecordedProposal198(savedState,saved.id,'stale',0,1,{action:'edit',changes:{seconds:45}},today),'stale expected record rejected');
 bad(()=>r.trackingRecordedProposal198({...savedState,workouts:[saved,saved]},saved.id,expected,0,1,{action:'edit',changes:{seconds:45}},today),'duplicate record IDs rejected');
 bad(()=>r.trackingRecordedProposal198(savedState,saved.id,expected,0,1,{action:'edit',changes:{seconds:45}},'2026-12-14'),'future actual editing rejected');
 eq(JSON.stringify(savedState),savedRaw,'whole-record proposals do not change persisted input');
 eq(JSON.stringify(record),recordRaw,'recorded edits/deletes are non-mutating proposals');eq(JSON.stringify(m),raw,'layout operations leave source draft unchanged');eq(JSON.stringify(s),source,'layout operations leave state and original program unchanged');
}
{
 const ck=(v,l)=>check(v,'stage 9 recovery '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',base=r.get(),lib=r.exerciseLibrary(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),date=today,t0=Date.parse(today+'T12:00:00Z');
 const p={id:'recovery199',name:'Recovery test',start:today,duration:3,cycle:['work','work',''],templates:[{id:'work',name:'Strength',exercises:[{name:'Bench Press',sets:1,weight:100,reps:8},{name,sets:2,weight:30,reps:null,seconds:15,group:'A'}]}]};
 const initial={...base,plan:p,workouts:[{id:'prior',date,type:'Strength',minutes:15,xp:15,activity:'Earlier',notes:''}],sessionDrafts:{},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'}}};
 const original=JSON.stringify(initial);
 const open=(s,token='draft199',d=date)=>r.trackingOpen199(s,d,today,token,lib),input=(m,i,j,k,v)=>r.trackingSessionInput197(m,i,j,k,v,today),fill=(m,j,w,reps,sec)=>input(input(input(m,1,j,'weight',w),1,j,'reps',reps),1,j,'seconds',sec),done=(m,i,j)=>input(m,i,j,'done',true);
 const makeDraft=(s,o,now=t0)=>r.trackingDraftProposal199(s,o.model,o.meta,o.revision,o.base,today,now,lib);
 const commit=(s,rev,id='saved199',now=t0+1000,partial=false)=>r.trackingCommitProposal199(s,date,rev,id,today,now,partial,lib);
 let disk=JSON.stringify(initial),writeCount=0;
 const adapter=async(expected,next)=>{if(disk!==expected)return false;disk=next;writeCount++;return true};
 const apply=async(s,q)=>{let x=await r.trackingApply199(s,q,adapter);ck(x.ok,'atomic '+q.action+' committed');return x.state};
 const b=open(initial);ck(b.source==='new'&&b.revision===0&&b.base===null&&b.meta.minutes===null,'new draft opens blank');
 const layout=r.trackingLayoutApply198(initial,b.model,{action:'copy',i:1,j:0},today,lib);
 let m=done(fill(layout,0,30,0,15),1,0);m=input(m,1,1,'weight',25);m=input(m,1,1,'seconds',12);m=input(m,1,1,'rpe',8);
 m=r.trackingLayoutApply198(initial,m,{action:'move',i:1,j:0,to:2},today,lib);
 const timer=r.trackingIntervalStart197(m,1,0,t0-5000,today);
 const meta={...b.meta,minutes:null,parts:{Strength:null,Cardio:0,Focus:0},notes:'Unfinished',clock:{elapsedMs:60000,runningSince:t0-5000},interval:timer};
 const q=makeDraft(initial,{...b,model:m,meta});
 ck(q.revision===1&&q.expected===original&&JSON.stringify(initial)===original,'draft proposal leaves original state untouched');
 const failed=await r.trackingApply199(initial,q,async()=>{throw Error('quota exceeded')});
 ck(!failed.ok&&failed.state===initial&&disk===original&&writeCount===0,'failed quota write leaves original and durable data unchanged');
 const refused=await r.trackingApply199(initial,q,async()=>false);ck(!refused.ok&&refused.state===initial,'failed CAS does not publish proposed state');
 let s=await apply(initial,q);ck(writeCount===1&&s.workouts.length===1&&r.progressionTotals190(s,date).Strength===15,'draft write earns no XP and adds no workout');
 const rawDisk=disk;
 const reopened=open(JSON.parse(disk),'restore199');
 ck(reopened.source==='draft'&&reopened.revision===1&&reopened.model.token==='restore199'&&reopened.model.layoutOps198.length===2,'reload restores layout and rotates session token');
 ck(reopened.meta.clock.elapsedMs===65000&&reopened.meta.clock.runningSince===null&&reopened.interruptedInterval.started===timer.started&&reopened.meta.interval===null,'running clocks pause at last checkpoint; no guessed elapsed time');
 ck(reopened.meta.minutes===null&&reopened.meta.parts.Strength===null&&reopened.meta.notes==='Unfinished','incomplete duration and activity parts preserved');
 const restoredRows=reopened.model.exercises[1].rows;
 ck(restoredRows[2].done&&restoredRows[2].reps===0&&restoredRows[2].seconds===15&&restoredRows[2].weight===30,'checked zero reps, duration and reordered set retained');
 ck(!restoredRows[0].done&&restoredRows[0].weight===25&&restoredRows[0].seconds===12&&restoredRows[0].reps===null&&restoredRows[0].rpe===8,'incomplete draft retains missing reps and other inputs');
 eq(reopened.model.exercises[1].targets,m.exercises[1].targets,'planned targets preserved separately');
 bad(()=>open(s,m.token),'resume must rotate session token');
 bad(()=>commit(s,1,'saved199',t0+1000,true),'missing session duration cannot commit');
 bad(()=>makeDraft(s,{...reopened,revision:0},t0+1000),'stale draft revision denied');
 bad(()=>makeDraft(s,reopened,t0-1),'clock rollback does not overwrite newer capture');
 const stale=await r.trackingApply199(s,q,adapter);ck(!stale.ok&&disk===rawDisk,'repeated stale draft transaction rejected');
 const ready={...reopened,meta:{...reopened.meta,minutes:20,parts:{Strength:20,Cardio:0,Focus:0},notes:'Partial save'}};
 const stopTimer=r.trackingIntervalStop197(ready.model,r.trackingIntervalStart197(ready.model,1,0,t0,today),t0+12000,today);
 ready.meta.interval=stopTimer;
 const q2=makeDraft(s,ready,t0+15000);s=await apply(s,q2);
 const stopped=open(JSON.parse(disk),'stopped199');ck(stopped.meta.interval?.token==='stopped199'&&r.trackingIntervalSuggestion197(stopped.model,stopped.meta.interval,today)===12,'stopped interval suggestion rebinds to restored session without altering row');
 bad(()=>commit(s,2,'saved199',t0+16000,false),'partial save requires explicit confirmation');
 const partialProposal=commit(s,2,'saved199',t0+16000,true);
 const stateBefore=JSON.stringify(s),diskBefore=disk,failedSave=await r.trackingApply199(s,partialProposal,async()=>{throw Error('interrupted commit')});
 ck(!failedSave.ok&&JSON.stringify(s)===stateBefore&&disk===diskBefore&&s.workouts.length===1,'interrupted workout commit retains stored draft and old history');
 const preCommit=s;s=await apply(s,partialProposal);
 let saved=s.workouts.find(w=>w.id==='saved199');
 ck(s.workouts.length===2&&saved.status124==='partial'&&saved.recordRevision199===1&&saved.exercises[0].setDetails[0].slot135===2&&saved.exercises[0].reps===0&&saved.exercises[0].seconds===15,'partial actual contains only checked original slot');
 ck(saved.snapshot199.meta.interval===null&&saved.snapshot199.model.exercises[1].rows[0].reps===null,'saved recovery snapshot keeps incomplete data, not active interval');
 ck(saved.minutes===20&&saved.xp===20&&r.progressionTotals190(s,date).Strength===35,'first partial actual counts minutes once');
 ck(!Object.hasOwn(s.v9.trackingJournal199.drafts,b.key),'successful save removes associated draft');
 const duplicate=await r.trackingApply199(s,partialProposal,adapter);ck(!duplicate.ok&&s.workouts.length===2,'repeated commit cannot duplicate session or XP');
 bad(()=>commit(s,3,'saved199',t0+17000,true),'save without current draft rejected');
 // Undo restores both prior history and the deleted draft with a new monotonic revision.
 const undo=r.trackingUndoProposal199(s,partialProposal,true),undone=JSON.parse(undo.next);
 ck(undone.workouts.length===1&&Object.hasOwn(undone.v9.trackingJournal199.drafts,b.key)&&undone.v9.trackingJournal199.revision===4,'undo reconstructs draft and prior record set with monotonic revision');
 bad(()=>r.trackingUndoProposal199({...s,days:{changed:{}}},partialProposal,true),'undo refuses unrelated concurrent state changes');
 const resume=open(JSON.parse(disk),'resume199');ck(resume.source==='partial'&&resume.base===JSON.stringify(saved)&&resume.model.exercises[1].rows[2].done,'saved partial resumes exact measurements and record fingerprint');
 let finished=done(fill(resume.model,0,25,7,12),1,0);finished=done(fill(finished,1,30,8,15),1,1);finished=done(finished,0,0);
 const q3=makeDraft(s,{...resume,model:finished,meta:{...resume.meta,minutes:45,parts:{Strength:45,Cardio:0,Focus:0},notes:'Completed'}},t0+20000);
 s=await apply(s,q3);
 bad(()=>commit(s,4,'different-id',t0+21000),'resumed workout cannot use new record ID');
 const completedProposal=commit(s,4,'saved199',t0+21000),oldSaved=JSON.stringify(s.workouts[1]);
 const failure=await r.trackingApply199(s,completedProposal,async()=>false);ck(!failure.ok&&JSON.stringify(s.workouts[1])===oldSaved&&s.workouts.length===2,'failed resumed save leaves partial and draft intact');
 s=await apply(s,completedProposal);saved=s.workouts.find(w=>w.id==='saved199');
 ck(s.workouts.length===2&&saved.status124==='complete'&&saved.recordRevision199===2&&saved.minutes===45&&saved.exercises.length===2&&saved.exercises[1].sets===3,'completed resume replaces original workout exactly once');
 ck(saved.xp===45&&r.progressionTotals190(s,date).Strength===60,'replacement recalculates same-day XP without doubling prior partial');
 ck(saved.exercises[1].setDetails[2].reps===0&&saved.exercises[1].setDetails[2].seconds===15,'zero-rep actual preserved after complete resume');
 const completed=open(JSON.parse(disk),'edit199');ck(completed.source==='completed'&&completed.model.exercises.every(e=>e.rows.every(x=>x.done)),'completed workout can reopen for explicit correction');
 const edit=done(input(completed.model,1,2,'seconds',20),1,2),q4=makeDraft(s,{...completed,model:edit},t0+22000);s=await apply(s,q4);
 const discard=r.trackingDiscardDraft199(s,date,6,true,today,lib),discarded=JSON.parse(discard.next);
 ck(discarded.workouts.length===2&&discarded.workouts[1].exercises[1].setDetails[2].seconds===15&&!Object.hasOwn(discarded.v9.trackingJournal199.drafts,b.key),'discarding edits protects previously completed record');
 bad(()=>r.trackingDiscardDraft199(s,date,6,false,today,lib),'discard requires confirmation');
 const corrected=commit(s,6,'saved199',t0+23000);s=await apply(s,corrected);ck(s.workouts.length===2&&s.workouts[1].recordRevision199===3&&s.workouts[1].exercises[1].setDetails[2].seconds===20&&r.progressionTotals190(s,date).Strength===60,'actual edit replaces same record and preserves XP');
 // Quarantine preserves raw data when a draft or recorded snapshot does not match original data.
 const draftState=JSON.parse(q2.next),dirtyKey=b.key;
 for(const [label,mut] of [['version',x=>x.version=2],['invalid checked seconds',x=>x.snapshot.model.exercises[1].rows[2].seconds=null],['missing field',x=>delete x.snapshot.model.exercises[1].rows[0].seconds],['target tampering',x=>x.snapshot.model.exercises[1].targets[0].seconds=60],['layout tampering',x=>x.snapshot.model.layoutOps198=[]],['wrong base',x=>x.base='stale'],['bad metadata',x=>x.snapshot.meta.minutes=241],['future date',x=>x.snapshot.model.date='2026-12-16']]){
   const x=structuredClone(draftState),d=x.v9.trackingJournal199.drafts[dirtyKey];mut(d);const raw=JSON.stringify(x),rec=r.trackingRecover199(x,date,today,'quarantine199',lib);
   ck(!rec.ok&&JSON.stringify(rec.raw.draft)===JSON.stringify(d)&&JSON.stringify(x)===raw,'invalid draft retained for recovery '+label);
 }
 const malformed=structuredClone(s);malformed.workouts[1].snapshot199.model.exercises[1].rows[2].seconds=22;
 const corrupt=r.trackingRecover199(malformed,date,today,'repair199',lib);
 ck(!corrupt.ok&&corrupt.raw.records[0].snapshot199.model.exercises[1].rows[2].seconds===22,'record/snapshot disagreement preserved, not guessed');
 const collision={...s,workouts:[...s.workouts,{...s.workouts[1],date:'2026-12-14',slot:'2026-12-14'}]};
 ck(!r.trackingRecover199(collision,date,today,'duplicate199',lib).ok,'duplicate record ID across dates blocks replacement');
 const legacy={...initial,sessionDrafts:{[dirtyKey]:{names:[name],rows:[[{weight:30,reps:15,done:true}]]}}};
 const legacyRecovery=r.trackingRecover199(legacy,date,today,'legacy199',lib);
 ck(!legacyRecovery.ok&&legacyRecovery.raw.legacyDraft.rows[0][0].reps===15,'legacy draft preserved without reclassification');
 const stalePlan=structuredClone(draftState);stalePlan.plan.templates[0].exercises[1].seconds=30;
 ck(!r.trackingRecover199(stalePlan,date,today,'changed199',lib).ok,'changed prescription blocks draft reinterpretation');
 bad(()=>open(initial,'future199','2026-12-16'),'future draft creation blocked');
 bad(()=>open(initial,'rest199','2026-12-17'),'rest draft creation blocked');
 const invalidMinutes={...b.meta,minutes:241};bad(()=>makeDraft(initial,{...b,meta:invalidMinutes}),'invalid draft actual duration rejected');
 bad(()=>makeDraft(initial,{...b,meta:{...b.meta,clock:{elapsedMs:0,runningSince:t0+1}}}),'clock rollback rejected');
 const staleDisk=await r.trackingApply199(preCommit,partialProposal,adapter);ck(!staleDisk.ok&&disk===JSON.stringify(s),'concurrent durable version compare rejects stale writer');
 const forged={...q,revision:1,next:JSON.stringify({...initial,v9:{...initial.v9,trackingJournal199:{version:1,revision:1,drafts:{}}},workouts:[]})};
 let invoked=false;const untrusted=await r.trackingApply199(initial,forged,async()=>{invoked=true;return true});ck(!untrusted.ok&&!invoked&&!untrusted.requiresReconcile,'untrusted caller cannot forge arbitrary state replacement');
 ck(Object.isFrozen(q),'issued proposal is immutable');
 let uncertainDisk=partialProposal.expected;
 const uncertain=await r.trackingApply199(preCommit,partialProposal,async(expected,next)=>{if(uncertainDisk!==expected)return false;uncertainDisk=next;throw Error('acknowledgement lost')});
 ck(!uncertain.ok&&uncertain.requiresReconcile&&uncertain.state===preCommit&&JSON.parse(uncertainDisk).workouts.length===2,'uncertain acknowledgement requests reconciliation without replacing in-memory state');
 const retry=await r.trackingApply199(preCommit,partialProposal,async(expected,next)=>{if(uncertainDisk!==expected)return false;uncertainDisk=next;return true});
 ck(!retry.ok&&retry.requiresReconcile&&JSON.parse(uncertainDisk).workouts.length===2,'CAS stops blind retry after committed acknowledgement loss');
 const reconcile=open(JSON.parse(uncertainDisk),'reconcile199');
 ck(reconcile.source==='partial'&&reconcile.model.exercises[1].rows[2].reps===0,'reopening durable result recovers uncertain commit');
 const invalidJournal=structuredClone(draftState);invalidJournal.v9.trackingJournal199.version=99;
 const journalRecovery=r.trackingRecover199(invalidJournal,date,today,'journal199',lib);
 ck(!journalRecovery.ok&&journalRecovery.raw.journal.version===99&&JSON.stringify(journalRecovery.raw.draft)===JSON.stringify(invalidJournal.v9.trackingJournal199.drafts[dirtyKey]),'unknown journal version preserves raw envelope');
 const otherDay={id:'other-day',date:'2026-12-14',type:'Strength',minutes:20,xp:7,activity:'Earlier day',notes:''};
 const isolated={...initial,workouts:[otherDay,...initial.workouts]},o=open(isolated,'isolated199');
 const readyIsolated={...o,model:done(fill(o.model,0,30,12,15),1,0),meta:{...o.meta,minutes:20}};
 const storedIsolated=JSON.parse(makeDraft(isolated,readyIsolated).next),committedIsolated=JSON.parse(commit(storedIsolated,1,'isolated-save',t0+1000,true).next);
 eq(committedIsolated.workouts[0],otherDay,'same-day XP recomputation does not rewrite unrelated history');
 const concurrentA=open(initial,'a199'),concurrentB=open(initial,'b199');
 const first=makeDraft(initial,concurrentA),second=makeDraft(initial,concurrentB),firstState=JSON.parse(first.next);
 const concurrentRejected=await r.trackingApply199(firstState,second,async()=>true);ck(!concurrentRejected.ok,'stale simultaneous draft writer rejected before storage call');
 ck(JSON.stringify(initial)===original,'all staged transactions preserve original input');
}
{
 const ck=(v,l)=>check(v,'stage 10 memory '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',base=r.get(),lib=r.exerciseLibrary(),name='Burpees (timed-reps)',key=name.toLowerCase(),id='ex:'+key;
 const target={name,sets:3,weight:0,reps:null,seconds:15,setDetails:[{weight:10,reps:4,seconds:10,kind:'warmup'},{weight:0,reps:null,seconds:15},{weight:15,reps:5,seconds:10,kind:'drop'}]};
 const make=(wid,date,rows,extra={})=>{
   const last=rows.at(-1);return {id:wid,date,planId:'old-campaign',slot:date,activity:'Strength',status124:'complete',minutes:25,type:'Strength',xp:25,notes:'',exercises:[{name,exerciseId:id,sets:rows.length,weight:last.weight,reps:last.reps,seconds:last.seconds,setDetails:rows.map((x,i)=>({...x,slot135:i}))}],...extra};
 };
 const old=make('old15','2026-12-10',[{weight:15,reps:4,seconds:10,kind:'warmup'},{weight:30,reps:12,seconds:15},{weight:35,reps:11,seconds:15},{weight:10,reps:10,seconds:10,kind:'drop'}],{seq9:1});
 const latest=make('new120','2026-12-13',[{weight:30,reps:100,seconds:120},{weight:30,reps:98,seconds:120},{weight:30,reps:90,seconds:120}],{seq9:2});
 const excluded=[
   make('partial','2026-12-14',[{weight:100,reps:100,seconds:15}],{status124:'partial'}),
   make('recovery','2026-12-14',[{weight:50,reps:30,seconds:15}],{deload124:true}),
   make('taper','2026-12-14',[{weight:60,reps:20,seconds:15}],{activity:'Recovery technique'}),
   make('future','2026-12-16',[{weight:500,reps:500,seconds:15}]),
   make('failure','2026-12-14',[{weight:100,reps:1,seconds:15,kind:'failure'}]),
   make('warmups','2026-12-14',[{weight:100,reps:1,seconds:15,kind:'warmup'},{weight:100,reps:1,seconds:15,kind:'drop'}]),
   make('bad-duration','2026-12-14',[{weight:100,reps:1,seconds:0}]),
   make('bad-reps','2026-12-14',[{weight:100,reps:null,seconds:15}]),
   make('duplicate','2026-12-13',[{weight:100,reps:1,seconds:15}]),
   make('duplicate','2026-12-14',[{weight:100,reps:1,seconds:15}])
 ];
 const p={id:'new-program200',name:'New program',start:today,duration:2,cycle:['work','work'],carryMode:'prescribed',templates:[{id:'work',name:'Strength',exercises:[target,{name:'Bench Press',weight:0,reps:8,sets:1},{name:'Pull-up (assisted)',weight:15,reps:6,sets:1},{name:'Plank (timed)',weight:0,reps:40,sets:1}]}]};
 const legacy={id:'legacy',date:'2026-12-12',type:'Strength',activity:'Strength',minutes:20,xp:20,exercises:[{name:'Bench Press',sets:4,weight:110,reps:7},{name:'Pull-up (assisted)',sets:1,weight:20,reps:8},{name:'Plank (timed)',sets:1,weight:0,reps:90}]};
 const s={...base,plan:p,workouts:[old,latest,legacy,...excluded],sessionDrafts:{},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'}}},raw=JSON.stringify(s);
 const history=(state=s,options={})=>r.trackingWorkingHistory200(state,name,'timed-reps',{today,before:today,...options});
 const carry=(state=s,e=target,policy='prescribed',options={})=>r.trackingCarryExercise200(state,e,'timed-reps',{before:today,today,policy,...options});
 let h=history();eq(h.map(x=>x.workoutId),['new120','old15'],'history excludes partial, recovery, future, failure, warmup/drop-only, invalid and duplicate records');
 ck(h[1].rows.length===2&&h[1].rows[0].weight===30&&h[1].rows[1].seconds===15,'only validated working sets remembered');
 const prescribed=carry();
 const fixed=structuredClone(target);fixed.weight=fixed.setDetails[1].weight=25;
 for(const policy of ['prescribed','last']){
  eq(carry(s,fixed,policy).exercise.setDetails,fixed.setDetails,'fixed load survives '+policy);
  const different=carry({...s,workouts:[latest]},target,policy);
  eq(different.exercise.setDetails,target.setDetails,'incompatible duration rejected '+policy)
 }
 ck(prescribed.exercise.weight===30&&prescribed.exercise.reps===null&&prescribed.exercise.seconds===15&&prescribed.exercise.sets===3&&prescribed.sources[0].workoutId==='old15','prescribed duration selects older compatible load; optional reps stay null');
 eq(prescribed.exercise.setDetails[0],target.setDetails[0],'prescribed warmup unchanged');eq(prescribed.exercise.setDetails[2],target.setDetails[2],'prescribed drop unchanged');
 const open120=structuredClone(target);open120.seconds=open120.setDetails[1].seconds=120;
 const last=carry(s,open120,'last');
 ck(last.exercise.sets===5&&last.exercise.setDetails[1].seconds===120&&last.exercise.setDetails[1].reps===100&&last.exercise.setDetails[2].reps===98&&last.exercise.setDetails[3].reps===90,'explicit last mode carries actual duration/reps/weight and working-set count');
 ck(last.exercise.setDetails.at(-1).kind==='drop'&&last.exercise.setDetails[0].kind==='warmup'&&last.exercise.seconds===120,'new sets inserted before drop and summary follows last working');
 const noMatch={name,weight:22,reps:15,seconds:45,sets:1};
 ck(carry(s,noMatch).exercise.weight===22&&carry(s,noMatch).exercise.seconds===45&&carry(s,noMatch).exercise.reps===15,'mismatched duration does not carry incompatible load');
 const zero=make('zero','2026-12-14',[{weight:80,reps:0,seconds:15},{weight:80,reps:0,seconds:15}]);
 const zeroState={...s,workouts:[...s.workouts,zero]};
 ck(history(zeroState)[0].rows[0].reps===0,'zero reps retained as actual historical evidence');
 const zeroLast=carry(zeroState,target,'last'),zeroPrescribed=carry(zeroState);
 ck(zeroLast.exercise.reps===null&&zeroLast.exercise.weight===0&&zeroLast.exercise.seconds===15&&zeroLast.exercise.sets===3,'zero-rep attempt cannot become a planned rep goal or expand count');
 ck(zeroPrescribed.exercise.weight===0&&zeroPrescribed.exercise.reps===null,'recent zero-rep comparable attempt withholds older load');
 const recovered=carry(s,target,'last',{recovery:true});eq(recovered.exercise.setDetails,target.setDetails,'recovery plan retains its original targets');ck(recovered.policy==='prescribed'&&recovered.sources.length===0,'recovery excludes memory and count expansion');
 const empty={...s,workouts:[]},none=carry(empty);eq(none.exercise.setDetails,target.setDetails,'no history retains prescribed targets');
 const profileState={...s,v9:{...s.v9,loadProfiles124:{[id]:{weight:18,repRange:true}}}};
 const repGoal={name,weight:0,reps:5,seconds:15,sets:1},profile=carry(profileState,repGoal,'last');
 ck(profile.policy==='prescribed'&&profile.exercise.reps===5&&profile.exercise.seconds===15&&profile.exercise.weight===18,'rep-range preference requires matching reps and duration, explicit fallback load');
 const match=carry(profileState,{...repGoal,reps:12},'last');ck(match.exercise.weight===30&&match.exercise.reps===12&&match.exercise.seconds===15,'matching rep range and exact interval selects history');
 const nullGoal=carry(profileState,target,'last');ck(nullGoal.exercise.weight===30&&nullGoal.exercise.reps===null,'optional rep goal does not invent a range');
 const fallback=carry({...empty,v9:{...empty.v9,loadProfiles124:{[id]:{weight:17,repRange:false}}}},target);ck(fallback.exercise.weight===17&&fallback.exercise.reps===null&&fallback.exercise.seconds===15,'manual starting load fallback');
 ck(carry(profileState,target,'last',{recovery:true}).exercise.weight===0,'profile overrides cannot override recovery');
 bad(()=>carry({...s,v9:{...s.v9,loadProfiles124:{[id]:{weight:2001,repRange:false}}}}),'invalid profile rejected');
 const planned=r.trackingCarryPlan200(s,today,today,lib);
 ck(planned[1].exercise.weight===110&&planned[1].exercise.reps===8&&planned[1].exercise.sets===1,'legacy weighted summary carries known last load, not fabricated set series');
 ck(planned[2].exercise.weight===20&&planned[2].exercise.reps===6,'assistance remains assistance');
 ck(planned[3].exercise.reps===40&&planned[3].exercise.weight===0&&!Object.hasOwn(planned[3].exercise,'seconds'),'legacy hold retains programmed duration field');
 const lastLegacy=r.trackingCarryExercise200(s,p.templates[0].exercises[3],'timed',{today,before:today,policy:'last'});ck(lastLegacy.exercise.reps===90&&!Object.hasOwn(lastLegacy.exercise,'seconds'),'last static hold carries legacy seconds only');
 const legacyHistory=r.trackingWorkingHistory200(s,'Bench Press','weighted',{today,before:today});ck(legacyHistory[0].summaryOnly&&legacyHistory[0].rows.length===1,'legacy summary treated as one known measurement, not four invented sets');
 const aliasState={...s,workouts:[...s.workouts,{...legacy,id:'alias-history',date:'2026-12-14',exercises:[{name:'Barbell Bench Press',exerciseId:'ex:barbell bench press',sets:1,weight:115,reps:9}]}]};
 ck(r.trackingWorkingHistory200(aliasState,'Bench Press','weighted',{today,before:today})[0].rows[0].weight===115,'legacy normalized alias identity retained');
 const oldSuffix={...s,v9:{...s.v9,trackingModes:{...s.v9.trackingModes,[key]:'weighted'}},workouts:[{...legacy,exercises:[{name,sets:1,weight:40,reps:10}]}]};
 ck(r.trackingWorkingHistory200(oldSuffix,name,'weighted',{today,before:today})[0].rows[0].reps===10,'pre-upgrade weighted suffix never reclassified');
 bad(()=>r.trackingWorkingHistory200(oldSuffix,name,'timed-reps',{today,before:today}),'incompatible old mode rejected');
 const past=history(s,{before:'2026-12-13'});eq(past.map(x=>x.workoutId),['old15'],'backdated session excludes same-day unknown and later performance');
 const editBase=make('editing','2026-12-14',[{weight:40,reps:10,seconds:15}],{seq9:10}),earlier=make('earlier','2026-12-14',[{weight:32,reps:10,seconds:15}],{seq9:9}),later=make('later','2026-12-14',[{weight:70,reps:15,seconds:15}],{seq9:11}),unknown=make('unknown','2026-12-14',[{weight:80,reps:20,seconds:15}]);
 const chronology={...s,workouts:[...s.workouts,editBase,earlier,later,unknown]};
 eq(history(chronology,{before:'2026-12-14',editingId:'editing'}).map(x=>x.workoutId),['earlier','new120','old15'],'editing excludes current, later and unknown same-day chronology');
 bad(()=>history(chronology,{editingId:'missing'}),'missing edit identity rejected');
 const corrected=structuredClone(s);corrected.workouts[0].exercises[0].setDetails[1].weight=40;
 ck(carry(corrected).exercise.weight===40,'corrected prior actual reflected in next target');
 const deleted={...s,workouts:s.workouts.filter(w=>w.id!=='old15')};ck(carry(deleted).exercise.weight===0,'deleted historical workout no longer influences memory');
 const settingsState={...s,plan:{...p,carryMode:undefined},v9:{...s.v9,preferences:{carryDefault122:'prescribed'}}};
 ck(r.trackingCarryPlan200(settingsState,today,today,lib)[0].policy==='prescribed','global carry preference applies when plan does not override');
 const newSession=r.trackingSessionStart197(s,today,today,'carry200',lib);
 const applied=r.trackingCarrySession200(s,newSession,today,true,lib);
 ck(applied.model.exercises[0].targets[1].weight===30&&applied.model.exercises[0].targets[1].reps===null&&applied.model.exercises[0].rows[1].weight===null&&applied.model.layoutOps198.some(x=>x.action==='carry'),'apply carry changes targets without fabricating actual timed measurements');
 const current=applied.model;
 ck(current.exercises[1].targets[0].weight===110&&current.exercises[1].rows[0].weight===110&&!current.exercises[1].rows[0].done,'legacy carry remains unchecked');
 bad(()=>r.trackingCarrySession200(s,current,today,true,lib),'carry cannot reapply over edited layout');
 bad(()=>r.trackingCarrySession200(s,newSession,today,false,lib),'carry application requires explicit selection');
 const actualInput=r.trackingSessionInput197(newSession,0,1,'weight',30,today);
 bad(()=>r.trackingCarrySession200(s,actualInput,today,true,lib),'carry cannot overwrite entered measurements');
 const changedPlan=structuredClone(s);changedPlan.plan.templates[0].exercises[0].seconds=20;changedPlan.plan.templates[0].exercises[0].setDetails[1].seconds=20;
 bad(()=>r.trackingCarrySession200(changedPlan,newSession,today,true,lib),'stale plan source blocks carry');
 const future=r.trackingSessionStart197(s,'2026-12-16',today,'future200',lib);
 bad(()=>r.trackingCarrySession200(s,future,today,true,lib),'future preview cannot apply carry');
 const now=Date.parse(today+'T12:00:00Z'),opened=r.trackingOpen199(s,today,today,'save200',lib),carried=r.trackingCarrySession200(s,opened.model,today,true,lib).model;
 const q=r.trackingDraftProposal199(s,carried,{...opened.meta,minutes:20},opened.revision,opened.base,today,now,lib),stored=JSON.parse(q.next);
 const altered={...stored,workouts:stored.workouts.filter(w=>w.id!=='old15')};
 const restored=r.trackingOpen199(altered,today,today,'restore200',lib);
 ck(restored.model.exercises[0].targets[1].weight===30&&restored.model.exercises[0].targets[1].seconds===15,'draft restores captured carry even when source history later deleted');
 bad(()=>r.trackingCarrySession200(stored,newSession,today,true,lib),'existing stored draft cannot be refreshed by new carry');
 // New staged actual record in a different program is valid memory only when snapshot matches.
 const oldProgram={...p,id:'committed-old',start:'2026-12-14',duration:1,cycle:['work'],templates:[{id:'work',name:'Strength',exercises:[{name,sets:1,weight:30,reps:null,seconds:15}]}]},oldState={...s,plan:oldProgram,workouts:[],sessionDrafts:{}};
 const os=r.trackingOpen199(oldState,'2026-12-14',today,'old200',lib);
 let log=os.model;for(const [field,value] of Object.entries({weight:42,reps:13,seconds:15,done:true}))log=r.trackingSessionInput197(log,0,0,field,value,today);
 const od=JSON.parse(r.trackingDraftProposal199(oldState,log,{...os.meta,minutes:20},0,null,today,now,lib).next),oc=JSON.parse(r.trackingCommitProposal199(od,'2026-12-14',1,'committed200',today,now+1000,false,lib).next);
 const cross={...s,workouts:[...s.workouts,oc.workouts[0]]};
 ck(history(cross)[0].workoutId==='committed200'&&carry(cross).exercise.weight===42,'committed staged record carries across campaigns without active old plan');
 const corrupt=structuredClone(cross);corrupt.workouts.at(-1).snapshot199.model.exercises[0].rows[0].seconds=25;
 ck(history(corrupt)[0].workoutId==='new120'&&carry(corrupt).exercise.weight===30,'inconsistent snapshot cannot influence targets');
 const multi={name,sets:3,weight:0,reps:10,seconds:15,setDetails:[{weight:0,reps:10,seconds:15},{weight:0,reps:10,seconds:120},{weight:0,reps:10,seconds:15}]};
 const mult=carry(s,multi);
 eq(mult.exercise.setDetails.map(x=>[x.weight,x.reps,x.seconds]),[[30,10,15],[30,10,120],[35,10,15]],'per-duration ordinal matching retains every distinct planned duration and target');
 const maxHistory=make('max60','2026-12-14',Array.from({length:60},(_,i)=>({weight:30,reps:12+i%3,seconds:15})));
 const capped=carry({...s,workouts:[maxHistory]},target,'last');
 ck(capped.exercise.sets===60&&capped.exercise.setDetails.at(0).kind==='warmup'&&capped.exercise.setDetails.at(-1).kind==='drop','last count expansion limited to 60 while preserving special sets');
 const actualRPE={...target,rpe:8};ck(carry(s,actualRPE).exercise.rpe===undefined,'changed summary measurement clears stale summary RPE');
 bad(()=>carry(s,{...target,exerciseId:'ex:other'}),'incorrect prescription exercise identity rejected');
 for(const [label,extra] of [['invalid minutes',{minutes:0}],['invalid type',{type:'Other'}],['slot mismatch',{slot:'2026-12-12'}]]){
   const invalid=make('invalid-'+label,'2026-12-14',[{weight:60,reps:20,seconds:15}],extra);
   ck(history({...s,workouts:[...s.workouts,invalid]})[0].workoutId==='new120','invalid workout metadata excluded '+label);
 }
 const todayA=make('today-a',today,[{weight:37,reps:9,seconds:15}],{seq9:1}),todayB=make('today-b',today,[{weight:38,reps:9,seconds:15}],{seq9:2});
 ck(history({...s,workouts:[todayB,todayA,...s.workouts]})[0].workoutId==='today-b','same-day ordering uses known sequence rather than array insertion');
 const noWarm={name,sets:1,weight:0,reps:null,seconds:15},mixedZero=make('mixed-zero','2026-12-14',[{weight:80,reps:0,seconds:15},{weight:20,reps:8,seconds:15}]),mixedCarry=carry({...s,workouts:[mixedZero]},noWarm,'last');
 ck(mixedCarry.exercise.sets===1&&mixedCarry.exercise.weight===20&&mixedCarry.exercise.reps===8,'zero-rep row does not inflate working count or become target');
 const lastState={...s,plan:{...p,templates:[{...p.templates[0],exercises:[open120,...p.templates[0].exercises.slice(1)]}],carryMode:'last'}},lastModel=r.trackingSessionStart197(lastState,today,today,'last200',lib),lastApplied=r.trackingCarrySession200(lastState,lastModel,today,true,lib);
 ck(lastApplied.model.exercises[0].targets.length===5&&lastApplied.model.exercises[0].targets[1].seconds===120&&lastApplied.model.exercises[0].rows[1].seconds===null,'last-mode expanded targets apply through replayable layout without actual fabrication');
 eq(JSON.stringify(s),raw,'history and carry do not mutate state or original plan');
}
{
 const ck=(v,l)=>check(v,'stage 11 progression '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const row=(reps=10,seconds=15,weight=30,rpe=7)=>({weight,reps,seconds,rpe}),cmp=(a,b)=>r.trackingCompare201('timed-reps',a,b),perf=(a)=>r.trackingPerformance201('timed-reps',a);
 eq([perf(row()).repsPerMinute,perf(row()).externalVolume,perf(row()).estimated1RM],[40,300,null],'rate, volume, no estimated 1RM');
 for(const [a,b,metric,delta] of [[row(),row(12),'fixed-duration-reps',2],[row(),row(10,12),'fixed-reps-speed',3],[row(),row(10,15,31),'fixed-reps-duration-load',1],[row(),row(10,15,29),'fixed-reps-duration-load',-1],[row(),row(9),'fixed-duration-reps',-1],[row(),row(),'fixed-duration-reps',0]]){
   const c=cmp(a,b);eq([c.metric,c.delta,c.direction,c.comparable],[metric,delta,delta>0?'improved':delta<0?'declined':'unchanged',true],metric+' '+delta);
 }
 const mixed=cmp(row(),row(20,30,40));eq([mixed.comparable,mixed.direction,mixed.rateDelta,mixed.volumeDelta],[false,'incomparable',0,500],'several changing dimensions are not an improvement claim');
 ck(!cmp(row(0),row(0,20)).comparable&&!cmp(row(0),row(0,15,40)).comparable,'zero-rep speed/load not performance evidence');
 ck(perf(row(0)).repsPerMinute===0,'zero reps preserved as actual');
 bad(()=>perf(row(10,0)),'reject zero duration');bad(()=>perf(row(null)),'reject incomplete reps');bad(()=>perf(row(10,15,-1)),'reject negative load');
 ck(r.trackingCompare201('timed',{weight:0,reps:90},{weight:0,reps:120}).delta===30,'static hold comparison');
 ck(r.trackingPerformance201('weighted',{weight:100,reps:10}).estimated1RM>100,'weighted estimate preserved');
 ck(r.trackingCompare201('assisted',{weight:30,reps:10},{weight:20,reps:10}).delta===10,'less assistance at fixed reps is improvement');
 ck(r.trackingPerformance201('assisted',{weight:20,reps:10}).estimated1RM===null,'no assisted weight estimate');
 const series=r.trackingPerformanceSeries201('timed-reps',[row(10,10),row(20,30)],[row(11,10),row(21,30)]);
 eq([series.before.repsPerMinute,series.after.repsPerMinute,series.comparable],[45,48,true],'aggregate pace uses total reps / total seconds');
 ck(!r.trackingPerformanceSeries201('timed-reps',[row()],[row(),row()]).comparable,'different set count not comparable');
 bad(()=>r.trackingPerformanceSeries201('timed-reps',[],[row()]),'reject empty series');
 const today='2026-12-15',base=r.get(),lib=r.exerciseLibrary(),name='Squat (timed-reps)',key=name.toLowerCase(),id='ex:'+key;
 const p={id:'progress201',name:'Progression',start:today,duration:2,cycle:['work','work'],carryMode:'prescribed',templates:[{id:'work',name:'Strength',exercises:[{name,sets:2,weight:30,reps:10,seconds:15}]}]};
 const make=(wid,date,rows,extra={})=>{const last=rows.at(-1);return {id:wid,date,planId:'old-campaign',slot:date,activity:'Strength',status124:'complete',minutes:25,type:'Strength',xp:25,notes:'',exercises:[{name,exerciseId:id,sets:rows.length,weight:last.weight,reps:last.reps,seconds:last.seconds,setDetails:rows.map((x,i)=>({...x,slot135:i}))}],...extra}};
 const prev=make('prev201','2026-12-12',[row(9),row(9)]),latest=make('latest201','2026-12-14',[row(),row()]);
 const s={...base,plan:p,workouts:[prev,latest],sessionDrafts:{},days:{},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'},loadProfiles124:{}},v6:{...base.v6,checkins:{}},v10:{...base.v10,rules:{}}},raw=JSON.stringify(s);
 const cfg={method:'double',low:6,high:12,step:1,rir:2},open=(a=s,date=today)=>r.trackingSessionStart197(a,date,today,'progress201',lib),propose=(a=s,m=open(a),rule=cfg,deload=false)=>r.trackingProgression201(a,m,0,today,rule,deload,lib),apply=(a,m,q,confirmed=true,rule=cfg)=>r.trackingApplyProgression201(a,m,0,q,today,confirmed,rule,false,lib);
 const m=open(),q=propose();eq([q.kind,q.actionable,q.changes],['reps',true,[{j:0,changes:{reps:11}},{j:1,changes:{reps:11}}]],'two recent comparable sessions suggest one additional rep');
 const applied=apply(s,m,q);ck(applied.exercises[0].targets.every(x=>x.reps===11&&x.seconds===15&&x.weight===30)&&applied.exercises[0].rows.every(x=>!x.done&&x.reps===null&&x.seconds===null&&x.weight===null),'accepted proposal changes only future targets not actual data');
 bad(()=>apply(s,m,q,false),'explicit confirmation required');
 const dropped={...s,workouts:[prev]};bad(()=>apply(dropped,m,q),'deleted source invalidates prior proposal');
 const tampered=structuredClone(q);tampered.changes[0].changes.reps=500;bad(()=>apply(s,m,tampered),'tampered proposal rejected');
 const changed=structuredClone(s);changed.workouts[1].exercises[0].setDetails[0].rpe=8;bad(()=>apply(changed,m,q),'changed historical effort requires fresh review');
 const cases=[
  ['partial',make('partial201','2026-12-14',[row(),row()],{status124:'partial',seq9:99})],
  ['recovery',make('recovery201','2026-12-14',[row(),row()],{deload124:true,seq9:99})],
  ['failure',make('failure201','2026-12-14',[{...row(),kind:'failure'},row()],{seq9:99})],
  ['high-effort',make('high201','2026-12-14',[row(10,15,30,9),row()],{seq9:99})],
  ['missing-effort',make('missing201','2026-12-14',[{weight:30,reps:10,seconds:15},row()],{seq9:99})],
  ['zero-reps',make('zero201','2026-12-14',[row(0),row()],{seq9:99})],
  ['different-working-set-count',make('count201','2026-12-14',[row()],{seq9:99})],
  ['noncomparable-or-declining',make('seconds201','2026-12-14',[row(10,20),row(10,20)],{seq9:99})],
  ['noncomparable-or-declining',make('decline201','2026-12-14',[row(8),row(8)],{seq9:99})],
  ['noncomparable-or-declining',make('load201','2026-12-14',[row(10,15,40),row(10,15,40)],{seq9:99})],
  ['invalid-or-missing-actual',make('noactual201','2026-12-14',[row()],{seq9:99,exercises:[],prescription126:{exercises:[{name}]}})],
  ['partial',make('unlogged201','2026-12-14',[row()],{seq9:99,status124:'partial',exercises:[],snapshot199:{model:{exercises:[{name}]}}})]
 ];
 for(const [reason,w] of cases){
   const a={...s,workouts:[prev,w]};const result=propose(a);eq([result.actionable,result.reason],[false,reason],'withhold '+reason+' '+w.id);
 }
 const previousPartial={...s,workouts:[{...prev,status124:'partial'},latest]};eq(propose(previousPartial).reason,'previous-partial','previous blocked observation not skipped');
 eq(propose({...s,workouts:[latest]}).reason,'two-comparable-sessions-required','single result insufficient');
 const sameDay={...s,workouts:[{...prev,date:'2026-12-14',slot:'2026-12-14',seq9:1},{...latest,seq9:2}]};eq(propose(sameDay).reason,'distinct-training-days-required','same day not two independent sessions');
 eq(propose(s,m,null).reason,'no-explicit-rule','no configured rule means no recommendation');
 eq(propose(s,m,{...cfg,method:'percent',percent:80}).reason,'percent-1rm-not-applicable','1RM percent rule does not apply to timed reps');
 eq(propose(s,m,{...cfg,high:501}).reason,'invalid-rule','invalid rule rejected');
 eq(propose(s,m,{...cfg,rir:4}).reason,'effort-limit','explicit RIR threshold gates progression');
 eq(propose(s,m,cfg,true).reason,'recovery','explicit deload protected');
 const lighter=structuredClone(s);lighter.plan.templates[0].name='Recovery technique';eq(propose(lighter).reason,'recovery','recovery template protected');
 const recoveryWeek={...s,plan:{...p,start:'2026-11-24',duration:23}};eq(propose(recoveryWeek).reason,'recovery','scheduled fourth week protected');
 eq(propose({...s,days:{[today]:{sleep:5}}}).reason,'readiness','short recorded sleep protects from increase');
 eq(propose({...s,v6:{...s.v6,checkins:{[today]:{energy:2,soreness:1}}}}).reason,'readiness','low recorded energy protects from increase');
 eq(propose(s,r.trackingSessionInput197(m,0,0,'weight',30,today)).reason,'session-input-entered','never overwrite actual input');
 eq(propose(s,open(s,'2026-12-16')).reason,'unavailable-session','future preview has no recommendation');
 const retarget=(changes)=>{const a=structuredClone(s);Object.assign(a.plan.templates[0].exercises[0],changes);return a};
 eq(propose(retarget({reps:11})).reason,'prescription-differs-from-evidence','different programmed target remains authoritative');
 eq(propose(retarget({reps:null})).reason,'optional-rep-goal','optional goal remains optional');
 const profile={...s,v9:{...s.v9,loadProfiles124:{[id]:{weight:null,repRange:true}}}};eq(propose(profile).reason,'rep-range-boundary','configured matching rep range preserved');
 const loadRule={...cfg,high:10},lq=propose(s,m,loadRule);eq([lq.kind,lq.changes],['load',[{j:0,changes:{weight:31}},{j:1,changes:{weight:31}}]],'at high reps conservative load-only increment');
 ck(apply(s,m,lq,true,loadRule).exercises[0].targets.every(x=>x.weight===31&&x.reps===10&&x.seconds===15),'load acceptance preserves reps and interval');
 eq(propose(s,m,{...loadRule,step:2}).reason,'review-load-increment','increment over five percent withheld');
 const storedRule={...s,v10:{...s.v10,rules:{[id]:cfg}}};ck(propose(storedRule,open(storedRule),null).kind==='reps','configured per-exercise rule read');
 const ammoName='Ammo-can lifts (timed-reps)',ammoKey=ammoName.toLowerCase(),ammo=structuredClone(s);ammo.plan.templates[0].exercises[0].name=ammoName;ammo.v9.trackingModes[ammoKey]='timed-reps';for(const w of ammo.workouts){w.exercises[0].name=ammoName;w.exercises[0].exerciseId='ex:'+ammoKey}
 eq(propose(ammo,open(ammo),loadRule).reason,'fixed-practice-load','ammo-can practice load not increased');
 const now=Date.parse(today+'T12:00:00Z'),opened=r.trackingOpen199(s,today,today,'draft201',lib),proposal=propose(s,opened.model),accepted=apply(s,opened.model,proposal),draft=JSON.parse(r.trackingDraftProposal199(s,accepted,{...opened.meta,minutes:20},opened.revision,opened.base,today,now,lib).next);
 const restored=r.trackingOpen199({...draft,workouts:[]},today,today,'restore201',lib);ck(restored.model.exercises[0].targets.every(x=>x.reps===11),'accepted targets replay without changing historical evidence');
 eq(propose(draft,m).reason,'stored-draft','fresh proposal cannot overwrite stored draft');
 bad(()=>apply(draft,m,q),'stored draft invalidates earlier unaccepted proposal');
 eq(JSON.stringify(s),raw,'comparison, proposals and acceptance leave input state unchanged');
}
{
 // Check actual workout controllers after activating, postponing and restoring a plan.
 const start='2026-12-31',lib=r.exerciseLibrary(),seed=r.trackingMigration208(r.records9(r.prepareBackup146(r.defaults())),start,lib).state;
 let serial=0;
 const token=()=>'calendar-'+(++serial),day=n=>r.shiftDate(start,n-1);
 const days=[{name:'Upper',exercises:[{name:'Bench Press',weight:0,reps:10,sets:3}]},...Array.from({length:6},()=>({name:'Rest',exercises:[]}))];
 const open=(s,date)=>r.trackingSessionController212(r.trackingSessionMemory212(s,date,lib),{date,today:date,library:lib,token:token(),newToken:token,now:()=>Date.parse(date+'T12:00:00Z')});
 for(const blocks of [false,true])for(const interval of [3,4,5,null]){
  const raw=r.split243(seed,days,70,'Calendar',start,lib,{deload:interval!==null,interval,blocks});
  const preview=r.trackingRoutinePreview206(seed,raw,{today:start,id:token(),start},lib);
  const state=JSON.parse(r.trackingRoutineActivate206(seed,preview,{today:start,confirmed:true},lib).next);
  const c=await open(state,start);
  c.change({action:'meta',values:{minutes:25}});
  for(let j=0;j<3;j++)c.change({action:'set',i:0,j,changes:{weight:140,reps:12,rpe:7},unit:'lb',done:true});
  const saved=(await c.saveWorkout({id:token(),confirmed:true})).state;
  for(const offset of interval===4?[0,1,7,14]:[0]){
   const shifted=offset?JSON.parse(r.accountChange242(saved,{action:'shift258',date:day(2),count:offset},start,lib).proposal.next):saved;
   const restored=r.trackingReadMap208(r.trackingPack208(shifted,start,lib),start,lib).state;
   for(let week=2;week<=10;week++){
    const date=day(1+7*(week-1)+offset),x=await open(restored,date),session=x.snapshot().session;
    const recovery=week%(interval??4)===0,label='calendar '+[blocks,interval,offset,week].join('/');
    check(session.meta.deload===(interval!==null&&recovery),label+' explicit deload');
    check(session.model.exercises[0].rows.every(row=>row.weight===(recovery?0:140)),label+' working weight');
    const proposal=x.progression(0);
    check(recovery?!proposal.actionable:proposal.actionable&&proposal.changes[0].changes.weight===145,label+' progression');
   }
  }
 }
}
{
 const today='2026-12-15',first='2026-12-08',lib=r.exerciseLibrary(),ck=(v,l)=>check(v,'bench memory '+l);
 const initial=r.trackingMigration208(r.records9(r.prepareBackup146(r.defaults())),today,lib).state;
 const plan={id:'bench-source',name:'Bench week',start:first,duration:8,programMode:true,carryMode:'prescribed',cycle:['a','','','','','','','b'],templates:[12,10].map((reps,k)=>({id:k?'b':'a',name:'Strength',exercises:['Bench Press','Barbell Row'].map(name=>({name,sets:3,weight:0,reps}))})),trackingModes139:{'bench press':'weighted','barbell row':'weighted'}};
 const raw=JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan});
 const pv=r.trackingRoutinePreview206(initial,raw,{today,id:'bench-test',start:first},lib);
 const state=JSON.parse(r.trackingRoutineActivate206(initial,pv,{today,confirmed:true},lib).next);
 let n=0;const token=()=>'bench-token-'+(++n),store=r.trackingSessionMemory212(state,today,lib);
 const open=(date=today,adapter=store)=>r.trackingSessionController212(adapter,{date,today,token:token(),library:lib,newToken:token,now:()=>Date.parse(date+'T12:00:00Z')});
 const a=await open(first);

 a.change({action:'meta',values:{minutes:25}});
 for(let j=0;j<3;j++)a.change({action:'set',i:0,j,changes:{weight:'140',reps:'12'},unit:'lb',done:true});
 for(let j=0;j<3;j++)a.change({action:'set',i:1,j,changes:{weight:'100',reps:'12'},unit:'lb',done:true});
 await a.saveWorkout({id:'bench-record',confirmed:true});

 // Lighten one exercise while retaining the other exercise's actuals and reviewed targets.
 const history=(await store.read()).state;
 for(const i of [0,1])for(const kind of ['plain','manual','pending','completed','same','approved','move','copy','full']){
  const db=r.trackingSessionMemory212(structuredClone(history),today,lib),c=await open(today,db);
  const other=1-i,weight=i?140:100,label=kind+' light '+i;
  const sets=x=>x.snapshot().session.model.exercises;
  ck(sets(c)[other].rows.every(row=>row.weight===weight),'prefilled '+label);
  if(kind==='manual')c.change({action:'layout',op:{action:'target',i:other,j:0,changes:{weight:111},confirmed:true}});
  if(['pending','completed','same'].includes(kind))c.change({action:'set',i:other,j:0,changes:{weight:String(kind==='pending'?111:weight),reps:'9'},unit:'lb',done:kind==='completed'});
  if(kind==='approved'||kind==='full')c.change({action:'progress',i:other,proposal:c.progression(other),confirmed:true});
  if(kind==='copy')c.change({action:'layout',op:{action:'copy',i:other,j:1}});
  if(kind==='full')c.change({action:'meta',values:{deload:true}});
  else c.change({action:'adjust258',i,kind:'light',confirmed:true});
  if(kind==='move')c.change({action:'layout',op:{action:'moveExercise',i:other,to:i}});
  const expected=sets(c),light=expected[kind==='move'?other:i];
  ck(kind==='full'?expected.every(e=>e.rows.every(x=>x.weight===0)):light.rows.length===2&&light.rows.every(x=>x.weight===(i?90:126)),'selected adjustment '+label);
  const verify=x=>{
   ck(x.snapshot().session.meta.deload&&!x.progression(0).actionable&&!x.progression(1).actionable,'recovery blocks progression '+label);
   ck(JSON.stringify(sets(x))===JSON.stringify(expected),'preserve exercise targets and inputs '+label)
  };
  await c.saveDraft();
  const d=await open(today,db);verify(d);
  await d.saveDraft();verify(await open(today,db));
  const restored=r.trackingReadMap208((await r.trackingBackupDecode209(await d.backup(),{today,library:lib})).map,today,lib).state;
  verify(await open(today,r.trackingSessionMemory212(restored,today,lib)))
 }
}
{
 const today='2026-12-15',first='2026-12-08',lib=r.exerciseLibrary(),ck=(v,l)=>check(v,'bench memory '+l);
 const initial=r.trackingMigration208(r.records9(r.prepareBackup146(r.defaults())),today,lib).state;
 const plan={id:'bench-source',name:'Bench week',start:first,duration:8,programMode:true,carryMode:'prescribed',cycle:['a','','','','','','','b'],templates:[12,10].map((reps,k)=>({id:k?'b':'a',name:'Strength',exercises:[{name:'Bench Press',sets:3,weight:0,reps}]})),trackingModes139:{'bench press':'weighted'}};
 const raw=JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan});
 const pv=r.trackingRoutinePreview206(initial,raw,{today,id:'bench-test',start:first},lib);
 const state=JSON.parse(r.trackingRoutineActivate206(initial,pv,{today,confirmed:true},lib).next);
 let n=0;const token=()=>'bench-token-'+(++n),store=r.trackingSessionMemory212(state,today,lib);
 const open=(date=today,adapter=store)=>r.trackingSessionController212(adapter,{date,today,token:token(),library:lib,newToken:token,now:()=>Date.parse(date+'T12:00:00Z')});
 const rows=c=>c.snapshot().session.model.exercises[0].rows;
 const a=await open(first);
 ck(rows(a).every(x=>x.weight===0)&&!a.progression(0).actionable,'first week has no invented history');
 a.change({action:'meta',values:{minutes:25}});
 for(let j=0;j<3;j++)a.change({action:'set',i:0,j,changes:{weight:'140',reps:'12'},unit:'lb',done:true});
 await a.saveWorkout({id:'bench-record',confirmed:true});
 const b=await open(),q=b.progression(0);
 ck(rows(b).every(x=>x.weight===140&&x.reps===10&&!x.done)&&!b.snapshot().dirty,'fresh unchecked 140 x 10 preserves reps');
 ck(q.actionable&&q.changes.length===3&&q.changes.every(x=>x.changes.weight===145),'separate 145 lb proposal');
 const reject=(fn,l)=>{let bad=false;try{fn()}catch{bad=true}ck(bad,l)};
 const variant=async change=>{const s=structuredClone(state);change(s);const memory=r.trackingSessionMemory212(s,today,lib),c=await open(first,memory);
 c.change({action:'meta',values:{minutes:20}});
 for(let j=0;j<3;j++)c.change({action:'set',i:0,j,changes:{weight:'140',reps:'12',rpe:s.name==='Hard'?'9':'8'},unit:'lb',done:true});
 await c.saveWorkout({id:'variant',confirmed:true});return open(today,memory)};
 for(const [label,weight,change] of [
  ['hard sets',140,s=>s.name='Hard'],
  ['fixed load',105,s=>s.plan.templates[1].exercises[0].weight=105],
  ['max',0,s=>s.plan.templates[1].exercises[0].reps=1],
  ['recovery',0,s=>s.plan.templates[1].name='Deload'],
  ['last performance stays manual',0,s=>s.plan.carryMode='last'],
  ['low readiness',140,s=>s.days[today]={sleep:5}],
  ['matching range',0,s=>s.v9.loadProfiles124={'ex:bench press':{weight:null,repRange:true}}]
 ]){
  const v=await variant(change);
  ck(rows(v)[0].weight===weight&&!v.progression(0).actionable,label+' protection')
 }
 for(const [label,weight,change] of [
  ['fixed',105,s=>s.plan.templates[1].exercises[0].weight=105],
  ['single',0,s=>s.plan.templates[1].exercises[0].reps=1],
  ['explicit max',0,s=>s.plan.templates[1].name='Bench 1-RM test'],
  ['fixed last mode',105,s=>{s.plan.carryMode='last';s.plan.templates[1].exercises[0].weight=105}],
  ['rest day',0,s=>s.days[today]={rest:true}]
 ]){
  const v=await variant(change),before=rows(v);
  v.change({action:'carry',confirmed:true});
  ck(rows(v).every(x=>x.weight===weight)&&JSON.stringify(before)===JSON.stringify(rows(v)),label+' protected on manual carry')
 }
 for(const mode of ['last','prescribed']){
  const s=structuredClone(state);s.plan.carryMode=mode;
  const lift=s.plan.templates[0];lift.name='1RM test';Object.assign(lift.exercises[0],{reps:1,sets:1});
  const memory=r.trackingSessionMemory212(s,today,lib),max=await open(first,memory);
  max.change({action:'meta',values:{minutes:25}});
  max.change({action:'set',i:0,j:0,changes:{weight:'200',reps:'1'},unit:'lb',done:true});
  await max.saveWorkout({id:'max-workout',confirmed:true});
  const normal=await open(today,memory);
  ck(rows(normal).every(x=>x.weight===0&&x.reps===10),'no auto max transfer '+mode);
  normal.change({action:'carry',confirmed:true});
  ck(rows(normal).every(x=>x.weight===0&&x.reps===10)&&!normal.progression(0).actionable,'no reviewed max transfer '+mode);
  ck(normal.snapshot().state.workouts.some(w=>w.id==='max-workout'&&w.exercises[0].weight===200),'max remains in records '+mode);
 }
 const marked=await open();
 marked.change({action:'progress',i:0,proposal:marked.progression(0),confirmed:true});
 marked.change({action:'set',i:0,j:0,changes:{weight:'135'},unit:'lb',done:true});
 marked.change({action:'set',i:0,j:1,changes:{weight:'130'},unit:'lb',done:false});
 marked.change({action:'meta',values:{deload:true}});
 ck(JSON.stringify(rows(marked).map(x=>[x.weight,x.done]))===JSON.stringify([[135,true],[130,false],[0,false]]),'deload after accepting increase preserves completed and manual rows');
 reject(()=>marked.change({action:'carry',confirmed:true}),'deload cannot refresh carry');
 const manual=await open();
 manual.change({action:'layout',op:{action:'target',i:0,j:1,changes:{weight:115},confirmed:true}});
 manual.change({action:'meta',values:{deload:true}});
 ck(rows(manual).map(x=>x.weight).join(',')==='0,115,0','manual target preserved');
 const withSingle=structuredClone(state);
 withSingle.plan.cycle[3]='single';
 withSingle.plan.templates.push({id:'single',name:'Strength',exercises:[{name:'Bench Press',sets:1,reps:1,weight:0}]});
 const historyStore=r.trackingSessionMemory212(withSingle,today,lib);
 for(const [date,count,weight] of [[first,3,140],['2026-12-11',1,200]]){
  const c=await open(date,historyStore);
  c.change({action:'meta',values:{minutes:25}});
  for(let j=0;j<count;j++)c.change({action:'set',i:0,j,changes:{weight:String(weight)},unit:'lb',done:true});
  await c.saveWorkout({id:'history-'+date,confirmed:true});
 }
 const afterSingle=await open(today,historyStore);
 ck(rows(afterSingle).every(x=>x.weight===140&&x.reps===10)&&!afterSingle.progression(0).actionable,'skip single for memory without using stale evidence to increase load');
 reject(()=>b.change({action:'progress',i:0,proposal:q,confirmed:false}),'explicit approval required');
 const d=await open();d.change({action:'meta',values:{deload:true}});
 ck(rows(d).every(x=>x.weight===0)&&!d.progression(0).actionable,'manual deload restores prescription');
 const e=await open();e.change({action:'carry',confirmed:true});ck(rows(e)[0].weight===140,'explicit carry remains available');
 const f=await open();f.change({action:'set',i:0,j:0,changes:{weight:'135'},unit:'lb',done:false});
 reject(()=>f.change({action:'progress',i:0,proposal:q,confirmed:true}),'entered weight protected');
 ck(rows(f)[0].weight===135&&!f.progression(0).actionable,'edited session keeps weight');
 b.change({action:'progress',i:0,proposal:q,confirmed:true});
 ck(rows(b).every(x=>x.weight===145&&x.reps===10&&!x.done)&&!b.progression(0).actionable,'accept only once with reps intact');
 await b.saveDraft();const restored=await open();
 ck(rows(restored).every(x=>x.weight===145&&x.reps===10&&!x.done)&&!restored.progression(0).actionable,'resume retains selected targets');
 restored.change({action:'meta',values:{deload:true}});
 ck(rows(restored).every(x=>x.weight===0&&!x.done&&x.reps===10),'resumed deload clears approved increase');
 await restored.saveDraft();
 const again=await open();
 ck(again.snapshot().session.meta.deload&&rows(again).every(x=>x.weight===0&&!x.done)&&!again.progression(0).actionable,'deload persists after second reopen');
}
{
 const today=r.day(),lib=r.exerciseLibrary(),assert=(ok,label)=>check(ok,'cycle integration '+label);
 for(const label of ['Practice PFT','CFT or home check']){
  const assessment={name:'W08 D051 - Strength deload / '+label,deload124:true};
  assert(r.recovery138(assessment)&&r.demand236(assessment)[1]===1.2,'assessment preserves conditioning fuel with strength deload '+label);
 }
 assert(r.demand236({name:'Deload CFT + upper body',deload124:true})[1]===.35,'regular deload fuel unchanged');
 assert(r.dayInstructions244('<span>text</span>').includes('&lt;span&gt;'),'program instructions escape HTML');
 let serial=0;const token=()=>'case240-'+(++serial);
 const start=r.shiftDate(today,-2);
 const schedule=(name='Easy Run',sets=1,reps=1,title='Easy aerobic endurance')=>JSON.stringify({format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan:{id:'source240',name:'Integration',duration:4,start,cycle:['a','a','b',''],programMode:true,carryMode:'prescribed',trackingModes139:{[name.toLowerCase()]:'weighted'},templates:[{id:'a',name:'Previous',exercises:[{name,sets:3,reps:6,weight:0}]},{id:'b',name:title,exercises:[{name,sets,reps,weight:0}]}]}});
 const activate=(s,raw,date)=>JSON.parse(r.trackingRoutineActivate206(s,r.trackingRoutinePreview206(s,raw,{today,id:token(),start:date},lib),{today,confirmed:true},lib).next);
 const initial=raw=>activate(r.trackingMigration208(r.records9(r.prepareBackup146(r.defaults())),today,lib).state,raw,start);
 const open=(db,date=today)=>r.trackingSessionController212(db,{today,date,library:lib,token:token(),newToken:token,now:()=>Date.parse(today+'T12:00:00Z')});
 const commit=async(c,weight=null,effort='8',deload=false)=>{
  c.change({action:'meta',values:{minutes:30,deload}});
  const rows=c.snapshot().session.model.exercises[0].rows;
  for(let j=0;j<rows.length;j++)c.change({action:'set',i:0,j,unit:'lb',changes:weight===null?{}:{weight:String(weight),rpe:effort},done:true});
  return (await c.saveWorkout({id:token(),confirmed:true})).state
 };
 for(const name of ['Easy Run','Run session','Practice PFT assessment','CFT assessment or home check','CFT movement session']){
  const db=r.trackingSessionMemory212(initial(schedule(name)),today,lib),c=await open(db);
  assert(c.snapshot().session.meta.type==='Cardio',name+' default activity');
  const saved=await commit(c);
  const reward=r.trackingReward205(saved,{today});
  assert(reward.totals.Cardio===30&&reward.totals.Strength===0&&reward.trusted,name+' XP');
  assert(!r.trackingPRRecords202(saved,today).length,name+' does not generate lifting records')
 }
 {
  const db=r.trackingSessionMemory212(initial(schedule('Easy Run',1,1,'3-mile run')),today,lib);
  const c=await open(db),run=r.runInput263('3','24:30','mi');
  let failed=false;try{c.change({action:'meta',values:{minutes:24,run263:run}})}catch{failed=true}
  assert(failed,'reject insufficient cardio minutes');
  c.change({action:'meta',values:{minutes:25,run263:run}});
  await c.saveDraft();
  const d=await open(db);
  assert(d.snapshot().session.meta.run263.seconds===1470,'linked run draft');
  d.change({action:'set',i:0,j:0,changes:{},unit:'lb',done:true});
  const id=token(),first=(await d.saveWorkout({id,confirmed:true})).state,key=first.workouts[0].planRun124;
  assert(first.v6.runs.length===1&&first.v6.runs[0].id===key&&first.v6.runs[0].miles===3&&r.trackingReward205(first,{today}).totals.Cardio===25,'one linked run and one award');
  assert(r.adherence263(first,today).includes('1/3 scheduled sessions completed · 0 partial · 2 missed'),'adherence excludes future sessions');
  const edit=await open(db);
  edit.change({action:'meta',values:{run263:r.runInput263('4.82803','24:00','km',run)}});
  const second=(await edit.saveWorkout({id,confirmed:true})).state;
  assert(second.v6.runs.length===1&&second.v6.runs[0].id===key&&second.v6.runs[0].seconds===1440&&second.v6.runs[0].miles===3,'editing updates same run, preserving precise distance');
  const restored=await r.trackingBackupDecode209(await r.trackingBackup209(r.trackingPack208(second,today,lib),{today,library:lib}),{today,library:lib});
  assert(r.trackingReadMap208(restored.map,today,lib).state.workouts[0].planRun124===key,'backup keeps linked run');
  const remove=await open(r.trackingSessionMemory212(second,today,lib));
  const req={id,expectedRecord:JSON.stringify(second.workouts[0]),confirmed:true};
  for(const expectedRun of [undefined,JSON.stringify(first.v6.runs[0])]){
   let rejected=false;
   try{await remove.deleteWorkout({...req,expectedRun})}catch{rejected=true}
   assert(rejected&&remove.snapshot().state.v6.runs.length===1,'require current attached run for deletion');
  }
  const deleted=(await remove.deleteWorkout({...req,expectedRun:JSON.stringify(second.v6.runs[0])})).state;
  assert(!deleted.v6.runs.length&&!deleted.workouts.length&&!r.trackingReward205(deleted,{today}).totals.Cardio,'delete both records and reconcile XP');
  const clear=await open(db);clear.change({action:'meta',values:{run263:null}});
  const last=(await clear.saveWorkout({id,confirmed:true})).state;
  assert(!last.v6.runs.length&&!last.workouts[0].planRun124&&last.workouts.length===1,'unlink without losing workout')
 }
 {
  const s=initial(schedule('Bench Press',1,8,'Upper')),cat=r.trackingCatalog195(s,lib),timed=cat.filter(e=>e.source==='timed-library');
  assert(timed.length===6,'all six first-use timed options offered');
  assert(cat.every(e=>r.muscleFor(e.name)===e.muscle),'workout catalog and muscle map agree');
  const variants=cat.filter(e=>/(?:curl|press|swing|extension|squat|deadlift|raise|lunge|row|fly|crunch|pull|carry|thrust|plank|pushdown|dip|pull-up|chin-up|pulldown|push-up|shrug|bridge)$/i.test(e.name))
   .map(e=>[e.name,e.name.replace(/y$/,'ie')+(/(?:ss|ch)$/i.test(e.name)?'es':'s')])
   .filter(([a,b])=>r.guide253(a)&&r.guide253(a)===r.guide253(b));
  assert(variants.length>=441,'plural exercise guide coverage');
  for(const [a,b] of variants)assert(r.muscleFor(a)===r.muscleFor(b),'same muscle for '+a+' and '+b);
  assert(r.muscleFor('Chinups')==='Back','compact chin-up spelling');
  // A third spelling must not select whichever weight was logged first.
  const triples=variants.filter(([a])=>a.includes('-')).map(([a,b])=>[a,b,a.replaceAll('-',' ')])
   .filter(names=>new Set(names.map(n=>r.identity126(s,n))).size===3&&names.every(n=>r.same256(r.identity126(s,n),r.identity126(s,names[0]))));
  assert(triples.length>=173,'third spelling coverage');
  async function aliasHistory278(batch,reverse,{same=false,differentBands=false,older=false,effort="7"}={}){
   const o=JSON.parse(schedule('Bench Press',1,10,'Training'));
   o.plan.cycle=['b','a','b',''];
   o.plan.trackingModes139=Object.fromEntries(batch.flat().map(n=>[n.toLowerCase(),'weighted']));
   const prior=batch.flatMap(([a,b])=>reverse?[b,a]:[a,b]);
   o.plan.templates[0].exercises=prior.map((name,j)=>({name,sets:1,reps:differentBands&&name===batch[Math.floor(j/2)][1]?10:12,weight:0}));
   o.plan.templates[1].exercises=batch.map(([,,name])=>({name,sets:1,reps:10,weight:0}));
   const db=r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib);
   const log=async(offset,template)=>{
    const c=await open(db,r.shiftDate(today,offset));
    template.exercises.forEach(({name,reps},i)=>{
     const weight=offset===-2?'80':same||name===batch[Math.floor(i/2)][0]?'100':'120';
     c.change({action:'set',i,j:0,unit:'lb',done:true,changes:{weight,reps:String(reps),rpe:offset===-1&&name===batch[Math.floor(i/2)][1]?effort:'7'}})
    });
    c.change({action:'meta',values:{minutes:30}});
    await c.saveWorkout({id:token(),confirmed:true});
    return c
   };
   if(older)await log(-2,o.plan.templates[1]);
   const c=await log(-1,o.plan.templates[0]),password=older?'ambiguous-history-test':null;
   return r.trackingReadMap208((await r.trackingBackupDecode209(await c.backup(password),{today,library:lib,password})).map,today,lib).state
  }
  for(const reverse of [false,true]){
   for(let i=0;i<triples.length;i+=10){
    const batch=triples.slice(i,i+10),x=await aliasHistory278(batch,reverse,{older:i===0});
    const m=(await open(r.trackingSessionMemory212(x,today,lib))).snapshot().session.model;
    const equal=await aliasHistory278(batch,reverse,{same:true,effort:'8'});
    const model=(await open(r.trackingSessionMemory212(equal,today,lib))).snapshot().session.model;
    for(const [j,[a,b,name]] of batch.entries()){
     const label=name+' reversed='+reverse;
     assert(model.exercises[j].rows[0].weight===100,'same load with different effort '+label);
     assert(r.trackingWorkingHistory200(equal,name,'weighted',{today,before:today})[0].rows[0].rpe===8,'retain higher effort '+label);
     assert(m.exercises[j].rows[0].weight===0,'no arbitrary or stale prefill '+label);
     assert(!r.trackingProgression201(x,m,j,today,null,false,lib).actionable,'no increase from conflicting weights '+label);
     const range={today,before:today};
     assert(r.trackingObservations201(x,name,'weighted',range)[0].reason==='ambiguous-history','conflict recorded '+label);
     for(const [exact,weight] of [[a,100],[b,120]])assert(r.trackingWorkingHistory200(x,exact,'weighted',range)[0].rows[0].weight===weight,'exact match survives '+exact+label)
    }
   }
   const names=['Chin-up','Chinups','Chin ups'],name=names[2],range={before:today,today};
   for(const effort of ['10','']){
    const x=await aliasHistory278([names],reverse,{same:true,effort});
    const model=(await open(r.trackingSessionMemory212(x,today,lib))).snapshot().session.model;
    assert(model.exercises[0].rows[0].weight===100,'preserve load regardless of effort '+effort);
    assert(!r.trackingProgression201(x,model,0,today,null,false,lib).actionable,'block high or missing effort '+effort)
   }
   for(const scenario of ['same','differentBands','conflicting']){
    const x=await aliasHistory278([names],reverse,{[scenario]:true,older:true});
    x.v9.loadProfiles124={[r.identity126(x,name)]:{weight:60,repRange:true}};
    const carry=(reps,policy='prescribed')=>r.trackingCarryExercise200(x,{name,weight:0,reps,sets:1},'weighted',{...range,policy}).exercise.weight;
    const history=r.trackingWorkingHistory200(x,name,'weighted',range),bands=r.bands261(history);
    if(scenario==='conflicting'){
     assert(carry(12)===0&&carry(12,'last')===0&&!bands[3],'conflict overrides profile and prior load '+reverse);
     assert(carry(10)===80,'unaffected older band '+reverse);
     assert(r.trackingPRRecords202(x,today).some(z=>z.metric==='fixed-reps-load'&&z.value===120),'preserve measured PR '+reverse)
    }else if(scenario==='same')assert(carry(12)===100&&bands[3].weight===100,'identical evidence safe '+reverse);
    else assert(carry(10)===120&&carry(12)===100&&bands[2].weight===120&&bands[3].weight===100,'resolve each band independently '+reverse)
   }
  }
  const memoryViews=[];
  for(const reverse of [false,true])for(const newer of [false,true]){
   const a='Bench Press',b='Bench Presses',target='Bench-Press',names=reverse?[b,a]:[a,b];
   const o=JSON.parse(schedule(target,1,10,'Training'));o.plan.cycle=['a','b','b',''];o.plan.trackingModes139=Object.fromEntries([a,b,target].map(n=>[n.toLowerCase(),'weighted']));
   o.plan.templates[0].exercises=names.map(name=>({name,sets:1,reps:12,weight:0}));
   const db=r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib);
   const w=await open(db,r.shiftDate(today,-2));names.forEach((name,i)=>w.change({action:'set',i,j:0,unit:'lb',done:true,changes:{weight:name===a?'100':'120',reps:'12',rpe:'7'}}));w.change({action:'meta',values:{minutes:10}});await w.saveWorkout({id:token(),confirmed:true});
   if(newer){const n=await open(db,r.shiftDate(today,-1));n.change({action:'set',i:0,j:0,unit:'lb',done:true,changes:{weight:'85',reps:'8',rpe:'7'}});n.change({action:'meta',values:{minutes:12}});await n.saveWorkout({id:token(),confirmed:true})}
   const latest=await open(db),x=r.trackingReadMap208((await r.trackingBackupDecode209(await latest.backup(),{today,library:lib})).map,today,lib).state;
   const nodes={},el={querySelectorAll:()=>[],querySelector:id=>(nodes[id]??={value:'',focus(){},scrollIntoView(){}})};
   r.lab243(el,x,today,lib,'memory',()=>{});
   const html=nodes['#result243'].innerHTML;
   assert(html.includes('Bench Press · 100 lb × 12 reps')&&html.includes('Bench Presses · 120 lb × 12 reps'),'show both measurements');
   assert(html.includes('11–15 reps · <strong>Multiple entries</strong> · '+r.shiftDate(today,-2)),'show conflict in its range');
   if(newer)assert(html.includes('7–10 reps · 85 lb'),'unrelated range remains visible');
   if(reverse)assert(html===memoryViews[+newer],'stable memory display');
   else memoryViews.push(html)
  }
  // The exact prior entry must still win when both spellings occur on one
  // day. Exercise both orders and different rep targets after recovery.
  for(let i=0;i<variants.length;i+=10){
   const pairs=variants.slice(i,i+10);
   const o=JSON.parse(schedule('Bench Press',1,8,'Training'));
   o.plan.cycle=['b','a','b',''];
   o.plan.trackingModes139=Object.fromEntries(pairs.flat().map(n=>[n.toLowerCase(),'weighted']));
   o.plan.templates[0].exercises=pairs.flatMap(([a,b],k)=>(k%2?[b,a]:[a,b]).map(name=>({name,sets:1,reps:name===a?12:8,weight:0})));
   o.plan.templates[1].exercises=pairs.map(([,name])=>({name,sets:1,reps:8,weight:0}));
   const db=r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib);
   const log=async(offset,template)=>{
    const c=await open(db,r.shiftDate(today,offset));
    template.exercises.forEach(({reps},j)=>c.change({action:'set',i:j,j:0,unit:'lb',done:true,changes:{weight:offset===-2?'20':reps===12?'30':'35',reps:String(reps),rpe:'7'}}));
    c.change({action:'meta',values:{minutes:30}});
    await c.saveWorkout({id:token(),confirmed:true});
    return c
   };
   if(i===0)await log(-2,o.plan.templates[1]);
   const c=await log(-1,o.plan.templates[0]),password=i===0?'exercise-history-recovery':null;
   const restored=r.trackingReadMap208((await r.trackingBackupDecode209(await c.backup(password),{today,library:lib,password})).map,today,lib).state;
   const next=await open(r.trackingSessionMemory212(restored,today,lib)),entries=next.snapshot().session.model.exercises;
   for(const [k,[a,b]] of pairs.entries()){
    assert(entries[k].rows[0].weight===35,'same-session alias prefill '+b);
    const profiled={...restored,v9:{...restored.v9,loadProfiles124:{[r.identity126(restored,b)]:{weight:null,repRange:true}}}};
    const history=r.trackingWorkingHistory200(profiled,b,'weighted',{before:today,today}),bands=r.bands261(history);
    assert(bands[2]?.weight===35&&bands[3]?.weight===30,'both weight bands after recovery '+b);
    for(const [name,reps,weight] of [[a,8,35],[b,12,30]]){
     const target={name,sets:1,reps,weight:0},range={before:today,today};
     const carry=r.trackingCarryExercise200(profiled,target,'weighted',range);
     assert(carry.exercise.weight===weight,'alternate rep band '+name+' '+reps);
     const hit=r.trackingObservations201(profiled,name,'weighted',{...range,targetReps:reps})[0];
     assert(hit.reason===null&&hit.rows.length===1&&hit.rows[0].weight===weight,'progression matches carry '+name+' '+reps)
    }
    if(k===0)for(const [name,weight,reps] of [[a,30,12],[b,35,8]]){
     const latest=r.trackingObservations201(restored,name,'weighted',{before:today,today})[0];
     assert(latest.reason===null&&latest.rows[0].weight===weight&&latest.rows[0].reps===reps,'exact progression entry '+name)
    }
   }
  }
  // Failure and effort apply to the entire movement, even when the remembered
  // load comes from another spelling. Distinct movements remain independent.
  for(const alternate of ['Bench Presses','Incline Bench Press'])for(const kind of ['failure','high','normal'])for(const reverse of [false,true]){
   const name='Bench Press',o=JSON.parse(schedule(name,1,10,'Training'));
   o.plan.cycle=['','a','b',''];o.plan.trackingModes139={[name.toLowerCase()]:'weighted',[alternate.toLowerCase()]:'weighted'};
   const names=reverse?[alternate,name]:[name,alternate];
   o.plan.templates[0].exercises=names.map(name=>({name,sets:1,reps:12,weight:0}));
   const db=r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib),c=await open(db,r.shiftDate(today,-1));
   names.forEach((entry,i)=>{
    const failed=entry===alternate&&kind==='failure';
    c.change({action:'set',i,j:0,unit:'lb',done:true,changes:{weight:'100',reps:failed?'9':'12',rpe:entry===alternate&&kind!=='normal'?'10':'7',...(failed?{kind:'failure'}:{})}})
   });
   c.change({action:'meta',values:{minutes:10}});await c.saveWorkout({id:token(),confirmed:true});
   const x=r.trackingReadMap208((await r.trackingBackupDecode209(await c.backup(),{today,library:lib})).map,today,lib).state;
   const d=await open(r.trackingSessionMemory212(x,today,lib)),m=d.snapshot().session.model;
   const p=r.trackingProgression201(x,m,0,today,null,false,lib),block=alternate==='Bench Presses'&&kind!=='normal';
   assert(block?!p.actionable:p.changes?.[0]?.changes?.weight===105,'combined progression check '+alternate+' '+kind+' '+reverse);
   if(block){
    const prior=r.trackingObservations201(x,name,'weighted',{before:today,today})[0];
    assert(prior.reason===(kind==='failure'?'failure':'high-effort'),'alternate spelling effort signal '+kind+' '+reverse);
    assert(!r.trackingProgression201(x,m,0,today,null,false,lib,true).actionable,'no rep increase after '+kind+' '+reverse)
   }
  }
  for(const [first,second,miles,t] of [['1/2 mile run','0.5 mile run',.5,250],['Half mile run','½ mile run',.5,250],['4 × 400 m run','4x400m run',1600/1609.344,480],['3-mile run','3 mile run',3,1500]]){
   const names=[first,second].map(n=>n+' (timed)');
   const o=JSON.parse(schedule(names[1],1,t,'Training'));
   o.plan.cycle=['','a','b',''];o.plan.trackingModes139=Object.fromEntries(names.map(name=>[name.toLowerCase(),'timed']));
   o.plan.templates[0].exercises=[{name:names[0],sets:1,reps:t,weight:0}];
   const db=r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib);
   for(const j of [0,1]){
    const c=await open(db,r.shiftDate(today,j-1)),seconds=t-j*12;
    c.change({action:'set',i:0,j:0,unit:'lb',done:true,changes:{seconds:String(seconds)}});
    c.change({action:'meta',values:{minutes:Math.ceil(t/60),run263:{seconds,miles}}});
    await c.saveWorkout({id:token(),confirmed:true});
    assert(c.takeNotices().filter(n=>n.kind==='personal-record').length===j,'only alert on improvement '+names[j]);
    if(j){
     const x=r.trackingReadMap208((await r.trackingBackupDecode209(await c.backup(),{today,library:lib})).map,today,lib).state;
     const records=r.trackingPRRecords202(x,today);
     assert(records.length===1&&records[0].value===seconds,'single restored run record '+second);
     for(const name of names){
      const points=r.trackingChart203(x,{name,mode:'timed',from:r.shiftDate(today,-1),today,metric:'holdSeconds'});
      assert(points[0].value===t&&points[1].value===seconds,'continuous run chart '+name)
     }
    }
   }
  }
  for(const [a,b] of [['Easy Run','Tempo Run'],['4 x 400 m run','1600 m run'],['PFT 3-mile run','3 mile run'],['1/2 mile run','1/2 km run']])
   assert(!r.same256(r.identity126(s,a+' (timed)'),r.identity126(s,b+' (timed)')),'preserve distinct run '+a+' versus '+b);
  for(const [a,b] of variants)assert(r.same256(r.identity126(s,a),r.identity126(s,b)),'shared history for '+a+' and '+b);
  for(const [a,b] of [['Bench Press','Incline Bench Press'],['Chinups','Pullups'],['Pull-ups','Pull-ups (timed-reps)'],['Kettlebell Swing','Dumbbell Swing'],['Cable Curl','Hammer Curl'],['Custom Curl','Custom Curls']])
   assert(!r.same256(r.identity126(s,a),r.identity126(s,b)),'separate records for '+a+' and '+b);
  for(const [a,b] of [['Chin-up','Chinups'],['Bench Press','Bench Presses'],['Kettlebell Swings','Kettlebell Swing'],['Reverse Hyperextension','Reverse Hyperextensions']]){
   const o=JSON.parse(schedule(b,1,8,'Training')),yesterday=r.shiftDate(today,-1);
   o.plan.cycle=['','a','b',''];o.plan.trackingModes139={[a.toLowerCase()]:'weighted',[b.toLowerCase()]:'weighted'};
   o.plan.templates[0].exercises=[{name:a,sets:1,reps:8,weight:0}];
   const db=r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib);
   const log=async(c,weight)=>{
    c.change({action:'set',i:0,j:0,unit:'lb',done:true,changes:{weight,reps:'8'}});
    c.change({action:'meta',values:{minutes:10}});
    await c.saveWorkout({id:token(),confirmed:true})
   };
   await log(await open(db,yesterday),'30');
   const d=await open(db);
   assert(d.snapshot().session.model.exercises[0].rows[0].weight===30,'carry across spellings '+b);
   await log(d,'35');
   assert(d.takeNotices().some(x=>x.kind==='personal-record'),'record notice '+b);
   const x=r.trackingReadMap208((await r.trackingBackupDecode209(await d.backup(),{today,library:lib})).map,today,lib).state;
   const records=r.trackingPRRecords202(x,today).filter(x=>x.metric==='fixed-reps-load');
   assert(records.length===1&&records[0].value===35,'single restored record '+b);
   const points=r.trackingChart203(x,{name:b,mode:'weighted',from:yesterday,today,metric:'maxExternalLoadLb'});
   assert(points[0].value===30&&points[1].value===35,'continuous graph '+b)
  }
  for(const e of timed)for(const replace of [false,true]){
   const db=r.trackingSessionMemory212(s,today,lib),c=await open(db),session=c.snapshot().session,key=e.name.toLowerCase(),i=replace?0:1;
   const exercise=replace?r.substitute260(s,session,0,e,today):r.add261(s,session,e,today);
   const op={...(replace?{action:'substitute',i:0,confirmed:true}:{action:'addExercise'}),exercise,mode:e.mode};
   c.change({action:'layout',op});
   c.progression(i,true);
   assert(!c.snapshot().state.v9.trackingModes?.[key],'no first-use write before save '+e.name);
   c.change({action:'meta',values:{minutes:25}});
   if(!replace)c.change({action:'set',i:0,j:0,unit:'lb',done:true,changes:{weight:'100'}});
   c.change({action:'set',i,j:0,unit:'lb',done:true,changes:{weight:'0',reps:'8',seconds:'30'}});
   await c.saveDraft();
   const d=await open(db);
   assert(d.snapshot().state.v9.trackingModes[key]===e.mode&&d.snapshot().session.model.exercises[i].mode===e.mode,'reopen '+op.action+' '+e.name);
   const saved=(await d.saveWorkout({id:token(),confirmed:true})).state;
   const backup=await r.trackingBackup209(r.trackingPack208(saved,today,lib),{today,library:lib});
   const restored=r.trackingReadMap208((await r.trackingBackupDecode209(backup,{today,library:lib})).map,today,lib).state;
   const x=r.trackingHistory203(restored,{today,from:today}).workouts[0].exercises[i];
   const chart=metric=>r.trackingChart203(restored,{today,from:today,mode:e.mode,name:e.name,metric})[0]?.value;
   assert(x.mode===e.mode&&x.name===e.name&&chart('timedReps')===8&&chart('timedSeconds')===30,'restore measured timed history '+e.name);
   const reward=r.trackingReward205(restored,{today});
   assert(reward.trusted&&reward.totals.Strength===25,'restored workout earns XP once '+e.name);
   const legacy=structuredClone(s);
   legacy.v9.trackingModes={...legacy.v9.trackingModes,[key]:'weighted'};
   let rejected=false;
   try{r.trackingLayoutApply198(legacy,session.model,op,today,lib)}catch{rejected=true}
   assert(rejected&&legacy.v9.trackingModes[key]==='weighted','protect existing weighted identity '+e.name)
  }
 }
 {
  const s=initial(schedule()),existing=r.trackingCatalog195(s,lib);
  const catalog=r.trackingCatalog195(r.trackingMigration208(r.records9(r.prepareBackup146(r.defaults())),today,lib).state,lib);
  assert(r.trackingSearch195(existing,{query:'Easy Run',mode:'weighted'})[0].name==='easy run','keep saved run mode');
  assert(r.trackingSearch195(existing,{query:'Easy Run',mode:'timed'})[0].name==='Easy Run (timed)','also offer duration entry');
  // Save, restore and reopen the next day's workout with the original spelling intact.
  async function protectedSession281(name,title,rows,nextReps){
   const o=JSON.parse(schedule(name,1,nextReps,'Training'));
   o.plan.cycle=['','a','b',''];
   o.plan.templates[0].name=title;
   const last=rows.at(-1);
   o.plan.templates[0].exercises=[{name,sets:rows.length,reps:last.reps,weight:last.weight,setDetails:rows}];
   const db=r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib);
   const workout=await open(db,r.shiftDate(today,-1));
   rows.forEach(({weight,reps,kind},j)=>workout.change({action:'set',i:0,j,unit:'lb',done:true,
    changes:{weight:String(weight),reps:String(reps),rpe:kind==='top'?'10':'7',...(kind?{kind}:{})}}));
   workout.change({action:'meta',values:{minutes:15}});
   await workout.saveWorkout({id:token(),confirmed:true});
   const x=r.trackingReadMap208((await r.trackingBackupDecode209(await workout.backup(),{today,library:lib})).map,today,lib).state;
   assert(x.workouts[0].exercises[0].name===name,'original saved name '+name);
   const model=(await open(r.trackingSessionMemory212(x,today,lib))).snapshot().session.model;
   const rule={method:'double',low:6,high:12,step:1,rir:2};
   return [model.exercises[0].rows[0].weight,r.trackingProgression201(x,model,0,today,rule,false,lib)]
  }
  const matchedCycle={matched236:true,ceiling236:3200,train:{calories:2520,protein:150,carbs:300,fat:80},rest:{calories:2280,protein:150,carbs:240,fat:80}};
  const fuelFor=(name,exercise,reps)=>r.target236(matchedCycle,{name,exercises:[{name:exercise,reps,sets:1,weight:reps===1?155:30}]});
  for(const sep of ['',' ','-','‐','‑','‒','–','—','_','−','.','/',':','·']){

   const name='Ammo'+sep+'Can Lift',title='Bench 1'+sep+'RM';
   const joined=name.replace('Can Lift','CanLift');
   for(const movement of [name,joined]){
    const fuel=fuelFor('Training',movement,12);
    assert(fuel.calories===2568&&fuel.carbs===312,'conditioning fuel '+movement)
   }
   for(const label of [title,'Bench one'+sep+'rep'+sep+'maximum']){
    const fuel=fuelFor(label,'Bench Press',1);
    assert(fuel.calories===2484&&fuel.carbs===291,'max fuel without a top set '+label)
   }
   const [compactLoad,compactProposal]=await protectedSession281(joined,'Training',[{weight:30,reps:12}],10);
   assert(compactLoad===0&&!compactProposal.actionable,'preserve compact ammo-can protection '+joined);
   const [weight,proposal]=await protectedSession281(name,'Training',[{weight:30,reps:12}],10);
   assert(weight===0&&!proposal.actionable,'fixed ammo-can load '+name);
   const [next,after]=await protectedSession281('Bench Press',title,[{weight:100,reps:5},{weight:130,reps:3},{weight:160,reps:1,kind:'top'}],3);
   assert(next===0&&!after.actionable,'exclude all test rows '+title);
   for(const q of [name,joined,name+'s','Timed '+name+'s',name+'s timed',name+'s (timed)',name+'s (timed-reps)']){
    const expected=/timed/i.test(q)?'Ammo-can lifts (timed-reps)':'Ammo Can Lift';
    assert(r.muscleFor(q)==='Shoulders'&&r.guide253(q)===expected,'ammo-can guide and muscle '+q);
    assert(r.guideChoices268(q)[0]?.title===expected,'ammo-can guide search '+q);
    assert(r.trackingSearch195(catalog,{query:q})[0]?.name===expected,'ammo-can workout search '+q);
    assert(r.find243(s,q,true).some(hit=>hit.route?.name===expected),'ammo-can global search '+q)
   }
  }
  assert(fuelFor('Training','Bench Press',1).calories===2532,'ordinary low reps remain strength');
  assert(fuelFor('Deload 1-RM','Bench Press',1).calories===2364,'deload takes priority');
  assert(r.demand236({name:'CFT assessment'})[0]==='Conditioning','assessment remains conditioning');
  assert(r.target236({...matchedCycle,matched236:false},{name:'Bench 1-RM'}).calories===2520,'manual targets unchanged');
  const [normalLoad,normalProposal]=await protectedSession281('Bench Press','Training',[{weight:30,reps:12}],10);
  assert(normalLoad===30&&normalProposal.changes?.[0].changes.weight===31,'ordinary load increase remains available');
  const timedEntries=catalog.filter(e=>e.mode==='timed-reps');
  assert(timedEntries.length>=6,'timed exercise coverage');
  // An open interval may inherit a regular load, never a max-test result.
  for(const mode of ['prescribed','last'])for(const title of ['1RM','1RM Test','Training']){
   const names=timedEntries.map(e=>e.name),o=JSON.parse(schedule(names[0],1,10,'Training'));
   o.plan.carryMode=mode;o.plan.cycle=['','a','b',''];
   o.plan.templates[0].name=title;
   o.plan.trackingModes139=Object.fromEntries(names.map(n=>[n.toLowerCase(),'timed-reps']));
   for(const t of o.plan.templates)t.exercises=names.map(name=>({name,sets:1,weight:0,reps:10,seconds:30}));
   const state=initial(JSON.stringify(o));state.v9.preferences={...state.v9.preferences,carryDefault122:mode};
   const db=r.trackingSessionMemory212(state,today,lib),prev=await open(db,r.shiftDate(today,-1));
   names.forEach((_,i)=>prev.change({action:'set',i,j:0,unit:'lb',done:true,changes:{weight:'15',reps:'12',seconds:'30',rpe:'7'}}));
   prev.change({action:'meta',values:{minutes:30}});await prev.saveWorkout({id:token(),confirmed:true});
   const x=r.trackingReadMap208((await r.trackingBackupDecode209(await prev.backup(),{today,library:lib})).map,today,lib).state;
   const current=await open(db);
   current.change({action:'carry',confirmed:true});
   const verify=c=>c.snapshot().session.model.exercises.forEach(e=>{
    const expected=title==='Training'&&!/ammo/i.test(e.name)?15:0;
    const [t]=e.targets;
    assert(e.targets.length===1&&t.weight===expected&&t.reps===10&&t.seconds===30,'timed history '+title+' '+mode+' '+e.name)
   });
   verify(current);await current.saveDraft();verify(await open(db));
   // Recreate a pre-filter draft, including a pending attempt equal to the test weight.
   const session=r.trackingOpen199(x,today,today,token(),lib);
   let m=session.model;
   names.forEach((name,i)=>{
    if(!/ammo/i.test(name))m=r.trackingLayoutApply198(x,m,{action:'carry',i,policy:mode,targets:[{weight:15,reps:10,seconds:30}]},today,lib)
   });
   const k=names.findIndex(n=>!/ammo/i.test(n));
   m=r.trackingSessionInput197(m,k,0,'weight',15,today);
   const saved=JSON.parse(r.trackingDraftProposal199(x,m,session.meta,session.revision,session.base,today,Date.parse(today+'T12:00:00Z'),lib).next);
   const recovered=await open(r.trackingSessionMemory212(saved,today,lib));
   verify(recovered);
   assert(recovered.snapshot().session.model.exercises[k].rows[0].weight===15,'keep pending attempt on test cleanup');
  }
  // Legacy drafts have no source IDs. Compare a max test with independent training evidence.
  for(const mode of ['prescribed','last'])for(const [reps,weight,seconds,keep,repRange=false] of [
   [0,15,30,false],[12,15,30,true],[12,20,30,false],
   [12,15,60,false],[0,20,30,false],[1,15,30,true],
   // Imported timed profiles can have rep-range memory enabled. Ten reps belongs to 7–10.
   [0,15,30,false,true],[12,15,30,false,true],[10,15,30,true,true],
   [12,15,60,false,true],[7,15,30,true,true],[1,15,30,false,true]
  ]){
   const names=timedEntries.map(e=>e.name).filter(n=>!/ammo/i.test(n));
   const o=JSON.parse(schedule(names[0],3,10,'Training'));
   o.plan.carryMode=mode;o.plan.cycle=['a','c','b',''];
   o.plan.templates[0].name='1RM Test';
   o.plan.templates.push({id:'c',name:'Regular training'});
   o.plan.trackingModes139=Object.fromEntries(names.map(n=>[n.toLowerCase(),'timed-reps']));
   for(const t of o.plan.templates)t.exercises=names.map(name=>({name,sets:t.id==='b'?3:1,weight:0,reps:10,seconds:t.id==='c'?seconds:30}));
   const state=initial(JSON.stringify(o)),db=r.trackingSessionMemory212(state,today,lib);
   let prev;
   for(const [date,w,n,s] of [[start,15,repRange?10:12,30],[r.shiftDate(today,-1),weight,reps,seconds]]){
    prev=await open(db,date);
    names.forEach((_,i)=>prev.change({action:'set',i,j:0,unit:'lb',done:true,changes:{weight:String(w),reps:String(n),seconds:String(s),rpe:'7'}}));
    prev.change({action:'meta',values:{minutes:20}});await prev.saveWorkout({id:token(),confirmed:true})
   }
   const x=r.trackingReadMap208((await r.trackingBackupDecode209(await prev.backup(),{today,library:lib})).map,today,lib).state;
   if(repRange){
    x.v9.loadProfiles124=Object.fromEntries(names.map(n=>[r.identity126(x,n),{weight:null,repRange:true}]));
    const fresh=await open(r.trackingSessionMemory212(x,today,lib));
    fresh.change({action:'carry',confirmed:true});
    assert(fresh.snapshot().session.model.exercises.every(e=>e.targets.every(t=>t.weight===(keep?15:0))),'fresh rep-range carry '+[mode,reps,seconds])
   }
   const session=r.trackingOpen199(x,today,today,token(),lib);
   let m=session.model;
   names.forEach((_,i)=>{
    m=r.trackingLayoutApply198(x,m,{action:'carry',i,policy:mode,targets:Array.from({length:3},()=>({weight:15,reps:10,seconds:30}))},today,lib);
   });
   names.forEach((_,i)=>{
    m=r.trackingLayoutApply198(x,m,{action:'target',i,j:2,unit:'lb',changes:{weight:17},confirmed:true},today,lib);
    for(const j of [0,1])for(const [field,value] of Object.entries({weight:15,reps:0,seconds:30,done:j===0}))m=r.trackingSessionInput197(m,i,j,field,value,today)
   });
   const saved=JSON.parse(r.trackingDraftProposal199(x,m,{...session.meta,minutes:10},session.revision,session.base,today,Date.parse(today+'T12:00:00Z'),lib).next);
   const memory=r.trackingSessionMemory212(saved,today,lib),draft=await open(memory);
   const verify=c=>c.snapshot().session.model.exercises.forEach(({name,targets,rows},i)=>{
    const label=[name,mode,reps,weight,seconds,repRange].join(' ');
    assert(targets.every((t,j)=>t.weight===(j===2?17:keep?15:0)&&t.reps===10&&t.seconds===30),'legacy training evidence '+label);
    assert(JSON.stringify(rows)===JSON.stringify(m.exercises[i].rows),'retain completed and pending attempts '+label)
   });
   verify(draft);await draft.saveDraft();verify(await open(memory));
   if(repRange){
    const restored=r.trackingReadMap208((await r.trackingBackupDecode209(await draft.backup(),{today,library:lib})).map,today,lib).state;
    verify(await open(r.trackingSessionMemory212(restored,today,lib)))
   }
  }
  // A previous sprint must never replace a programmed two-minute effort.
  for(const mode of ['prescribed','last'])for(const previousSeconds of [30,120]){
   const names=timedEntries.map(e=>e.name),o=JSON.parse(schedule(names[0],1,10,'Training'));
   o.plan.carryMode=mode;o.plan.cycle=['','a','b',''];
   o.plan.trackingModes139=Object.fromEntries(names.map(n=>[n.toLowerCase(),'timed-reps']));
   for(const [i,t] of o.plan.templates.entries())t.exercises=names.map(name=>({name,sets:1,weight:i?30:35,reps:i?100:80,seconds:i?120:previousSeconds}));
   const state=initial(JSON.stringify(o));state.v9.preferences={...state.v9.preferences,carryDefault122:mode};
   const db=r.trackingSessionMemory212(state,today,lib),prev=await open(db,r.shiftDate(today,-1));
   names.forEach((_,i)=>prev.change({action:'set',i,j:0,unit:'lb',done:true,changes:{weight:'35',reps:'80',seconds:String(previousSeconds),rpe:'7'}}));
   prev.change({action:'meta',values:{minutes:30}});await prev.saveWorkout({id:token(),confirmed:true});
   const current=await open(db);
   const verify=(c,step)=>c.snapshot().session.model.exercises.forEach(e=>{
    const [t]=e.targets;
    assert(e.targets.length===1&&t.weight===30&&t.reps===100&&t.seconds===120,step+' '+e.name+' '+mode+' '+previousSeconds)
   });
   verify(current,'new session');
   current.change({action:'carry',confirmed:true});verify(current,'reviewed memory');
   await current.saveDraft();verify(await open(db),'reopened draft');
   const x=r.trackingReadMap208((await r.trackingBackupDecode209(await current.backup(),{today,library:lib})).map,today,lib).state;
   const restored=await open(r.trackingSessionMemory212(x,today,lib));verify(restored,'backup restore');
   restored.change({action:'layout',op:{action:'target',i:0,j:0,changes:{weight:25,seconds:90,reps:60},confirmed:true}});
   const edited=restored.snapshot().session.model.exercises[0].targets[0];
   assert(edited.weight===25&&edited.seconds===90&&edited.reps===60,'explicit target edits available');
  }
  // Draft operations saved by earlier versions may encode a conflicting carry.
  {
   const name='Ammo-can lifts (timed-reps)',o=JSON.parse(schedule(name,1,100,'Training'));
   o.plan.trackingModes139={[name.toLowerCase()]:'timed-reps'};
   for(const t of o.plan.templates)t.exercises=[{name,sets:3,weight:30,reps:100,seconds:120}];
   const state=initial(JSON.stringify(o)),session=r.trackingOpen199(state,today,today,token(),lib);
   let m=r.trackingLayoutApply198(state,session.model,{action:'carry',i:0,policy:'last',targets:Array.from({length:3},()=>({weight:35,reps:80,seconds:30}))},today,lib);
   m=r.trackingLayoutApply198(state,m,{action:'target',i:0,j:2,unit:'lb',changes:{weight:28,reps:70,seconds:90},confirmed:true},today,lib);
   for(const j of [0,1])for(const [field,value] of Object.entries({weight:35,reps:80,seconds:30,done:j===0}))m=r.trackingSessionInput197(m,0,j,field,value,today);
   const saved=JSON.parse(r.trackingDraftProposal199(state,m,{...session.meta,minutes:10},session.revision,session.base,today,Date.parse(today+'T12:00:00Z'),lib).next);
   const db=r.trackingSessionMemory212(saved,today,lib),draft=await open(db);
   const verify=c=>{
    const {targets,rows}=c.snapshot().session.model.exercises[0];
    assert(targets.slice(0,2).every(t=>t.weight===30&&t.reps===100&&t.seconds===120),'repair old remembered targets');
    assert(rows[0].done&&!rows[1].done&&rows.slice(0,2).every(t=>t.weight===35&&t.reps===80&&t.seconds===30),'preserve completed and pending actuals');
    assert(targets[2].weight===28&&targets[2].reps===70&&targets[2].seconds===90,'keep manual target on repair')
   };
   verify(draft);await draft.saveDraft();verify(await open(db))
  }
  for(const {name,muscle} of timedEntries){
   const base=name.replace(' (timed-reps)','');
   for(const query of ['Timed '+base,base+' timed',base+' (timed)',name]){
    assert(r.guide253(query)===name,'automatic timed illustration '+query);
    assert(r.guideChoices268(query,muscle)[0]?.title===name,'filtered timed guide '+query);
    assert(r.muscleFor(query)===muscle,'timed primary group '+query);
    assert(r.trackingSearch195(catalog,{query})[0]?.name===name,'timed workout search '+query);
    assert(r.find243(s,query,true).some(x=>x.route?.name===name),'timed account search '+query);
    assert(!r.trackingSearch195(catalog,{query,mode:'timed'}).some(e=>e.mode==='timed-reps'),'respect duration filter '+query)
   }
  }
  for(const title of r.demos252){
   const group=r.guideGroup268(title);
   assert(!!group,'guide muscle '+title);
   assert(r.guideChoices268(title)[0]?.title===title,'exact guide '+title);
   assert(r.guideChoices268(title,group)[0]?.title===title,'filtered guide '+title);
   const first=r.trackingSearch195(catalog,{query:title})[0];
   assert(first&&first.muscle===group,'matching workout choice '+title)
  }
  for(const [query,title] of [['Cable Crunches','Cable Crunch'],['Chin-ups','Chin-up'],['Hanging Knee Tucks','Hanging Knee Tuck'],['Dumbbell Curls','Dumbbell Curl'],['Pullups','Pull-up'],['Pushups','Push-up']]){
   assert(r.guideChoices268(query)[0]?.title===title,'plural guide '+query);
   assert(r.trackingSearch195(catalog,{query}).length>0,'plural exercise '+query);
   assert(r.find243(s,query,true).some(x=>x.route?.kind==='exercise'),'plural global '+query)
  }
  assert(r.trackingSearch195(catalog,{query:'Assisted Pull-up'})[0]?.mode==='assisted','assistance preserved');
  const raw=JSON.stringify(catalog);
  for(const [name,q] of [['Pull-up','Pullups'],['Pull-up','Pull-ups'],['Push-up','Pushups'],['Barbell Forearm Twist','Barbell Twist']]){
   s.workouts=[{id:'lookup',date:today,activity:'Strength',exercises:[{name,sets:1,reps:8}]}];
   assert(r.find243(s,q,true).some(x=>x.route?.id==='lookup'),'history alias '+q);
   assert(r.trackingSearch195(catalog,{query:q}).some(e=>r.exerciseMatch267(e.name,name.toLowerCase())),'catalog alias '+q);
  }
  for(const name of ['Barbell Forearm Twist','Reverse Wrist Curl','Cable Wrist Curl','Reverse Cable Wrist Curl','Military Press']){
   assert(catalog.filter(e=>e.name===name).length===1,'selectable guide '+name);
  }
  assert(r.trackingSearch195(catalog,{query:'Plank'})[0].mode==='timed','hold first');
  assert(r.trackingSearch195(catalog,{query:'Plank',mode:'weighted'}).some(e=>e.name==='Plank')&&raw===JSON.stringify(catalog),'weighted plank and original catalog retained');
  const plot=r.plot258({unit:'lb',points:[{date:start,value:140,goal:180},{date:today,value:150,goal:180}]});
  assert(plot.includes('Logged range 140–150 lb')&&plot.includes('target 180'),'target retained outside measured range');
 }
 {
  const s=initial(schedule()),name='Bench Press';
  s.goalHistory=[{date:r.shiftDate(today,-9),goals:{...s.goals}}];
  const week=x=>r.trackingNutritionWeek232(x,today,today);
  const sample=x=>r.macros246(x,today,{},x.goals).includes('Sample targets');
  const water=r.trackingBodyChange226(s,{action:'save',date:today,waterUnit:s.units.water,weightUnit:s.units.weight,values:{weight:null,water:'10',sleep:null}},today);
  const food=r.trackingFoodChange228(s,{date:today,action:'manual',values:{calories:'400',protein:'25',carbs:'50',fat:'10',fiber:'2'}},today);
  for(const x of [s,water,food]){
   assert(sample(x)&&week(x).targetDays===0,'no implied goals from logging');
   x.goalHistory[0].configured189=true;
   assert(!sample(x)&&week(x).target===16800&&week(x).targetDays===7,'explicit matching goals are personal');
  }
   s.workouts=[3,2].map((sets,i)=>({id:'sets'+i,type:'Strength',planId:'plan-'+i,slot:today,activity:'Strength',status124:'complete',date:today,minutes:15,xp:15,notes:'',exercises:[{name,exerciseId:'ex:bench press',weight:100,reps:8,sets,setDetails:Array.from({length:sets},(_,slot135)=>({weight:100,reps:8,slot135}))}]}));
  {
   const a=structuredClone(s),from=r.shiftDate(today,-3649),range={today,from,through:today};
   a.workouts[1].date=a.workouts[1].slot=from;
   a.days={[from]:{weight:140,rest:true},[today]:{weight:150,water:34,sleep:7,protein:125,calories:2200}};
   const model=r.trackingResultsModel213(a,{...range,metric:'sets'});
   assert(model.chart.length===3650&&model.chart[0].value===2&&model.chart.at(-1).value===3,'decade workout range');
   assert(r.plot258(r.trends258(a,today,from,today,'weight')).includes('145 lb'),'decade weight average');
   assert(r.trackingWorkoutCSV209(a,{today}).rowCount===5&&r.trackingWorkoutCSV209(a,{today,from:today}).rowCount===3,'all dates and filtered exports');
   const log=r.diary266(a,range,'lb',model.reward);
   for(const text of ['Recovery','2200 kcal','125 g protein','34 oz water','7 h sleep','150 lb','Hydration Focus XP'])assert(log.includes(text),'combined log '+text);
   for(let i=1;i<=30;i++)a.days[r.shiftDate(today,-i)]={sleep:8};
   assert(r.diary266(a,range,'kg',model.reward,1).includes(from)&&!r.diary266(a,range,'kg',model.reward,0).includes(from),'diary pagination')
  }
  const q={today,from:today,name,mode:'weighted',scope:'working',metric:'externalVolumeLbReps',unit:'lb'};
  const points=r.sessions265(s,q);
  assert(points.length===2&&points[0].value===2400&&points[1].value===1600,'two separate workout points');
  assert(r.trackingChart203(s,q)[0].value===4000,'daily total retained');
  const extra=(activity,rep182)=>({id:activity,date:start,activity,minutes:0,type:'Strength',xp:0,notes:'',rep182});
  s.workouts.push(extra('Pull-ups',12),extra('Plank',45));
  for(const [metric,expected] of Object.entries({minutes:30,externalVolumeLbReps:4000,extraReps:12,extraPlankSeconds:45})){
   const series=r.trends258(s,today,start,today,metric);
   assert(series.points.filter(x=>x.value!==null).length===1&&r.plot258(series).includes('Average logged day · '+expected+' '),'only measured dates for '+metric)
  }
 }
 {
  const s=initial(schedule());
  s.nutrition={start,initial:140,target:150};s.days={[today]:{weight:145}};
  assert(r.weightReport263(s,today).includes('50% of planned weight change')&&r.weightReport263(s,today).includes('+5 lb'),'weight gain progress');
  s.nutrition.target=130;s.days[today].weight=135;
  assert(r.weightReport263(s,today).includes('50% of planned weight change')&&!r.weightReport263(s,start).includes('135 lb'),'loss and historical cutoff');
  s.nutrition.target=140;
  assert(r.weightReport263(s,today).includes('Maintenance goal'),'maintenance goal');
  const run={miles:3,seconds:1470,date:today};
  assert(r.pace264(run,'mi')==='8:10/mi'&&r.pace264(run,'km')==='5:04/km','running pace units');
  s.v6.runs=Array.from({length:11},(_,i)=>({...run,date:r.shiftDate(today,-i)}));
  const page=n=>r.journal264(s,today,{date:today},n,x=>x.date);
  assert(page(0).includes(today)&&!page(0).includes(s.v6.runs[10].date)&&page(1).includes(s.v6.runs[10].date),'journal pages');
 }
 for(const effort of ['7','9']){
  const seed=initial(schedule('Bench Press',3,8,'Strength'));
  seed.plan.templates[0].exercises[0].reps=8;
  seed.plan.carryMode='last';seed.v9.preferences.carryDefault122='last';
  seed.v7.rules={'bench press':{reps:8,step:2.5}};
  const db=r.trackingSessionMemory212(seed,today,lib);
  for(let i=2;i>0;i--)await commit(await open(db,r.shiftDate(today,-i)),100,effort);
  const c=await open(db),q=c.progression(0,true);
  assert(c.snapshot().session.model.exercises[0].rows[0].weight===100,'carry offers review before applying');
  c.change({action:'progress',i:0,proposal:q,confirmed:true});
  assert(c.snapshot().session.model.exercises[0].rows.every(x=>x.weight===(effort==='7'?102.5:90)&&x.reps===8),'last performance increase and reduction');
 }
 {
  const legacy=r.prepareBackup146(r.defaults());legacy.v7.rules={'bench press':{reps:6,step:2.5}};
  const migrated=r.trackingMigration208(r.records9(legacy),today,lib).state;
  const db=r.trackingSessionMemory212(activate(migrated,schedule('Bench Press',3,6,'Strength'),start),today,lib);
  for(let i=2;i>0;i--)await commit(await open(db,r.shiftDate(today,-i)),100,'7');
  const c=await open(db);
  assert(c.progression(0,true).changes[0].changes.weight===102.5,'preserve migrated increment');
  const root=await r.trackingRootController216(db,{today,library:lib});
  await root.change242({action:'legacyRule263',name:'bench press',rule:{reps:9,step:2.5}},true);
  assert((await open(db)).progression(0,true).kind==='reps','earlier rep threshold controls recommendation');
  await root.change242({action:'legacyRule263',name:'bench press',rule:null},true);
  assert((await open(db)).progression(0,true).changes[0].changes.weight===105,'remove older rule');
  const s=structuredClone(migrated);
  for(const [offset,weight] of [[0,140],[1,138],[7,136],[9,134]])s.days[r.shiftDate(today,-offset)]={weight};
  const report=r.weightReport263(s,today);
  assert(report.includes('139 lb')&&report.includes('135 lb')&&report.includes('+4 lb'),'compare recorded weigh-ins across consecutive weeks');
  assert(r.plot258(r.trends258(s,today,r.shiftDate(today,-13),today,'weight')).includes('137 lb'),'logged-day average skips gaps');
  s.days[today].water=0;
  for(const metric of ['overall','Focus','hydrationXP']){
   const a=r.trends258(s,today,start,today,metric).points;
   assert(a[0].value===null&&a[1].value===null&&a[2].value===0,'distinguish absent and zero '+metric)
  }
  assert(Number(r.portion263('4','oz',100))===113.3980925&&r.portion263('2','serving',100)==='200'&&r.portion263('20','g',100)==='20','custom food mass, servings and grams');
 }
 const options262=r.alternatives262('Bench Press',lib);
 assert(options262.includes('At home — Dumbbell Bench Press')&&options262.includes('No equipment — Push-up'),'guide includes both alternatives');
 for(const [method,reps,rpe,load,goal] of [['rir',8,9,95,8],['double',10,7,105,5],['fixed',10,7,105,5],['percent',8,7,80,5],['automatic',8,9,90,8]]){
  const raw=JSON.parse(schedule('Bench Press',3,reps,'Strength'));
  raw.plan.templates[0].exercises[0].reps=reps;
  const db=r.trackingSessionMemory212(initial(JSON.stringify(raw)),today,lib);
  await commit(await open(db,start),100,String(rpe));
  if(method==='automatic')assert(!(await open(db,r.shiftDate(today,-1))).progression(0,true).actionable,'no deload after one hard day');
  await commit(await open(db,r.shiftDate(today,-1)),100,String(rpe));
  const root=await r.trackingRootController216(db,{today,library:lib});
  if(method!=='automatic')await root.change242({action:'rule',name:'Bench Press',rule:{method,low:5,high:10,rir:2,step:5,percent:65}},true);
  const c=await open(db),p=c.progression(0,true),before=c.snapshot().session.model.exercises[0];
  assert(before.rows.every(x=>x.weight===100&&x.reps===reps&&!x.done),method+' waits for approval');
  assert(p.actionable&&r.target262(p,before,'lb').includes(load+' lb for 3 sets of '+goal+' reps'),method+' exact proposal');
  let rejected=false;try{c.change({action:'progress',i:0,proposal:p,confirmed:false})}catch{rejected=true}
  assert(rejected,method+' requires review');
  c.change({action:'progress',i:0,proposal:p,confirmed:true});
  const matches=x=>x.snapshot().session.model.exercises[0].rows.every(row=>row.weight===load&&row.reps===goal&&!row.done);
  assert(matches(c),method+' approved target applied');
  await c.saveDraft();
  assert(matches(await open(db)),method+' reviewed target survives resume')
 }
 for(const [sets,reps,prior,expected,title,effort] of [[2,5,1,true,'Strength','8'],[4,5,1,false,'Strength','8'],[2,5,1,false,'Bench check','8'],[3,6,1,false,'Strength','8'],[3,6,2,true,'Strength','8'],[2,6,2,false,'Strength','9']]){
  const db=r.trackingSessionMemory212(initial(schedule('Bench Press',sets,reps,title)),today,lib);
  for(let j=prior;j>0;j--)await commit(await open(db,r.shiftDate(today,-j)),140,effort);
  const c=await open(db),p=c.progression(0);
  assert(p.actionable===expected,'load '+[sets,reps,prior,title,effort]);
  const alternative=c.progression(0,true);
  if(!expected&&sets===3&&reps===6&&prior===1){
   assert(alternative.kind==='reps'&&c.snapshot().session.model.exercises[0].rows[0].reps===6,'optional rep increase waits for review');
   c.change({action:'progress',i:0,proposal:alternative,confirmed:true});
   await c.saveDraft();
   const resumed=(await open(db)).snapshot().session.model.exercises[0].rows;
   assert(resumed.every(x=>x.reps===7&&x.weight===140&&!x.done),'approved reps retained in draft')
  }else if(!expected)assert(!alternative.actionable,'no fallback on incompatible or hard sets');
  if(expected){
   c.change({action:'progress',i:0,proposal:p,confirmed:true});
   const rows=c.snapshot().session.model.exercises[0].rows;
   assert(rows.length===sets&&rows.every(x=>x.weight===145&&x.reps===reps&&!x.done),'acceptance retains the new set count and reps')
  }
 }
 const raw=schedule('Bench Press',3,6,'Strength');
 let s=initial(raw);
 s.nutrition={initial:140,target:140,height:64,age:22,sex:'male',activity:1.55,duration:112,start:today};
 s=r.fuelChange235(s,{date:today,focus:'military',split:true,eligible:true,target:'140',days:'112',water:'100',sleep:'8'},today);
 const kcal=x=>r.trackingRoutineGoal206(x,today).calories,regular=kcal(s),light=kcal(r.dayChange237(s,today,2));
 assert(light<regular,'deload target lower');
 const tomorrow=r.shiftDate(today,1);
 assert(kcal(activate(s,raw,tomorrow))===regular,'future activation retains unsnapshotted target');
 s.days[today]={targetSnapshot:r.trackingRoutineGoal206(s,today),targetEstimated:false};
 assert(kcal(activate(s,raw,tomorrow))===regular,'future activation retains diary target');
 for(const x of [s,r.dayChange237(s,today,1)]){
  const db=r.trackingSessionMemory212(x,today,lib),c=await open(db);
  const saved=await commit(c,80,'7',true);
  assert(kcal(saved)===(x===s?light:kcal(x)),'logged deload respects manual demand');
  const w=saved.workouts.at(-1);
  const removed=await c.deleteWorkout({id:w.id,confirmed:true,expectedRecord:JSON.stringify(w)});
  assert(kcal(removed.state)===kcal(x),'deleting deload restores demand')
 }
 for(const name of ['5K Run','3-Mile Run','Indoor Cycling','Swimming','Boots and Utes Run','Easy Run']){
  const db=r.trackingSessionMemory212(initial(schedule(name,2)),today,lib),c=await open(db);
  const saved=await commit(c);
  assert(r.trackingReward205(saved,{today}).totals.Cardio===30&&!r.trackingPRRecords202(saved,today).length,name+' cardio sets');
 }
 {
  const c=await open(r.trackingSessionMemory212(initial(schedule()),today,lib));
  c.change({action:'layout',op:{action:'substitute',i:0,exercise:{name:'Bench Press',weight:140,reps:10,sets:3},mode:'weighted',confirmed:true}});
  const reward=r.trackingReward205(await commit(c,140),{today});
  assert(reward.totals.Strength===30&&reward.totals.Cardio===0,'substitution updates XP');
 }
 for(const title of ['Bench check','Squat assessment','Submaximal bench']){
  const raw=JSON.parse(schedule('Bench Press',3,6,'Strength'));
  raw.plan.templates[0].name=title;
  const db=r.trackingSessionMemory212(initial(JSON.stringify(raw)),today,lib);
  await commit(await open(db,start),170);
  const c=await open(db);
  assert(c.snapshot().session.model.exercises[0].rows.every(x=>!x.weight)&&!c.progression(0).actionable,title+' excluded from history');
 }
 for(const remove of [true,false]){
  for(const [label,reps,expected] of [['Strength',10,115],['Deload',10,0],['1RM',1,0]]){
  const empty=r.trackingSessionMemory212(initial(schedule('Bench Press',3,reps,label)),today,lib);
  const prefs=await r.trackingRootController216(empty,{today,library:lib});
  await prefs.change242({action:'preference254',name:'Bench Press',range:true,weight:115},true);
  const first=await open(empty);
  assert(first.snapshot().session.model.exercises[0].targets.every(t=>t.weight===expected),'starting load on first open '+label);
 }
 const db=r.trackingSessionMemory212(initial(schedule('Bench Press',3,5,'Strength')),today,lib);
  const w=(await commit(await open(db,start),170)).workouts[0],c=await open(db);
  c.change({action:'set',i:0,j:0,changes:{weight:'155'},unit:'lb',done:false});
  c.change({action:'set',i:0,j:1,changes:{},unit:'lb',done:true});
  await c.saveDraft();
  const u=await open(db,start);
  if(remove)await u.deleteWorkout({id:w.id,confirmed:true,expectedRecord:JSON.stringify(w)});
  else{
   for(let j=0;j<3;j++)u.change({action:'set',i:0,j,unit:'lb',changes:{weight:'140'},done:true});
   await u.saveWorkout({id:w.id,confirmed:true})
  }
  const v=await open(db),rows=v.snapshot().session.model.exercises[0].rows;
  assert(rows[0].weight===155&&rows[1].weight===170&&rows[1].done&&rows[2].weight===(remove?0:140),'refresh only untouched loads '+remove);
  await v.saveDraft();
  assert((await open(db)).snapshot().session.model.exercises[0].rows[2].weight===rows[2].weight,'resave refreshed draft '+remove)
 }
 {
  const date=r.shiftDate(today,4),db=r.trackingSessionMemory212(s,today,lib);
  const root=await r.trackingRootController216(db,{today,library:lib});
  const queue=async()=>root.activateRoutine(await root.reviewRoutine(raw,{id:token(),start:date}),true);
  const queued=(await queue()).state,id=queued.v9.scheduled241;
  assert(id&&queued.plan.id===s.plan.id&&r.trackingRoutineGoal206(queued,tomorrow).calories===r.trackingRoutineGoal206(s,tomorrow).calories,'current program and macros until scheduled start');
  await root.cancelSchedule241();
  assert(!root.snapshot().state.v9.scheduled241,'cancel scheduled activation');
  const staged=(await queue()).state;
  const future=r.trackingSessionMemory212(staged,date,lib);
  const recovered=await r.trackingRootController216(future,{today:date,library:lib});
  assert(recovered.snapshot().state.plan.id===s.plan.id,'read-only access does not activate a program');
  await recovered.startScheduled241();
  const activated=recovered.snapshot().state;
  assert(activated.plan.id===staged.v9.scheduled241&&!activated.v9.scheduled241&&activated.v9.archives[s.plan.id],'activate on scheduled date');
 }
 {
  const easy='Easy Run (timed)',tempo='Tempo Run (timed)';
  const database=names=>{
   const o=JSON.parse(schedule(names[0],1,180,'Training'));
   o.plan.trackingModes139=Object.fromEntries(names.map(n=>[n.toLowerCase(),n.endsWith('(timed)')?'timed':'weighted']));
   for(const t of o.plan.templates)t.exercises=names.map(name=>({name,sets:1,reps:name.endsWith('(timed)')?180:8,weight:0}));
   return r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib)
  };
  const set=(c,i,t)=>c.change({action:'set',i,j:0,unit:'lb',done:true,changes:t?{seconds:String(t)}:{weight:'90'}});
  const save=async c=>(await c.saveWorkout({id:token(),confirmed:true})).state;
  const reject=async(c,re)=>{let error;try{await save(c)}catch(e){error=e}assert(re.test(error?.message),'reject '+re)};
  {
   const bench='Bench Press',yoga='Yoga (timed)';
   const restore=async state=>{
    const backup=await r.trackingBackup209(r.trackingPack208(state,today,lib),{today,library:lib});
    return r.trackingReadMap208((await r.trackingBackupDecode209(backup,{today,library:lib})).map,today,lib).state
   };
   // All tracking modes, every nonempty combination of checked exercises,
   // and both full and partial minute boundaries.
   {
    const names=[bench,'Easy Run','Yoga (timed)','Burpees (timed-reps)','Pull-up (assisted)'];
    const modes=['weighted','weighted','timed','timed-reps','assisted'];
    const o=JSON.parse(schedule(bench,1,8,'Mixed'));
    o.plan.trackingModes139=Object.fromEntries(names.map((n,i)=>[n.toLowerCase(),modes[i]]));
    for(const t of o.plan.templates)t.exercises=names.map((name,i)=>({name,weight:0,reps:i===1?1:8,sets:1,...(i===3?{seconds:30}:{})}));
    const seed=initial(JSON.stringify(o));
    for(const time of [30,60,61])for(let mask=1;mask<32;mask++){
     const db=r.trackingSessionMemory212(seed,today,lib),c=await open(db);
     for(let i=0;i<5;i++)if(mask&(1<<i)){
      const changes=[{weight:'90'},{reps:'1',weight:'0'},{seconds:String(time)},{weight:'0',seconds:String(time),reps:'8'},{weight:'15'}][i];
      c.change({action:'set',i,j:0,unit:'lb',changes,done:true})
     }
     const minutes=10;c.change({action:'meta',values:{minutes}});
     const p=c.previewCommit().parts123;
     assert(p.Strength+p.Cardio+p.Focus===minutes&&(mask&25||!p.Strength)&&(mask&2||!p.Cardio)&&(mask&4||!p.Focus),'activity allocation for checked modes '+mask+' at '+time);
     if(time===60&&[2,6,15,31].includes(mask)){
      await c.saveDraft();const d=await open(db);
      const state=await restore((await d.saveWorkout({id:token(),allowPartial:true,confirmed:true})).state);
      assert(JSON.stringify(p)===JSON.stringify(state.workouts[0].parts123)&&r.trackingReward205(state,{today}).trusted,'restore mixed mode allocation '+mask);
      if(mask===6)assert(p.Cardio===9&&p.Focus===1,'legacy run gets the unmeasured minutes')
     }
    }
    for(const [name,seconds] of [['Ammo-can lifts (timed-reps)',120],['Burpees (timed-reps)',300]]){
     const raw=JSON.parse(schedule(name,1,10,'Timed'));
     raw.plan.trackingModes139[name.toLowerCase()]='timed-reps';
     for(const t of raw.plan.templates)t.exercises[0].seconds=seconds;
     const c=await open(r.trackingSessionMemory212(initial(JSON.stringify(raw)),today,lib));
     c.change({action:'set',i:0,j:0,unit:'lb',done:true,changes:{weight:'0',reps:'10',seconds:String(seconds)}});
     c.change({action:'meta',values:{minutes:1}});
     await reject(c,/minutes for completed sets/);
     c.change({action:'meta',values:{minutes:seconds/60}});
     assert((await save(c)).workouts[0].minutes===seconds/60,'actual interval covered '+name)
    }
   }
   for(const [name,miles,seconds] of [['Three-mile run (timed)',3,1450],['Half-mile run (timed)',.5,180]]){
    const c=await open(database([name]));set(c,0,seconds);
    c.change({action:'meta',values:{minutes:25,run263:{miles:1,seconds}}});
    await reject(c,/distance does not match/);
    c.change({action:'meta',values:{run263:{miles,seconds}}});
    assert(r.trackingPRRecords202(await save(c),today)[0].context.miles===miles,'worded distance '+name)
   }
   {
    const c=await open(database(['Plank (timed)']));set(c,0,300);
    c.change({action:'meta',values:{minutes:5,type:'Focus'}});
    assert((await save(c)).workouts[0].parts123.Focus===5,'manual activity with valid elapsed time');
    const combo=await open(database(['PFT 3-mile run (timed)',tempo]));set(combo,0,1200);set(combo,1,600);
    combo.change({action:'meta',values:{minutes:30,run263:{miles:3.00001,seconds:1800}}});
    await reject(combo,/combined run distances/);
    const db=database([bench,easy]),session=await open(db);
    set(session,0,null);set(session,1,600);session.change({action:'meta',values:{minutes:30}});
    await save(session);
    const editor=await open(db);editor.change({action:'meta',values:{notes:'unfinished'}});await editor.saveDraft();
    for(const [compat,password] of [[true,null],[true,'fixture-compat-273'],[false,null]]){
     const decoded=await r.trackingBackupDecode209(await editor.backup(password,compat),{today,library:lib,password});
     const state=r.trackingReadMap208(decoded.map,today,lib).state;
     const reopened=await open(r.trackingSessionMemory212(state,today,lib));
     assert(reopened.snapshot().session.meta.notes==='unfinished'&&state.workouts[0].parts123.Cardio===10&&!!state.workouts[0].snapshot199.meta.auto272===!compat,'editing draft in verified backup '+compat+' '+!!password)
    }
   }
   for(const [names,seconds,minutes,expected] of [
    [[bench,easy],[null,600],30,[0,30,0]],[[easy,yoga],[600,600],25,[0,15,10]],
    [[easy,yoga],[30,30],1,[0,1,0]],[[bench,yoga],[null,600],20,[0,0,20]]
   ]){
    const db=database(names),c=await open(db);
    seconds.forEach((v,i)=>{if(v)set(c,i,v)});
    c.change({action:'meta',values:{minutes}});
    await c.saveDraft();const resumed=await open(db),preview=resumed.previewCommit();
    const restored=await restore((await resumed.saveWorkout({id:token(),confirmed:true,allowPartial:true})).state);
    const reward=r.trackingReward205(restored,{today});
    for(const parts of [preview.parts123,restored.workouts[0].parts123,reward.totals]){
     assert(['Strength','Cardio','Focus'].every((k,i)=>parts[k]===expected[i]),'completed activities only '+names.join('/')+' '+minutes)
    }
   }
   for(const manual of [false,true]){
    const c=await open(database([bench,easy]));
    set(c,0,null);set(c,1,600);
    c.change({action:'meta',values:{minutes:30,parts:manual?{Strength:10,Cardio:20,Focus:0}:null}});
    const restored=await restore(await save(c)),db= r.trackingSessionMemory212(restored,today,lib);
    const edit=await open(db);set(edit,1,720);await edit.saveDraft();
    const resumed=await open(db),id=restored.workouts[0].id;
    const updated=(await resumed.saveWorkout({id,confirmed:true})).state;
    assert(updated.workouts.length===1&&updated.workouts[0].parts123.Cardio===(manual?20:12),'manual versus automatic minutes after backup and edit '+manual)
   }
   const tie=await open(database([easy,tempo]));
   set(tie,0,600);set(tie,1,600);
   tie.change({action:'meta',values:{minutes:20,run263:{miles:1,seconds:600}}});
   await reject(tie,/Multiple runs/);
   tie.change({action:'meta',values:{runName272:tempo}});
   const chosen=await restore(await save(tie)),prs=r.trackingPRRecords202(chosen,today);
   assert(prs.length===1&&prs[0].exerciseId==='ex:tempo run (timed)'&&prs[0].value===600,'tie resolved by explicit exercise after restore');
   for(const [name,sets,seconds,miles] of [
    ['1/2 mile run',1,250,.5],['3/4 mile run',1,360,.75],['.5 mi run',1,250,.5],
    ['½ mile run',1,250,.5],['1 1/2 mile run',1,720,1.5],['Three-quarter mile run',1,360,.75],
    ['Three quarters of a mile run',1,360,.75],['3 x 1 mile run',1,1440,3],
    ['4 × 400 m Run',1,480,1600/1609.344],['4x400m Run',4,120,1600/1609.344]
   ]){
    const timed=name+' (timed)',o=JSON.parse(schedule(timed,sets,seconds,'Intervals'));
    o.plan.trackingModes139={[timed.toLowerCase()]:'timed'};
    const c=await open(r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib));
    for(let j=0;j<sets;j++)c.change({action:'set',i:0,j,unit:'lb',done:true,changes:{seconds:String(seconds)}});
    const minutes=Math.ceil(seconds*sets/60);
    c.change({action:'meta',values:{minutes}});
    assert(c.previewCommit().parts123.Cardio===minutes,'automatic cardio '+name);
    c.change({action:'meta',values:{run263:{seconds:seconds*sets,miles:miles/2}}});
    await reject(c,/distance/);
    c.change({action:'meta',values:{run263:{seconds:seconds*sets,miles}}});
    const result=await restore(await save(c)),records=r.trackingPRRecords202(result,today);
    assert(records.length===1&&records[0].metric==='fixed-distance-time'&&Math.abs(records[0].context.miles-miles)<.00001&&records[0].value===seconds*sets,'timed run record '+name)
   }
   for(const [name,count,seconds,distance] of [['400 m Run (timed)',4,120,400/1609.344],['1-mile Run (timed)',3,480,1]]){
    const o=JSON.parse(schedule(name,count,seconds,'Repeats'));
    o.plan.trackingModes139={[name.toLowerCase()]:'timed'};
    const c=await open(r.trackingSessionMemory212(initial(JSON.stringify(o)),today,lib));
    const complete=j=>c.change({action:'set',i:0,j,unit:'lb',done:true,changes:{seconds:String(seconds)}});
    const journal=(n,miles)=>c.change({action:'meta',values:{minutes:Math.ceil(n*seconds/60),run263:{seconds:n*seconds,miles}}});
    complete(0);complete(1);journal(2,2*distance);
    assert(c.previewCommit().parts123.Cardio===Math.ceil(2*seconds/60),'count only checked run sets '+name);
    for(let j=2;j<count;j++)complete(j);
    journal(count,distance);await reject(c,/distance/);
    journal(count,count*distance);
    const state=await restore(await save(c)),prs=r.trackingPRRecords202(state,today);
    assert(prs.length===1&&prs[0].value===count*seconds&&Math.abs(prs[0].context.miles-count*distance)<.00001,'aggregate interval distance and time '+name)
   }
   {
    const c=await open(database(['Plank (timed)',easy]));set(c,0,300);
    c.change({action:'meta',values:{minutes:5,type:'Focus'}});
    const id=token();await c.saveWorkout({id,confirmed:true,allowPartial:true});
    c.change({action:'meta',values:{notes:'pending'}});await c.saveDraft();
    const backup=await c.backup(),a=r.trackingReadMap208((await r.trackingBackupDecode209(backup,{today,library:lib})).map,today,lib).state;
    const d=await open(r.trackingSessionMemory212(a,today,lib));
    assert(!Object.hasOwn(a.workouts[0].snapshot199.meta,'manual274')&&d.snapshot().session.meta.manual274&&d.previewCommit().parts123.Focus===5,'standard backup keeps explicit activity outside old snapshot schema');
    d.change({action:'meta',values:{type:'Automatic'}});
    assert(d.previewCommit().parts123.Strength===5,'reset recovered manual activity')
   }
   {
    const c=await open(database(['Plank (timed)',easy]));set(c,0,300);
    c.change({action:'meta',values:{minutes:5,type:'Focus'}});
    const id=token(),a=await restore((await c.saveWorkout({id,confirmed:true,allowPartial:true})).state);
    assert(a.workouts[0].parts123.Focus===5,'explicit activity survives skipped run');
    const edit=await open(r.trackingSessionMemory212(a,today,lib));
    edit.change({action:'meta',values:{notes:'updated'}});
    assert((await edit.saveWorkout({id,confirmed:true,allowPartial:true})).state.workouts[0].parts123.Focus===5,'edited partial retains activity');
    edit.change({action:'meta',values:{type:'Automatic'}});
    assert(edit.previewCommit().parts123.Strength===5,'automatic allocation can be restored');
   }
   for(const name of ['Two and a half mile run (timed)','2-and-a-half-mile run (timed)']){
    const c=await open(database([name]));set(c,0,1200);
    c.change({action:'meta',values:{minutes:20,run263:{seconds:1200,miles:.5}}});
    await reject(c,/distance/);
    c.change({action:'meta',values:{run263:{seconds:1200,miles:2.5}}});
    assert(r.trackingPRRecords202(await save(c),today)[0].context.miles===2.5,'compound distance '+name)
   }
   for(const name of ['PFT 3-mile run (timed)',easy]){
    const db=database([name]);
    for(const [offset,seconds,miles] of [[-1,1500,3],[0,1450,4.83/1.609344]]){
     const c=await open(db,r.shiftDate(today,offset));set(c,0,seconds);
     c.change({action:'meta',values:{minutes:25,run263:{seconds,miles}}});
     const state=await save(c),records=r.trackingPRRecords202(state,today);
     assert(records.length===1&&records[0].context.miles===3&&records[0].value===seconds&&state.v6.runs.some(x=>x.miles===miles),'PR conversion keeps diary '+name+offset)
    }
   }
   {
    const c=await open(r.trackingSessionMemory212(chosen,today,lib));
    c.change({action:'meta',values:{notes:'unfinished'}});await c.saveDraft();
    const backup=await c.backup(null,true);
    const a=r.trackingReadMap208((await r.trackingBackupDecode209(backup,{today,library:lib})).map,today,lib).state;
    assert(!a.workouts[0].snapshot199.meta.runName272&&r.trackingPRRecords202(a,today)[0].exerciseId===prs[0].exerciseId,'legacy copy keeps selected PR outside session');
    const d=await open(r.trackingSessionMemory212(a,today,lib));
    assert(d.snapshot().session.meta.runName272===tempo,'compatibility draft restores selection');
    const restored=(await d.saveWorkout({id:a.workouts[0].id,confirmed:true})).state;
    assert(restored.workouts[0].snapshot199.meta.runName272===tempo&&r.trackingPRRecords202(restored,today).length===1,'saving resumed compatibility draft keeps selected record')
   }
   const combined=await open(database(['PFT 3-mile run (timed)',tempo]));
   set(combined,0,1450);set(combined,1,300);
   combined.change({action:'meta',values:{minutes:30,run263:{miles:1,seconds:1750}}});
   await reject(combined,/combined run distances/);
   combined.change({action:'meta',values:{run263:{miles:4,seconds:1750}}});
   assert(r.trackingPRRecords202(await save(combined),today)[0].context.miles===4,'combined distance covers known segment');
   const legacy=await open(database(['PFT 3-mile run']));set(legacy,0,null);
   legacy.change({action:'meta',values:{minutes:25,run263:{miles:1,seconds:1450}}});
   await reject(legacy,/distance does not match/);
   legacy.change({action:'meta',values:{run263:{miles:3,seconds:1450}}});
   assert(!r.trackingPRRecords202(await save(legacy),today).length,'legacy cardio cannot generate lifting records');
   const plank=await open(database(['Plank (timed)']));set(plank,0,300);
   plank.change({action:'meta',values:{minutes:1}});await reject(plank,/5 Strength minutes/);
   plank.change({action:'meta',values:{minutes:5}});
   assert(r.trackingPRRecords202(await save(plank),today)[0].value===300,'valid hold still earns record')
  }
  let now=Date.parse(today+'T12:00:00Z');
  const clock=await r.trackingSessionController212(database([easy]),{today,date:today,library:lib,token:token(),newToken:token,now:()=>now});
  clock.change({action:'clock'});now+=1470000;clock.change({action:'clock'});clock.change({action:'clockMinutes',confirmed:true});
  set(clock,0,1470);assert((await save(clock)).workouts[0].minutes===25,'clock covers partial minute of timed cardio');
  for(const name of ['CFT Movement to Contact (880 yards) (timed)','3-mile PFT run (timed)']){
   const c=await open(database([name]));
   assert(c.snapshot().session.meta.type==='Cardio','military distance '+name);
   set(c,0,1470);
   c.change({action:'meta',values:{minutes:25,run263:{miles:1,seconds:1470}}});
   await reject(c,/distance does not match/);
   c.change({action:'meta',values:{run263:{miles:name.startsWith('CFT')?.5:3,seconds:1470}}});
   assert((await save(c)).v6.runs.length===1,'matching military distance saved')
  }
  for(const seconds of [1470,1650]){
   const c=await open(database([easy,tempo]));
   set(c,0,1470);set(c,1,180);
   c.change({action:'meta',values:{minutes:28,run263:{miles:3,seconds}}});
   const saved=await save(c),prs=r.trackingPRRecords202(saved,today);
   assert(prs.length===1&&prs[0].value===seconds&&prs[0].exerciseId===(seconds===1470?'ex:easy run (timed)':'ex:combined run (timed)'),'one attributed run record '+seconds);
   assert(r.trackingReward205(saved,{today}).totals.Cardio===28,'one cardio award '+seconds)
  }
  const yoga=await open(database(['Yoga (timed)']));
  set(yoga,0,1800);yoga.change({action:'meta',values:{minutes:1}});
  await reject(yoga,/30 Focus minutes/);
  yoga.change({action:'meta',values:{minutes:30}});
  const focused=await save(yoga);
  assert(!r.trackingPRRecords202(focused,today).length&&r.trackingReward205(focused,{today}).totals.Focus===30,'Focus duration without a hold record');
  const mixed=await open(database(['Bench Press',easy]));
  set(mixed,0,null);set(mixed,1,1470);
  mixed.change({action:'meta',values:{minutes:40,run263:{miles:3,seconds:1470}}});
  const preview=mixed.previewCommit(),saved=await save(mixed);
  const backup=await r.trackingBackup209(r.trackingPack208(saved,today,lib),{today,library:lib});
  const restored=r.trackingReadMap208((await r.trackingBackupDecode209(backup,{today,library:lib})).map,today,lib).state;
  assert(preview.parts123.Strength===15&&preview.parts123.Cardio===25&&JSON.stringify(preview.parts123)===JSON.stringify(restored.workouts[0].parts123),'automatic mixed split survives restore');
  const db=database([easy]);
  for(const [offset,sec,miles] of [[-1,1470,3],[0,1440,r.runInput263('4.82803','24:00','km').miles]]){
   const c=await open(db,r.shiftDate(today,offset));set(c,0,sec);
   c.change({action:'meta',values:{minutes:25,run263:{miles,seconds:sec}}});
   const state=await save(c),pr=r.trackingPRRecords202(state,today);
   assert(pr.length===1&&pr[0].value===sec&&pr[0].context.miles===3&&state.v6.runs.some(x=>x.miles===miles),'comparable distances preserve raw units '+sec)
  }
 }
 {
  const timed270=(name,seconds=180)=>{
   const raw=JSON.parse(schedule(name,1,seconds,name));
   raw.plan.trackingModes139[name.toLowerCase()]='timed';
   for(const t of raw.plan.templates)Object.assign(t.exercises[0],{sets:1,reps:seconds});
   return JSON.stringify(raw)
  };
  for(const name of ['Movement to Contact','CFT Movement to Contact','PFT 3-mile run','Threshold Run','Hill Run','Rucking','Hiking','Run [log run]','Yoga','Walking Lunge','Plank']){
   const c=await open(r.trackingSessionMemory212(initial(timed270(name+' (timed)')),today,lib));
   assert(c.snapshot().session.meta.type===(name==='Yoga'?'Focus':['Walking Lunge','Plank'].includes(name)?'Strength':'Cardio'),'activity default '+name)
  }
  const name='Easy Run (timed)',s=initial(timed270(name,1470)),db=r.trackingSessionMemory212(s,today,lib);
  for(const [offset,seconds,best] of [[-2,1470,1470],[-1,1560,1470],[0,1440,1440]]){
   const c=await open(db,r.shiftDate(today,offset));
   c.change({action:'set',i:0,j:0,changes:{seconds:String(seconds)},unit:'lb',done:true});
   if(offset===-2)for(const values of [{minutes:1},{minutes:25,run263:{miles:3,seconds:1200}}]){
    c.change({action:'meta',values});
    let failed=false;
    try{await c.saveWorkout({id:token(),confirmed:true})}catch(err){failed=/Cardio minutes|journal time/.test(err.message)}
    assert(failed&&!c.snapshot().state.workouts.length,'reject incompatible run time, keep editable draft')
   }
   c.change({action:'meta',values:{minutes:Math.ceil(seconds/60),run263:{miles:3,seconds}}});
   const saved=(await c.saveWorkout({id:token(),confirmed:true})).state;
   const records=r.trackingPRRecords202(saved,today),pr=records[0];
   assert(records.length===1&&pr.metric==='fixed-distance-time'&&pr.context.miles===3&&pr.value===best&&pr.direction==='lower','fastest 3 miles after '+seconds);
   assert(r.trackingRecordTrend203(saved,{key:pr.key,today}).best===best&&r.trackingRecordLabel213(pr,'lb').context.includes('3 mi'),'distance and trend '+seconds)
  }
  const raw=r.trackingRoutineExport206(s,{version:2},lib),compat=r.compatible270(s,raw,lib);
  const e=initial(compat).plan.templates[1].exercises[0];
  assert(e.sets===3&&e.setDetails.every(row=>row.reps===490)&&JSON.parse(raw).plan.templates[1].exercises[0].reps===1470,'separate compatible routine preserves 24:30');
  const full=JSON.parse(raw);Object.assign(full.plan.templates[1].exercises[0],{sets:60,reps:501});
  let refused=false;try{r.compatible270(s,JSON.stringify(full),lib)}catch(err){refused=/exceed 60/.test(err.message)}
  assert(refused,'never truncate an oversized compatibility export')
 }
 for(const replace of [true,false]){
  const s=initial(schedule('Bench Press',1,8,'Upper')),db=r.trackingSessionMemory212(s,today,lib),c=await open(db);
  const e=r.trackingCatalog195(s,lib).find(e=>e.name==='Easy Run (timed)'),session=c.snapshot().session,i=replace?0:1;
  const exercise=replace?r.substitute260(s,session,0,e,today):r.add261(s,session,e,today);
  c.change({action:'layout',op:{...(replace?{action:'substitute',i:0,confirmed:true}:{action:'addExercise'}),exercise,mode:e.mode}});
  if(replace)assert(c.snapshot().session.meta.type==='Cardio','timed run defaults to cardio');
  else c.change({action:'set',i:0,j:0,changes:{weight:'100'},unit:'lb',done:true});
  const measure=seconds=>c.change({action:'set',i,j:0,changes:{seconds},unit:'lb',done:true});
  let invalid=false;try{measure('14401')}catch{invalid=true}
  assert(invalid,'duration ceiling enforced');
  measure('14400');measure('1470');
  const strength=replace?0:10,run263=r.runInput263('3','24:30','mi');
  c.change({action:'meta',values:{minutes:25+strength,run263,parts:replace?null:{Strength:strength,Cardio:25,Focus:0}}});
  await c.saveDraft();const d=await open(db);
  const id=token(),saved=(await d.saveWorkout({id,confirmed:true})).state;
  const restored=await r.trackingBackupDecode209(await r.trackingBackup209(r.trackingPack208(saved,today,lib),{today,library:lib}),{today,library:lib});
  const state=r.trackingReadMap208(restored.map,today,lib).state,totals=r.trackingReward205(state,{today}).totals;
  assert(totals.Cardio===25&&totals.Strength===strength&&state.v6.runs.length===1,'linked cardio credited once');
  assert(r.trackingChart203(state,{today,from:today,name:e.name,mode:e.mode,metric:'holdSeconds'})[0]?.value===1470,'full timed run in restored graph');
  const edit=await open(r.trackingSessionMemory212(state,today,lib));
  edit.change({action:'set',i,j:0,unit:'lb',changes:{seconds:'1460'},done:true});
  edit.change({action:'meta',values:{run263:r.runInput263('3','24:20','mi')}});
  const updated=(await edit.saveWorkout({id,confirmed:true})).state;
  assert(updated.workouts.length===1&&updated.workouts[0].exercises[i].reps===1460&&updated.v6.runs.length===1&&updated.v6.runs[0].seconds===1460,'edit long set and linked run without duplication')
 }
 {
  const name='Easy Run (timed)',raw=JSON.parse(schedule(name,1,1470,'Aerobic'));
  raw.plan.trackingModes139[name.toLowerCase()]='timed';
  const s=initial(JSON.stringify(raw)),c=await open(r.trackingSessionMemory212(s,today,lib));
  assert(c.snapshot().session.model.exercises[0].targets[0].reps===1470,'import long timed target');
  const saved=await commit(c);
  assert(saved.workouts[0].exercises[0].reps===1470,'preserve imported run duration')
 }
 for(const name of ['Walking','Treadmill Walking','Stationary Bike','Jump Rope','880-yard run','Run 5K','Bike Ride','3-mile run','2 km Jogging','1.5 mi run']){
  const c=await open(r.trackingSessionMemory212(initial(schedule(name)),today,lib));
  const saved=await commit(c);
  assert(r.trackingReward205(saved,{today}).totals.Cardio===30&&!r.trackingPRRecords202(saved,today).length,name+' cardio without lifting records')
 }
 for(const name of ['Walking Lunge','Barbell Row','Cable Crunch','Farmer Walk'])assert(!r.cardioName240(name),'strength '+name);
 for(const change of ['rpe','reps','unchanged']){
  const db=r.trackingSessionMemory212(initial(schedule('Bench Press',3,5,'Strength')),today,lib);
  const w=(await commit(await open(db,start),140)).workouts[0],c=await open(db);
  c.change({action:'progress',i:0,proposal:c.progression(0),confirmed:true});
  c.change({action:'set',i:0,j:0,unit:'lb',changes:{weight:'130'},done:false});
  c.change({action:'set',i:0,j:1,unit:'lb',changes:{},done:true});
  await c.saveDraft();
  if(change!=='unchanged'){
   const u=await open(db,start);
   for(let j=0;j<3;j++)u.change({action:'set',i:0,j,unit:'lb',changes:{[change]:change==='rpe'?'10':'3'},done:true});
   await u.saveWorkout({id:w.id,confirmed:true})
  }
  const v=await open(db),rows=v.snapshot().session.model.exercises[0].rows;
  assert(rows[0].weight===130&&rows[1].weight===145&&rows[1].done&&rows[2].weight===(change==='unchanged'?145:140),'recheck accepted increase '+change);
  await v.saveDraft();
  assert((await open(db)).snapshot().session.model.exercises[0].rows[2].weight===rows[2].weight,'resave '+change)
 }
 {
  const s=initial(schedule('Bench Press',3,5,'Strength'));
  s.v7.templates.push({...structuredClone(s.plan),id:'saved-template'});
  const db=r.trackingSessionMemory212(s,today,lib),root=await r.trackingRootController216(db,{today,library:lib});
  const tomorrow=r.shiftDate(today,1);
  const replace=async date=>root.activateRoutine(await root.reviewRoutine(schedule(),{id:token(),start:date}),true);
  const scheduled=(await replace(tomorrow)).state.v9.scheduled241;
  await replace(today);
  await root.startScheduled241();
  const active=root.snapshot().state;
  assert(!active.v9.scheduled241&&!!active.v9.archives[scheduled],'immediate switch retires schedule without losing archive');
  const view=()=>root.snapshot().state;
  for(const {key,plan} of r.routines242(active)){
   await root.change242({action:'folder',key,name:'Strength'},true);
   assert(view().v10.folders[key]==='Strength','folder saved '+key);
   const json=r.portable242(view(),key,lib),data=JSON.parse(json);
   assert(data.plan.name===plan.name&&!data.workouts&&!data.days&&data.version===2,'portable '+key);
   await root.reviewRoutine(json,{id:token(),start:today})
  }
  const health={days:{[today]:{water:75,weight:140,sleep:8}},workouts:[{id:'health-item',date:today,activity:'Run',minutes:10}]};
  const load=data=>root.change242({action:'health',data},true);
  const first=await load(health),again=await load({...health,days:{[today]:{water:90,weight:130}}});
  assert(first.added===3&&first.workouts===1&&!again.added&&!again.workouts&&view().days[today].water===75&&view().days[today].weight===140,'health import preserves measurements');
  assert(r.trackingReward205(view(),{today}).totals.Cardio===0&&r.trackingReward205(view(),{today}).totals.hydrationXP>0,'health awards only eligible water');
  const before=JSON.stringify(view());
  let rejected=false;
  try{await load({...health,workouts:[{...health.workouts[0],minutes:22}]})}catch{rejected=true}
  assert(rejected&&JSON.stringify(view())===before,'conflicting health ID rejected atomically');
  const backup=await r.trackingBackup209(r.trackingPack208(view(),today,lib),{today,library:lib});
  const decoded=await r.trackingBackupDecode209(backup,{today,library:lib});
  const restored=r.trackingReadMap208(decoded.map,today,lib).state;
  assert(restored.healthWorkouts.length===1&&restored.v10.folders['routine:saved-template']==='Strength','folders and Health restored');
  await root.change242({action:'clear-health'},true);
  assert(view().healthWorkouts.length===0&&view().days[today].weight===140,'clear Health preserves diary')
 }
 {
 const db=r.trackingSessionMemory212(initial(schedule('Bench Press',3,5,'Strength')),today,lib);
 await commit(await open(db,start),140);
 const root=await r.trackingRootController216(db,{today,library:lib}),state=()=>root.snapshot().state;
 const write=q=>root.change242(q,true);
 const rule={method:'percent',low:5,high:10,percent:75,step:5,rir:2};
 await write({action:'rule',name:'Bench Press',rule});
 const c=await open(db),p=c.progression(0);
 assert(p.actionable&&p.changes.every(x=>x.changes.weight===125),'working set percentage');
 c.change({action:'progress',i:0,proposal:p,confirmed:true});
 assert(c.snapshot().session.model.exercises[0].rows.every(x=>x.weight===125&&x.reps===5&&!x.done),'percent review retains sets and reps');
 await c.saveDraft();assert((await open(db)).snapshot().session.model.exercises[0].rows[0].weight===125,'percent draft resume');
 await (await open(db)).discardDraft(true);
 const editor=await r.trackingRootController216(db,{today,library:lib});
 const set=q=>editor.change242(q,true),view=()=>editor.snapshot().state;
 await set({action:'rule',rule:null,id:'ex:bench press'});
 assert((await open(db)).progression(0).changes[0].changes.weight===145,'automatic progression restored');
 await set({action:'ruck',date:today,miles:4,minutes:60,load:35});
 await set({action:'measure',date:today,values:{waist:32,arm:14}});
 await set({action:'character',title:'default',emblem:'shield'});
 const s=view();
 assert(s.v6.measurements[today].waist===32&&s.v9.military.rucks.at(-1).load===35&&s.v9.preferences.character12.emblem==='shield','lab persistence');
 assert(r.volume243(s,today).counts.Chest===3,'weekly bench sets');
 const extra249=(id,activity,rep182,offset=0)=>({id,date:r.shiftDate(today,offset),type:'Strength',activity,rep182,minutes:0,xp:rep182/2,notes:''});
 const added249=[extra249('push249','Push-ups',3),extra249('pull249','Pull-ups',2),extra249('hold249','Plank',30),extra249('abs249','Crunches',11),extra249('squat249','Squats',3),extra249('last249','Squats',4,-6),extra249('old249','Squats',9,-7),extra249('future249','Squats',9,1),extra249('bad249','Squats',-3)];
 const map249=()=>r.volume243({...s,workouts:s.workouts.concat(added249)},today);
 const report249=map249();
 assert(report249.counts.Chest===3&&!report249.counts.Quads&&report249.extras.get('Chest').get('Push-ups')===3,'extra reps separate from recorded working sets');
 assert(report249.extras.get('Back').get('Pull-ups')===2&&report249.extras.get('Core').get('Plank')===30&&report249.extras.get('Core').get('Crunches')===11,'pull-ups, plank seconds and crunch reps');
 assert(report249.extras.get('Quads').get('Squats')===7,'seven-day boundary, invalid and future extras excluded');
 added249[4]=extra249('squat249','Push-ups',5);
 assert(map249().extras.get('Quads').get('Squats')===4&&map249().extras.get('Chest').get('Push-ups')===8,'edited extra changes primary group');
 added249.splice(5,1);assert(!map249().extras.has('Quads'),'deleted extra clears group');

 assert(r.find243(s,'bench press').length&&r.find243(s,'ruck').length,'search history');
 {
  const days=[{name:'Upper',exercises:[{name:'Bench Press',sets:3,weight:140,reps:10,drop:true}]},{name:'Rest',exercises:[]}];
  const advanced=JSON.parse(r.split243(s,days,28,'Rotation',today,lib,{deload:true,testing:3,lift:'Bench Press'})).plan;
  const [regular,test]=advanced.templates,last=advanced.templates.at(-1);
  assert(regular.exercises[0].setDetails.at(-1).weight===112&&test.exercises[0].reps===1&&last.deload124&&last.exercises[0].weight===98&&last.exercises[0].sets===2,'reviewed drop, 1RM and recovery');
  const old=JSON.stringify(view().workouts);
  await set({action:'goal254',name:'Pull record',metric:'pull',target:30});
  const pin=view().v9.preferences.character12.pin;
  assert(pin.type==='goal','pinned milestone saved');await set({action:'delete254',id:pin.id});
  await set({action:'preference254',name:'Bench Press',weight:120,range:true});
  await set({action:'rename254',name:'Bench Press',alias:'My bench test'});
  const saved=view();
  assert(saved.v9.loadProfiles124['ex:bench press'].repRange&&saved.v9.aliases['my bench test']==='ex:bench press'&&old===JSON.stringify(saved.workouts),'exercise preferences and alias preserve history')
 }
 const split=r.split243(s,[{name:'Upper',exercises:[{name:'Bench Press',sets:3,weight:0,reps:10}]},{name:'Rest',exercises:[]}],28,'Rotation',today,lib);
  const timed=JSON.parse(r.split243(s,[{name:'CFT',exercises:[{name:'Ammo-can lifts (timed-reps)',weight:30,sets:1,reps:15,seconds:30}]}],7,'Timed',today,lib));
  assert(timed.plan.templates[0].exercises[0].seconds===30&&timed.plan.trackingModes139['ammo-can lifts (timed-reps)']==='timed-reps','builder retains independent seconds');
 const v=await editor.reviewRoutine(split,{id:token(),start:today});
 assert(v.trainingDays===14&&v.recoveryDays===14,'split review with rest');
 for(const k of ['food','activity','progression'])assert(r.csv243(s,k,today).includes('"date"'),'csv '+k);
 assert(r.exactPlates9(140,20,[[45,1],[10,1],[5,1]]).loaded===140,'plate inventory');
 assert(r.militaryPlan10('Both',16)[3].phase==='Recovery','military fourth week');
 const m=r.trackingPack208(s,today,lib),b=await r.trackingBackup209(m,{today,library:lib}),d=await r.trackingBackupDecode209(b,{today,library:lib});
 assert(!r.delta9(m,d.map).length,'training lab backup round trip')
 }
}


{
 const ck=(v,l)=>check(v,'stage 12 PR '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',yesterday='2026-12-14',base=r.get(),lib=r.exerciseLibrary(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),id='ex:'+key,hold='Plank (timed)',weighted='Bench Press',assist='Pull-up (assisted)';
 const s={...base,workouts:[],days:{},sessionDrafts:{},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'}}};
 const row=(reps=12,seconds=15,weight=30)=>({weight,reps,seconds}),legacy=(reps,weight=0)=>({weight,reps});
 const make=(wid,date,rows,exerciseName=name,more={})=>{const last=rows.at(-1);return {id:wid,date,type:'Strength',minutes:20,activity:'Strength',xp:20,notes:'',status124:'complete',exercises:[{name:exerciseName,sets:rows.length,...last,setDetails:rows.map((x,i)=>({...x,slot135:i}))}],...more}};
 const old=make('old202',yesterday,[row()]),newer=(rows,ex=name,more={})=>make('new202',today,rows,ex,{seq9:2,...more}),state=(...workouts)=>({...s,workouts}),records=(a,ex=name,mode='timed-reps')=>r.trackingPRRecords202(a,today,ex,mode),series=a=>r.trackingPRSeries202(a,today),notice=(a,b,receipts=[],source='new-save',workoutId='new202')=>r.trackingPRNotices202(a,b,{today,workoutId,source,receipts}),breaks=(rows,ex=name,prev=old)=>notice(state(prev),state(prev,newer(rows,ex))),metric=(a,m)=>a.find(x=>x.metric===m),metrics=a=>a.map(x=>x.record.metric).sort();
 const original=JSON.stringify(s),first=records(state(old));
 eq(first.map(x=>x.metric).sort(),['fixed-duration-reps','fixed-reps-duration-load','fixed-reps-speed','session-volume'],'four separate timed-rep record types');
 eq([metric(first,'fixed-duration-reps').context,metric(first,'fixed-duration-reps').value],[{weight:30,seconds:15},12],'reps require exact load and duration');
 eq([metric(first,'fixed-reps-speed').context,metric(first,'fixed-reps-speed').value,metric(first,'fixed-reps-speed').direction],[{weight:30,reps:12},15,'lower'],'speed lower seconds for same reps and load');
 eq(metric(first,'fixed-reps-duration-load').context,{reps:12,seconds:15},'load at equal rep count and time');
 eq(metric(first,'session-volume').value,360,'separate external volume');
 eq(metrics(breaks([row(15)])),['fixed-duration-reps','session-volume'],'higher reps and volume not speed or load');
 eq(metrics(breaks([row(12,12)])),['fixed-reps-speed'],'faster at same reps and load');
 eq(metrics(breaks([row(12,15,31)])),['fixed-reps-duration-load','session-volume'],'higher load at comparable reps and time');
 eq(metrics(breaks([row(100,120)])),[],'120 second versus 15 second no false rep/volume PR');
 eq(metrics(breaks([row(20,15,20)])),['session-volume'],'lighter load cannot establish rep PR at heavier weight, but external volume can improve');
 eq(metrics(breaks([row(12,30)])),[],'slower same-rep speed not PR');
 eq(metrics(breaks([row()])),[],'exact tie does not alert');
 eq(metrics(breaks([row(11)])),[],'declining reps not PR');
 eq(metrics(breaks([row(12,15,30.001)])),[],'canonical conversion noise does not alert for load or volume');
 eq(metrics(breaks([row(0)])),[],'zero reps no PR');
 eq(records(state(newer([row(0)]))),[],'zero-only record yields no performance category');
 eq(metrics(breaks([row(10,15,1)],name,make('unweighted',yesterday,[row(10,15,0)]))),['fixed-reps-duration-load'],'unweighted positive reps establish load baseline without fake volume');
 eq(records(state(old,newer([row(100,120)]))).filter(x=>x.metric==='fixed-duration-reps').map(x=>[x.context.seconds,x.value]),[[120,100],[15,12]],'different durations retain separate records');
 eq(notice(state(),state(newer([row(20)]))),[],'first ever result establishes baseline without alert');
 const multi=state(old,newer([row(15),row(16),row(17)])),multiNotices=notice(state(old),multi);
 ck(multiNotices.filter(x=>x.record.metric==='fixed-duration-reps').length===1&&multiNotices.find(x=>x.record.metric==='fixed-duration-reps').record.value===17,'multiple breaking sets yield one best notification in category');
 ck(!multiNotices.some(x=>x.record.metric==='session-volume'),'different interval set count is a distinct volume context');
 eq(notice(state(old),multi,multiNotices.map(x=>x.receipt)),[],'persisted receipt suppresses replay');
 eq(notice(state(old),multi,multiNotices.map(x=>x.receipt).concat(multiNotices.map(x=>x.receipt))),[],'duplicate receipt values cannot duplicate alerts');
 ck(multiNotices.every(x=>x.receipt===JSON.stringify([x.record.workoutId,x.record.key])&&x.improvement>0),'stable notification identity and positive improvement');
 const better=state(old,newer([row(15)])),later=state(old,newer([row(16)])),edited=state(old,newer([row(10)]));
 eq(metric(records(better),'fixed-duration-reps').value,15,'best value derived from current history');
 eq(metric(records(edited),'fixed-duration-reps').value,12,'correction recomputes best and source');
 eq(metric(records(state(old)),'fixed-duration-reps').value,12,'deletion recomputes best');
 eq(notice(better,edited),[],'edit same ID never emits PR notification');
 eq(notice(better,state(old)),[],'delete never emits PR notification');
 eq(notice(better,later),[],'edit improvement never emits PR notification');
 for(const source of ['import','restore','undo','edit','delete','partial-resume','preview'])eq(notice(state(old),better,[],source),[],'no notification from '+source);
 eq(notice(state(old),state(old,{...newer([row(20)]),date:yesterday})),[],'backdated save no notification');
 eq(notice(state(old),state({...old,notes:'unrelated note'},newer([row(15)]))).length,2,'unrelated note does not invalidate performance evidence');
 const changedOld=make('old202',yesterday,[row(9)]);
 eq(notice(state(old),state(changedOld,newer([row(15)]))),[],'mixed history correction plus new workout not trusted');
 eq(notice(state(old),state(old,newer([row(15)]),make('bulk',today,[row(20)]))),[],'bulk new workouts not treated as one committed save');
 const tieDay=make('same',today,[row(10)],name,{seq9:1});
 ck(notice(state(tieDay),state(tieDay,newer([row(15)]))).length===2,'known earlier same-day sequence permits PR');
 for(const seq9 of [undefined,2,3,0])eq(notice(state({...tieDay,seq9}),state({...tieDay,seq9},newer([row(15)]))),[],'ambiguous or non-earlier same-day sequence '+seq9);
 const unknownCurrent=newer([row(15)],name,{seq9:undefined});eq(notice(state(tieDay),state(tieDay,unknownCurrent)),[],'unknown current same-day sequence no alert');
 const partial=make('partial',today,[row(100)],name,{status124:'partial'}),future=make('future','2026-12-16',[row(100)]),recovery=make('recovery',today,[row(100)],name,{deload124:true}),invalidId=make('wrongid',today,[row(100)]);invalidId.exercises[0].exerciseId='ex:wrong';
 const special=make('special',today,[{...row(99),kind:'warmup'},{...row(98),kind:'drop'},{...row(97),kind:'failure'},row(11)]);
 const dup=make('duplicate',today,[row(100)]),duplicateDates={...dup,date:yesterday};
 const malformed=make('malformed',today,[row(100)]);malformed.exercises[0].setDetails[0].seconds=0;
 const duplicated=make('duplicate-exercise',today,[row(100)]);duplicated.exercises.push(structuredClone(duplicated.exercises[0]));
 for(const w of [partial,future,recovery,invalidId,malformed,duplicated,{...dup,id:''},{...dup,id:'badmin',minutes:0},{...dup,id:'badslot',slot:yesterday},{...dup,id:'badtype',type:'Other'}]){
    eq(records(state(old,w)),first,'exclude invalid/partial/future/recovery '+w.id);
 }
 eq(records(state(old,dup,duplicateDates)),first,'duplicate workout ID excluded across dates');
 eq(metric(records(state(old,special)),'fixed-duration-reps').value,12,'warmup, drop and failed sets excluded from records');
 const effort=make('effort',today,[{...row(20),rpe:10}]);ck(metric(records(state(old,effort)),'fixed-duration-reps').value===20,'valid high RPE actual is eligible for PR, unlike progression');
 const volA=make('vol-a',yesterday,[row(10,10),row(20,30)]),volB=newer([row(25,30),row(11,10)]);
 const vol=metric(records(state(volA,volB)),'session-volume');
 eq([vol.context,vol.value], [{seconds:[10,30]},1080],'timed session volume uses actual reps/load and duration profile independent of order');
 ck(notice(state(volA),state(volA,volB)).some(x=>x.record.metric==='session-volume'),'comparable duration profile yields separate volume notice');
 ck(!notice(state(volA),state(volA,newer([row(30,20),row(30,20)]))).some(x=>x.record.metric==='session-volume'),'equal aggregate seconds but different intervals not same volume context');
 const w1=make('weighted-old',yesterday,[legacy(5,100),legacy(10,80)],weighted),w2=newer([legacy(5,110),legacy(10,80)],weighted);
 ck(metrics(notice(state(w1),state(w1,w2))).includes('fixed-reps-load'),'weighted fixed-rep load PR preserved');
 eq(r.trackingRepRecords202(state(w1,w2),weighted,'weighted',today),{1:null,3:null,5:110,10:80},'weighted 1/3/5/10 records remain distinct');
 ck(records(state(w1,w2),weighted,'weighted').some(x=>x.metric==='estimated-1rm'),'estimated 1RM remains only weighted');
 eq(r.trackingRepRecords202(state(old),name,'timed-reps',today),{1:null,3:null,5:null,10:null},'timed reps excluded from weighted rep maxes');
 ck(!records(state(old)).some(x=>x.metric==='estimated-1rm'),'timed set has no estimated 1RM');
 const h1=make('hold-old',yesterday,[legacy(90)],hold),h2=newer([legacy(120)],hold);
 eq(metrics(notice(state(h1),state(h1,h2))),['hold-duration'],'static hold only duration record');
 eq(records(state(h1,h2),hold,'timed').map(x=>[x.metric,x.value,x.unit]),[['hold-duration',120,'sec']],'static seconds never turn into repetitions');
 const a1=make('assist-old',yesterday,[legacy(10,30)],assist),a2=newer([legacy(10,20)],assist);
 eq(metrics(notice(state(a1),state(a1,a2))),['fixed-reps-assistance'],'less assistance at equal reps is better');
 eq(metric(records(state(a1,a2),assist,'assisted'),'fixed-reps-assistance').value,20,'assistance decreases rather than increases');
 ck(!records(state(a1,a2),assist,'assisted').some(x=>x.metric==='estimated-1rm'||x.metric==='session-volume'),'no assisted 1RM or imaginary external volume');
 const summary=make('summary',yesterday,[legacy(5,125)],weighted);delete summary.exercises[0].setDetails;summary.exercises[0].sets=3;
 ck(!records(state(summary),weighted,'weighted').some(x=>x.metric==='session-volume'),'legacy summary never invents total volume');
 ck(metric(records(state(summary),weighted,'weighted'),'fixed-reps-load').summaryOnly,'legacy best explicitly flagged summary-only');
 const timedSummary=make('timed-summary',today,[row(100)]);delete timedSummary.exercises[0].setDetails;
 eq(records(state(timedSummary)),[],'new timed summary without actual rows not accepted');
 const other='Squat (timed-reps)',otherState={...state(old,make('other',today,[row(100)],other)),v9:{...s.v9,trackingModes:{...s.v9.trackingModes,[other.toLowerCase()]:'timed-reps'}}};
 eq(records(otherState),first,'different exercise identity not mixed');
 const mixed={...state(old,w2,{...h2,id:'hold-current'}),days:{[yesterday]:{weight:150}}};eq(r.trackingRelativeStrength202(mixed,name,'timed-reps',today),[],'timed reps not used for relative strength');
 eq(r.trackingRelativeStrength202(mixed,weighted,'weighted',today),[{workoutId:'new202',date:today,ratio:110/150}],'weighted ratio uses recent valid bodyweight and actual load');
 eq(r.trackingRelativeStrength202(state(w2),weighted,'weighted',today),[],'missing bodyweight never guessed');
 bad(()=>r.trackingPRRecords202(state(old),today,name),'partial record filter rejected');
 bad(()=>r.trackingPRRecords202(state(old),'2026-02-30'),'invalid cutoff rejected');
 bad(()=>notice(state(old),better,[{}]),'invalid receipts rejected');
 // A verified staged commit supplies real rows and a stable sequence, while an uncommitted draft does not.
 const p={id:'pr202',name:'Timed PR',start:today,duration:1,carryMode:'prescribed',cycle:['work'],templates:[{id:'work',name:'Strength',exercises:[{name,sets:1,weight:30,reps:null,seconds:15}]}]};
 const initial={...state({...old,seq9:9}),plan:p},now=Date.parse(today+'T12:00:00Z'),opened=r.trackingOpen199(initial,today,today,'pr202',lib);
 let model=opened.model;for(const [field,value] of Object.entries({weight:30,reps:15,seconds:15,done:true}))model=r.trackingSessionInput197(model,0,0,field,value,today);
 const draft=JSON.parse(r.trackingDraftProposal199(initial,model,{...opened.meta,minutes:20},opened.revision,opened.base,today,now,lib).next);
 eq(records(draft),records(initial),'stored completed-looking draft not a committed PR');
 const committed=JSON.parse(r.trackingCommitProposal199(draft,today,1,'new202',today,now+1000,false,lib).next);
 eq(committed.workouts.at(-1).seq9,10,'new staged commit assigns monotonic sequence');
 eq(metrics(notice(draft,committed)),['fixed-duration-reps','session-volume'],'staged committed actuals trigger eligible records');
 const corrupt=structuredClone(committed);corrupt.workouts.at(-1).snapshot199.model.exercises[0].rows[0].reps=99;
 eq(records(corrupt),records(initial),'staged snapshot and measured row mismatch excluded');
 eq(notice(draft,corrupt),[],'corrupted commit never alerts');
 const editedOpen=r.trackingOpen199(committed,today,today,'pr-edit202',lib);
 let editModel=r.trackingSessionInput197(editedOpen.model,0,0,'reps',9,today);editModel=r.trackingSessionInput197(editModel,0,0,'done',true,today);
 const editDraft=JSON.parse(r.trackingDraftProposal199(committed,editModel,editedOpen.meta,editedOpen.revision,editedOpen.base,today,now+2000,lib).next);
 const editCommit=JSON.parse(r.trackingCommitProposal199(editDraft,today,3,'new202',today,now+3000,false,lib).next);
 eq([editCommit.workouts.at(-1).seq9,editCommit.workouts.at(-1).recordRevision199],[10,2],'real staged edit retains original sequence and increments revision');
 eq(metric(records(editCommit),'fixed-duration-reps').value,12,'real corrected snapshot recomputes prior record');
 eq(notice(committed,editCommit),[],'real staged edit never reissues notice');
 eq(notice(draft,editCommit),[],'old commit replay cannot emit a notification from revised record');
 const receiptList=JSON.parse(JSON.stringify(notice(draft,committed).map(n=>n.receipt)));
 eq(notice(draft,committed,receiptList),[],'receipt survives serialized adapter restart');
 const alias='Ammo lifts alias (timed-reps)',aliasKey=alias.toLowerCase(),aliasW=make('alias-old',yesterday,[row()],alias);
 const aliasState={...state(aliasW,newer([row(15)])),v9:{...s.v9,trackingModes:{...s.v9.trackingModes,[aliasKey]:'timed-reps'},aliases:{...s.v9.aliases,[aliasKey]:id}}};
 eq(metric(records(aliasState),'fixed-duration-reps').value,15,'same-mode alias shares stable exercise records');
 ck(series(aliasState).filter(x=>x.metric==='fixed-duration-reps').every(x=>x.exerciseId===id),'series preserves canonical identity on each session');
 const crossAlias={...state(make('cross-alias',today,[legacy(100,30)],'Bad weighted alias')),v9:{...s.v9,aliases:{...s.v9.aliases,'bad weighted alias':id}}};
 eq(r.trackingPRRecords202(crossAlias,today),[],'cross-mode alias cannot pollute identity record history');
 const invalidAlias=structuredClone(aliasState);invalidAlias.workouts[0].exercises[0].exerciseId='ex:other';
 ck(records(invalidAlias).every(x=>x.workoutId==='new202'),'incorrect explicit alias identity excluded');
 const dayA=make('today-seq',today,[row(10)],name,{seq9:9}),todaySource={...initial,workouts:[dayA]};
 const todayOpen=r.trackingOpen199(todaySource,today,today,'pr-same-day202',lib);
 let todayModel=todayOpen.model;for(const [field,value] of Object.entries({weight:30,reps:15,seconds:15,done:true}))todayModel=r.trackingSessionInput197(todayModel,0,0,field,value,today);
 const todayDraft=JSON.parse(r.trackingDraftProposal199(todaySource,todayModel,{...todayOpen.meta,minutes:20},0,null,today,now,lib).next);
 const todayCommit=JSON.parse(r.trackingCommitProposal199(todayDraft,today,1,'new202',today,now+1000,false,lib).next);
 ck(metrics(notice(todayDraft,todayCommit)).includes('fixed-duration-reps'),'real newly allocated sequence allows comparable same-day PR');
  eq(JSON.stringify(s),original,'PR calculation, notice generation and receipt filtering do not mutate source state');
}

{
 const ck=(v,l)=>check(v,'stage 13 analytics '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',yesterday='2026-12-14',older='2026-12-13',base=r.get(),lib=r.exerciseLibrary(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),id='ex:'+key,hold='Plank (timed)',weighted='Bench Press',assist='Pull-up (assisted)';
 const s={...base,workouts:[],days:{},sessionDrafts:{},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'}}},raw=JSON.stringify(s);
 const row=(reps,seconds,weight=30,meta={})=>({weight,reps,seconds,...meta}),legacy=(reps,weight=0,meta={})=>({weight,reps,...meta});
 const exercise=(exerciseName,rows)=>{const last=rows.at(-1),out={name:exerciseName,sets:rows.length,weight:last.weight,reps:last.reps,...(last.seconds===undefined?{}:{seconds:last.seconds}),setDetails:rows.map((x,i)=>({...x,slot135:i}))};return out};
 const workout=(wid,date,exercises,extra={})=>({id:wid,date,type:'Strength',minutes:20,activity:'Strength',notes:'',xp:20,status124:'complete',exercises,...extra});
 const timed=(wid,date,rows,extra={})=>workout(wid,date,[exercise(name,rows)],extra),manual=(wid,date,minutes)=>({id:wid,date,type:'Cardio',minutes,activity:'Run',notes:'',xp:minutes}),extras=(wid,date,activity,rep182)=>({id:wid,date,type:'Strength',minutes:0,activity,notes:'',xp:0,rep182});
 const state=(...workouts)=>({...s,workouts}),range={today,from:older,through:today},history=a=>r.trackingHistory203(a,range),analytics=(a,n=name,m='timed-reps')=>r.trackingExerciseAnalytics203(a,n,m,range),daily=a=>r.trackingDailyAnalytics203(a,range),chart=(a,metric,opts={})=>r.trackingChart203(a,{...range,metric,...opts}),dayOf=(a,d=today)=>daily(a).days.find(x=>x.date===d),current=(a,metric,opts={})=>chart(a,metric,opts).at(-1);
 const practice=timed('practice203',today,[row(100,120)]),a=state(practice),e=analytics(a),detail=e.entries[0].rows[0];
 eq([detail.externalLoadLb,detail.reps,detail.seconds,detail.repsPerMinute,detail.externalVolumeLbReps],[30,100,120,50,3000],'required example 30 lb x 100 / 120 seconds');
 eq([e.working.repsPerMinute,e.working.externalVolumeLbReps,e.working.sets,e.working.timedSeconds],[50,3000,1,120],'required example exercise totals');
 eq([detail.assistanceLb,detail.estimated1RMLb],[null,null],'no assistance or 1RM for timed repetitions');
 ck(e.coverageComplete&&e.entries[0].reportedSets===1&&e.entries[0].measurementCoverage,'detailed set coverage');
 eq([dayOf(a).minutes,dayOf(a).sessions,dayOf(a).training.timedSeconds],[20,1,120],'measured set seconds not additional session minutes');
 eq(chart(a,'minutes').map(x=>x.value),[null,null,20],'daily chart preserves missing days');
 eq(chart(a,'externalVolumeLbReps').map(x=>x.value),[null,null,3000],'volume chart derives canonical external volume');
 ck(Math.abs(current(a,'externalVolumeLbReps',{unit:'kg'}).value-3000*.45359237)<1e-9,'volume conversion applies factor once');
 eq(current(a,'repsPerMinute',{name,mode:'timed-reps'}).value,50,'exercise-specific pace chart');
 eq(current(a,'repsPerMinute',{name,mode:'timed-reps',unit:'kg'}).value,50,'pace unaffected by load display units');
 eq(current(a,'timedSeconds').value,120,'timed-rep interval seconds distinct from minute chart');
 eq(current(a,'holdSeconds').value,null,'no imaginary hold measurement');
 const varied=state(timed('varied',today,[row(10,10),row(20,30)]));
 eq([analytics(varied).working.timedReps,analytics(varied).working.timedSeconds,analytics(varied).working.repsPerMinute],[30,40,45],'aggregate pace uses total reps / total seconds not mean of rates');
 eq(current(varied,'repsPerMinute',{name,mode:'timed-reps'}).value,45,'daily pace weighted by measured time');
 const sameDay=state(timed('a',today,[row(10,10)],{seq9:1}),timed('b',today,[row(20,30)],{seq9:2}));
 eq(current(sameDay,'repsPerMinute',{name,mode:'timed-reps'}).value,45,'same-day multiple workouts aggregate total reps/seconds');
 eq(analytics(sameDay).entries.map(x=>x.workoutId),['a','b'],'session chronology retained');
 const zero=state(timed('zero',today,[row(0,15,0)])),unweighted=state(timed('unweighted',today,[row(10,15,0)]));
 eq([analytics(zero).working.timedReps,analytics(zero).working.timedSeconds,analytics(zero).working.repsPerMinute,analytics(zero).working.externalVolumeLbReps],[0,15,0,0],'actual zero preserved without divide-by-zero');
 eq(current(zero,'repsPerMinute',{name,mode:'timed-reps'}).value,0,'zero pace is recorded, not missing');
 eq(current(unweighted,'externalVolumeLbReps').value,0,'unweighted external volume is zero, not assumed bodyweight');
 const four=state(workout('mixed',today,[exercise(name,[row(12,15)]),exercise(hold,[legacy(120)]),exercise(weighted,[legacy(5,100)]),exercise(assist,[legacy(10,30)])]));
 const d=dayOf(four);
 eq([d.minutes,d.sessions,d.training.sets,d.training.reps,d.training.timedReps,d.training.timedSeconds,d.training.holdSeconds,d.training.externalVolumeLbReps],[20,1,4,27,12,15,120,860],'mixed mode totals separate static seconds from reps and assisted resistance');
 const h=analytics(four,hold,'timed').entries[0].rows[0],w=analytics(four,weighted,'weighted').entries[0].rows[0],as=analytics(four,assist,'assisted').entries[0].rows[0];
 eq([h.reps,h.seconds,h.externalLoadLb,h.externalVolumeLbReps],[null,120,null,null],'legacy hold seconds not counted as reps or volume');
 eq([w.reps,w.seconds,w.externalLoadLb,w.externalVolumeLbReps],[5,null,100,500],'normal weighted measurements remain unchanged');
 ck(w.estimated1RMLb>100,'legacy weighted estimate retained');
 eq([as.reps,as.seconds,as.externalLoadLb,as.assistanceLb,as.externalVolumeLbReps,as.estimated1RMLb],[10,null,null,30,null,null],'assistance not external load or estimated strength');
 eq(current(four,'holdSeconds',{name:hold,mode:'timed'}).value,120,'hold trend units');
 eq(current(four,'minAssistanceLb',{name:assist,mode:'assisted'}).value,30,'assistance chart');
 eq(current(four,'externalVolumeLbReps',{name:weighted,mode:'weighted'}).value,500,'weighted volume chart');
 bad(()=>chart(four,'repsPerMinute'),'cross-exercise pace chart rejected');
 bad(()=>chart(four,'reps',{name:hold,mode:'timed'}),'static hold rep metric rejected');
 bad(()=>chart(four,'estimated1RMLb',{name,mode:'timed-reps'}),'timed 1RM chart rejected');
 bad(()=>chart(four,'repsPerMinute',{name:weighted,mode:'weighted'}),'weighted pace rejected');
 bad(()=>chart(four,'minutes',{name,mode:'timed-reps'}),'exercise chart cannot assign session minutes to one exercise');
 bad(()=>chart(four,'maxExternalLoadLb'),'cross-exercise max weight invalid');
 const special=state(timed('special',today,[row(5,10,10,{kind:'warmup'}),row(12,15,30),row(8,15,20,{kind:'drop'}),row(3,15,30,{kind:'failure'})],{status124:'partial',deload124:true}));
 const sp=analytics(special),spw=sp.working,spt=sp.training,spa=sp.all;
 eq([spa.sets,spa.reps,spa.externalVolumeLbReps,spa.warmupSets,spa.dropSets,spa.failedSets],[4,28,660,1,1,1],'all checked sets include actual special rows');
 eq([spt.sets,spt.reps,spt.externalVolumeLbReps],[3,23,610],'legacy training scope excludes warmup, includes drop/failure actuals');
 eq([spw.sets,spw.reps,spw.externalVolumeLbReps,spw.failedSets],[0,null,null,0],'working scope omits all partial sets, while training retains failed measurements');
 eq([sp.entries[0].status,sp.entries[0].recovery],['partial',true],'partial recovery actuals remain visible');
 eq(r.trackingPRRecords202(special,today,name,'timed-reps'),[],'training volume does not grant PR eligibility');
 eq(current(special,'externalVolumeLbReps').value,610,'default detailed chart preserves non-warmup training scope');
 eq(current(special,'externalVolumeLbReps',{scope:'all'}).value,660,'all actual scope chart');
 eq(current(special,'externalVolumeLbReps',{scope:'working'}).value,null,'working chart omits partial volume');
 const oldLegacy=workout('legacy',today,[exercise(weighted,[legacy(5,100),legacy(8,80,{kind:'drop'}),legacy(3,40,{kind:'warmup'})])]);delete oldLegacy.status124;
 eq(current(state(oldLegacy),'externalVolumeLbReps').value,1140,'detailed legacy volume matches previous non-warmup analytics');
 const summary=workout('summary',today,[{name:weighted,sets:3,weight:100,reps:5}]),sumState=state(summary);
 const se=analytics(sumState,weighted,'weighted');
 eq([se.reportedSets,se.all.sets,se.all.externalVolumeLbReps,se.coverageComplete],[3,1,500,false],'legacy summary reports one known measurement and original count, never fabricates total');
 ck(se.entries[0].rows[0].summaryOnly,'legacy summary marked on history row');
 eq([current(sumState,'externalVolumeLbReps').value,current(sumState,'externalVolumeLbReps').knownValue,current(sumState,'externalVolumeLbReps').coverageComplete],[null,500,false],'unknown total shown as known subtotal, not exact chart point');
 eq(current(sumState,'minutes').value,20,'legacy unknown set details do not invalidate logged minutes');
 const singleSummary=state(workout('single-summary',today,[{name:weighted,sets:1,weight:100,reps:5}]));
 ck(analytics(singleSummary,weighted,'weighted').coverageComplete&&analytics(singleSummary,weighted,'weighted').entries[0].summaryOnly,'single-set legacy summary records known exact measurement and flags provenance');
 eq(current(singleSummary,'externalVolumeLbReps').value,500,'single-set legacy total retained without inventing measurements');
 const staticSummary=state(workout('static-summary',today,[{name:hold,sets:1,weight:0,reps:120}]));
 eq(current(staticSummary,'holdSeconds',{name:hold,mode:'timed'}).value,120,'single legacy static hold summary keeps duration chart');

 const badSummary=state(workout('timed-summary',today,[{name,sets:3,weight:30,reps:100,seconds:120}]));
 ck(history(badSummary).issues[0].reason==='incompatible-or-invalid-exercise'&&analytics(badSummary).entries.length===0,'timed summary lacking measured sets excluded');
 eq(current(badSummary,'minutes').value,20,'invalid exercise leaves valid session minute measurement');
 const extra=state(practice,manual('run',today,40),extras('pulls',today,'Pull-ups',20),extras('plank-extra',today,'Plank',120));
 const dx=dayOf(extra);eq([dx.sessions,dx.minutes,dx.extraEntries,dx.extraReps,dx.extraPlankSeconds,dx.training.reps,dx.training.holdSeconds],[2,60,2,20,120,100,null],'standalone sessions and extras separate from planned measurements');
 eq(current(extra,'extraReps').value,20,'extra rep chart independent');
 eq(current(extra,'extraPlankSeconds').value,120,'extra plank seconds not added to workout hold volume');
 const exOnly=state(extras('extra-only',today,'Squats',25));eq([current(exOnly,'minutes').value,current(exOnly,'sessions').value,current(exOnly,'extraEntries').value],[0,0,1],'extra-only day explicit zero workout minutes/sessions');
 const malformed=timed('bad',today,[row(100,120)]);malformed.exercises[0].setDetails[0].seconds=0;
 const invalidExercise=state(practice,malformed);
 eq([history(invalidExercise).workouts.length,history(invalidExercise).issues.length,current(invalidExercise,'externalVolumeLbReps').value,current(invalidExercise,'externalVolumeLbReps').knownValue,current(invalidExercise,'minutes').value],[2,1,null,3000,40],'invalid set disclosed without hiding valid session minutes; chart total unknown');
 const mixedInvalid=state(workout('mixed-invalid',today,[exercise(name,[row(100,120)]),{name:weighted,sets:1,weight:-5,reps:8}]));
 eq(current(mixedInvalid,'repsPerMinute',{name,mode:'timed-reps'}).value,50,'unrelated invalid exercise does not hide valid selected exercise pace');
 eq(current(mixedInvalid,'externalVolumeLbReps').value,null,'all-exercise volume incomplete if any exercise invalid');
 const future=timed('future','2026-12-16',[row(200,120)]),draft={...state(practice,future),sessionDrafts:{pending:{weight:30,reps:500,seconds:15}}};
 eq(analytics(draft).working.timedReps,100,'future and draft excluded');
 eq(history(draft).workouts.length,1,'future and draft not historical sessions');
 const repeated=state(practice,{...practice,date:yesterday});eq(history(repeated).workouts.length,0,'duplicate workout ID across dates excluded');
 ck(history(repeated).issues.every(x=>x.reason==='duplicate-or-invalid-workout-id'),'duplicate issues reported');
 const duplicateExercise=state(workout('dup-ex',today,[exercise(name,[row(100,120)]),exercise(name,[row(200,120)])]));
 ck(history(duplicateExercise).workouts[0].exercises.length===0&&history(duplicateExercise).issues.length===2,'duplicate exercise identity not double counted');
 for(const [label,w] of [['invalid date',{...practice,id:'bad-date',date:'2026-02-30'}],['invalid minutes',{...practice,id:'bad-min',minutes:0}],['invalid type',{...practice,id:'bad-type',type:'other'}],['wrong slot',{...practice,id:'bad-slot',slot:yesterday}],['invalid parts',{...practice,id:'bad-parts',parts123:{Strength:1,Cardio:2,Focus:0}}],['invalid status',{...practice,id:'bad-status',status124:'draft'}],['invalid extra',{...extras('bad-extra',today,'Pull-ups',1),minutes:2}]]){
   const x=history(state(w));ck(x.workouts.length===0&&x.issues.length===1,'reject '+label);
 }
 const wrongAlias={...state(workout('bad-alias',today,[exercise('Alias weighted',[legacy(100,30)])])),v9:{...s.v9,aliases:{...s.v9.aliases,'alias weighted':id}}};
 ck(history(wrongAlias).issues.length===1&&history(wrongAlias).workouts[0].exercises.length===0,'cross-mode alias not merged into timed history');
 const corrected=state(timed('practice203',today,[row(80,120)]));
 eq(current(corrected,'repsPerMinute',{name,mode:'timed-reps'}).value,40,'corrected recorded reps immediately recalculate pace');
 eq(current(corrected,'externalVolumeLbReps').value,2400,'corrected volume recomputed');
 eq(current(state(),'externalVolumeLbReps').value,null,'deleted workout no stale volume');
 const old=timed('older',older,[row(12,15)]),fast=timed('fast',yesterday,[row(12,12)]),different=timed('different',today,[row(100,120)]);
 const perfState=state(old,fast,different),pr=r.trackingPRRecords202(perfState,today,name,'timed-reps'),speedKey=pr.find(x=>x.metric==='fixed-reps-speed'&&x.context.reps===12).key,trend=r.trackingRecordTrend203(perfState,{today,key:speedKey});
 eq([trend.count,trend.direction,trend.min,trend.max,trend.best,trend.latest.value],[2,'lower',12,15,12,12],'comparable speed record chart lower-is-better and excludes incompatible reps');
 eq(trend.points.map(x=>x.workoutId),['older','fast'],'record chart preserves session IDs');
 eq(r.trackingRecordTrend203(perfState,{today,key:speedKey,from:yesterday}).count,1,'record chart date filter');
 eq(r.trackingRecordTrend203(state(different),{today,key:speedKey}).count,0,'deleted record context returns empty, not another duration');
 bad(()=>r.trackingRecordTrend203(perfState,{today,key:'invalid'}),'malformed record key refused');
 bad(()=>r.trackingRecordTrend203(perfState,{today,key:speedKey,limit:2}),'invalid chart sample bound');
 bad(()=>r.trackingChart203(a,{today,through:today,from:r.shiftDate(today,-3650),metric:'minutes'}),'excessive daily chart span refused');
 bad(()=>chart(a,'minutes',{through:'2026-12-16'}),'future chart range rejected');
 bad(()=>chart(a,'minutes',{from:'2026-12-16'}),'inverted chart range rejected');
 bad(()=>chart(a,'minutes',{unit:'oz'}),'invalid chart conversion unit rejected');
 const many=state(...Array.from({length:300},(_,i)=>timed('history-'+i,today,[row(12,15+(i===150?50:i%3))],{seq9:i+1})));
 const sample=r.trackingRecordTrend203(many,{today,key:speedKey,limit:40});ck(sample.count===300&&sample.points.length<=40&&sample.points[0].workoutId==='history-0'&&sample.points.at(-1).workoutId==='history-299'&&sample.points.some(x=>x.value===65),'sampled chart retains first/last/extremum and actual count');
 // Real stored staged partial save: one checked set at nonzero slot, unchecked weighted/timed targets
 // must never enter analytics. Archive replay is independent of the currently active plan.
 const p={id:'history203',name:'Stage13 test',start:today,duration:1,cycle:['work'],templates:[{id:'work',name:'Strength',exercises:[{name:weighted,sets:1,weight:100,reps:8},{name,sets:2,weight:30,reps:null,seconds:15}]}]};
 const initial={...s,plan:p},now=Date.parse(today+'T12:00:00Z'),opened=r.trackingOpen199(initial,today,today,'history203',lib);
 let model=opened.model;for(const [field,value] of Object.entries({weight:30,reps:100,seconds:120,done:true}))model=r.trackingSessionInput197(model,1,1,field,value,today);
 model=r.trackingSessionInput197(model,1,0,'reps',500,today);
 const dr=JSON.parse(r.trackingDraftProposal199(initial,model,{...opened.meta,minutes:20},0,null,today,now,lib).next);
 eq(history(dr).workouts.length,0,'real stored draft excluded from analytics');
 const saved=JSON.parse(r.trackingCommitProposal199(dr,today,1,'partial203',today,now+1000,true,lib).next),hist=history(saved),actual=hist.workouts[0].exercises[0].rows;
 eq([hist.workouts[0].status,actual.length,actual[0].slot,actual[0].reps,actual[0].seconds],['partial',1,1,100,120],'real partial snapshot uses only checked nonzero original slot');
 eq([dayOf(saved).training.reps,dayOf(saved).training.externalVolumeLbReps,dayOf(saved).minutes],[100,3000,20],'partial saved workout counted once with actual measurements');
 ck(r.trackingArchiveEvidence203(saved,saved.workouts[0],today,lib),'real partial archive evidence verified');
 const archive={...saved,plan:null};eq([analytics(archive).training.externalVolumeLbReps,analytics(archive).working.externalVolumeLbReps],[3000,null],'archive evidence independent of active plan');
 eq(r.trackingPRRecords202(saved,today,name,'timed-reps'),[],'real partial saved workout still ineligible for PR');
 for(const [label,mut] of [['unchecked forged actual',w=>{let e=w.exercises[0];e.setDetails.push({...e.setDetails[0],slot135:0});e.sets++}],['wrong snapshot actual',w=>w.snapshot199.model.exercises[1].rows[1].reps=99],['forged completion',w=>w.status124='complete'],['changed layout',w=>w.snapshot199.model.exercises.reverse()],['forged target',w=>w.snapshot199.model.exercises[1].targets[0].seconds=25],['changed saved minutes',w=>w.minutes=30],['changed source name',w=>w.activity='Other'],['changed metadata',w=>w.snapshot199.meta.notes='Changed'],['bad completion time',w=>w.completedAt='invalid']]){
   const badState=structuredClone(saved);mut(badState.workouts[0]);ck(history(badState).workouts.length===0&&['inconsistent-saved-snapshot','invalid-workout-metadata'].includes(history(badState).issues[0].reason),'exclude corrupt real snapshot '+label);
 }
 const resumed=r.trackingOpen199(saved,today,today,'resume203',lib);
 let m=r.trackingSessionInput197(resumed.model,0,0,'done',true,today);for(const [field,value] of Object.entries({weight:30,reps:20,seconds:15,done:true}))m=r.trackingSessionInput197(m,1,0,field,value,today);
 const redraft=JSON.parse(r.trackingDraftProposal199(saved,m,{...resumed.meta,minutes:25},resumed.revision,resumed.base,today,now+2000,lib).next),complete=JSON.parse(r.trackingCommitProposal199(redraft,today,3,'partial203',today,now+3000,false,lib).next);
 eq([history(complete).workouts.length,dayOf(complete).sessions,dayOf(complete).minutes,analytics(complete).working.timedReps,analytics(complete).working.timedSeconds],[1,1,25,120,135],'partial resume replaces actual history instead of double counting');
 ck(Math.abs(analytics(complete).working.repsPerMinute-120*60/135)<1e-9,'resumed aggregate pace recomputed from measured intervals');
 eq(r.progressionTotals190(complete,today).Strength,25,'analytics did not change committed XP rules');
 // Archived substitution and layout replay cannot silently relabel actual measurements.
 const layoutOpen=r.trackingOpen199(initial,today,today,'layout-history203',lib);
 let lm=r.trackingLayoutApply198(initial,layoutOpen.model,{action:'substitute',i:0,exercise:{name:'Squat',sets:1,weight:50,reps:8},mode:'weighted',confirmed:true},today,lib);
 lm=r.trackingLayoutApply198(initial,lm,{action:'copy',i:1,j:0},today,lib);
 lm=r.trackingLayoutApply198(initial,lm,{action:'move',i:1,j:2,to:0},today,lib);
 lm=r.trackingSessionInput197(lm,0,0,'done',true,today);
 for(const j of [0,1,2])for(const [field,value] of Object.entries({weight:30,reps:10+j,seconds:15,done:true}))lm=r.trackingSessionInput197(lm,1,j,field,value,today);
 const layoutDraft=JSON.parse(r.trackingDraftProposal199(initial,lm,{...layoutOpen.meta,minutes:30},0,null,today,now,lib).next),layoutSaved=JSON.parse(r.trackingCommitProposal199(layoutDraft,today,1,'layout203',today,now+1000,false,lib).next);
 ck(r.trackingArchiveEvidence203({...layoutSaved,plan:null},layoutSaved.workouts[0],today,lib),'original archived substitution/copy/reorder layout replays successfully');
 eq(history({...layoutSaved,plan:null}).workouts[0].exercises.map(e=>[e.name,e.rows.length]),[['Squat',1],[name,3]],'substituted actuals retain actual exercise identity, original set count not fabricated');
 eq(analytics(layoutSaved,weighted,'weighted').entries.length,0,'original substituted exercise not incorrectly represented in history');
 eq(analytics(layoutSaved,'Squat','weighted').training.externalVolumeLbReps,400,'substitute performance shown under actual exercise');
 const badLayout=structuredClone(layoutSaved);badLayout.workouts[0].snapshot199.model.layoutOps198.splice(1,1);
 ck(history(badLayout).workouts.length===0,'layout replay tampering excluded');
 const withOutsideDuplicate=state(practice,{...practice,date:'2026-12-16'});
 eq(history(withOutsideDuplicate).workouts.length,0,'duplicate ID outside chart date range still invalidates record');
 eq(JSON.stringify(s),raw,'history queries, analytics and charts never mutate source state');
}

{
 const ck=(v,l)=>check(v,'stage 14 CFT '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const ages=[17,21,26,31,36,41,46,51],sexes=['male','female'],today='2026-12-15',yesterday='2026-12-14';
 const extracted=[];
 for(const sex of sexes){
  const groups=[];extracted.push(groups);
  for(const age of ages){
   const sea=r.trackingCFTStandards204(age,sex),alt=r.trackingCFTStandards204(age,sex,true),min=sea.minima[1],max=sea.maxima[1],points=[];
   for(let n=min;n<=max;n++){
    const score=r.trackingAmmoScore204(age,sex,n);points.push(score);
    ck(Number.isInteger(score)&&score>=40&&score<=100&&(n===min||score>=points.at(-2)),'exact table monotonic '+sex+'/'+age+'/'+n);
   }
   groups.push(points);
   eq([points[0],points.at(-1),r.trackingAmmoScore204(age,sex,min-1),r.trackingAmmoScore204(age,sex,max+1)],[40,100,0,100],'minimum and cap '+sex+'/'+age);
   eq([alt.minima[1],alt.maxima[1]],[min,max],'no AL altitude adjustment '+sex+'/'+age);
   for(const [location,st] of [['sea',sea],['alt',alt]]){
    const a=r.trackingCFTAssessment204({age,sex,altitude:location==='alt',values:st.maxima,verifiedPoints:[100,100,100]});
    eq([a.total,a.classification,a.officialResult,a.independentlyVerified],[300,'First class',false,false],'max score remains preview '+sex+'/'+age+'/'+location);
    eq(r.trackingCFTAssessment204({age,sex,altitude:location==='alt',values:st.minima,verifiedPoints:[40,40,40]}).classification,'Fail','all minimums do not necessarily pass '+sex+'/'+age+'/'+location);
   }
  }
 }
 eq(createHash('sha256').update(JSON.stringify(extracted)).digest('hex'),'4f51cc08e0616970d2614d078a91903c6be25a3b442f7b1bd8defb35b6d483ec','all published AL numerical rows match independently extracted Table 3-4');
 eq(r.trackingAmmoScore204(21,'male',100),81,'100 lifts male 21–25 exact points');
 eq(r.trackingAmmoScore204(51,'male',95),100,'oldest male max');
 eq(r.trackingCFTStandards204(50,'male',true,true).scoringAge,17,'recruit scoring band independent of chronological age');
 eq(r.trackingCFTStandards204(51,'male',true).minima[0],311,'oldest male altitude MTC threshold not uniform offset');
 for(const a of [16,101,20.5,'21',NaN,null])bad(()=>r.trackingCFTStandards204(a,'male'),'invalid age '+a);
 for(const sx of ['Male','',null,'other'])bad(()=>r.trackingCFTStandards204(21,sx),'invalid scoring sex '+sx);
 for(const n of [-1,501,1.5,NaN,'100',null])bad(()=>r.trackingAmmoScore204(21,'male',n),'invalid actual reps '+n);
 const score=(opts={})=>r.trackingCFTAssessment204({age:21,sex:'male',...opts}),max=[158,115,124];
 for(const [grenade,raw] of [['hit',129],['miss',119],['adjusted',124]]){
  const a=score({values:[158,115,raw],grenade});
  eq([a.values[2],a.adjustedValues[2],a.total,a.classification],[raw,124,300,'First class'],'grenade applied exactly once '+grenade);
 }
 eq(score({values:[225,67,198]}).total,120,'all minimums total 120');
 for(const [points,cls] of [[[80,80,75],'First class'],[[67,67,66],'Second class'],[[50,50,50],'Third class'],[[49,50,50],'Fail'],[[39,100,100],'Fail']]){
  const a=score({verifiedPoints:points});eq([a.classification,a.officialResult,a.source],[cls,false,'user-entered-points'],'classification '+points);
 }
 const alt=score({altitude:true,values:[180,100,160]});
 eq([alt.points,alt.total,alt.classification,alt.requiresAltitudePoints],[[null,81,null],null,null,true],'altitude withholds unverified timed event scores');
 eq(score({altitude:true,values:[180,100,160],verifiedPoints:[80,81,80]}).total,241,'altitude permits explicit compatible points');
 for(const opts of [{values:[158,115]},{values:Array(3)},{values:[158,115,0]},{values:[158,115,5],grenade:'hit'},{values:[158,115,1800],grenade:'miss'},{values:max,grenade:'unknown'},{verifiedPoints:Array(3)},{verifiedPoints:[100,100,null]},{verifiedPoints:[100,101,100]},{values:max,verifiedPoints:[99,100,100]},{values:max,verifiedPoints:[100,99,100]},{values:[159,115,124],verifiedPoints:[100,100,100]},{values:[158,66,124],verifiedPoints:[100,40,100]},{altitude:true,values:[180,100,160],verifiedPoints:[80,82,80]},{altitude:true,values:[180,100,160],verifiedPoints:[100,81,80]}])bad(()=>score(opts),'reject incomplete/impossible '+JSON.stringify(opts));
 ck(!r.testResults128('CFT',Array(3))&&r.cftEstimate133(21,'male',Array(3))===null,'legacy scorer rejects sparse inputs');
 ck(Number.isNaN(r.adjustedManuf134(4,'hit'))&&Number.isNaN(r.adjustedManuf134(1799,'miss')),'invalid grenade result not clamped');
 const base=r.get(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),s={...base,workouts:[],sessionDrafts:{},v6:{...base.v6,tests:[]},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'}}};
 delete s.v9.militaryTests204;
 const mk=(id,reps,seconds=120,weight=30,extra={},kind='normal',date=today)=>({id,date,type:'Strength',minutes:20,activity:'Strength',notes:'',xp:20,status124:'complete',exercises:[{name,sets:1,weight,reps,seconds,setDetails:[{weight,reps,seconds,kind,slot135:0}]}],...extra});
 const state=(...workouts)=>({...s,workouts}),practice=(x)=>r.trackingMilitaryPractice204(x,{today}),evidence=(x)=>r.trackingMilitaryEvidence204(x,today),raw=JSON.stringify(s);
 const standard=mk('standard',100),short=mk('short',20,15),wrong=mk('wrong',120,120,31),zero=mk('zero',0),partial=mk('partial',110,120,30,{status124:'partial'}),recovery=mk('recovery',110,120,30,{deload124:true}),warmup=mk('warmup',120,120,30,{},'warmup'),drop=mk('drop',120,120,30,{},'drop'),failure=mk('failure',120,120,30,{},'failure'),future=mk('future',150,120,30,{},'normal','2026-12-16');
 const a=state(standard,short,wrong,zero,partial,recovery,warmup,drop,failure,future),p=practice(a);
 eq([p.attempts.length,p.comparableAttempts,p.eligibleAttempts,p.best?.reps],[9,7,1,100],'only comparable eligible committed individual 120s attempt is best');
 ck(p.attempts.every(x=>x.eventPoints===null&&!x.officialResult&&!x.fullTest),'all training remains nonofficial no event points');
 eq(evidence(a).manualTestEvidence,{pftCount:0,cftCount:0,pull:null,plank:null,runTime:null,ammo:null,mtc:null,manuf:null},'workout records never confer test evidence');
 eq(evidence(a).confirmedFullCFTCount,0,'no automatic full test count');
 eq(practice(state(short)).best,null,'short set not extrapolated');
 const split=mk('split',12,15);split.exercises[0].sets=8;split.exercises[0].setDetails=Array.from({length:8},(_,i)=>({weight:30,reps:12,seconds:15,slot135:i}));
 eq([practice(state(split)).attempts.length,practice(state(split)).eligibleAttempts],[8,0],'eight short sets not equivalent to one 120-second attempt');
 eq(practice(state(standard,{...standard,date:yesterday})).attempts.length,0,'duplicate workout ID not counted');
 eq(practice(state(mk('high',110,120,30,{},'normal',yesterday),standard)).best.reps,110,'actual best derived across days');
 eq(practice(state(standard)).best.reps,100,'deleting record recomputes best');
 const withLegacy={...a,v6:{...a.v6,tests:[{type:'CFT',date:today,values:max},{type:'CFT',date:today,values:max},{type:'PFT',date:yesterday,values:[20,240,1440]},{type:'CFT',date:'2026-12-16',values:max},{type:'CFT',date:today,values:Array(3)}]}};
 const le=evidence(withLegacy);eq([le.manualTestEvidence.pftCount,le.manualTestEvidence.cftCount,le.confirmedFullCFTCount,le.userAttestedOfficialCFTCount,le.issues.length],[1,1,0,0,2],'legacy raw dedup and no certification');
 ck(le.records.find(x=>x.type==='CFT').adjustmentUnknown,'legacy grenade adjustment not guessed');
 const record={date:today,kind:'confirmed-full',age:21,sex:'male',altitude:false,recruit:false,grenade:'adjusted',values:max,officialPoints:null,officialSource:null};
 const prop=(x,patch={})=>r.trackingMilitaryTestProposal204(x,{today,expectedRevision:r.trackingMilitaryLedger204(x).revision,action:'create',id:'cft1',confirmed:true,confirmFull:true,confirmOfficial:false,record,...patch});
 const official={...record,kind:'official-points',officialPoints:[100,100,100],officialSource:'navmc-11622'},fullPractice={...record,kind:'full-practice'};
 const fp=JSON.parse(prop(s,{record:fullPractice}).next);
 eq([evidence(fp).confirmedFullCFTCount,evidence(fp).manualTestEvidence.cftCount,evidence(fp).userAttestedOfficialCFTCount],[0,0,0],'full practice does not award confirmed-test metrics');
 const proposal=prop(withLegacy),confirmed=JSON.parse(proposal.next),ce=evidence(confirmed);
 eq([ce.manualTestEvidence.cftCount,ce.confirmedFullCFTCount,ce.userAttestedOfficialCFTCount],[1,1,0],'confirmed raw CFT dedup with legacy');
 eq(confirmed.v6.tests,withLegacy.v6.tests,'original legacy evidence untouched');
 eq(confirmed.workouts,withLegacy.workouts,'training history untouched by confirmation');
 const pp=prop(confirmed,{action:'edit',record:official,confirmOfficial:true}),os=JSON.parse(pp.next),oe=evidence(os);
 eq([oe.confirmedFullCFTCount,oe.userAttestedOfficialCFTCount,oe.manualTestEvidence.cftCount],[1,1,1],'official attestation independently classified without double count');
 const attested=oe.records.find(x=>x.id==='cft1').officialResult;
 eq([attested.total,attested.userAttested,attested.independentlyVerified],[300,true,false],'explicit official points user attested not independently verified');
 for(const patch of [{confirmed:false},{confirmFull:false},{expectedRevision:1},{record:{...record,date:'2026-12-16'}},{record:official},{record:{...official,officialPoints:[100,99,100]},confirmOfficial:true},{record:{...official,officialSource:null},confirmOfficial:true},{record:{...record,kind:'confirmed-full',officialPoints:[100,100,100]}},{id:'__proto__'}])bad(()=>prop(s,patch),'reject invalid confirmation '+JSON.stringify(patch));
 bad(()=>prop(confirmed),'duplicate ID rejected');
 bad(()=>prop(confirmed,{id:'cft2'}),'duplicate actual result rejected');
 bad(()=>prop(confirmed,{id:'cft2',record:{...record,grenade:'hit',values:[158,115,129]}}),'duplicate grenade adjusted result rejected');
 const del=prop(os,{action:'delete',record:null,confirmFull:false}),ds=JSON.parse(del.next);
 eq([evidence(ds).confirmedFullCFTCount,evidence(ds).userAttestedOfficialCFTCount,evidence(ds).manualTestEvidence.cftCount],[0,0,1],'delete selected ledger preserves legacy raw record');
 const before=JSON.stringify(s),fresh=prop(s);let persisted=before;
 const adapter=async(expected,next)=>{if(persisted!==expected)return false;persisted=next;return true};
 const failed=await r.trackingMilitaryApply204(s,fresh,async()=>false);
 ck(!failed.ok&&failed.requiresReconcile&&failed.state===s,'storage rejection preserves source');
 const forged=await r.trackingMilitaryApply204(s,{...fresh},adapter);ck(!forged.ok&&!forged.requiresReconcile,'unissued transaction rejected');
 const applied=await r.trackingMilitaryApply204(s,fresh,adapter);ck(applied.ok&&JSON.stringify(applied.state)===persisted,'atomic success reloads exact state');
 const stale=await r.trackingMilitaryApply204(applied.state,fresh,adapter);ck(!stale.ok,'stale repeat rejected');
 const lost=await r.trackingMilitaryApply204(s,fresh,async()=>{throw Error('acknowledgment lost')});ck(!lost.ok&&lost.requiresReconcile&&lost.state===s,'uncertain acknowledgment requires reconciliation');
 const undo=r.trackingMilitaryUndo204(applied.state,fresh,today,true),undone=await r.trackingMilitaryApply204(applied.state,undo,adapter);
 ck(undone.ok&&r.trackingMilitaryLedger204(undone.state).revision===2&&evidence(undone.state).confirmedFullCFTCount===0,'undo monotonic revision and recompute');
 bad(()=>r.trackingMilitaryUndo204({...applied.state,workouts:[standard]},fresh,today,true),'undo requires unchanged state');
 for(const ledger of [{version:2,revision:1,records:[]},{version:1,revision:-1,records:[]},{version:1,revision:1,records:[{}]},{version:1,revision:1,records:[...r.trackingMilitaryLedger204(applied.state).records,...r.trackingMilitaryLedger204(applied.state).records]}]){
  const b={...s,v9:{...s.v9,militaryTests204:ledger}};ck(evidence(b).ledgerBlocked,'corrupted ledger quarantined');bad(()=>prop(b),'corrupted ledger not overwritten');
 }
 const lib=r.exerciseLibrary(),plan={id:'practice204',name:'Practice only',start:today,duration:1,cycle:['work'],templates:[{id:'work',name:'Strength',exercises:[{name,sets:1,weight:30,reps:null,seconds:120}]}]},initial={...s,plan},now=Date.parse(today+'T12:00:00Z');
 const opened=r.trackingOpen199(initial,today,today,'practice204',lib);let model=opened.model;
 for(const [field,value] of Object.entries({weight:30,reps:100,seconds:120,done:true}))model=r.trackingSessionInput197(model,0,0,field,value,today);
 const draft=JSON.parse(r.trackingDraftProposal199(initial,model,{...opened.meta,minutes:20},0,null,today,now,lib).next);
 eq(practice(draft).attempts.length,0,'staged actual draft not treated as practice result');
 const saved=JSON.parse(r.trackingCommitProposal199(draft,today,1,'practice204',today,now+1000,false,lib).next);
 eq([practice(saved).best.reps,evidence(saved).manualTestEvidence.cftCount,evidence(saved).confirmedFullCFTCount,evidence(saved).userAttestedOfficialCFTCount],[100,0,0,0],'real staged save creates practice only');
 eq(saved.v6.tests,s.v6.tests,'staged save does not modify military test history');
 eq(r.progressionTotals190(saved,today).Strength,20,'practice uses existing session XP only');
 eq(JSON.stringify(s),raw,'practice, scoring and transactions do not mutate source');
}

{
 const ck=(v,l)=>check(v,'stage 15 rewards '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',y='2026-12-14',future='2026-12-16',base=r.get(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),lib=r.exerciseLibrary();
 const s={...base,plan:null,workouts:[],days:{},sessionDrafts:{},v6:{...base.v6,runs:[],tests:[],checkins:{},completeDays:{}},v7:{...base.v7,missions:[]},v9:{...base.v9,trackingModes:{...base.v9?.trackingModes,[key]:'timed-reps'},hydrationFocusStart190:y}};
 delete s.v9.militaryTests204;delete s.v9.trackingJournal199;
 const mk=(id,minutes,type='Strength',date=today,more={})=>({id,date,type,minutes,activity:type,notes:'',xp:0,...more});
 const ex=(n,rows)=>{const x=rows.at(-1);return {name:n,sets:rows.length,weight:x.weight,reps:x.reps,...(x.seconds===undefined?{}:{seconds:x.seconds}),setDetails:rows.map((r,i)=>({...r,slot135:i}))}};
 const timed=(id,minutes=20,reps=100,seconds=120,weight=30,extra={})=>mk(id,minutes,'Strength',today,{status124:'complete',exercises:[ex(name,[{weight,reps,seconds}])],...extra});
 const extra=(id,reps,activity='Pull-ups',date=today)=>mk(id,0,'Strength',date,{activity,rep182:reps});
 const state=(workouts=[],days={},other={})=>{const v=structuredClone({...s,workouts,days,...other});r.recalc123(v);return v};
 const reward=(st,range={})=>r.trackingReward205(st,{today,...range}),char=st=>r.trackingCharacter205(st,today),mission=st=>r.trackingMissions205(st,today),water=(oz,goal=100)=>({water:oz,hydrationFocusGoal190:goal}),values=st=>{const t=reward(st).totals;return [t.Strength,t.Cardio,t.Focus,t.hydrationXP,t.overall]};
 const normal=state([mk('normal',20,'Strength',today,{exercises:[ex('Bench Press',[{weight:100,reps:8}])]})]),practice=state([timed('practice')]);
 eq(values(normal),values(practice),'weighted and timed-rep same minutes get identical XP');
 eq(values(practice),[20,0,0,0,20],'100 lifts plus measured interval do not confer extra XP');
 eq([reward(practice).totals.sessions,reward(practice).totals.extraEntries,char(practice).military.practiceBest.reps,char(practice).m.ammo,char(practice).m.cftCount],[1,0,100,null,0],'practice separate from military test milestone and extra reps');
 for(const m of [1,15,59,60,61,120,240])for(const secs of [1,15,120,3600]){
  const st=state([timed('grid',m,500,secs,30)]);
  ck(reward(st).trusted&&reward(st).totals.Strength===Math.min(m,60),'same award regardless of reps/interval '+m+'/'+secs);
 }
 const many=state([timed('long',30,500,120),timed('short',31,1,15),extra('even',30),extra('odd',1,'Squats')]);
 eq(reward(many).awards.map(x=>x.xp),[30,30,0,0],'per-day cap shared by sessions and additions');
 eq([reward(many).totals.sessions,reward(many).totals.extraEntries,reward(many).totals.extraReps,char(many).m.trainingDays],[2,2,31,1],'sessions, extra entries and training days distinct');
 const small=state([extra('odd',3),extra('plank',5,'Plank'),extra('push',7,'Push-ups'),extra('squat',2,'Squats')]);
 eq([reward(small).totals.Strength,reward(small).totals.extraReps,reward(small).totals.extraPlankSeconds,reward(small).totals.sessions],[8.5,12,5,0],'half point per extra rep; existing plank seconds policy separate');
 eq([mission(small).achievements.firstSession,char(small).m.trainingDays,char(small).m.strengthDays],[false,1,1],'extra fitness counts as a habit day but not completed workout');
 const mixed=mk('mixed',80,'Strength',today,{parts123:{Strength:30,Cardio:30,Focus:20},exercises:[ex(name,[{weight:30,reps:500,seconds:120}]),ex('Bench Press',[{weight:100,reps:5}])]});
 const combo=state([mixed,mk('focus',35,'Focus'),extra('more',80),mk('cardio',45,'Cardio')],{[today]:water(100)});
 eq(values(combo),[60,60,60,5,180],'mixed session and hydration share separate existing daily caps');
 eq([reward(combo).totals.activityFocusXP,reward(combo).totals.activityXP,char(combo).m.focusMinutes,char(combo).m.focusDays],[55,175,55,1],'water has no focus minutes or focus practice day');
 const onlyWater=state([],{[today]:water(100)});
 eq(values(onlyWater),[0,0,50,50,50],'100 oz earns 50 Focus only');
 eq([char(onlyWater).m.trainingDays,char(onlyWater).m.focusDays,char(onlyWater).m.waterDays,mission(onlyWater).daily.hydration],[0,0,1,true],'hydration does not synthesize training activity');
 for(const oz of [0,1,1.239,15,100,120])for(const focus of [0,1,20,59,60]){
  const st=state(focus?[mk('focus',focus,'Focus')]:[],{[today]:water(oz)}),expected=r.progressionTotals190(st,today,today),actual=reward(st).totals;
  eq([actual.Strength,actual.Cardio,actual.Focus,actual.hydrationXP,actual.overall],[expected.Strength,expected.Cardio,expected.Focus,expected.hydrationXP,expected.overall],'legacy hydration parity '+oz+'/'+focus);
 }
 eq(values(state([],{[today]:{water:100,hydrationFocusGoal190:100,hydrationFocusSuspended190:true}})),[0,0,0,0,0],'suspended hydration earns no reward');
 eq(values(state([],{[today]:{water:100}})),[0,0,0,0,0],'water without frozen goal not retroactively rewarded');
 const across=state([mk('y',60,'Strength',y),mk('t',60),mk('future',60,'Strength',future)],{[y]:water(100),[today]:water(60),[future]:water(100)});
 eq(values(across),[120,0,80,80,200],'caps reset independently per day; future excluded');
 eq(reward(across,{from:today}).totals.overall,90,'date-filtered report');
 eq(r.trackingRewardReport205(across,{today,from:y,through:y}).overall,110,'historical report same engine');
 eq(r.trackingRewardReport205(combo,{today}).overall,reward(combo).totals.overall,'weekly and rank totals reconcile');
 eq(char(combo).rank.xp,180,'rank uses once-only total XP');eq(char(combo).attributes.map(a=>a.todayXP),[60,60,60],'attribute cards share canonical daily awards');
 const badXP=structuredClone(practice);badXP.workouts[0].xp=60;ck(!reward(badXP).trusted&&reward(badXP).totals.Strength===20&&reward(badXP).issues.some(x=>x.reason==='stored-xp-mismatch'),'tampered stored reward flagged and never added');
 const duplicate=state([timed('dupe'),timed('dupe')]);ck(!reward(duplicate).trusted&&reward(duplicate).totals.overall===0,'duplicate identity never earns twice');
 const dupFuture=state([timed('same'),{...timed('same'),date:future}]);ck(!reward(dupFuture).trusted&&reward(dupFuture).totals.overall===0,'future duplicate ID still invalidates current activity');
 const invalidExtra=state([mk('bad',20,'Strength',today,{rep182:25,activity:'Pull-ups'})]);ck(!reward(invalidExtra).trusted&&reward(invalidExtra).totals.extraEntries===0,'forged combined workout and rep rewards rejected');
 const forged=state([extra('bad',40)]);forged.workouts[0].snapshot199={};ck(!reward(forged).trusted&&reward(forged).totals.overall===0,'extra record cannot masquerade as staged snapshot');
 const dupPlan=state([timed('one',20,100,120,30,{planId:'p',slot:today}),timed('two',20,100,120,30,{planId:'p',slot:today})]);ck(!reward(dupPlan).trusted&&reward(dupPlan).totals.overall===0,'duplicate campaign slot blocked');
 const run={id:'run1',date:today,miles:30,seconds:18000};
 const running=state([mk('run-workout',300,'Cardio',today,{runId123:run.id})],{}, {v6:{...s.v6,runs:[run]}});
 eq([reward(running).trusted,reward(running).totals.Cardio,reward(running).totals.minutes,char(running).m.distance],[true,60,300,30],'previously valid long linked run retains capped XP and duration');
 const noRun=state([],{}, {v6:{...s.v6,runs:[run]}});eq([reward(noRun).totals.Cardio,char(noRun).m.distance],[0,30],'unlinked run measurement can count distance, not XP');
 const duplicatedRun=state([mk('a',300,'Cardio',today,{runId123:run.id}),mk('b',300,'Cardio',today,{runId123:run.id})],{}, {v6:{...s.v6,runs:[run]}});
 ck(!reward(duplicatedRun).trusted&&reward(duplicatedRun).totals.Cardio===0,'two reward links to same run rejected');
 const dangling=state([mk('run-workout',20,'Cardio',today,{runId123:'missing'})]);ck(!reward(dangling).trusted&&reward(dangling).totals.overall===0,'orphan linked run is not XP evidence');
 const mismatch=state([mk('run-workout',299,'Cardio',today,{runId123:run.id})],{}, {v6:{...s.v6,runs:[run]}});
 ck(!reward(mismatch).trusted,'linked run duration mismatch withheld');
 const perf=state([mk('perfs',20,'Strength',today,{status124:'complete',exercises:[ex('Pull-up',[{weight:0,reps:15}]),ex('Bench Press',[{weight:135,reps:3}]),ex('Plank (timed)',[{weight:0,reps:225}]),ex('Pull-up (assisted)',[{weight:30,reps:40}])]})]);
 eq([char(perf).m.pull,char(perf).m.bench,char(perf).m.plank],[15,135,225],'separate legacy hold/pull/bench milestones; assisted excluded');
 eq(char(perf).awards.find(x=>x.id==='core').unlocked,true,'legitimate duration milestone');
 const fake=state([mk('warm',20,'Strength',today,{status124:'complete',exercises:[ex('Bench Press',[{weight:185,reps:5,kind:'warmup'}]),ex('Pull-up',[{weight:0,reps:20,kind:'failure'}]),ex('Plank (timed)',[{weight:0,reps:240,kind:'drop'}])]})]);
 eq([char(fake).m.pull,char(fake).m.bench,char(fake).m.plank],[null,null,null],'warmup/drop/failure cannot falsely unlock skills');
 const partial=state([{...perf.workouts[0],status124:'partial'}]);eq([char(partial).m.pull,char(partial).m.trainingDays,reward(partial).totals.Strength],[null,1,20],'partial session gets valid minutes/habit, no complete performance milestone');
 const recovery=state([{...perf.workouts[0],deload124:true}]);eq([char(recovery).m.bench,reward(recovery).totals.Strength],[null,20],'recovery workout valid minutes not performance unlock');
 const fullTests=state([],{}, {v6:{...s.v6,tests:[{type:'PFT',date:today,values:[20,225,1440]},{type:'CFT',date:today,values:[158,100,124]},{type:'CFT',date:today,values:[158,100,124]}]}});
 eq([char(fullTests).m.pull,char(fullTests).m.ammo,char(fullTests).m.cftCount,char(fullTests).m.pftCount,char(fullTests).m.combat,reward(fullTests).totals.overall],[20,100,1,1,1,0],'legacy manually recorded test evidence dedup, no XP');
 const official={date:today,kind:'official-points',age:21,sex:'male',altitude:false,recruit:false,grenade:'adjusted',values:[158,115,124],officialPoints:[100,100,100],officialSource:'navmc-11622'};
 const testProp=r.trackingMilitaryTestProposal204(s,{today,expectedRevision:0,action:'create',id:'cft',confirmed:true,record:official,confirmFull:true,confirmOfficial:true}),testState=JSON.parse(testProp.next);
 eq([char(testState).m.ammo,char(testState).m.cftCount,char(testState).military.userAttestedOfficialCFTCount,reward(testState).totals.overall],[115,1,1,0],'explicitly attested result enters military milestone but not new XP');
 const daily=state([mk('workout',20),extra('extra',10)],{[today]:{water:0,calories:100,rest:true},[y]:{water:100},[future]:{water:100,calories:100,rest:true}},{v6:{...s.v6,completeDays:{[today]:true,[y]:true,[future]:true},checkins:{[today]:{energy:3,soreness:2},[y]:{energy:0,soreness:2},[future]:{energy:3,soreness:2}}},v7:{...s.v7,missions:[{name:'One workout',start:y,kind:'workouts',target:1},{name:'One food day',start:y,kind:'food',target:1},{name:'Check-in',start:y,kind:'recovery',target:1},{name:'Run',start:y,kind:'runs',target:1}]}});
 const ms=mission(daily);
 eq([char(daily).m.foodDays,char(daily).m.waterDays,char(daily).m.recoveryDays,char(daily).m.restDays],[1,2,1,1],'habit counts actual valid nonfuture evidence');
 eq(ms.custom.map(x=>[x.count,x.done]),[[1,true],[1,true],[1,true],[0,false]],'legacy mission schema with no ID and recovery kind');
 eq([ms.daily.food,ms.daily.hydration,ms.daily.recovery,ms.monthly.days,ms.bonusXP],[true,true,true,1,0],'daily and monthly milestones do not grant bonus XP');
 // Actual staged journal, including measured reps/interval edits, minutes edit, deletion and undo.
 const plan={id:'reward205',name:'Rewards practice',start:today,duration:1,cycle:['work'],templates:[{id:'work',name:'Strength',exercises:[{name,sets:1,weight:30,reps:null,seconds:120}]}]};
 const initial=state([extra('earlier',50)],{[today]:water(100)},{plan}),now=Date.parse(today+'T12:00:00Z'),opened=r.trackingOpen199(initial,today,today,'reward205',lib);
 let model=opened.model;
 for(const [field,value] of Object.entries({weight:30,reps:100,seconds:120,done:true}))model=r.trackingSessionInput197(model,0,0,field,value,today);
 const draft=JSON.parse(r.trackingDraftProposal199(initial,model,{...opened.meta,minutes:40},0,null,today,now,lib).next);
 eq(values(draft),values(initial),'actual draft no reward until commit');
 eq(mission(draft).daily.plan,false,'stored draft not plan completion');
 const savedProp=r.trackingCommitProposal199(draft,today,1,'work205',today,now+1000,false,lib),saved=JSON.parse(savedProp.next);
 eq([reward(saved).trusted,reward(saved).totals.Strength,reward(saved).awards.at(-1).xp,mission(saved).daily.plan,mission(saved).achievements.completePlan],[true,60,35,true,true],'actual save caps workout after extra, completes plan exactly once');
 const reopen=r.trackingOpen199(saved,today,today,'edit205',lib);let editedModel=reopen.model;
 editedModel=r.trackingSessionInput197(editedModel,0,0,'reps',120,today);
 editedModel=r.trackingSessionInput197(editedModel,0,0,'seconds',90,today);
 editedModel=r.trackingSessionInput197(editedModel,0,0,'done',true,today);
 const d2=JSON.parse(r.trackingDraftProposal199(saved,editedModel,{...reopen.meta,minutes:40},reopen.revision,reopen.base,today,now+2000,lib).next);
 const changedProp=r.trackingCommitProposal199(d2,today,3,'work205',today,now+3000,false,lib),changed=JSON.parse(changedProp.next);
 eq(values(changed),values(saved),'actual reps and interval corrections do not change duration reward');
 eq([reward(changed).totals.sessions,mission(changed).plan.completed,char(changed).military.practiceBest],[1,1,null],'same ID correction no duplicate; nonstandard practice no comparable best');
 const reopen2=r.trackingOpen199(changed,today,today,'edit-minutes205',lib),d3=JSON.parse(r.trackingDraftProposal199(changed,reopen2.model,{...reopen2.meta,minutes:10},reopen2.revision,reopen2.base,today,now+4000,lib).next);
 const shorter=JSON.parse(r.trackingCommitProposal199(d3,today,5,'work205',today,now+5000,false,lib).next);
 eq(values(shorter),[35,0,50,50,85],'duration correction recalculates once');
 const deletion=r.trackingRewardDelete205(shorter,{today,id:'work205',expectedRecord:JSON.stringify(shorter.workouts.at(-1)),expectedRevision:6,confirmed:true});
 const deleted=JSON.parse(deletion.next);
 eq([reward(deleted).totals.Strength,mission(deleted).daily.plan,mission(deleted).achievements.completePlan],[25,false,false],'deletion recomputes rewards and removes plan completion');
 const undo=r.trackingUndoProposal199(deleted,deletion,true),restored=JSON.parse(undo.next);
 eq(values(restored),values(shorter),'undo restores exact once-only rewards with new journal revision');
 bad(()=>r.trackingRewardDelete205(d3,{today,id:'work205',expectedRecord:JSON.stringify(d3.workouts.at(-1)),expectedRevision:5,confirmed:true}),'pending draft prevents workout deletion');
 bad(()=>r.trackingRewardDelete205(shorter,{today,id:'work205',expectedRecord:'stale',expectedRevision:6,confirmed:true}),'stale workout delete rejected');
 bad(()=>r.trackingRewardDelete205(running,{today,id:'run-workout',expectedRecord:JSON.stringify(running.workouts[0]),expectedRevision:0,confirmed:true}),'linked run deletion reserved for original run transaction');
 // Atomic CAS and notification receipts, including failed write and replay.
 let durable=JSON.stringify(shorter);
 const adapter=async(expected,next)=>{if(expected!==durable)return false;durable=next;return true};
 const failed=await r.trackingApply199(shorter,deletion,async()=>false);
 ck(!failed.ok&&failed.state===shorter&&failed.requiresReconcile,'failed delete does not change in-memory reward state');
 const applied=await r.trackingApply199(shorter,deletion,adapter);ck(applied.ok&&JSON.stringify(applied.state)===durable,'atomic delete commits exact once');
 ck(!(await r.trackingApply199(applied.state,deletion,adapter)).ok,'cannot apply same deletion twice');
 const before=state([mk('first',60,'Strength',y)]),after=state([...before.workouts,mk('new',60)]);
 const notices=r.trackingRewardNotices205(before,after,{today,source:'new-save',workoutId:'new'});
 ck(notices.some(x=>x.kind==='level'&&x.id===2),'strictly new append crosses level threshold');
 eq(r.trackingRewardNotices205(before,after,{today,source:'new-save',workoutId:'new',receipts:notices.map(x=>x.receipt)}),[],'notice receipt replay suppressed');
 for(const source of ['edit','delete','undo','restore','import','partial-resume'])eq(r.trackingRewardNotices205(before,after,{today,source,workoutId:'new'}),[],'no celebration for '+source);
 const firstNotice=r.trackingRewardNotices205(s,state([mk('first-new',20)]),{today,source:'new-save',workoutId:'first-new'});
 ck(firstNotice.some(x=>x.kind==='award'&&x.id==='first'),'first session derived award no new XP');
 const bulk={...after,days:{[today]:water(100)}};
 eq(r.trackingRewardNotices205(before,bulk,{today,source:'new-save',workoutId:'new'}),[],'unrelated diary change blocks false new-save notices');
 const corrupt=structuredClone(saved);corrupt.workouts.at(-1).snapshot199.model.exercises[0].rows[0].reps=99;
 ck(!reward(corrupt).trusted&&reward(corrupt).totals.Strength===25,'snapshot corruption cannot retain unverified session XP');
 eq(char(small).awards.find(x=>x.id==='first').unlocked,false,'extra-only training day cannot falsely unlock First session award');
 eq(char(practice).awards.find(x=>x.id==='first').unlocked,true,'real workout unlocks First session award');
 const near={...run,id:'run2',miles:run.miles+.000001};
 const sameRun=state([mk('a',300,'Cardio',today,{runId123:run.id}),mk('b',300,'Cardio',today,{runId123:near.id})],{}, {v6:{...s.v6,runs:[run,near]}});
 eq([reward(sameRun).trusted,reward(sameRun).totals.Cardio,char(sameRun).m.distance],[false,0,null],'near-identical run records with distinct IDs cannot double credit');
 const distinctRuns=state([mk('a',300,'Cardio',today,{runId123:run.id}),mk('b',300,'Cardio',today,{runId123:near.id})],{}, {v6:{...s.v6,runs:[run,{...near,miles:31}]}});
 eq([reward(distinctRuns).trusted,reward(distinctRuns).totals.sessions,reward(distinctRuns).totals.Cardio],[true,2,60],'distinct legitimate runs count sessions but share cap');
 const invalidHydration=state([],{[today]:{water:100,hydrationFocusGoal190:100}},{v9:{...s.v9,hydrationFocusStart190:future}});
 ck(!reward(invalidHydration).trusted&&reward(invalidHydration).totals.hydrationXP===0,'invalid frozen hydration start requires review');
 const invalidSuspension=state([],{[today]:{water:100,hydrationFocusGoal190:100,hydrationFocusSuspended190:'true'}});
 ck(!reward(invalidSuspension).trusted,'malformed suspension marker blocks trust');
 const wrongPlan={id:'legacy-plan',name:'Bench program',start:today,duration:1,cycle:['work'],templates:[{id:'work',name:'Strength',exercises:[{name:'Bench Press',sets:1,weight:100,reps:5}]}]};
 const fakePlan=state([mk('wrong',20,'Strength',today,{planId:wrongPlan.id,slot:today,status124:'complete',exercises:[ex('Squat',[{weight:100,reps:5}])]})],{}, {plan:wrongPlan});
 eq(mission(fakePlan).achievements.completePlan,false,'unrelated exercise cannot complete legacy planned day');
 const validPlan=state([mk('right',20,'Strength',today,{planId:wrongPlan.id,slot:today,status124:'complete',exercises:[ex('Bench Press',[{weight:100,reps:5}])]})],{}, {plan:wrongPlan});
 eq(mission(validPlan).achievements.completePlan,true,'compatible legacy plan completion preserved');
 const mismatched=structuredClone(draft);mismatched.workouts[0].xp=60;
 bad(()=>r.trackingCommitProposal199(mismatched,today,1,'work205',today,now+1000,false,lib),'existing reward mismatch blocks staged journal write instead of silent overwrite');
 eq(char(dupPlan).military.practiceBest,null,'rejected duplicate plan slot cannot show military practice best on character');
 const fullPractice=JSON.parse(r.trackingMilitaryTestProposal204(s,{today,expectedRevision:0,action:'create',id:'practice-full',confirmed:true,record:{...official,kind:'full-practice',officialPoints:null,officialSource:null},confirmFull:true,confirmOfficial:false}).next);
 eq([char(fullPractice).m.ammo,char(fullPractice).m.cftCount,reward(fullPractice).totals.overall],[null,0,0],'full practice never unlocks military-test milestone or XP');
 const raw=JSON.stringify(combo);reward(combo);char(combo);mission(combo);eq(JSON.stringify(combo),raw,'all reward views pure; source not mutated');
}

{
 const ck=(v,l)=>check(v,'stage 16 portable routine '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-15',y='2026-12-14',base=r.get(),lib=r.exerciseLibrary(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase();
 const s={...base,plan:null,workouts:[],days:{},sessionDrafts:{},v6:{...base.v6,runs:[],tests:[]},v9:{...base.v9,archives:{},trackingModes:{...base.v9?.trackingModes},aliases:{},hydrationFocusStart190:y}};
 delete s.v9.trackingJournal199;delete s.v9.militaryTests204;delete s.v9.trackingModes[key];
 const work={id:'work',name:'Mixed training',exercises:[{name:'Bench Press',sets:3,weight:100.125,reps:8,setDetails:[{weight:25,reps:10,kind:'warmup'},{weight:100.125,reps:8,rpe:7},{weight:75,reps:10,kind:'drop'}]},{name:'Pull-up (assisted)',sets:2,weight:20,reps:6},{name:'Plank (timed)',sets:1,weight:0,reps:180},{name,sets:3,weight:30,reps:null,seconds:15,group:'A',setDetails:[{weight:30,reps:5,seconds:120,kind:'warmup'},{weight:30,reps:null,seconds:15,rpe:8},{weight:20,reps:8,seconds:10,kind:'drop'}]}]};
 const p={id:'source206',name:'180-day mixed program',start:'2026-11-01',duration:180,programMode:true,carryMode:'prescribed',phaseStyle:'blocks',cycle:['work','light',''],schedule:Array.from({length:180},(_,i)=>i%7===0?'light':i%3===0?'':'work'),dayNotes:Array.from({length:180},(_,i)=>'Day '+(i+1)+' — notes\nRest and review'),templates:[work,{id:'light',name:'Recovery technique',deload124:true,exercises:[{name,sets:1,weight:30,reps:10,seconds:15}]}],trackingModes139:{'bench press':'weighted','pull-up (assisted)':'assisted','plank (timed)':'timed',[key]:'timed-reps'}};
 const source={...s,plan:p,workouts:[{id:'PRIVATE-HISTORY-206',date:y,type:'Strength',minutes:10,xp:10,activity:'Private record'}],days:{[y]:{weight:140,water:100,secret:'PRIVATE-DIARY-206'}},v9:{...s.v9,trackingModes:{...s.v9.trackingModes,[key]:'timed-reps'}}};
 const originalSource=JSON.stringify(source),raw=r.trackingRoutineExport206(source,{},lib),data=r.trackingRoutineParse206(raw),exported=data.plan;
 eq([data.format,data.version,data.units.weight,data.units.duration],['VICEFIT-routine',2,'lb','sec'],'explicit portable version and canonical units');
 ck(!raw.includes('PRIVATE-HISTORY-206')&&!raw.includes('PRIVATE-DIARY-206')&&!Object.hasOwn(data,'workouts')&&!Object.hasOwn(data,'days'),'only prescriptions, never journal or nutrition payload');
 eq([exported.id,exported.start,exported.schedule,exported.dayNotes],[p.id,p.start,p.schedule,p.dayNotes],'export preserves original dates, schedule and aligned notes');
 eq(exported.templates[0].exercises[3].setDetails,p.templates[0].exercises[3].setDetails,'timed repetition per-set seconds and optional targets preserved');
 eq(exported.templates[0].exercises[1].exerciseId,'ex:pull-up (assisted)','canonical assisted identity included');
 eq(exported.trackingModes139,p.trackingModes139,'complete four-mode registry exported');
 eq(JSON.stringify(source),originalSource,'export never mutates active campaign or state');
 bad(()=>r.trackingRoutineExport206(source,{version:1},lib),'refuse lossy timed-rep downgrade');
 const emptyBefore=JSON.stringify(s),preview=r.trackingRoutinePreview206(s,raw,{today,id:'import206'},lib),reviewPlan=JSON.parse(preview.plan);
 eq([preview.sourceVersion,preview.sourceId,preview.sourceStart,reviewPlan.id,reviewPlan.start,preview.trainingDays+preview.recoveryDays],[2,p.id,p.start,'import206',today,180],'import fresh identity/date, source provenance and complete duration');
 eq(reviewPlan.schedule,p.schedule,'schedule order remains identical');
 eq(reviewPlan.dayNotes,p.dayNotes,'180 day-note order remains identical');
 for(let i=0;i<180;i++){
  const d=r.trackingRoutineDay206(s,preview,i,'lb',lib);
  ck(d.index===i&&d.note===p.dayNotes[i]&&d.recovery===(p.schedule[i]!=='work')&&d.exercises.length===(p.schedule[i]==='work'?4:p.schedule[i]==='light'?1:0),'every day exact schedule/notes '+i);
 }
 const mixed=r.trackingRoutineDay206(s,preview,1,'kg',lib);
 eq(mixed.exercises.map(e=>e.mode),['weighted','assisted','timed','timed-reps'],'all four modes in real preview');
 eq([mixed.exercises[3].rows[1].weight,mixed.exercises[3].rows[1].load,mixed.exercises[3].rows[1].reps,mixed.exercises[3].rows[1].seconds],[30,13.608,null,15],'metric preview canonical load, optional target and seconds');
 eq([mixed.exercises[2].rows[0].reps,mixed.exercises[2].rows[0].seconds],[null,180],'legacy hold reps are seconds, not timed-repetition count');
 eq(JSON.stringify(s),emptyBefore,'preview and cancel leave all state untouched');
 bad(()=>r.trackingRoutineActivate206(s,preview,{today,confirmed:false},lib),'activation needs explicit confirmation');
 bad(()=>r.trackingRoutineActivate206(s,{...preview},{today,confirmed:true},lib),'unissued or modified review rejected');
 bad(()=>r.trackingRoutineActivate206({...s,days:{[today]:{water:1}}},preview,{today,confirmed:true},lib),'any changed state invalidates stale preview');
 bad(()=>r.trackingRoutineActivate206(s,preview,{today:'2026-12-16',confirmed:true},lib),'day rollover invalidates review');
 const act=r.trackingRoutineActivate206(s,preview,{today,confirmed:true},lib),next=JSON.parse(act.next);
 eq([next.plan.id,next.v9.trackingModes[key],next.workouts.length,Object.keys(next.days).length,next.v9.trackingJournal199.revision],['import206','timed-reps',0,0,1],'activated mode registry and isolated campaign, no new history');
 eq(next.plan,reviewPlan,'confirmation commits exact reviewed targets');
 eq(r.trackingReward205(next,{today}).totals.overall,0,'activating routine cannot generate XP');
 const fp=x=>JSON.stringify(Object.fromEntries(Object.entries(x).filter(([k])=>k!=='id'&&k!=='start')));
 let rolling=next;
 for(let i=0;i<8;i++){
  const text=r.trackingRoutineExport206(rolling,{},lib),prev=r.trackingRoutinePreview206(s,text,{today,id:'roundtrip-'+i,start:'2027-01-01'},lib);
  const out=JSON.parse(r.trackingRoutineActivate206(s,prev,{today,confirmed:true},lib).next);
  eq(fp(out.plan),fp(next.plan),'version 2 round trip '+i);
  rolling=out;
 }
 // Existing v1 format remains portable via both old and staged import paths.
 const legacy={...r.aiRoutineExample191().plan,id:'old206',start:y};
 const legacyText=JSON.stringify({format:'VICEFIT-routine',version:1,plan:legacy});
 const legacyPrev=r.trackingRoutinePreview206(s,legacyText,{today,id:'legacy-import206'},lib),legacyState=JSON.parse(r.trackingRoutineActivate206(s,legacyPrev,{today,confirmed:true},lib).next);
 eq([legacyPrev.sourceVersion,legacyState.plan.duration,legacyState.plan.cycle,legacyState.plan.dayNotes],[1,3,legacy.cycle,legacy.dayNotes],'older AI instructions import unchanged');
 const hold=r.trackingRoutineDay206(s,legacyPrev,2,'lb',lib).exercises[0].rows[0];eq([hold.reps,hold.seconds],[null,20],'v1 hold stays duration-only');
 const v1export=r.trackingRoutineParse206(r.trackingRoutineExport206(legacyState,{version:1},lib));
 eq(v1export.version,1,'explicit compatible v1 export supported');
 ck(r.importRoutine8(v1export).duration===3,'v1 exported program accepted by actual live legacy importer');
 bad(()=>r.importRoutine8(data),'legacy builder refuses version 2 instead of misreading seconds');
 const oldSuffix={format:'VICEFIT-routine',version:1,plan:{id:'old-suffix',start:y,name:'Old weighted exercise',duration:1,cycle:['w'],templates:[{id:'w',name:'Strength',exercises:[{name,sets:1,weight:30,reps:12}]}],trackingModes139:{[key]:'weighted'}}};
 const legacyOccupied={...s,v9:{...s.v9,trackingModes:{...s.v9.trackingModes,[key]:'weighted'}}};
 const oldPrev=r.trackingRoutinePreview206(legacyOccupied,JSON.stringify(oldSuffix),{today,id:'old-suffix-copy'},lib);
 eq(r.trackingRoutineDay206(legacyOccupied,oldPrev,0,'lb',lib).exercises[0].mode,'weighted','occupied old suffix preserves weighted legacy meaning');
 bad(()=>r.trackingRoutinePreview206(s,JSON.stringify(oldSuffix),{today,id:'ambiguous-old-suffix'},lib),'unoccupied ambiguous suffix requires compatible identity review');
 const invalids=[
  ['unknown version',x=>x.version=3],['version type',x=>x.version='2'],['unknown format',x=>x.format='backup'],['extra top field',x=>x.workouts=[]],
  ['kg stored as canonical',x=>x.units.weight='kg'],['minutes stored as seconds',x=>x.units.duration='min'],['missing units',x=>delete x.units],
  ['plan contains history',x=>x.plan.workouts=[]],['plan contains XP',x=>x.plan.xp=900],['actual done flag on row',x=>x.plan.templates[0].exercises[3].setDetails[1].done=true],
  ['actual field on exercise',x=>x.plan.templates[0].exercises[3].actual={reps:30}],['unknown template field',x=>x.plan.templates[0].completed=true],
  ['missing registry name',x=>delete x.plan.trackingModes139[key]],['unused registry name',x=>x.plan.trackingModes139['unknown']='weighted'],['unknown mode',x=>x.plan.trackingModes139[key]='timed-repetitions'],
  ['wrong mode',x=>x.plan.trackingModes139[key]='weighted'],['case-insensitive registry key error',x=>{delete x.plan.trackingModes139[key];x.plan.trackingModes139[name]='timed-reps'}],
  ['wrong explicit identity',x=>x.plan.templates[0].exercises[3].exerciseId='ex:plank (timed)'],['noncanonical ID',x=>x.plan.templates[0].exercises[3].exerciseId='ex:AMMO-can lifts (timed-reps)'],
  ['missing seconds',x=>delete x.plan.templates[0].exercises[3].seconds],['zero seconds',x=>x.plan.templates[0].exercises[3].seconds=0],['fractional seconds',x=>x.plan.templates[0].exercises[3].setDetails[1].seconds=1.5],
  ['seconds exceeds max',x=>x.plan.templates[0].exercises[3].seconds=14401],['string duration',x=>x.plan.templates[0].exercises[3].seconds='15'],['zero prescription reps',x=>x.plan.templates[0].exercises[3].reps=0],
  ['summary detail mismatch',x=>x.plan.templates[0].exercises[3].setDetails[1].seconds=20],['legacy duration encoded twice',x=>x.plan.templates[0].exercises[2].seconds=180],
  ['hold external weight',x=>x.plan.templates[0].exercises[2].weight=5],['overload weight',x=>x.plan.templates[0].exercises[0].weight=2001],['negative assistance',x=>x.plan.templates[0].exercises[1].weight=-5],
  ['invalid set count',x=>x.plan.templates[0].exercises[3].sets=4],['invalid group',x=>x.plan.templates[0].exercises[3].group='E'],['invalid RPE',x=>x.plan.templates[0].exercises[3].setDetails[1].rpe=11],
  ['duplicate exercise alias',x=>x.plan.templates[0].exercises.push({name:'Barbell Bench Press',sets:1,weight:50,reps:8})],
  ['duplicate template ID',x=>x.plan.templates[1].id=x.plan.templates[0].id],['invalid schedule ref',x=>x.plan.schedule[179]='missing'],
  ['short schedule',x=>x.plan.schedule.pop()],['short notes',x=>x.plan.dayNotes.pop()],['oversized note',x=>x.plan.dayNotes[0]='a'.repeat(10001)],
  ['all rest schedule',x=>x.plan.schedule.fill('')],['invalid date',x=>x.plan.start='2026-02-30'],['calendar overflow',x=>x.plan.start='9999-12-31'],['181 days',x=>x.plan.duration=181]
 ];
 for(const [label,mutate] of invalids){const x=structuredClone(data);mutate(x);bad(()=>r.trackingRoutinePreview206(s,JSON.stringify(x),{today,id:'invalid'},lib),label)}
 for(const text of ['{','not json','```json\n{}\n```','{"format":"VICEFIT-routine","format":"other"}','{"a":1,"\\u0061":2}','{"plan":{"__proto__":{}}}','{"constructor":{}}','{"x":{"prototype":2}}','['.repeat(70)+'0'+']'.repeat(70),' '.repeat(16000001)])bad(()=>r.trackingRoutineParse206(text),'reject malformed/ambiguous or oversized input '+text.slice(0,30));
 eq(r.trackingRoutineParse206('\uFEFF'+raw).version,2,'UTF-8 BOM tolerated');
 eq(r.trackingRoutineParse206('{"a":"literal \\"quoted\\" braces { } and colon :","b":[{"a":1},{"a":2}]}').b.length,2,'quoted braces and separate-object keys are not false duplicate matches');
 const missingRep=structuredClone(data);delete missingRep.plan.templates[0].exercises[3].reps;delete missingRep.plan.templates[0].exercises[3].setDetails[1].reps;
 eq(JSON.parse(r.trackingRoutinePreview206(s,JSON.stringify(missingRep),{today,id:'no-rep-target'},lib).plan).templates[0].exercises[3].reps,null,'omitted optional target normalized to explicit null');
 const noId=structuredClone(data);delete noId.plan.templates[0].exercises[3].exerciseId;
 eq(JSON.parse(r.trackingRoutinePreview206(s,JSON.stringify(noId),{today,id:'ai-natural-name'},lib).plan).templates[0].exercises[3].exerciseId,'ex:'+key,'AI may omit ID for unambiguous canonical name');
 const incompatible={...s,v9:{...s.v9,trackingModes:{...s.v9.trackingModes,[key]:'weighted'}}};
 bad(()=>r.trackingRoutinePreview206(incompatible,raw,{today,id:'conflicting'},lib),'occupied legacy weighted suffix cannot be silently converted');
 const aliased={...s,v9:{...s.v9,aliases:{'bench press':'ex:squat'}}};
 bad(()=>r.trackingRoutinePreview206(aliased,raw,{today,id:'alias-conflict'},lib),'same-mode alias with different stable identity rejected');
 const aliasMissing=structuredClone(data);delete aliasMissing.plan.templates[0].exercises[0].exerciseId;
 bad(()=>r.trackingRoutinePreview206(aliased,JSON.stringify(aliasMissing),{today,id:'missing-alias-id'},lib),'foreign alias cannot be inferred when canonical ID absent');
 for(const reserved of [p.id,'__proto__','constructor','bad|id','bad:identifier','', 'a'.repeat(121)])bad(()=>r.trackingRoutinePreview206(s,raw,{today,id:reserved},lib),'unsafe or reused new campaign ID '+reserved.slice(0,20));
 const recovered={...s,legacy135:{workouts:[{id:'recovered',planId:'recovered-plan'}]}};
 bad(()=>r.trackingRoutinePreview206(recovered,raw,{today,id:'recovered-plan'},lib),'recovered historical campaign identity reserved');
 const oldPlan={id:'old-plan206',name:'Old plan',start:y,duration:2,cycle:['work',''],templates:[{id:'work',name:'Strength',exercises:[{name:'Bench Press',sets:1,weight:50,reps:5}]}]};
 const former={...s,plan:oldPlan,days:{[y]:{water:100,hydrationFocusGoal190:100},[today]:{water:80,hydrationFocusGoal190:100}},v9:{...s.v9,cycling:{enabled:true,start:y,training:100,rest:-100}}};
 const opened=r.trackingOpen199(former,y,today,'old-work206',lib),now=Date.parse(today+'T12:00:00Z');
 const model=r.trackingSessionInput197(opened.model,0,0,'done',true,today);
 const dr=JSON.parse(r.trackingDraftProposal199(former,model,{...opened.meta,minutes:20},0,null,today,now,lib).next);
 const oldSaved=JSON.parse(r.trackingCommitProposal199(dr,y,1,'old-workout206',today,now+1000,false,lib).next);
 const resume=r.trackingOpen199(oldSaved,y,today,'old-resume206',lib);
 const oldDraft=JSON.parse(r.trackingDraftProposal199(oldSaved,resume.model,resume.meta,resume.revision,resume.base,today,now+2000,lib).next);
 const pv=r.trackingRoutinePreview206(oldDraft,raw,{today,id:'new-campaign206'},lib),pr=r.trackingRoutineActivate206(oldDraft,pv,{today,confirmed:true},lib),activated=JSON.parse(pr.next);
 eq(activated.v9.archives[oldPlan.id],oldPlan,'old active campaign archived intact');
 eq(activated.workouts,oldDraft.workouts,'saved historical workouts exact');
 eq(activated.v9.trackingJournal199.drafts,oldDraft.v9.trackingJournal199.drafts,'unfinished saved-session draft preserved exactly');
 eq([activated.days[y].water,activated.days[today].water,activated.days[y].hydrationFocusGoal190,activated.days[today].hydrationFocusGoal190],[100,80,100,100],'historical and current water/goal evidence unaffected');
 eq([activated.days[y].targetSnapshot.calories,activated.days[today].targetSnapshot.calories],[oldDraft.goals.calories+100,oldDraft.goals.calories+100],'past targets frozen against old schedule, current target refreshed under new training day');
 eq(r.trackingReward205(activated,{today}).totals.overall,r.trackingReward205(oldDraft,{today}).totals.overall,'campaign switch preserves exact prior XP');
 const fromArchive=r.trackingRoutineParse206(r.trackingRoutineExport206(activated,{planId:oldPlan.id},lib));
 eq([fromArchive.plan.id,fromArchive.plan.start,fromArchive.plan.cycle],[oldPlan.id,oldPlan.start,oldPlan.cycle],'archived campaign exports original plan not current program');
 bad(()=>r.trackingRoutinePreview206(activated,raw,{today,id:oldPlan.id},lib),'archive ID reserved even after switch');
 const undo=r.trackingUndoProposal199(activated,pr,true),undone=JSON.parse(undo.next);
 eq([undone.plan,undone.workouts,undone.days,undone.v9.trackingModes,undone.v9.trackingJournal199.drafts],[oldDraft.plan,oldDraft.workouts,oldDraft.days,oldDraft.v9.trackingModes,oldDraft.v9.trackingJournal199.drafts],'undo restores campaign, mode registry, diary, draft and workout exactly');
 let durable=JSON.stringify(oldDraft);
 const adapter=async(expected,next)=>{if(expected!==durable)return false;durable=next;return true};
 const fail=await r.trackingApply199(oldDraft,pr,async()=>false);
 ck(!fail.ok&&fail.state===oldDraft&&fail.requiresReconcile,'failed storage acknowledgment keeps original state');
 const ok=await r.trackingApply199(oldDraft,pr,adapter);
 ck(ok.ok&&JSON.stringify(ok.state)===durable,'atomic activation exact persisted data');
 ck(!(await r.trackingApply199(ok.state,pr,adapter)).ok,'activation cannot apply twice');
 eq(JSON.stringify(s),emptyBefore,'failed validation, export, review and cancellation never mutate source');
}

{
 const ck=(v,l)=>check(v,'stage 17 AI guide '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today='2026-12-16',base=r.get(),lib=r.exerciseLibrary(),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase();
 const s={...base,plan:null,days:{},workouts:[],sessionDrafts:{},v9:{...base.v9,archives:{},aliases:{},trackingModes:{}}};
 delete s.v9.trackingJournal199;delete s.v9.militaryTests204;
 const snapshot=JSON.stringify(s),globalBefore=JSON.stringify(r.get());
 const extract=prompt=>prompt.split('EXAMPLE (structure and values only; not a recommended workout or target for me. Replace all sample values and dates with my reviewed program):\n\n')[1].split('\n\nEXACT VERSION 2 FILE CONTRACT:')[0];
 const example=r.aiRoutineExample207(today),prompt=r.aiRoutinePrompt207(today),file=extract(prompt);
 eq(JSON.parse(file),example,'exact copyable example extracted from prompt, not separately constructed');
 eq(r.trackingRoutineParse206(file),example,'actual strict JSON parser accepts embedded file');
 const v1=r.aiRoutineGuide207(),v2=r.aiRoutineGuide207(2);
 eq([v1.version,v2.version],[1,2],'default guide stays compatible while v2 staged');
 ck(v1.prompt.includes(JSON.stringify(v1.example,null,2))&&v2.prompt.includes(JSON.stringify(v2.example,null,2)),'both prompt versions embed exact example');
 ck(r.importRoutine8(v1.example).duration===3,'default old-format guide still uses actual v1 importer');
 bad(()=>r.importRoutine8(v2.example),'new guide must not be passed silently to legacy importer');
 for(const version of [null,0,3,'2',{},NaN])bad(()=>r.aiRoutineGuide207(version),'unsupported guide version '+String(version));
 for(const date of ['2026-02-30','bad','9999-12-31',null])bad(()=>r.aiRoutineExample207(date),'invalid or overflowing example date '+date);
 for(const date of ['2026-12-16','2027-01-01','2028-02-29','2028-12-31']){
  const sample=r.aiRoutineExample207(date),copy=extract(r.aiRoutinePrompt207(date));
  eq(JSON.parse(copy),sample,'date-specific exact prompt example '+date);
  const review=r.trackingRoutinePreview206(s,copy,{today:date,id:'guide-'+date},lib);
  eq([review.sourceVersion,review.trainingDays,review.recoveryDays,review.deloadDays],[2,3,1,1],'valid preview counts '+date);
  const days=[0,1,2,3].map(i=>r.trackingRoutineDay206(s,review,i,'lb',lib));
  eq(days.map(d=>[d.date,d.name]),[[date,'Strength - mixed modes'],[r.shiftDate(date,1),'Recovery'],[r.shiftDate(date,2),'Strength - CFT practice'],[r.shiftDate(date,3),'Recovery technique']],'exact day order and real calendar '+date);
  eq(days[0].exercises.map(e=>[e.mode,e.rows[0].weight,e.rows[0].reps,e.rows[0].seconds]),[['weighted',45,8,null],['assisted',20,5,null],['timed',0,null,30]],'legacy mode semantics from generated example '+date);
  eq(days[2].exercises[0].rows.map(e=>[e.weight,e.reps,e.seconds]),[[30,12,15],[30,null,120]],'timed-rep row targets independent '+date);
  const metric=r.trackingRoutineDay206(s,review,2,'kg',lib);
  eq([metric.exercises[0].rows[0].load,metric.exercises[0].rows[1].reps,metric.exercises[0].rows[1].seconds],[13.608,null,120],'unit preview and optional target '+date);
  const a=r.trackingRoutineActivate206(s,review,{today:date,confirmed:true},lib),next=JSON.parse(a.next);
  eq([next.plan.id,next.v9.trackingModes[key],next.workouts.length,r.trackingReward205(next,{today:date}).totals.overall],['guide-'+date,'timed-reps',0,0],'issued activation imports targets without awards or history '+date);
  const exported=r.trackingRoutineParse206(r.trackingRoutineExport206(next,{},lib));eq(exported.plan.templates,next.plan.templates,'verified imported exercise targets survive actual re-export '+date);
 }
 // Build examples directly from the prompt's own JSON: full program and repeating cycle.
 const long=JSON.parse(file);long.plan.duration=180;long.plan.cycle=Array.from({length:180},(_,i)=>example.plan.cycle[i%4]);long.plan.dayNotes=Array.from({length:180},(_,i)=>'Day '+(i+1));
 const lp=r.trackingRoutinePreview206(s,JSON.stringify(long),{today,id:'ai-180'},lib);
 eq([lp.trainingDays+lp.recoveryDays,r.trackingRoutineDay206(s,lp,179,'lb',lib).note],[180,'Day 180'],'AI-generated 180-day schedule passes exact importer');
 const repeat=JSON.parse(file);delete repeat.plan.programMode;delete repeat.plan.dayNotes;repeat.plan.duration=35;
 const rp=r.trackingRoutinePreview206(s,JSON.stringify(repeat),{today,id:'ai-repeat'},lib);
 eq([rp.trainingDays+rp.recoveryDays,r.trackingRoutineDay206(s,rp,34,'lb',lib).exercises[0].mode],[35,'timed-reps'],'short cycle repeats correctly over duration');
 const optional=JSON.parse(file);delete optional.plan.templates[1].exercises[0].reps;delete optional.plan.templates[1].exercises[0].setDetails[1].reps;
 eq(r.trackingRoutineDay206(s,r.trackingRoutinePreview206(s,JSON.stringify(optional),{today,id:'ai-optional'},lib),2,'lb',lib).exercises[0].rows[1].reps,null,'omitted target accepted and normalized null');
 for(const [label,mutate] of [
  ['unknown mode',x=>x.plan.trackingModes139[key]='timed repetitions'],['missing mode registry',x=>delete x.plan.trackingModes139[key]],['foreign mode',x=>x.plan.trackingModes139[key]='weighted'],['units mismatch',x=>x.units.weight='kg'],
  ['unknown actual property',x=>x.plan.templates[1].exercises[0].setDetails[1].done=true],['actual test score',x=>x.plan.tests=[{score:300}]],['generated reward',x=>x.plan.xp=20],
  ['zero rep target',x=>x.plan.templates[1].exercises[0].reps=0],['string rep target',x=>x.plan.templates[1].exercises[0].reps='AMRAP'],['no seconds',x=>delete x.plan.templates[1].exercises[0].seconds],
  ['excess seconds',x=>x.plan.templates[1].exercises[0].seconds=14401],['summary mismatch',x=>x.plan.templates[1].exercises[0].setDetails[1].seconds=15],['legacy hold reinterpreted',x=>x.plan.templates[0].exercises[2].seconds=30],
  ['wrong set count',x=>x.plan.templates[1].exercises[0].sets=3],['duplicate alias',x=>{x.plan.templates[0].exercises.push({name:'Barbell Bench Press',sets:1,weight:45,reps:8});x.plan.trackingModes139['barbell bench press']='weighted'}],
  ['unknown schedule ID',x=>x.plan.cycle[1]='other'],['misaligned day notes',x=>x.plan.dayNotes.pop()],['unsupported nested key',x=>x.plan.templates[1].exercises[0].setDetails[0].temperature=40]
 ]){const x=JSON.parse(file);mutate(x);bad(()=>r.trackingRoutinePreview206(s,JSON.stringify(x),{today,id:'ai-invalid'},lib),'AI file validation '+label)}
 // Guard all essential generation instructions against accidental deletion.
 for(const [label,terms] of [
  ['assessment',['Ask me questions','goals','equipment and load increments','injury or medical restrictions','do not invent a baseline']],
  ['file schema',['downloadable UTF-8 .json file','numeric version: 2','"duration":"sec"','16 MB','duplicate properties','trackingModes139 is mandatory and complete']],
  ['calendar',['1–180 calendar days','exactly duration entries','1–14 cycle entries','0–10,000 characters','deload124: true']],
  ['mode limits',['1–60','0–2000','1–500','1–14400','zero actual reps','0.45359237','omit seconds','optional whole-number target']],
  ['details',['exactly sets rows','last working planned row','warmup and drop','Optional RPE target','do not prescribe slot135']],
  ['identity',['Never change an existing exercise identity/mode','distinct name ending in "(timed-reps)"','do not invent an alias']],
  ['progression',['prescribed carry mode','one change at a time','my review/approval','incompatible intervals']],
  ['military',['single 120-second interval at 30 lb','not extrapolated CFT results','official scores','fixed standard practice load']],
  ['XP/privacy',['prescriptions only','never my actual results','No reward for prefilled targets','Do not count set interval seconds','Do not add personal information to notes']],
  ['delivery',['Do not claim a live VICEFIT import test unless actually performed','Activate only after I explicitly confirm','never strip seconds']]
 ])for(const term of terms)ck(prompt.toLowerCase().includes(term.toLowerCase()),label+' includes '+term);
 eq(Object.keys(example),['format','version','units','plan'],'example never includes profile or journal fields');
 eq(Object.keys(example.plan.trackingModes139).sort(),['ammo-can lifts (timed-reps)','bench press','plank (timed)','pull-up (assisted)'],'registry includes exactly all exercise names');
 const collision={...s,v9:{...s.v9,trackingModes:{[key]:'weighted'}}};
 bad(()=>r.trackingRoutinePreview206(collision,file,{today,id:'ai-conflict'},lib),'prompt example still obeys occupied historical mode identity');
 eq(JSON.stringify(s),snapshot,'all guide examples, previews and validation leave source state untouched');
 eq(JSON.stringify(r.get()),globalBefore,'copyable instructions never mutate live global state');
}


{
 const ck=(v,l)=>check(v,'stage 18 storage '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let b=false;try{f()}catch{b=true}ck(b,l)};
 const today=r.day(),lib=r.exerciseLibrary(),base=r.get(),date=r.shiftDate(today,-1),name='Ammo-can lifts (timed-reps)',key=name.toLowerCase(),time=Date.now()-5000;
 const legacy=r.prepareBackup146({...base,workouts:[{id:'hold-208',date,type:'Strength',minutes:20,xp:20,activity:'Hold',notes:'Preserved',planId:'old208',slot:date,exercises:[{name:'Plank (timed)',sets:1,weight:0,reps:180}]}],plan:null,sessionDrafts:{},days:{[date]:{water:10}},legacyExtra208:{note:'unknown data retained'}});
 const raw=r.records9(legacy),original=JSON.stringify([...raw]);
 ck(r.trackingReadMap208(raw,today,lib).version===1,'legacy normalized map opens as v1 without migration');
 const migration=r.trackingMigration208(raw,today,lib);
 ck(migration.changed&&r.trackingReadMap208(migration.map,today,lib).version===2,'explicit additive schema migration');
 eq(r.delta9(raw,migration.map).map(x=>x[0]).sort(),['meta','schema:tracking208'],'only metadata and schema marker changed');
 eq(JSON.stringify([...raw]),original,'source map untouched');
 eq(migration.state.workouts,legacy.workouts,'hold duration and workout history exact');
 eq(migration.state.days,legacy.days,'nutrition diary byte-equivalent');
 eq(migration.state.legacyExtra208,legacy.legacyExtra208,'unknown fields retained');
 ck(!r.trackingMigration208(migration.map,today,lib).changed,'idempotent repeat migration');
 bad(()=>r.checkKeys128(migration.map),'old split-record reader refuses future schema');
 bad(()=>r.prepareBackup146(migration.state),'old plain backup migration refuses marked state');
 bad(()=>r.prepareBackup146(Object.fromEntries(migration.map)),'old raw import refuses marked state');
 const mk=x=>JSON.parse(JSON.stringify(x));
 const file=r.aiRoutineExample207(date);file.plan.templates=[file.plan.templates[1]];file.plan.duration=1;file.plan.cycle=[file.plan.templates[0].id];file.plan.dayNotes=[''];file.plan.trackingModes139={[key]:'timed-reps'};
 const review=r.trackingRoutinePreview206(migration.state,JSON.stringify(file),{today,id:'new208',start:today},lib);
 const proposed=r.trackingRoutineActivate206(migration.state,review,{today,confirmed:true},lib);
 let s=JSON.parse(proposed.next);
 let packed=r.trackingPack208(s,today,lib);s=r.trackingReadMap208(packed,today,lib).state;
 eq(s.plan.templates[0].exercises[0].setDetails.map(x=>[x.weight,x.reps,x.seconds]),[[30,12,15],[30,null,120]],'mixed nullable prescribed targets survive persisted roundtrip');
 eq(s.workouts,legacy.workouts,'routine import does not reinterpret old timed holds');
 const open=r.trackingOpen199(s,today,today,'open208',lib);
 let m=open.model;
 for(const [k,v] of [['weight',30],['reps',0],['seconds',15],['done',true]])m=r.trackingSessionInput197(m,0,0,k,v,today);
 let draft=r.trackingDraftProposal199(s,m,{...open.meta,minutes:20,notes:'Partial'},open.revision,open.base,today,time,lib);
 s=r.trackingReadMap208(r.trackingPack208(JSON.parse(draft.next),today,lib),today,lib).state;
 let recovered=r.trackingOpen199(s,today,today,'resume208',lib);ck(recovered.source==='draft','durable journal restores draft');
 eq(recovered.model.exercises[0].rows.map(x=>[x.done,x.reps,x.seconds]),[[true,0,15],[false,null,null]],'zero actual retained, missing actual not filled');
 const saved=r.trackingCommitProposal199(s,today,recovered.revision,'saved208',today,time+1000,true,lib);
 let complete=JSON.parse(saved.next);
 let persisted=r.trackingPack208(complete,today,lib);complete=r.trackingReadMap208(persisted,today,lib).state;
 eq(complete.workouts.at(-1).exercises[0].setDetails.map(x=>[x.weight,x.reps,x.seconds]),[[30,0,15]],'saved zero repetitions are real independent measurement');
 ck(complete.workouts.at(-1).status124==='partial'&&complete.workouts.at(-1).xp===20,'partial and XP retain exact source');
 ck(!r.trackingMigration208(persisted,today,lib).changed,'mixed database migration idempotent');
 const savedDraft=s,archivedFile=r.aiRoutineExample207(today);
 const swap=r.trackingRoutinePreview206(savedDraft,JSON.stringify(archivedFile),{today,id:'next208'},lib);
 const switched=JSON.parse(r.trackingRoutineActivate206(savedDraft,swap,{today,confirmed:true},lib).next);
 const archived=r.trackingReadMap208(r.trackingPack208(switched,today,lib),today,lib).state;
 ck(archived.plan.id==='next208'&&archived.v9.archives.new208.id==='new208','active and archived staged campaigns survive storage');
 eq(archived.v9.trackingJournal199.drafts,savedDraft.v9.trackingJournal199.drafts,'archived unfinished session remains exact');
 const invalidArchive=mk(archived);delete invalidArchive.v9.archives.new208;
 bad(()=>r.trackingPack208(invalidArchive,today,lib),'orphan archived draft refused before write');
 const conflict=mk(savedDraft);const slot='new208|'+today;conflict.sessionDrafts[slot]={};
 bad(()=>r.trackingPack208(conflict,today,lib),'legacy and versioned draft for same slot refused');
 const receiptState=mk(complete);receiptState.v9.trackingReceipts208=['receipt1','receipt2'];receiptState.v9.militaryTests204={version:1,revision:0,records:[]};
 const receiptRead=r.trackingReadMap208(r.trackingPack208(receiptState,today,lib),today,lib).state;
 eq(receiptRead.v9.trackingReceipts208,receiptState.v9.trackingReceipts208,'notification receipts survive exact JSON persistence');
 eq(receiptRead.v9.militaryTests204,receiptState.v9.militaryTests204,'military ledger preserved independently');
 const older=r.prepareBackup146({v:1,name:'Older fixture',days:{},goals:{calories:2400,protein:130,carbs:290,fat:80,fiber:28,water:100,sleep:8},workouts:[],plan:null,units:{weight:'lb',water:'oz',height:'in'},nutrition:null,goalHistory:[],healthWorkouts:[]});
 const olderMap=r.records9(older);
 ck(r.trackingMigration208(olderMap,today,lib).state.name==='Older fixture','older monolithic legacy backup normalizes through current v1 path before additive migration');
 const malformedLegacy=new Map(raw);malformedLegacy.set('workout:hold-208',JSON.stringify({...legacy.workouts[0],minutes:-1}));
 bad(()=>r.trackingMigration208(malformedLegacy,today,lib),'invalid legacy history not silently repaired by version-2 activation');
 const recoveryBefore=JSON.stringify([...malformedLegacy]);bad(()=>r.trackingReadMap208(malformedLegacy,today,lib),'malformed legacy history remains unavailable for writes');eq(JSON.stringify([...malformedLegacy]),recoveryBefore,'malformed raw source retained for explicit recovery');

 for(const [label,mutate] of [
 ['missing schema',x=>delete x.v9.trackingStorage208],['future schema',x=>x.v9.trackingStorage208.version=3],['unit mismatch',x=>x.v9.trackingStorage208.weight='kg'],
 ['invalid seconds',x=>x.workouts.at(-1).exercises[0].seconds=0],['missing seconds',x=>delete x.workouts.at(-1).exercises[0].setDetails[0].seconds],['missing reps',x=>delete x.workouts.at(-1).exercises[0].reps],['forged actual',x=>x.workouts.at(-1).exercises[0].reps=1],['legacy duration collision',x=>x.workouts[0].exercises[0].seconds=180],
 ['invalid identity',x=>x.v9.trackingModes[key]='weighted'],['invalid snapshot',x=>delete x.workouts.at(-1).snapshot199],['duplicate record',x=>x.workouts.push(mk(x.workouts[0]))],['invalid old diary',x=>x.days[date].water=-1],['invalid XP',x=>x.workouts.at(-1).xp=60],['invalid journal',x=>x.v9.trackingJournal199.version=2],['invalid military ledger',x=>x.v9.militaryTests204={version:2,revision:0,records:[]}],['duplicate receipt',x=>x.v9.trackingReceipts208=['a','a']],['nonfinite unknown field',x=>x.legacyExtra208.bad=NaN],['undefined field',x=>x.legacyExtra208.bad=undefined]
 ]){const x=mk(complete);mutate(x);bad(()=>r.trackingPack208(x,today,lib),'reject '+label)}
 const unmarked=new Map(persisted);unmarked.delete('schema:tracking208');bad(()=>r.trackingReadMap208(unmarked,today,lib),'unmarked mixed DB cannot be downgraded');
 const corrupt=new Map(persisted);corrupt.set('schema:tracking208','{"version":3,"weight":"lb","duration":"sec"}');bad(()=>r.trackingReadMap208(corrupt,today,lib),'unsupported marker fails closed');
 const extra=new Map(persisted);extra.set('schema:future','{}');bad(()=>r.trackingReadMap208(extra,today,lib),'unknown split record retained rather than discarded');
 bad(()=>r.prepareBackup146(complete),'legacy repair cannot reinterpret staged actuals');
 const oldCollision=mk(legacy);oldCollision.workouts[0].exercises[0].name='Old custom (timed-reps)';oldCollision.workouts[0].exercises[0].exerciseId='ex:old custom (timed-reps)';const oldCollisionMap=r.records9(oldCollision);
 ck(r.trackingMigration208(oldCollisionMap,today,lib).state.workouts[0].exercises[0].reps===180,'legacy suffix collision stays ordinary repetitions, not newly classified');
 eq(JSON.stringify([...raw]),original,'all rejected migrations and proposals preserve source map');

 // Stage 19 tests reuse the genuine Stage 18 persisted mixed journal, not synthetic timed results.
 {
 const ck=(v,l)=>check(v,'stage 19 backups '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=async(f,l)=>{let failed=false;try{await f()}catch{failed=true}ck(failed,l)};
 const options={today,library:lib},before=JSON.stringify([...persisted]),decode=(raw,extra={})=>r.trackingBackupDecode209(raw,{...options,...extra});
 const text=await r.trackingBackup209(persisted,options),envelope=JSON.parse(text);
 ck(envelope.format==='VICEFIT-backup'&&envelope.version===2&&/^[a-f0-9]{64}$/.test(envelope.sha256),'versioned checksummed full backup');
 let round=await decode(text);ck(round.sourceVersion===2&&!round.encrypted&&!r.delta9(persisted,round.map).length,'every stored record exactly round-trips');
 eq(round.state.workouts,complete.workouts,'actuals including legacy holds and zero repetitions preserved');
 eq(round.state.plan,complete.plan,'prescriptions including nullable targets preserved');
 eq(round.state.days,complete.days,'nutrition preserved');
 ck(round.summary.workouts===2&&round.summary.days===1&&round.summary.drafts===0,'restore review accurate counts');
 await bad(()=>r.prepareBackup146(envelope),'old live backup path refuses new wrapper');
 eq((await decode('\ufeff'+text)).state.workouts,complete.workouts,'UTF-8 BOM accepted');
 const archiveMap=r.trackingPack208(archived,today,lib),archiveBackup=await decode(await r.trackingBackup209(archiveMap,options));
 ck(!r.delta9(archiveMap,archiveBackup.map).length&&archiveBackup.summary.archivedPlans===1&&archiveBackup.summary.drafts===1,'archived campaigns and unfinished drafts survive backup');
 const receiptMap=r.trackingPack208(receiptState,today,lib),receiptBackup=await decode(await r.trackingBackup209(receiptMap,options));
 eq(receiptBackup.state.v9.trackingReceipts208,receiptState.v9.trackingReceipts208,'delivery receipts retained');
 eq(receiptBackup.state.v9.militaryTests204,receiptState.v9.militaryTests204,'test ledger included');
 const oldText=await r.trackingBackup209(raw,options),oldBackup=await decode(oldText);
 ck(JSON.parse(oldText).v===1&&oldBackup.sourceVersion===1&&r.valid(oldBackup.state),'old plain backup stays compatible');
 ck(!r.delta9(raw,oldBackup.map).length,'legacy normalized exact split records retained');
 ck((await decode(JSON.stringify(Object.fromEntries(raw)))).sourceVersion===1,'traditional raw v1 export accepted');
 ck((await decode(JSON.stringify(Object.fromEntries(persisted)))).sourceVersion===2,'traditional raw marked v2 export accepted without legacy repair');
 ck((await decode(JSON.stringify(r.defaults()))).sourceVersion===1,'older monolithic backup accepted via legacy normalization');
 const rawGood=await r.trackingBackup209(persisted,{...options,raw:true});
 ck(JSON.parse(rawGood).format==='VICEFIT-raw-recovery'&&!(r.delta9(persisted,(await decode(rawGood)).map).length),'valid raw export independently restorable');
 const malformed=new Map(persisted);malformed.set('workout:saved208','{bad JSON');malformed.set('unknown:record','not parsed');
 const diagnostic=await r.trackingBackup209(malformed,{...options,raw:true}),diagnosticBody=JSON.parse(diagnostic);
 eq(Object.fromEntries(diagnosticBody.records)['workout:saved208'],'{bad JSON','malformed original raw bytes exported without repair');
 eq(Object.fromEntries(diagnosticBody.records)['unknown:record'],'not parsed','unknown split records preserved');
 await bad(()=>decode(diagnostic),'corrupt recovery export cannot overwrite records');
 await bad(()=>r.trackingBackup209(malformed,options),'full backup refuses corrupt database');
 for(const [label,modify,rechecksum] of [
  ['bad digest',x=>x.sha256='0'.repeat(64),false],['valid-looking changed profile',x=>{const e=x.records.find(x=>x[0]==='meta'),m=JSON.parse(e[1]);m.name='Tampered';e[1]=JSON.stringify(m)},false],
  ['unknown version',x=>x.version=3,false],['extra field',x=>x.unknown=true,false],['duplicate split record',x=>x.records.push([...x.records[0]]),true],['missing schema',x=>x.records=x.records.filter(x=>x[0]!=='schema:tracking208'),true],
  ['invalid raw workout',x=>x.records.find(e=>e[0]==='workout:saved208')[1]='{}',true],['unknown record key',x=>x.records.push(['schema:future','{}']),true],['non-string record',x=>x.records.find(e=>e[0]==='meta')[1]={},true],
  ['duplicate valid JSON property in split value',x=>{const e=x.records.find(e=>e[0]==='meta');e[1]=e[1].replace('"v":1','"v":1,"v":1')},true]
 ]){const edited=mk(envelope);modify(edited);if(rechecksum)edited.sha256=await r.trackingDigest209(edited.records);await bad(()=>decode(JSON.stringify(edited)),'reject '+label)}
 await bad(()=>decode(text.replace('"version":2','"version":2,"version":2')),'duplicate outer property');
 await bad(()=>r.prepareBackup146('{"v":1,"v":1}'),'legacy plain parser rejects duplicate fields before normalization');
 const legacyRaw=Object.fromEntries(raw);legacyRaw.meta=legacyRaw.meta.replace('"v":1','"v":1,"v":1');
 await bad(()=>r.prepareBackup146(legacyRaw),'legacy raw parser rejects duplicate fields inside split records');
 await bad(()=>decode(JSON.stringify(legacyRaw)),'version-aware raw parser rejects nested duplicate legacy fields');

 await bad(()=>decode(text.replace('"version":2','"version":2,"ver\\u0073ion":2')),'escaped duplicate outer property');
 await bad(()=>decode('{"__proto__":{},"v":1}'),'unsafe payload');
 await bad(()=>decode(JSON.stringify(r.aiRoutineExample207(today))),'routine is not full backup');
 await bad(()=>decode(JSON.stringify(complete)),'unwrapped v2 full state refused');
 await bad(()=>r.trackingParseBackup209('{"x":1}',4),'size limit checked before parse');
 await bad(()=>r.trackingParseBackup209('{"unknown":1e999}'),'overflowing JSON number rejected instead of converted to null');
 ck(r.trackingUndoEntry209(persisted,receiptMap,Number.MAX_SAFE_INTEGER)===null,'exhausted revision cannot create an unusable undo journal');
 const pw='stage-19-test-passphrase';
 let encrypted=await r.trackingEncrypt209(persisted,pw,options),enc=JSON.parse(encrypted);
 ck(enc.format==='VICEFIT-encrypted-v2'&&enc.salt.length===24&&enc.iv.length===16,'v2 authenticated encryption wrapper');
 round=await decode(encrypted,{password:pw});ck(round.encrypted&&round.sourceVersion===2&&!r.delta9(persisted,round.map).length,'AES-GCM round-trip exact map');
 await bad(()=>decode(encrypted,{password:'wrong-password-123'}),'wrong password rejected');
 const tampered=mk(enc);tampered.data=(tampered.data[0]==='A'?'B':'A')+tampered.data.slice(1);await bad(()=>decode(JSON.stringify(tampered),{password:pw}),'ciphertext tampering rejected');
 const relabeled=mk(enc);relabeled.format='VICEFIT-encrypted-v1';await bad(()=>decode(JSON.stringify(relabeled),{password:pw}),'AAD prevents relabel to v1');
 await bad(()=>decode(encrypted),'password required');
 await bad(()=>r.trackingEncrypt209(persisted,'short',options),'short password rejected');
 const encryptedAgain=JSON.parse(await r.trackingEncrypt209(persisted,pw,options));ck(encryptedAgain.salt!==enc.salt&&encryptedAgain.iv!==enc.iv&&encryptedAgain.data!==enc.data,'fresh random salt and nonce');
 const oldEncrypted=await r.trackingEncrypt209(raw,pw,options);
 ck(JSON.parse(oldEncrypted).format==='VICEFIT-encrypted-v1'&&(await decode(oldEncrypted,{password:pw})).sourceVersion===1,'old AES-GCM backup format remains readable');
 ck((await r.decryptBackup9(JSON.parse(oldEncrypted),pw)).name===legacy.name,'old live decrypt still accepts v1');
 await bad(()=>r.decryptBackup9(enc,pw),'old live decrypt refuses v2');
 const priorMap=r.trackingPack208(savedDraft,today,lib),entry=r.trackingUndoEntry209(priorMap,persisted,11);
 ck(entry.version===1&&entry.revision===11&&entry.changes.length>0&&entry.changes.every(x=>x[0]!=='schema:tracking208'),'inverse exact record delta excludes schema');
 const undo=r.trackingUndoTarget209(persisted,entry,11,today,lib),undone=r.trackingReadMap208(undo,today,lib).state;
 ck(undone.workouts.length===1&&undone.v9.trackingJournal199.revision>complete.v9.trackingJournal199.revision,'undo returns partial save to draft with monotonic revision');
 eq(undone.v9.trackingJournal199.drafts,savedDraft.v9.trackingJournal199.drafts,'undo preserves exact original draft rows');
 const redoEntry=r.trackingUndoEntry209(persisted,undo,12),redo=r.trackingReadMap208(r.trackingUndoTarget209(undo,redoEntry,12,today,lib),today,lib).state;
 eq(redo.workouts,complete.workouts,'redo restores exact actuals without duplicate workouts');
 ck(redo.v9.trackingJournal199.revision>undone.v9.trackingJournal199.revision,'redo advances revision again');
 const receiptsEntry=r.trackingUndoEntry209(persisted,receiptMap,13),undoReceipts=r.trackingReadMap208(r.trackingUndoTarget209(receiptMap,receiptsEntry,13,today,lib),today,lib).state;
 eq(undoReceipts.v9.trackingReceipts208,receiptState.v9.trackingReceipts208,'delivered receipts remain after undo');
 ck(r.trackingUndoEntry209(raw,migration.map,2)===null,'migration cannot generate inverse which removes schema');
 for(const [label,fn] of [['stale revision',()=>r.trackingUndoTarget209(persisted,entry,10,today,lib)],['duplicate key',()=>r.trackingUndoTarget209(persisted,{...entry,changes:[...entry.changes,entry.changes[0]]},11,today,lib)],['schema removal',()=>r.trackingUndoTarget209(persisted,{...entry,changes:[['schema:tracking208',null,persisted.get('schema:tracking208')]]},11,today,lib)],['wrong expected bytes',()=>r.trackingUndoTarget209(persisted,{...entry,changes:entry.changes.map(([k,v,next])=>[k,v,'mismatch'])},11,today,lib)],['invalid inverse record',()=>r.trackingUndoTarget209(persisted,{...entry,changes:[['meta','{}',persisted.get('meta')]]},11,today,lib)]])await bad(fn,'undo rejects '+label);
 // Strict CSV parsing independent of the app's escaping implementation.
 const parseCSV=raw=>{const out=[];let line=[],value='',quoted=false;for(let i=0;i<raw.length;i++){let c=raw[i];if(c==='"'){if(quoted&&raw[i+1]==='"'){value+='"';i++}else quoted=!quoted}else if(!quoted&&c===','){line.push(value);value=''}else if(!quoted&&c==='\r'&&raw[i+1]==='\n'){line.push(value);out.push(line);line=[];value='';i++}else value+=c}line.push(value);out.push(line);if(quoted)throw Error('CSV quote mismatch');return out};
 const csvFixture=mk(complete);
 const extraDate=r.shiftDate(today,-2),legacyWorkout=(id,exercise,activity='Legacy')=>({id,date:extraDate,type:'Strength',minutes:10,xp:10,activity,notes:'',planId:id,slot:extraDate,exercises:[exercise]});
 csvFixture.workouts.unshift(legacyWorkout('weighted-csv',{name:'Bench Press',sets:3,weight:45,reps:8},'=1+1, "test"'),legacyWorkout('assisted-csv',{name:'Pull-up (assisted)',sets:2,weight:20,reps:5,setDetails:[{weight:20,reps:6},{weight:20,reps:5}]}));
 const csv=r.trackingWorkoutCSV209(csvFixture,{today}),parsed=parseCSV(csv.csv),[header,...rows]=parsed;
 eq(header.slice(0,11),['date','workout','exercise','set','weight_lb','reps','type','RPE','tracking_mode','assistance_lb','seconds'],'legacy column order retained');
 ck(rows.every(row=>row.length===header.length)&&rows.length===5&&csv.rowCount===5,'only measured rows and one known legacy summary, no invented duplicates');
 const by=id=>rows.filter(x=>x[header.indexOf('workout_id')]===id);
 eq(by('saved208')[0].slice(3,11),['1','30','0','normal','','timed-reps','','15'],'timed repetitions preserve actual zero/weight/seconds');
 eq(by('hold-208')[0].slice(3,11),['1','','','normal','','timed','','180'],'legacy hold is duration only');
 eq(by('assisted-csv').map(x=>[x[4],x[5],x[9],x[10]]),[['','6','20',''],['','5','20','']],'assistance not treated as external load');
 const summary=by('weighted-csv')[0];ck(summary[3]===''&&summary[4]==='45'&&summary[5]==='8'&&summary[13]==='3'&&summary[14]==='summary-only'&&!csv.complete,'unknown set count coverage explicit');
 ck(summary[1]==="'=1+1, \"test\"",'spreadsheet formula and quoting safeguarded');
 ck(by('saved208')[0][15]==='0'&&by('hold-208')[0][15]==='','zero measured pace distinct from unavailable rate');
 ck(r.trackingWorkoutCSV209(csvFixture,{today,from:today}).rowCount===1,'date scope excludes earlier rows');
 const finish=r.trackingOpen199(complete,today,today,'finish-csv208',lib);let fm=finish.model;
 fm=r.trackingSessionInput197(fm,0,0,'reps',12,today);fm=r.trackingSessionInput197(fm,0,0,'done',true,today);
 for(const [k,v] of [['weight',30],['reps',100],['seconds',120],['done',true]])fm=r.trackingSessionInput197(fm,0,1,k,v,today);
 const ready=JSON.parse(r.trackingDraftProposal199(complete,fm,{...finish.meta,minutes:25},finish.revision,finish.base,today,time+2000,lib).next);
 const finalWorkout=JSON.parse(r.trackingCommitProposal199(ready,today,ready.v9.trackingJournal199.revision,'saved208',today,time+3000,false,lib).next);
 const finalRows=parseCSV(r.trackingWorkoutCSV209(finalWorkout,{today,from:today}).csv).slice(1);
 eq(finalRows.map(x=>[x[4],x[5],x[10],x[15]]),[['30','12','15','48'],['30','100','120','50']],'actual repetition rates use independent measured duration');

 const corruptCSV=mk(csvFixture);corruptCSV.workouts.push(mk(corruptCSV.workouts.at(-1)));
 await bad(()=>r.trackingWorkoutCSV209(corruptCSV,{today}),'duplicate history blocks default CSV');
 ck(r.trackingWorkoutCSV209(corruptCSV,{today,allowIncomplete:true}).issues.length>0,'explicit incomplete CSV carries issue list');
 eq(JSON.stringify([...persisted]),before,'all backup/recovery/CSV operations leave original immutable');
 }

}

{
 const ck=(v,l)=>check(v,'stage 20A routine review '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=(f,l)=>{let threw=false;try{f()}catch{threw=true}ck(threw,l)};
 const today=r.day(),lib=r.exerciseLibrary(),s=r.prepareBackup146(r.defaults()),original=JSON.stringify(s),example=r.aiRoutineExample207(today);
 const v=r.trackingReviewOpen210(s,JSON.stringify(example),{today,id:'review-stage210',start:today},lib);
 eq([v.trainingDays,v.recoveryDays,v.deloadDays,v.sourceId],[3,1,1,example.plan.id],'actual v2 preview counts and source');
 const d=(review,i,u='lb')=>r.trackingReviewDay210(s,review,i,u,today,lib),edit=(review,request)=>r.trackingReviewEdit210(s,review,request,today,lib);
 eq(d(v,0).exercises.map(x=>x.mode),['weighted','assisted','timed'],'all conventional modes preserved');
 eq(d(v,2).exercises[0].rows.map(x=>[x.weight,x.reps,x.seconds]),[[30,12,15],[30,null,120]],'timed exercise independent planned targets');
 eq(d(v,2,'kg').exercises[0].rows.map(x=>x.load),[13.608,13.608],'metric presentation only');
 ck(d(v,1).exercises.length===0&&d(v,1).recovery,'rest day no invented measurements');
 const plan=JSON.parse(v.plan),by=(i,j)=>plan.templates[i].exercises[j];
 eq(r.trackingTargetFields210('weighted',by(0,0),'lb').map(x=>x.key),['sets','weight','reps'],'weighted fields');
 eq(r.trackingTargetFields210('assisted',by(0,1),'kg').map(x=>[x.key,x.label]),[['sets','Sets'],['weight','Assistance (kg)'],['reps','Reps']],'assisted labels distinct from external load');
 eq(r.trackingTargetFields210('timed',by(0,2),'lb').map(x=>[x.key,x.value]),[['sets',1],['seconds',30]],'legacy hold displayed as duration only');
 const tf=r.trackingTargetFields210('timed-reps',by(1,0),'kg');
 eq(tf.map(x=>[x.key,x.value,x.optional]),[['sets',2,false],['weight',13.608,false],['reps',null,true],['seconds',120,false]],'separate load/optional reps/duration fields');
 eq(tf.map(x=>x.inputMode),['numeric','decimal','numeric','numeric'],'mobile keyboard metadata');
 let w=edit(v,{action:'target',index:2,exerciseIndex:0,scope:'template',unit:'kg',changes:{weight:'13.608'}});
 eq(d(w,2).exercises[0].rows.map(x=>[x.weight,x.reps,x.seconds]),[[30,12,15],[30,null,120]],'unchanged metric target does not drift or rewrite per-set timing');
 w=edit(v,{action:'target',index:2,exerciseIndex:0,scope:'template',unit:'lb',changes:{weight:'31'}});
 eq(d(w,2).exercises[0].rows.map(x=>[x.weight,x.reps,x.seconds]),[[31,12,15],[31,null,120]],'edit only load preserves per-set targets');
 w=edit(w,{action:'target',index:2,exerciseIndex:0,scope:'template',unit:'lb',changes:{reps:'',seconds:'45'}});
 eq(d(w,2).exercises[0].rows.map(x=>[x.reps,x.seconds]),[[null,45],[null,45]],'blank optional target canonicalizes to null, duration remains independent');
 const shifted=edit(w,{action:'meta',name:'Reviewed program',start:r.shiftDate(today,1),duration:4,carryMode:'last'});
 eq([JSON.parse(shifted.plan).name,d(shifted,2).date,JSON.parse(shifted.plan).carryMode],['Reviewed program',r.shiftDate(today,3),'last'],'name/start/carry edits preserve calendar offset');
 const dayEdit=edit(shifted,{action:'day',index:1,templateId:'practice',note:'Reviewed & modified'});
 eq([d(dayEdit,1).name,d(dayEdit,1).note,dayEdit.trainingDays,dayEdit.recoveryDays],['Strength - CFT practice','Reviewed & modified',4,0],'day schedule and notes edited in draft only');
 const recoveryEdit=edit(dayEdit,{action:'workout',index:1,scope:'day',name:'Technique',deload:true});
 eq([d(recoveryEdit,1).name,d(recoveryEdit,1).recovery,d(recoveryEdit,2).name],['Technique',true,'Strength - CFT practice'],'one day template clone leaves shared workout unchanged');
 ck(recoveryEdit.deloadDays===2,'deload counting after selected-day edit');
 const out=r.trackingReviewFile210(s,recoveryEdit,today,lib),data=JSON.parse(out),reimport=r.trackingReviewOpen210(s,out,{today,id:'new-draft210',start:JSON.parse(recoveryEdit.plan).start},lib);
 eq(JSON.parse(reimport.plan).templates,data.plan.templates,'exact edited download is accepted by real v2 importer');
 eq(Object.keys(data),['format','version','units','plan'],'prescription-only file; no profile, XP or history');
 eq(data.plan.trackingModes139,JSON.parse(recoveryEdit.plan).trackingModes139,'complete mode registry in download');
 let fresh=r.trackingReviewNew210(s,{today,id:'manual-stage210'},lib);
 ck(d(fresh,0).exercises[0].mode==='timed-reps'&&d(fresh,0).exercises[0].rows[0].reps===null,'manual draft starts with structural placeholder, no actual data');
 fresh=edit(fresh,{action:'meta',name:'Custom split',start:today,duration:180,carryMode:'prescribed'});
 eq([fresh.trainingDays,JSON.parse(fresh.plan).duration,d(fresh,179).date],[180,180,r.shiftDate(today,179)],'manual repeating split spans 180 days');
 const one=edit(fresh,{action:'target',index:179,exerciseIndex:0,scope:'day',unit:'lb',changes:{weight:'10',reps:'10',seconds:'20'}});
 eq([d(one,179).exercises[0].rows[0].weight,d(one,178).exercises[0].rows[0].weight,d(one,179).exercises[0].rows[0].seconds],[10,0,20],'single day clone does not change other 179 days');
 ck(JSON.parse(one.plan).templates.length===2&&JSON.parse(one.plan).schedule.length===180,'single day edit creates separate template');
 const add=edit(one,{action:'add',index:179,scope:'day',name:'Bench Press',mode:'weighted',custom:false,templateName:''});
 eq(d(add,179).exercises.map(x=>x.mode),['timed-reps','weighted'],'library exercise appended with correct mode');
 const custom=edit(add,{action:'add',index:179,scope:'day',name:'Jumping jack custom (timed-reps)',mode:'timed-reps',custom:true,templateName:''});
 ck(d(custom,179).exercises.at(-1).name==='Jumping jack custom (timed-reps)'&&d(custom,179).exercises.at(-1).rows[0].seconds===15,'distinct custom timed-rep registration local to draft');
 ck(!Object.hasOwn(s.v9.trackingModes??{},'jumping jack custom (timed-reps)'),'draft registry never changes saved registry');
 const remove=edit(custom,{action:'remove',index:179,exerciseIndex:2,scope:'day'});
 ck(d(remove,179).exercises.length===2&&!Object.hasOwn(JSON.parse(remove.plan).trackingModes139,'jumping jack custom (timed-reps)'),'remove unused draft-local mode');
 const newWorkout=edit(remove,{action:'template',index:179,scope:'day',name:'Plank (timed)',mode:'timed',custom:false,templateName:'Hold practice'});
 eq([d(newWorkout,179).name,d(newWorkout,179).exercises[0].mode,d(newWorkout,178).name],['Hold practice','timed','Workout'],'new workout for selected day only');
 for(const [label,request] of [
  ['invalid index',{action:'day',index:180,templateId:'',note:''}],['invalid mode',{action:'add',index:2,scope:'day',name:'Bench Press',mode:'timed-reps',custom:false}],
  ['invalid custom suffix',{action:'add',index:2,scope:'day',name:'Unsafe duplicate',mode:'timed-reps',custom:true}],
  ['duplicate identity',{action:'add',index:0,scope:'template',name:'Bench Press',mode:'weighted',custom:false}],
  ['invalid duration',{action:'target',index:2,exerciseIndex:0,scope:'day',unit:'lb',changes:{seconds:'0'}}],
  ['invalid zero target reps',{action:'target',index:2,exerciseIndex:0,scope:'day',unit:'lb',changes:{reps:'0'}}],
  ['seconds for weighted',{action:'target',index:0,exerciseIndex:0,scope:'day',unit:'lb',changes:{seconds:'30'}}],
  ['actual input not a target',{action:'target',index:2,exerciseIndex:0,scope:'day',unit:'lb',changes:{done:true}}],
  ['unknown action',{action:'activate'}],
  ['all-rest schedule',{action:'day',index:2,templateId:'xxx',note:''}],
  ['last exercise removal',{action:'remove',index:2,exerciseIndex:0,scope:'day'}],
  ['arbitrary scope',{action:'remove',index:0,exerciseIndex:1,scope:'history'}],
  ['detailed schedule resize',{action:'meta',name:'Bad',start:today,duration:3,carryMode:'last'}],
  ['day note oversized',{action:'day',index:2,templateId:'practice',note:'x'.repeat(10001)}],
  ['unsafe date',{action:'meta',name:'Bad',start:'9999-12-31',duration:4,carryMode:'last'}]
 ])bad(()=>edit(v,request),'reject '+label);
 bad(()=>r.trackingReviewDay210(s,{...v},0,'lb',today,lib),'unissued preview refused');
 const changed=JSON.parse(original);changed.name='Changed';
 bad(()=>r.trackingReviewFile210(changed,v,today,lib),'stale data invalidates export');
 bad(()=>r.trackingReviewCheck210(s,v,r.shiftDate(today,1)),'date rollover invalidates preview');
 bad(()=>r.trackingReviewOpen210(s,JSON.stringify(r.aiRoutineExample191()),{today,id:'v1-review210'},lib),'v1 stays in original builder');
 ck(JSON.stringify(s)===original&&JSON.stringify(v.plan)===JSON.stringify(JSON.stringify(plan)),'all operations immutable and no saved history/diary mutations');
}

{
 const ck=(v,l)=>check(v,'stage 20B primary storage '+l),today=r.day(),lib=r.exerciseLibrary(),legacy=r.prepareBackup146(r.defaults()),map=r.records9(legacy);
 const raw={map,revision:1,undo:null,undo208:null},inspect=x=>r.trackingPrimaryInspect211(x,today,lib),fence=(m,u)=>r.trackingPrimaryFence211(m,u);
 ck(inspect(raw).kind==='legacy'&&!fence(map),'ordinary legacy database stays writable');
 ck(!fence(new Map())&&inspect({map:new Map(),revision:0}).kind==='legacy','empty new database remains legacy bootstrap');
 const migrated=r.trackingMigration208(map,today,lib),v2={...raw,map:migrated.map,revision:2};
 ck(fence(v2.map)&&inspect(v2).kind==='readonly'&&inspect(v2).version===2,'sealed v2 is identified and withheld from legacy renderers');
 ck(inspect(v2).summary.workouts===0&&inspect(v2).summary.days===0,'valid read-only summary from canonical state');
 for(const revision of [null,0,Number.MAX_SAFE_INTEGER])ck(inspect({...v2,revision}).kind==='quarantine','invalid or exhausted revision '+revision);
 for(const [key,value] of [['schema:tracking208','bad JSON'],['schema:tracking208','{"version":99}'],['schema:future','{}']]){
  const m=new Map(map);m.set(key,value);ck(fence(m)&&inspect({...raw,map:m}).kind==='quarantine','unknown or malformed schema '+key+value);
 }
 const without=new Map(v2.map);without.delete('schema:tracking208');
 ck(fence(without)&&inspect({...v2,map:without}).kind==='quarantine','metadata marker without schema still protected');
 ck(fence(map,{version:2})&&inspect({...raw,undo208:{version:2}}).kind==='quarantine','orphan v2 undo controls are protected');
 for(const key of ['trackingStorage208','trackingJournal199','militaryTests204','trackingReceipts208']){
  const m=new Map(map),meta=JSON.parse(m.get('meta'));meta.v9[key]=null;m.set('meta',JSON.stringify(meta));ck(fence(m),'explicit v2 field '+key+' even when malformed');
 }
 for(const [key,record] of [
  ['workout:w',{snapshot199:null}],['workout:w',{recordRevision199:0}],['workout:w',{exercises:[{seconds:0}]}],
  ['workout:w',{exercises:[{setDetails:[{seconds:null}]}]}],['workout:w',{prescription126:{exercises:[{seconds:5}]}}],
  ['draft:x',{rows:[[{seconds:null}]]}],['draft:x',{prescription126:{exercises:[{seconds:15}]}}],
  ['plan:p',{trackingModes139:{x:'timed-reps'}}],['plan:p',{templates:[{exercises:[{seconds:15}]}]}]
 ]){const m=new Map(map);m.set(key,JSON.stringify(record));ck(fence(m)&&inspect({...raw,map:m}).kind==='quarantine','unmarked v2 evidence '+key+JSON.stringify(record))}
 const meta=JSON.parse(map.get('meta'));meta.v9.trackingModes={x:'timed-reps'};const m=new Map(map);m.set('meta',JSON.stringify(meta));ck(fence(m),'unmarked registry alone protected');
 ck(!fence(new Map([['day:'+today,'{"notes":"trackingStorage208 or seconds"}'],['workout:w','{"exercises":[{"name":"Plank (timed)","reps":180}]}']])),'legacy duration and notes are not v2 evidence');
 ck(!fence(new Map([['workout:w','{malformed']])),'unidentifiable damaged legacy data remains eligible for recovery');
 ck(r.trackingPrimaryLocalFence211(JSON.stringify(migrated.state)),'fallback detects marked monolithic state');
 ck(r.trackingPrimaryLocalFence211(JSON.stringify(Object.fromEntries(v2.map))),'fallback detects split schema');
 ck(r.trackingPrimaryLocalFence211('{"format":"VICEFIT-encrypted-v2"}'),'fallback detects newer encrypted wrapper');
 ck(!r.trackingPrimaryLocalFence211(JSON.stringify(legacy))&&!r.trackingPrimaryLocalFence211(null),'normal fallback compatibility');
 ck(r.trackingPrimarySame211(raw,{...raw,map:new Map([...map].reverse())}),'exact byte comparison ignores enumeration order');
 ck(!r.trackingPrimarySame211(raw,{...raw,revision:2}),'revision conflict');
 ck(!r.trackingPrimarySame211(raw,{...raw,undo:[[today,null]]}),'legacy undo conflict');
 ck(!r.trackingPrimarySame211(raw,{...raw,undo208:{version:2}}),'new undo conflict');
 const altered=new Map(map);altered.set('meta',altered.get('meta')+' ');ck(!r.trackingPrimarySame211(raw,{...raw,map:altered}),'same-revision raw byte change detected');
 ck(JSON.stringify(legacy)===JSON.stringify(r.prepareBackup146(r.defaults()))&&!fence(map),'inspection never changes source or activates storage');
 ck(js.includes('trackingPrimaryRecovery211(r);return')&&js.includes('if(trackingReadOnly211)throw Error(\'Versioned storage is read-only; legacy replacement disabled\')'),'real primary boot and replacement protected');
 ck(js.includes('if(expectedMap&&delta9(expectedMap,actual).length)')&&js.includes('trackingPrimaryFence211(actual,oldUndo.result??null)'),'actual transaction CAS and version fence');
}

{
 const ck=(v,l)=>check(v,'stage 20C session integration '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=async(f,l)=>{let threw=false;try{await f()}catch{threw=true}ck(threw,l)};
 const today=r.day(),lib=r.exerciseLibrary(),original=r.prepareBackup146(r.defaults());original.name='Private diary';original.days[today]={water:88};
 const review=r.trackingReviewOpen210(original,JSON.stringify(r.aiRoutineExample207(today)),{today,id:'practice-review212',start:today},lib),before=JSON.stringify(original);
 const initial=r.trackingPracticeState212(original,review,2,today,lib);
 ck(initial.name!=='Private diary'&&!Object.keys(initial.days).length&&!initial.workouts.length&&initial.plan.duration===1&&initial.plan.start===today,'practice contains only selected prescription');
 eq(initial.plan.templates[0].exercises[0].setDetails.map(x=>[x.weight,x.reps,x.seconds]),[[30,12,15],[30,null,120]],'exact selected day target rows carried into isolated diary');
 await bad(()=>r.trackingPracticeState212(original,review,1,today,lib),'rest day cannot start practice');
 await bad(()=>r.trackingPracticeState212({...original,name:'changed'},review,2,today,lib),'stale planner preview refused');
 const extra=r.trackingReviewEdit210(original,review,{action:'add',index:2,scope:'template',name:'Plank (timed)',mode:'timed',custom:false,templateName:''},today,lib),custom=r.trackingReviewEdit210(original,extra,{action:'add',index:2,scope:'template',name:'Custom circuit (timed-reps)',mode:'timed-reps',custom:true,templateName:''},today,lib),mixed=r.trackingPracticeState212(original,custom,2,today,lib);
 eq(mixed.plan.templates[0].exercises.map(e=>mixed.plan.trackingModes139[e.name.toLowerCase()]),['timed-reps','timed','timed-reps'],'mixed selected day with library and custom exercise can enter practice');

 let time=Date.parse(today+'T12:00:00Z'),n=0;const opts={date:today,today,token:'session-test212',library:lib,now:()=>time,newToken:()=>('session-token212-'+(++n))};
 const adapter=r.trackingSessionMemory212(initial,today,lib),c=await r.trackingSessionController212(adapter,opts);
 const snap=()=>c.snapshot(),row=(j=0)=>snap().session.model.exercises[0].rows[j],edit=(i,j,changes,done=false,unit='lb')=>c.change({action:'set',i,j,changes,done,unit});
 eq([row().weight,row().reps,row().seconds,row().done],[null,null,null,false],'timed actuals blank, not fabricated from prescription');
 const first=snap();await bad(()=>edit(0,0,{},true),'missing actual completion rejected');eq(snap(),first,'failed set action is atomic');
 await bad(()=>edit(0,0,{weight:'30',reps:'2.5',seconds:'15'},true),'fractional reps rejected');eq(snap(),first,'invalid batch never applies partial values');
 ck(!c.progression(0).actionable,'no unsupported progression suggestion');
 await bad(()=>c.change({action:'carry',confirmed:false}),'memory change requires confirmation');
 c.change({action:'carry',confirmed:true});ck(row().reps===null,'carry cannot fabricate actual measurements');
 edit(0,0,{weight:'13.608',reps:'0'},false,'kg');ck(Math.abs(row().weight-30)<.001&&row().reps===0&&row().seconds===null,'metric and actual zero distinct from missing duration');
 await bad(()=>c.change({action:'carry',confirmed:true}),'cannot refresh memory after actual input');
 c.change({action:'intervalStart',i:0,j:0});time+=15000;
 await bad(()=>edit(0,0,{seconds:'15'},true),'active timer blocks completing set');
 await bad(()=>c.change({action:'layout',op:{action:'copy',i:0,j:0}}),'active interval prevents layout reinterpretation');
 c.change({action:'intervalStop'});await bad(()=>c.change({action:'intervalApply',confirmed:false}),'timer requires explicit confirmation');
 c.change({action:'intervalApply',confirmed:true});eq([row().seconds,row().reps,row().done],[15,0,false],'elapsed duration records no reps or completion');
 edit(0,0,{rpe:'8',kind:'normal'},true);ck(row().done&&row().rpe===8,'checked actuals and RPE saved in working model');
 c.change({action:'clock'});time+=65000;c.change({action:'clock'});await bad(()=>c.change({action:'clockMinutes',confirmed:false}),'clock minutes requires explicit confirmation');
 c.change({action:'clockMinutes',confirmed:true});eq(snap().session.meta.minutes,1,'clock minutes separate from set seconds');
 c.change({action:'meta',values:{minutes:20,parts:{Strength:15,Cardio:5,Focus:0},notes:'Sample only',deload:false}});
 const preview=c.previewCommit();ck(preview.status124==='partial'&&preview.minutes===20&&preview.exercises[0].reps===0&&preview.exercises[0].seconds===15,'actual zero and partial result, no timer XP');
 const beforeWrite=(await adapter.read()).revision;
 await bad(()=>c.saveWorkout({confirmed:true,allowPartial:false,id:'practice-record212'}),'partial confirmation required before any write');
 ck((await adapter.read()).revision===beforeWrite,'declined partial never writes draft');
 await c.saveDraft();ck(!snap().dirty&&Object.keys(snap().state.v9.trackingJournal199.drafts).length===1&&snap().state.workouts.length===0,'draft saves without awarding workout XP');
 c.change({action:'intervalStart',i:0,j:1});time+=4000;await c.saveDraft();await c.reopen(true);
 ck(snap().session.interruptedInterval!==null&&snap().session.meta.interval===null&&row(1).seconds===null,'reopen cannot fabricate interrupted duration');
 await c.saveWorkout({confirmed:true,allowPartial:true,id:'practice-record212'});
 ck(snap().state.workouts.length===1&&snap().state.workouts[0].status124==='partial'&&snap().state.workouts[0].xp===20&&snap().session.source==='partial','sample partial commit, correct XP in isolated diary');
 ck(Object.keys(snap().state.v9.trackingJournal199.drafts).length===0,'commit clears draft');
 edit(0,1,{weight:'30',reps:'12',seconds:'120'},true);await bad(()=>c.saveWorkout({confirmed:true,id:'different-record212'}),'saved edit retains identity');
 await c.saveWorkout({confirmed:true,id:'practice-record212'});ck(snap().state.workouts.length===1&&snap().state.workouts[0].status124==='complete'&&snap().state.workouts[0].recordRevision199===2&&snap().state.workouts[0].xp===20,'partial completion edits same identity without duplicate XP');
 ck(JSON.stringify(original)===before,'all practice writes leave real diary and profile unchanged');
 const other=await r.trackingSessionController212(r.trackingSessionMemory212(initial,today,lib),{...opts,token:'layout-test212'});
 other.change({action:'layout',op:{action:'copy',i:0,j:0}});eq(other.snapshot().session.model.exercises[0].rows.length,3,'actual controller copies target only');
 ck(other.snapshot().session.model.exercises[0].rows[1].reps===null&&!other.snapshot().session.model.exercises[0].rows[1].done,'copy cannot duplicate measurements');
 other.change({action:'layout',op:{action:'move',i:0,j:1,to:0}});other.change({action:'layout',op:{action:'remove',i:0,j:0,confirmed:true}});
 eq(other.snapshot().session.model.exercises[0].rows.length,2,'reorder and removal replay');
 other.change({action:'layout',op:{action:'target',i:0,j:0,changes:{reps:'8',seconds:'20'},unit:'lb',confirmed:true}});
 eq([other.snapshot().session.model.exercises[0].targets[0].reps,other.snapshot().session.model.exercises[0].targets[0].seconds,other.snapshot().session.model.exercises[0].rows[0].reps],[8,20,null],'explicit single-set target change does not fabricate actuals');

 other.change({action:'layout',op:{action:'substitute',i:0,exercise:{name:'Plank (timed)',sets:1,weight:0,reps:30},mode:'timed',confirmed:true}});
 ck(other.snapshot().session.model.exercises[0].mode==='timed'&&!Object.hasOwn(other.snapshot().session.model.exercises[0].rows[0],'seconds'),'cross-mode substitution uses correct fresh fields');
 await other.saveDraft();await other.discardDraft(true);ck(other.snapshot().session.source==='new'&&other.snapshot().session.model.exercises[0].mode==='timed-reps','discard restores original prescription');
 const shared=r.trackingSessionMemory212(initial,today,lib),a=await r.trackingSessionController212(shared,{...opts,token:'writer-a212'}),b=await r.trackingSessionController212(shared,{...opts,token:'writer-b212'});
 a.change({action:'meta',values:{notes:'first'}});await a.saveDraft();b.change({action:'meta',values:{notes:'stale'}});
 await bad(()=>b.saveDraft(),'stale controller cannot overwrite another saved draft');ck(b.snapshot().blocked,'uncertain storage blocks retry');
 await bad(()=>b.change({action:'meta',values:{notes:'retry'}}),'blocked controller rejects edits');
 await b.reopen(true);ck(!b.snapshot().blocked&&b.snapshot().session.meta.notes==='first','explicit reopen reconciles saved state');
 await bad(()=>r.trackingSessionController212({read:async()=>({state:initial})},opts),'forged adapter rejected');
}

{
 const ck=(v,l)=>check(v,'stage 20D1 result integration '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=async(f,l)=>{let threw=false;try{await f()}catch{threw=true}ck(threw,l)};
 const today=r.day(),yesterday=r.shiftDate(today,-1),lib=r.exerciseLibrary(),base=r.prepareBackup146(r.defaults()),review=r.trackingReviewOpen210(base,JSON.stringify(r.aiRoutineExample207(today)),{today,id:'results-review213',start:today},lib),initial=r.trackingPracticeState212(base,review,2,today,lib);
 initial.plan.start=yesterday;initial.plan.duration=2;initial.plan.cycle=[initial.plan.templates[0].id,initial.plan.templates[0].id];initial.plan.dayNotes=['',''];
 const adapter=r.trackingSessionMemory212(initial,today,lib);let clock=Date.parse(today+'T10:00:00Z'),token=0;
 const partialAdapter=r.trackingSessionMemory212(initial,today,lib);
 const partial=await r.trackingSessionController212(partialAdapter,{date:today,today,token:'partial-notice213',library:lib,now:()=>clock,newToken:()=>('partial-notice213-'+(++token))});
 partial.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'0',seconds:'15',rpe:'8'},unit:'lb',done:true});
 partial.change({action:'meta',values:{minutes:20,notes:'Durable partial'}});
 await partial.saveWorkout({id:'partial-notice-record213',confirmed:true,allowPartial:true});
 const partialReceipts=(await partialAdapter.read()).state.v9.trackingReceipts208;
 ck(partialReceipts.length>0&&partial.takeNotices().every(n=>partialReceipts.includes(n.receipt)&&n.kind!=='personal-record'),'first partial may earn existing milestone but not PR, atomic receipts');
 partial.change({action:'set',i:0,j:1,changes:{weight:'30',reps:'12',seconds:'120'},unit:'lb',done:true});clock++;
 await partial.saveWorkout({id:'partial-notice-record213',confirmed:true});
 eq(partial.takeNotices(),[],'partial completion is an edit, not new notice delivery');
 eq((await partialAdapter.read()).state.v9.trackingReceipts208,partialReceipts,'partial completion retains initial milestone receipts');

 const start=async date=>r.trackingSessionController212(adapter,{date,today,token:'results-token213-'+(++token),library:lib,now:()=>clock,newToken:()=>('results-token213-'+(++token))});
 const enter=(c,rep)=>{c.change({action:'set',i:0,j:0,changes:{weight:'30',reps:String(rep),seconds:'15',rpe:'7'},unit:'lb',done:true});c.change({action:'set',i:0,j:1,changes:{weight:'30',reps:'100',seconds:'120',rpe:'7'},unit:'lb',done:true});c.change({action:'meta',values:{minutes:60,notes:'Actual evidence'}})};
 const first=await start(yesterday);enter(first,12);await first.saveWorkout({confirmed:true,id:'first213'});
 eq(first.takeNotices(),[],'backdated workout creates no notices');
 clock+=1000;const second=await start(today);enter(second,15);await second.saveDraft();
 const draft=second.snapshot().state,range={today,from:yesterday,through:today};
 ck(r.trackingResultsModel213(draft,range).history.workouts.length===1,'draft measurements absent from committed dashboard');
 await second.saveWorkout({confirmed:true,id:'second213'});const saved=second.snapshot().state,notices=second.takeNotices();
 ck(notices.some(n=>n.kind==='personal-record'&&n.record.metric==='fixed-duration-reps'&&n.record.value===15),'comparable timed-repetition PR delivered after commit');
 ck(notices.some(n=>n.kind==='level'),'rank milestone delivered only after acknowledgement');
 ck(notices.every(n=>saved.v9.trackingReceipts208.includes(n.receipt)),'every notice persisted in same commit');
 eq(second.takeNotices(),[],'notice delivery consumed once');eq((await adapter.read()).state.v9.trackingReceipts208,saved.v9.trackingReceipts208,'receipt state persisted in adapter');
 const selection=JSON.stringify(['ex:ammo-can lifts (timed-reps)','timed-reps']),model=r.trackingResultsModel213(saved,{...range,selection,metric:'timedReps'});
 eq(model.chart.map(x=>x.value),[112,115],'per-day timed reps only from measured sets');
 ck(model.records.some(x=>x.metric==='fixed-duration-reps'&&x.value===15)&&model.records.some(x=>x.metric==='fixed-reps-speed'&&x.context.reps===15),'separate record contexts');
 const key=model.records.find(x=>x.metric==='fixed-duration-reps'&&x.context.seconds===15).key,trend=r.trackingResultsModel213(saved,{...range,recordKey:key}).trend;
 eq(trend.points.map(x=>x.value),[12,15],'comparable record series not mixed across durations');
 const hold=r.trackingRecordLabel213(model.records.find(x=>x.metric==='fixed-reps-duration-load'&&x.context.reps===15),'kg');ck(hold.value==='13.608 kg'&&hold.context.includes('15 reps')&&hold.context.includes('15 sec'),'record conversion and context presentation');
 ck(r.trackingHistoryLabel213(model.history.workouts[1].exercises[0].rows[0],'lb').includes('30 lb · 15 reps · 15 sec'),'independent actual values in display label');
 const zero={mode:'timed-reps',externalLoadLb:0,assistanceLb:null,reps:0,seconds:15,repsPerMinute:0};
 ck(r.trackingHistoryLabel213(zero,'lb')==='0 lb · 0 reps · 15 sec · 0 reps/min','known zero distinct from absent measurement');
 ck(r.trackingHistoryLabel213({mode:'timed',externalLoadLb:null,assistanceLb:null,reps:null,seconds:180,repsPerMinute:null},'lb')==='180 sec','hold never displayed as repetitions');
 ck(r.trackingHistoryLabel213({mode:'assisted',externalLoadLb:null,assistanceLb:20,reps:8,seconds:null,repsPerMinute:null},'kg').includes('9.072 kg assistance'),'assisted load label explicit');
 ck(model.reward.trusted&&model.reward.totals.overall===120&&model.reward.totals.minutes===120,'session duration XP, no record or set-time bonus');
 eq([model.military.practice.attempts.length,model.military.practice.eligibleAttempts,model.military.practice.best.reps,model.military.confirmedFullCFTCount],[4,2,100,0],'training intervals comparable without official test count');
 ck(model.military.practice.attempts.every(a=>a.eventPoints===null&&!a.officialResult),'practice never converted to scores');
 ck(r.trackingResultsModel213(saved,{...range,from:r.shiftDate(yesterday,-1),selection,metric:'timedReps'}).chart[0].value===null,'missing day not zero');
 await bad(()=>r.trackingResultsModel213(saved,{...range,selection,metric:'estimated1RMLb'}),'timed reps not eligible for 1RM analytics');
 await bad(()=>r.trackingResultsModel213(saved,{...range,from:r.shiftDate(today,-3650)}),'date range bound');
 await bad(()=>r.trackingResultsModel213(saved,{...range,selection:'invalid'}),'invalid identity selection refused');
 await bad(()=>r.trackingResultsModel213(saved,{...range,recordKey:'forged'}),'invalid record category refused');
 ck(r.trackingMetricLabel213('externalVolumeLbReps','kg')==='External load volume (kg·reps)','unit label correct');
 const csv=r.trackingWorkoutCSV209(saved,range);ck(csv.complete&&csv.rowCount===4&&csv.csv.includes('reps_per_minute'),'actual measured CSV only');
 const snapshot=JSON.stringify(saved);r.trackingResultsModel213(saved,range);ck(JSON.stringify(saved)===snapshot,'results query immutable');
 clock+=1000;second.change({action:'set',i:0,j:0,changes:{reps:'16'},done:true,unit:'lb'});await second.saveWorkout({confirmed:true,id:'second213'});
 eq(second.takeNotices(),[],'edit recomputes records but never delivers new notifications');
 eq(second.snapshot().state.v9.trackingReceipts208,saved.v9.trackingReceipts208,'edit preserves prior receipt identities');
 const current=second.snapshot().state.workouts.find(w=>w.id==='second213');await bad(()=>second.deleteWorkout({id:current.id,expectedRecord:'changed',confirmed:true}),'stale record deletion refused');
 await second.deleteWorkout({id:current.id,expectedRecord:JSON.stringify(current),confirmed:true});
 ck(second.snapshot().state.workouts.length===1&&r.trackingResultsModel213(second.snapshot().state,range).reward.totals.overall===60,'confirmed deletion recalculates history and XP');
 eq(second.snapshot().state.v9.trackingReceipts208,saved.v9.trackingReceipts208,'deletion never removes delivered receipts');
 // Stale selections across hidden tabs must not prevent rendering after a successful deletion.
 const staleKey=model.records.find(x=>x.metric==='fixed-reps-duration-load'&&x.context.reps===15).key;
 const last=second.snapshot().state.workouts[0];
 await second.deleteWorkout({id:last.id,expectedRecord:JSON.stringify(last),confirmed:true});
 const empty=second.snapshot().state;
 await bad(()=>r.trackingResultsModel213(empty,{...range,selection,metric:'timedReps'}),'deleted last exercise selection invalid');
 await bad(()=>r.trackingResultsModel213(empty,{...range,recordKey:staleKey}),'deleted record category invalid');
 let dismissed=0;
 const filters={...range,unit:'kg',scope:'working',tab:'history',page:1,selection,metric:'timedReps',recordSelection:selection,recordKey:staleKey,notices,onDismiss:()=>dismissed++};
 r.trackingResultsAfterMutation213(filters);
 eq([filters.selection,filters.metric,filters.recordSelection,filters.recordKey],[null,null,'',null],'reset hidden exercise, metric and PR selectors after acknowledged mutation');
 eq([filters.from,filters.through,filters.unit,filters.scope,filters.tab,filters.page],[yesterday,today,'kg','working','history',1],'keep date range, units, scope, tab and pagination');
 ck(filters.notices.length===0&&dismissed===1,'dismiss stale milestone presentation in both dashboard and session');
 const after=r.trackingResultsModel213(empty,filters);
 ck(after.history.workouts.length===0&&after.exercises.length===0&&after.records.length===0&&after.reward.totals.overall===0,'last-record deletion returns empty history, trends, records and recalculated totals');
 eq(empty.v9.trackingReceipts208,saved.v9.trackingReceipts208,'reset presentation never consumes persisted notice receipts');

 await bad(()=>r.trackingCommitReceipts213(saved,{action:'commit',expected:JSON.stringify(saved),next:JSON.stringify(saved)},today,'second213'),'forged commit cannot mint receipts');
}

{
 const ck=(v,l)=>check(v,'stage 20D2a military UI '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=async(f,l)=>{let threw=false;try{await f()}catch{threw=true}ck(threw,l)};
 const today=r.day(),lib=r.exerciseLibrary(),base=r.prepareBackup146(r.defaults()),review=r.trackingReviewOpen210(base,JSON.stringify(r.aiRoutineExample207(today)),{today,id:'military-review214',start:today},lib),initial=r.trackingPracticeState212(base,review,2,today,lib);
 const raw={date:today,kind:'full-practice',age:'21',sex:'male',altitude:false,recruit:false,grenade:'adjusted',mtc:'158',ammo:'115',manuf:'124',mtcPoints:'',ammoPoints:'',manufPoints:'',officialSource:'',confirmFull:true,confirmOfficial:false};
 const read=patch=>r.trackingCFTForm214({...raw,...patch},today),full=read({});
 eq(full.record.values,[158,115,124],'whole-number actual event values preserved');
 ck(full.assessment.total===300&&full.assessment.sources.includes('published-timed-table')&&!full.assessment.officialResult,'practice calculation never official');
 ck(read({ammo:'0'}).record.values[1]===0,'zero ammo repetitions remain real zero');
 ck(read({grenade:'hit',manuf:'129'}).assessment.adjustedValues[2]===124,'grenade adjustment applied once');
 ck(read({altitude:true}).assessment.total===null,'altitude timed-event points not guessed');
 for(const [patch,label] of [[{age:''},'blank age'],[{age:'21.5'},'fractional age'],[{ammo:''},'blank repetitions'],[{ammo:'501'},'oversized reps'],[{mtc:'0'},'zero duration'],[{manuf:'-1'},'negative time'],[{mtc:'1e2'},'exponent'],[{date:r.shiftDate(today,1)},'future date'],[{sex:''},'missing sex'],[{confirmFull:false},'missing full attestation'],[{confirmOfficial:true},'forged official confirmation']])await bad(()=>read(patch),label);
 const officialPatch={kind:'official-points',mtcPoints:'100',ammoPoints:'100',manufPoints:'100',officialSource:'navmc-11622',confirmOfficial:true};
 const official=read(officialPatch);
 eq(official.record.officialPoints,[100,100,100],'explicit official points stored exactly');
 for(const [patch,label] of [[{confirmOfficial:false},'unconfirmed official'],[{officialSource:''},'missing official source'],[{ammoPoints:'99'},'inconsistent points'],[{mtcPoints:''},'missing points'],[{manufPoints:'101'},'oversized points']])await bad(()=>read({...officialPatch,...patch}),label);
 const adapter=r.trackingSessionMemory212(initial,today,lib),opts={date:today,today,library:lib,token:'military-controller214',now:()=>Date.parse(today+'T12:00:00Z')},c=await r.trackingSessionController212(adapter,opts),stale=await r.trackingSessionController212(adapter,{...opts,token:'military-stale214'});
 const initialSnap=c.snapshot(),req=(action,id,rev,v)=>({action,id,expectedRevision:rev,confirmed:true,...(v?{record:v.record,confirmFull:v.confirmFull,confirmOfficial:v.confirmOfficial}:{})});
 const before=JSON.stringify(initialSnap.state),create=req('create','sample-cft214',0,full);
 await bad(()=>c.militaryTest({...create,confirmed:false}),'declined test writes nothing');
 c.change({action:'meta',values:{notes:'Unsaved sample session'}});
 await bad(()=>c.militaryTest(create),'dirty session blocks ledger mutation');
 ck(c.snapshot().dirty&&JSON.stringify(c.snapshot().state)===before,'unsaved state remains untouched');
 await c.saveDraft();const draft=c.snapshot();
 await c.militaryTest(create);const practice=c.snapshot();
 eq(practice.session,draft.session,'ledger mutation preserves exact open session');
 eq(practice.state.v9.trackingJournal199,draft.state.v9.trackingJournal199,'saved workout draft preserved');
 ck(r.trackingMilitaryEvidence204(practice.state,today).confirmedFullCFTCount===0,'full practice not counted as confirmed test');
 ck(practice.state.workouts.length===0&&r.trackingReward205(practice.state,{today}).totals.overall===0,'test entries are not new workout XP');
 await bad(()=>stale.militaryTest(create),'stale adapter cannot overwrite newer draft and test');
 ck(stale.snapshot().blocked,'stale writer must reconcile');
 await stale.reopen(true);ck(r.trackingMilitaryLedger204(stale.snapshot().state).records.length===1,'reopened state sees acknowledged record');
 await bad(()=>c.militaryTest(create),'stale ledger revision rejected');
 await bad(()=>c.militaryTest(req('create','duplicate-cft214',1,full)),'duplicate result refused');
 await c.militaryTest(req('edit','sample-cft214',1,official));const os=c.snapshot().state,e=r.trackingMilitaryEvidence204(os,today);
 eq([e.confirmedFullCFTCount,e.userAttestedOfficialCFTCount,e.records[0].officialResult.independentlyVerified],[1,1,false],'only explicit attestation yields user-attested score');
 eq(c.takeNotices(),[],'test mutation produces no new workout notices');
 await c.militaryTest(req('delete','sample-cft214',2,null));const end=c.snapshot().state;
 eq([r.trackingMilitaryLedger204(end).revision,r.trackingMilitaryEvidence204(end,today).confirmedFullCFTCount],[3,0],'delete exact test recomputes ledger count');
 eq(end.v9.trackingReceipts208,initial.v9.trackingReceipts208,'ledger mutations do not consume receipts');
 eq((await adapter.read()).state,end,'acknowledged state matches storage');
}

{
 const ck=(v,l)=>check(v,'stage 20D2b recovery '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=async(f,l)=>{let threw=false;try{await f()}catch{threw=true}ck(threw,l)};
 const today=r.day(),yesterday=r.shiftDate(today,-1),lib=r.exerciseLibrary(),base=r.prepareBackup146(r.defaults()),review=r.trackingReviewOpen210(base,JSON.stringify(r.aiRoutineExample207(today)),{today,id:'recovery-review215',start:today},lib),initial=r.trackingPracticeState212(base,review,2,today,lib);
 initial.plan.start=yesterday;initial.plan.duration=2;initial.plan.cycle=[initial.plan.templates[0].id,initial.plan.templates[0].id];initial.plan.dayNotes=['',''];
 const adapter=r.trackingSessionMemory212(initial,today,lib);let clock=Date.parse(today+'T10:00:00Z'),token=0;
 const start=async date=>r.trackingSessionController212(adapter,{date,today,token:'recovery-token215-'+(++token),library:lib,now:()=>clock,newToken:()=>('recovery-token215-'+(++token))});
 const enter=(c,rep)=>{c.change({action:'set',i:0,j:0,changes:{weight:'30',reps:String(rep),seconds:'15',rpe:'7'},unit:'lb',done:true});c.change({action:'set',i:0,j:1,changes:{weight:'30',reps:'100',seconds:'120',rpe:'7'},unit:'lb',done:true});c.change({action:'meta',values:{minutes:60,notes:'Recovery evidence'}})};
 const first=await start(yesterday);ck(!(await first.recoveryStatus()).undo,'no undo before mutation');
 enter(first,12);await first.saveWorkout({confirmed:true,id:'first215'});const older=await first.backup();
 clock++;const c=await start(today);enter(c,15);await c.saveWorkout({confirmed:true,id:'second215'});const saved=c.snapshot(),notices=c.takeNotices(),receipts=saved.state.v9.trackingReceipts208;
 ck(notices.some(n=>n.kind==='personal-record')&&notices.some(n=>n.kind==='level'),'baseline delivery for later restore');
 ck(receipts.some(id=>id.includes('pr-evidence215')),'new PR receipt includes historical delivered performance');
 // Reuse a known nonempty delivered PR/level ledger for the independent
 // account root, including a campaign replacement between backup and restore.
 const rc220=await r.trackingRootController216(r.trackingSessionMemory212(saved.state,today,lib),{today,library:lib});
 await rc220.activateRoutine(await rc220.reviewRoutine(JSON.stringify(r.aiRoutineExample207(today)),{id:'receipt-account220',start:today}),true);
 ck(rc220.snapshot().state.plan.id==='receipt-account220','account recovery fixture switched campaign');
 const recovery220=await rc220.reviewRecovery('restore',older);
 ck(recovery220.preservedReceipts>0&&recovery220.after.activePlanId===initial.plan.id,'account restore reviews older plan and newer receipts');
 const restore220=await rc220.confirmRecovery(recovery220,{confirmed:true,priorExported:true});
 ck(receipts.every(id=>restore220.state.v9.trackingReceipts208.includes(id)),'account cross-plan restore does not revoke delivered PR/level receipts');
 const undo220=await rc220.confirmRecovery(await rc220.reviewRecovery('undo'),{confirmed:true,priorExported:true});
 ck(undo220.state.plan.id==='receipt-account220'&&receipts.every(id=>undo220.state.v9.trackingReceipts208.includes(id)),'account cross-plan undo retains delivered receipts');

 ck((await c.recoveryStatus()).undo,'memory adapter has exact inverse');
 const pass='sample-backup-key-215',encrypted=await c.backup(pass),decoded=await r.trackingBackupDecode209(encrypted,{today,library:lib,password:pass});
 eq(decoded.state,saved.state,'encrypted export decoded exactly');await bad(()=>c.backup('too-short'),'short encryption password rejected');
 await bad(()=>c.reviewRecovery('restore',encrypted,'wrong-password'),'wrong password cannot review');
 await bad(()=>c.reviewRecovery('restore','{"format":"not-a-backup"}'),'invalid format rejected');
 const invalid=JSON.parse(older);invalid.sha256='0'.repeat(64);await bad(()=>c.reviewRecovery('restore',JSON.stringify(invalid)),'tampered file rejected');
 const foreign=structuredClone(saved.state);foreign.plan.name='Other sample';
 // A different prescription is not eligible to replace the open practice controller.
 const foreignText=await r.trackingBackup209(r.trackingPack208(foreign,today,lib),{today,library:lib});
 await bad(()=>c.reviewRecovery('restore',foreignText),'different sample prescription rejected');
 const otherAccount=structuredClone(saved.state);otherAccount.name='Outside sample diary';
 const otherText=await r.trackingBackup209(r.trackingPack208(otherAccount,today,lib),{today,library:lib});
 await bad(()=>c.reviewRecovery('restore',otherText),'same plan with unrelated account data refused');
 const p=await c.reviewRecovery('restore',older);ck(p.changed&&p.before.workouts===2&&p.after.workouts===1&&p.preservedReceipts>0,'review contains current/target counts and preserved receipts');
 eq(c.snapshot().state,saved.state,'review does not mutate');
 await bad(()=>c.confirmRecovery({...p},{confirmed:true,priorExported:true}),'forged review rejected');
 await bad(()=>c.confirmRecovery(p,{confirmed:false,priorExported:true}),'confirmation required');
 await bad(()=>c.confirmRecovery(p,{confirmed:true,priorExported:false}),'prior backup acknowledgement required');
 eq((await r.trackingBackupDecode209(p.priorBackup,{today,library:lib})).state,saved.state,'prior backup is exact pre-recovery state');
 const ok={confirmed:true,priorExported:true};
 await c.confirmRecovery(p,ok);const restored=c.snapshot();
 eq(restored.state.workouts.map(w=>w.id),['first215'],'older file restores exact workout history');
 ck(restored.state.v9.trackingJournal199.revision>saved.state.v9.trackingJournal199.revision,'restore advances journal revision');
 ck(receipts.every(id=>restored.state.v9.trackingReceipts208.includes(id)),'all delivered receipts and evidence retained');
 ck(r.trackingReward205(restored.state,{today}).totals.overall===60,'restore recomputes XP from restored workouts');
 eq(c.takeNotices(),[],'restore silent');await bad(()=>c.confirmRecovery(p,ok),'review not replayable');
 const p2=await c.reviewRecovery('restore',older);ck(!p2.changed,'repeat restore with receipts and revision normalized is no-op');
 await c.confirmRecovery(p2,ok);eq(c.snapshot().revision,restored.revision,'no-op restore retains database revision');
 const undo=await c.reviewRecovery('undo');await c.confirmRecovery(undo,ok);
 eq(c.snapshot().state.workouts,saved.state.workouts,'undo restores prior actual measurements');
 eq(c.takeNotices(),[],'undo silent');
 const redo=await c.reviewRecovery('undo');await c.confirmRecovery(redo,ok);
 eq(c.snapshot().state.workouts,restored.state.workouts,'redo restores selected older content');eq(c.takeNotices(),[],'redo silent');
 ck(receipts.every(id=>c.snapshot().state.v9.trackingReceipts208.includes(id)),'undo and redo never revoke receipts');
 // Regenerating the same actual result under a new ID must not replay previously delivered lifetime or comparable PR notices.
 clock++;enter(c,15);await c.saveWorkout({confirmed:true,id:'new-id215'});
 const replay=c.takeNotices();eq(replay,[],'same achievement under different workout ID not replayed after recovery');
 ck(r.trackingReward205(c.snapshot().state,{today}).totals.overall===120,'new save recomputes existing XP without a bonus');
 await c.confirmRecovery(await c.reviewRecovery('restore',older),ok);clock++;enter(c,16);await c.saveWorkout({confirmed:true,id:'better215'});
 ck(c.takeNotices().some(n=>n.kind==='personal-record'&&n.record.metric==='fixed-duration-reps'&&n.record.value===16),'genuine higher record can still notify after recovery');
 const staleReview=await c.reviewRecovery('restore',older),other=await start(today);
 other.change({action:'meta',values:{notes:'Other writer changed draft'}});await other.saveDraft();
 await bad(()=>c.confirmRecovery(staleReview,ok),'other writer invalidates reviewed recovery');
 ck(c.snapshot().blocked&&((await adapter.read()).state.v9.trackingJournal199.drafts[other.snapshot().session.key].snapshot.meta.notes==='Other writer changed draft'),'stale recovery blocked without overwriting other writer');
 await c.reopen(true);c.change({action:'meta',values:{notes:'Unsaved'}});await bad(()=>c.reviewRecovery('restore',older),'unsaved working state blocks destructive review');
 ck(c.snapshot().dirty,'dirty working session retained');
 // Corrupt raw evidence may be exported, but its missing history must never be called verified.
 const validMap=r.trackingPack208(saved.state,today,lib),oldMap=(await r.trackingBackupDecode209(older,{today,library:lib})).map,corrupt=new Map(validMap);corrupt.set('schema:tracking208','{"version":99}');
 const target=r.trackingRestoreTarget215(corrupt,oldMap,today,lib);ck(target.unknownReceipts&&target.preserved===0,'corrupt source receipt evidence is unknown');
 const plan=await r.trackingRestorePlan215({map:corrupt,revision:3,undo208:null},older,{today,library:lib});ck(plan.unknownReceipts&&!plan.validCurrent&&JSON.parse(plan.priorBackup).format==='VICEFIT-raw-recovery','corrupt current requires explicit risk and raw export');
 // Legacy exact receipt without a high-water entry can be recovered from original unedited evidence.
 const legacy=structuredClone(saved.state);legacy.v9.trackingReceipts208=receipts.filter(id=>!id.includes('pr-evidence215'));
 const backfilled=r.trackingReadMap208(r.trackingRestoreTarget215(r.trackingPack208(legacy,today,lib),oldMap,today,lib).map,today,lib).state.v9.trackingReceipts208;
 ck(backfilled.some(id=>id.includes('pr-evidence215')),'attested legacy original measurement backfills historic PR evidence');
}

{
 const ck=(v,l)=>check(v,'stage 20E1 root '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),bad=async(f,l)=>{let threw=false;try{await f()}catch{threw=true}ck(threw,l)};
 const today=r.day(),lib=r.exerciseLibrary(),base=r.prepareBackup146(r.defaults());base.name='Existing account';base.days[today]={water:44};
 const initial=r.trackingMigration208(r.records9(base),today,lib).state;
 let token=0;const adapter=r.trackingSessionMemory212(initial,today,lib),opts={today,library:lib,now:()=>Date.parse(today+'T12:00:00Z'),newToken:()=>('root-test216-'+(++token))};
 const root=await r.trackingRootController216(adapter,opts),other=await r.trackingRootController216(adapter,opts),source=r.aiRoutineExample207(today);
 source.plan.duration=180;source.plan.cycle=Array.from({length:180},(_,i)=>source.plan.cycle[i%4]);delete source.plan.dayNotes;
 const start=r.shiftDate(today,-2),raw=JSON.stringify(source),before=root.snapshot();
 const review=await root.reviewRoutine(raw,{id:'root-campaign216',start});
 ck(review.trainingDays===135&&review.recoveryDays===45&&review.deloadDays===45,'180-day mixed schedule review');
 eq(root.snapshot(),before,'review never changes saved data');
 await bad(()=>root.activateRoutine({...review},true),'forged review rejected');
 await bad(()=>root.activateRoutine(review,false),'explicit approval required');
 await bad(()=>r.trackingRootController216({read:adapter.read},opts),'forged adapter rejected');
 const stale=await other.reviewRoutine(raw,{id:'other-campaign216',start});
 const activated=await root.activateRoutine(review,true);
 ck(!activated.busy&&activated.revision===before.revision+1&&activated.state.plan.id==='root-campaign216','acknowledged activation');
 ck(activated.state.name===base.name&&activated.state.days[today].water===44,'profile and hydration preserved');
 await bad(()=>root.activateRoutine(review,true),'activation cannot replay');
 await bad(()=>other.activateRoutine(stale,true),'stale root review cannot overwrite');
 ck(other.snapshot().blocked,'other root is fenced');
 await bad(()=>other.refresh(false),'explicit refresh required');
 await other.refresh(true);eq(other.snapshot().state,activated.state,'refresh reconciles current committed diary');
 await bad(()=>root.openSession(r.shiftDate(today,-1)),'rest day unavailable');
 await bad(()=>root.openSession(r.shiftDate(today,1)),'future session unavailable');
 const c=await root.openSession(today);
 ck(root.snapshot().sessionOpen&&c.snapshot().session.model.exercises[0].mode==='timed-reps','actual selected timed day opens');
 await bad(()=>root.openSession(today),'no second open route');
 await bad(()=>root.reviewRoutine(raw,{id:'next-root216',start}),'open session blocks plan switch');
 c.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'0',seconds:'15'},unit:'lb',done:true});
 c.change({action:'meta',values:{minutes:20,notes:'Root saved draft'}});
 await bad(()=>root.closeSession(c),'dirty route cannot close silently');
 await bad(()=>root.closeSession({...c},{discardUnsaved:true}),'forged session handle rejected');
 const saving=c.saveDraft();await bad(()=>root.closeSession(c),'in-flight write blocks close');await saving;
 ck(root.snapshot().revision===activated.revision+1,'root reflects exact session acknowledgement');
 await root.closeSession(c);
 await bad(()=>c.change({action:'meta',values:{notes:'Stale handle'}}),'closed handle revoked');
 await bad(()=>c.saveDraft(),'closed handle cannot write');
 await bad(()=>root.reviewRoutine(raw,{id:'next-root216',start}),'stored draft blocks campaign replacement');
 const reopened=await root.openSession(today);
 ck(reopened.snapshot().session.source==='draft'&&reopened.snapshot().session.model.exercises[0].rows[0].reps===0,'saved zero-rep draft resumes');
 await reopened.saveWorkout({confirmed:true,allowPartial:true,id:'root-workout216'});
 await root.closeSession(reopened);
 ck(root.snapshot().state.workouts.length===1&&root.snapshot().state.workouts[0].exercises[0].reps===0,'partial saved in actual root diary');
 const replacement=await root.reviewRoutine(raw,{id:'new-root216',start:today});
 const replaced=await root.activateRoutine(replacement,true);
 ck(replaced.state.plan.id==='new-root216'&&replaced.state.v9.archives['root-campaign216'].duration===180,'previous campaign archived');
 ck(replaced.state.workouts[0].id==='root-workout216'&&replaced.state.days[today].water===44,'historic workout and hydration retained');
 eq((await adapter.read()).state,replaced.state,'root never publishes unacknowledged state');
 const w=await root.openSession(today);
 w.change({action:'meta',values:{notes:'Unsaved local only'}});
 await root.closeSession(w,{discardUnsaved:true});
 ck(Object.keys(root.snapshot().state.v9.trackingJournal199.drafts).length===0,'explicit abandon does not fabricate a draft');
 await other.refresh(true);
 const a=await root.openSession(today),b=await other.openSession(today);
 b.change({action:'meta',values:{notes:'Other writer'}});
 await b.saveDraft();await other.closeSession(b);
 await root.closeSession(a);
 ck(root.snapshot().blocked,'external write detected while closing');
 await bad(()=>root.openSession(today),'blocked root cannot reopen before refresh');
 await root.refresh(true);const next=await root.openSession(today);
 ck(next.snapshot().session.meta.notes==='Other writer','explicit reconciliation retains other writer draft');
 await root.closeSession(next);

 const view=(s,extra={})=>r.trackingAccountView217(s,{today,library:lib,...extra});
 const stable=await root.readVerified(),saved=stable.state,account=view(saved),archive=view(saved,{planId:'root-campaign216',index:2}),beforeView=JSON.stringify(saved);
 ck(account.name===base.name&&account.plans.length===2&&account.campaign.active,'account and campaign read from acknowledged root');
 ck(account.campaign.days.length===180&&account.campaign.days[0].status==='Saved draft','active schedule and saved draft distinguished');
 ck(account.drafts.length===1&&!account.drafts[0].legacy&&account.drafts[0].active,'saved draft inventory');
 ck(archive.campaign.days[2].status==='Partial workout'&&!archive.campaign.active,'archived partial preserved as partial');
 ck(archive.campaign.preview.exercises[0].rows[0].reps===12&&saved.workouts[0].exercises[0].reps===0,'archived prescription distinguished from zero actual');
 ck(archive.campaign.preview.exercises[0].rows[0].label.includes('15 sec'),'independent interval target visible');
 const kg=view(saved,{planId:'root-campaign216',index:2,unit:'kg'});
 ck(kg.campaign.preview.exercises[0].rows[0].label.includes('kg')&&kg.campaign.preview.exercises[0].rows[0].reps===12,'display unit does not alter measurement');
 ck(account.groups.archived===1&&account.groups.active===0&&account.historyCount===1,'historical record grouped under its original campaign');
 ck(account.totalXP===r.trackingReward205(saved,{today}).totals.overall&&account.character.rank.lv===r.trackingCharacter205(saved,today).rank.lv,'same reward and rank evidence');
 ck(account.todayXP===r.trackingReward205(saved,{today}).days.find(d=>d.date===today).overall,'today XP from exact daily evidence');
 ck(account.campaign.days[1].status==='Recovery day'&&account.campaign.days[2].status==='Upcoming','recovery and future statuses distinct');
 eq(JSON.stringify(saved),beforeView,'view switch and metric conversion never mutate state');
 await bad(()=>view(saved,{planId:'nonexistent'}),'unavailable archive selection refused');
 ck(view(saved,{index:181}).campaign.reason!==null,'invalid day does not fabricate preview');
 const legacy=structuredClone(saved);legacy.sessionDrafts['root-campaign216|'+r.shiftDate(today,-2)]={};
 const old=view(legacy,{planId:'root-campaign216',index:0});
 ck(old.campaign.days[0].status==='Legacy draft — protected'&&old.drafts.some(d=>d.legacy&&!d.active),'legacy archive draft explicitly protected');
 const incompatible=structuredClone(saved);incompatible.plan.cycle=['mixed'];
 ck(view(incompatible).campaign.reason!==null&&view(incompatible).campaign.preview===null,'incompatible plan withheld without fallback targets');
 const oldBase=r.prepareBackup146(r.defaults()),oldPlan={id:'legacy-compatible217',name:'Legacy weighted program',start:today,duration:2,cycle:['work',''],templates:[{id:'work',name:'Bench day',exercises:[{name:'Bench Press',sets:1,weight:30,reps:8}]}]};
 oldBase.plan=oldPlan;
 oldBase.workouts=[{id:'old-scheduled217',date:today,slot:today,planId:oldPlan.id,type:'Strength',activity:'Bench day',minutes:15,notes:'',xp:0,exercises:[{name:'Bench Press',sets:1,weight:30,reps:8}]},{id:'old-unassigned217',date:today,type:'Cardio',activity:'Cardio',minutes:10,notes:'',xp:0},{id:'extra-fitness217',date:today,type:'Strength',activity:'Pull-ups',minutes:0,notes:'',xp:0,rep182:3}];
 r.recalc123(oldBase);
 const oldDiary=r.trackingMigration208(r.records9(oldBase),today,lib).state,oldRead=view(oldDiary);
 ck(oldRead.campaign.preview.exercises[0].mode==='weighted'&&oldRead.campaign.days[0].status==='Legacy workout — read-only','compatible migrated legacy prescription and old record remain distinct');
 eq(oldRead.groups,{active:1,archived:0,unassigned:1,extra:1},'extra fitness and unassigned sessions separated from campaign records');
 ck(oldRead.totalXP===26.5,'legacy duration and half-point extra fitness evidence retained');
 const empty=view(initial);
 ck(empty.campaign===null&&!empty.plans.length&&empty.name===base.name,'no-plan account stays available');
 const external=await other.openSession(today);external.change({action:'meta',values:{notes:'Newer stored value'}});await external.saveDraft();await other.closeSession(external);
 await bad(()=>root.readVerified(),'verified reader refuses changed revision');
 ck(root.snapshot().blocked,'stale verified view fences root');
 await root.refresh(true);
 ck((await root.readVerified()).revision>(stable.revision),'explicit refresh obtains current revision');
 const gate=(s,date=today)=>r.trackingWorkspaceDay218(s,date,today,lib);
 eq(gate(saved),{allowed:true,source:'draft'},'isolated route resumes exact saved active draft');
 ck(!gate(initial).allowed,'isolated route refuses no plan');
 ck(!gate(saved,r.shiftDate(today,-1)).allowed,'isolated route refuses date outside active program');
 ck(!gate(saved,r.shiftDate(today,1)).allowed,'isolated route refuses future date');
 ck(!gate(saved,'invalid').allowed,'isolated route refuses malformed date');
 ck(!gate(oldDiary).allowed&&gate(oldDiary).reason.includes('Legacy'),'isolated route protects legacy recorded session');
 const protectedDraft=structuredClone(replaced.state);protectedDraft.sessionDrafts['new-root216|'+today]={};
 ck(!gate(protectedDraft).allowed,'isolated route protects legacy draft');
 const duplicate=structuredClone(replaced.state);duplicate.workouts.push({...duplicate.workouts[0],planId:'new-root216',slot:today,date:today},{...duplicate.workouts[0],planId:'new-root216',slot:today,date:today});
 ck(!gate(duplicate).allowed,'isolated route refuses conflicting records');
 const prior=structuredClone(replaced.state);prior.plan=prior.v9.archives['root-campaign216'];
 eq(gate(prior),{allowed:true,source:'partial'},'compatible saved partial route recognized without fabricating completion');
 ck(gate(replaced.state).allowed&&gate(replaced.state).source==='new','new active session remains separate from archived workout');
 ck(!gate(prior,r.shiftDate(today,-1)).allowed,'isolated route refuses recovery day');
 const ck219=(v,l)=>check(v,'stage 20E2b2a account '+l),eq219=(a,b,l)=>ck219(JSON.stringify(a)===JSON.stringify(b),l);
 const archiveAdapter=r.trackingSessionMemory212(saved,today,lib),a219=await r.trackingRootController216(archiveAdapter,opts),b219=await r.trackingRootController216(archiveAdapter,opts);
 const archiveReview=await a219.reviewArchive('root-campaign216'),otherArchive=await b219.reviewArchive('root-campaign216'),beforeSwap=a219.snapshot();
 ck219(archiveReview.id==='root-campaign216'&&archiveReview.duration===180&&archiveReview.start===start,'review retains original campaign ID and calendar');
 eq219(a219.snapshot(),beforeSwap,'archive review is read only');
 await bad(()=>a219.resumeArchive({...archiveReview},true),'forged archive review rejected');
 await bad(()=>a219.resumeArchive(archiveReview,false),'archive approval required');
 await bad(()=>a219.reviewArchive('not-found219'),'missing archive rejected');
 const resumed=await a219.resumeArchive(archiveReview,true);
 eq219(resumed.state.plan,beforeSwap.state.v9.archives['root-campaign216'],'original plan bytes restored');
 eq219(resumed.state.v9.archives['new-root216'],beforeSwap.state.plan,'outgoing exact program archived');
 eq219(resumed.state.workouts,beforeSwap.state.workouts,'archive exchange preserves actual records exact');
 eq219(resumed.state.v9.trackingJournal199.drafts,beforeSwap.state.v9.trackingJournal199.drafts,'verified outgoing draft preserved exact under archive');
 ck219(r.trackingReward205(resumed.state,{today}).totals.overall===r.trackingReward205(beforeSwap.state,{today}).totals.overall,'archive exchange cannot award XP');
 await bad(()=>b219.resumeArchive(otherArchive,true),'stale archive review rejected');
 ck219(b219.snapshot().blocked,'stale archive root blocked');
 await b219.refresh(true);
 await bad(()=>a219.resumeArchive(archiveReview,true),'archive review may not replay');
 await bad(()=>a219.reviewAdditional('root-campaign216',r.shiftDate(today,-1),'extra-rest219'),'rest day copy refused');
 await bad(()=>a219.reviewAdditional('root-campaign216',today,'root-campaign216'),'existing campaign identity cannot be used for extra');
 const extraReview=await a219.reviewAdditional('root-campaign216',today,'extra219'),extraPlan=JSON.parse(extraReview.plan);
 ck219(extraReview.additional&&extraPlan.duration===1&&extraPlan.start===today&&extraPlan.id==='extra219','same-day extra is separate one-day campaign');
 ck219(extraPlan.templates[0].exercises[0].setDetails[0].reps===12&&extraPlan.templates[0].exercises[0].setDetails[0].seconds===15,'extra prescription copied without zero actual');
 await bad(()=>a219.activateRoutine(extraReview,false),'extra confirmation required');
 const extraStart=await a219.activateRoutine(extraReview,true);
 eq219(extraStart.state.workouts,resumed.state.workouts,'additional campaign activation does not create actuals');
 eq219(extraStart.state.v9.trackingJournal199.drafts,resumed.state.v9.trackingJournal199.drafts,'additional campaign retains archived drafts');
 const addSession=await a219.openSession(today);
 ck219(addSession.snapshot().session.source==='new'&&addSession.snapshot().session.model.exercises[0].rows[0].reps===null,'additional actuals start blank');
 await bad(()=>a219.reviewArchive('root-campaign216'),'open session blocks archive change');
 addSession.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'4',seconds:'15'},unit:'lb',done:true});
 addSession.change({action:'meta',values:{minutes:10}});
 await addSession.saveWorkout({confirmed:true,allowPartial:true,id:'extra-workout219'});await a219.closeSession(addSession);
 const two=a219.snapshot().state;
 ck219(two.workouts.length===2&&two.workouts.every(w=>w.date===today)&&new Set(two.workouts.map(w=>w.planId)).size===2,'separate same-day actual records');
 ck219(r.trackingReward205(two,{today}).totals.overall===30,'additional activity adds duration XP only');
 await a219.resumeArchive(await a219.reviewArchive('new-root216'),true);
 const draftAgain=await a219.openSession(today);
 ck219(draftAgain.snapshot().session.source==='draft'&&draftAgain.snapshot().session.meta.notes==='Other writer','resuming archive retrieves original verified stored draft');
 await a219.closeSession(draftAgain);
 const originalExtra=a219.snapshot().state.workouts.find(w=>w.id==='extra-workout219');
 await bad(()=>a219.deleteWorkout({id:originalExtra.id,expectedRecord:JSON.stringify(originalExtra),confirmed:false}),'independent delete requires approval');
 await bad(()=>a219.deleteWorkout({id:originalExtra.id,expectedRecord:'{}',confirmed:true}),'independent delete requires exact record');
 await a219.deleteWorkout({id:originalExtra.id,expectedRecord:JSON.stringify(originalExtra),confirmed:true});
 const independent=a219.snapshot().state;
 ck219(independent.workouts.length===1&&independent.workouts[0].id==='root-workout216'&&r.trackingReward205(independent,{today}).totals.overall===20,'independent delete recalculates XP without open session');
 eq219(independent.v9.trackingJournal199.drafts,two.v9.trackingJournal199.drafts,'independent delete leaves other campaign draft');
 const cft=r.trackingCFTForm214({date:today,kind:'full-practice',age:'21',sex:'male',altitude:false,recruit:false,grenade:'adjusted',mtc:'158',ammo:'115',manuf:'124',mtcPoints:'',ammoPoints:'',manufPoints:'',officialSource:'',confirmFull:true,confirmOfficial:false},today);
 const req={action:'create',id:'independent-cft219',expectedRevision:0,confirmed:true,record:cft.record,confirmFull:true,confirmOfficial:false};
 await a219.militaryTest(req);
 ck219(r.trackingMilitaryLedger204(a219.snapshot().state).records.length===1&&r.trackingReward205(a219.snapshot().state,{today}).totals.overall===20,'independent CFT does not add workout XP');
 await bad(()=>a219.militaryTest(req),'old test revision rejected');
 await a219.militaryTest({action:'delete',id:req.id,expectedRevision:1,confirmed:true});
 ck219(r.trackingMilitaryLedger204(a219.snapshot().state).records.length===0,'independent test deletion acknowledged');
 await bad(()=>r.trackingArchiveSwap219({...saved,sessionDrafts:{bad:{}}},'root-campaign216',today,lib),'legacy draft blocks archive exchange');

 // Account recovery is independent of a session and can replace the entire
 // active/archive/draft collection; only receipts and concurrency tokens are monotonic.
 const ck220=(v,l)=>check(v,'stage 20E2b2b1 account recovery '+l),eq220=(a,b,l)=>ck220(JSON.stringify(a)===JSON.stringify(b),l);
 const recAdapter=r.trackingSessionMemory212(saved,today,lib),rec=await r.trackingRootController216(recAdapter,opts),staleRec=await r.trackingRootController216(recAdapter,opts);
 const initialRec=rec.snapshot(),oldBackup=await rec.backup(),decodedOld=await r.trackingBackupDecode209(oldBackup,{today,library:lib});
 eq220(decodedOld.state,initialRec.state,'verified export retains all saved fields and archive drafts');
 ck220(!(await rec.recoveryStatus()).undo,'unmodified seed has no undo');
 await bad(()=>rec.reviewRecovery('undo'),'missing undo rejected');
 const newBackup=await r.trackingBackup209(r.trackingPack208(two,today,lib),{today,library:lib});
 const staleRestore=await staleRec.reviewRecovery('restore',newBackup);
 const restore=await rec.reviewRecovery('restore',newBackup);
 ck220(restore.changed&&restore.before.activePlanId===saved.plan.id&&restore.after.activePlanId==='extra219','cross-campaign review identifies exact plan IDs');
 ck220(restore.before.workouts===1&&restore.after.workouts===2&&restore.after.drafts===1,'account preview includes workouts and stored drafts');
 eq220(rec.snapshot(),initialRec,'review is read only');
 eq220((await r.trackingBackupDecode209(restore.priorBackup,{today,library:lib})).state,initialRec.state,'review includes verified prior account');
 await bad(()=>rec.confirmRecovery({...restore},{confirmed:true,priorExported:true}),'forged account recovery rejected');
 await bad(()=>rec.confirmRecovery(restore,{confirmed:true}),'prior download attestation required');
 await bad(()=>rec.confirmRecovery(restore,{priorExported:true}),'explicit confirmation required');
 const recovered=await rec.confirmRecovery(restore,{confirmed:true,priorExported:true});
 ck220(recovered.revision===initialRec.revision+1&&!recovered.busy&&!recovered.sessionOpen,'account restore acknowledged once without session');
 eq220(recovered.state.plan,two.plan,'cross-plan restore exact active prescription');
 eq220(recovered.state.v9.archives,two.v9.archives,'all archived prescriptions restored');
 eq220(recovered.state.workouts,two.workouts,'same-day actual records restored independently');
 eq220(recovered.state.v9.trackingJournal199.drafts,two.v9.trackingJournal199.drafts,'stored draft bytes restored');
 ck220(r.trackingReward205(recovered.state,{today}).totals.overall===30,'restored XP recomputed');
 await bad(()=>rec.confirmRecovery(restore,{confirmed:true,priorExported:true}),'cannot replay account recovery');
 await bad(()=>staleRec.confirmRecovery(staleRestore,{confirmed:true,priorExported:true}),'competing root stale recovery rejected');
 ck220(staleRec.snapshot().blocked,'stale root fenced');
 ck220((await rec.recoveryStatus()).undo,'account undo available');
 const encrypted=await rec.backup('account-backup-password-220');
 const encryptedDecoded=await r.trackingBackupDecode209(encrypted,{today,library:lib,password:'account-backup-password-220'});
 eq220(encryptedDecoded.state,recovered.state,'encrypted verified account backup exact');
 await bad(()=>rec.reviewRecovery('restore',encrypted,'incorrect'),'wrong encryption password rejected');
 await bad(()=>rec.reviewRecovery('restore','{"format":"bad"}'),'malformed account backup rejected');
 await bad(()=>rec.reviewRecovery('restore',JSON.stringify(base)),'legacy backup cannot activate a new primary through root');
 const noOp=await rec.reviewRecovery('restore',encrypted,'account-backup-password-220');
 ck220(noOp.encrypted&&!noOp.changed,'matching encrypted account backup no-op');
 const noChange=await rec.confirmRecovery(noOp,{confirmed:true,priorExported:true});
 eq220(noChange,recovered,'no-op cannot increment revision');
 const activeSession=await rec.openSession(today);
 await bad(()=>rec.backup(),'account backup blocked while session is leased');
 await bad(()=>rec.reviewRecovery('undo'),'account recovery blocked while session is leased');
 await rec.closeSession(activeSession);
 const undo=await rec.reviewRecovery('undo'),undone=await rec.confirmRecovery(undo,{confirmed:true,priorExported:true});
 eq220(undone.state.plan,saved.plan,'undo restores prior active plan');
 eq220(undone.state.workouts,saved.workouts,'undo restores prior actual history');
 eq220(undone.state.v9.trackingJournal199.drafts,saved.v9.trackingJournal199.drafts,'undo retains prior archived draft');
 ck220(undone.revision>recovered.revision&&undone.state.v9.trackingJournal199.revision>recovered.state.v9.trackingJournal199.revision,'undo never revives old revision');
 const redo=await rec.reviewRecovery('undo'),redone=await rec.confirmRecovery(redo,{confirmed:true,priorExported:true});
 eq220(redone.state.workouts,two.workouts,'redo restores both actual records');
 eq220(redone.state.plan,two.plan,'redo restores extra campaign');
 ck220(redone.revision===undone.revision+1,'redo acknowledges distinct revision');
 const oldReview=await rec.reviewRecovery('restore',oldBackup),oldRestored=await rec.confirmRecovery(oldReview,{confirmed:true,priorExported:true});
 eq220(oldRestored.state.plan,saved.plan,'older backup replacement crosses campaign boundary');
 eq220(oldRestored.state.days,saved.days,'older backup retains diary measurements');
 ck220((redone.state.v9.trackingReceipts208??[]).every(id=>(oldRestored.state.v9.trackingReceipts208??[]).includes(id)),'old restore retains delivered notification evidence');
 ck220((await rec.reviewRecovery('restore',oldBackup)).changed===false,'repeat old restore idempotent');
 eq220((await recAdapter.read()).state,oldRestored.state,'root publishes exact acknowledged storage');
 const legacySeed=structuredClone(oldDiary);
 legacySeed.sessionDrafts[oldPlan.id+'|'+today]={names:['Bench Press'],rows:[[{weight:30,reps:7,done:true}]],minutes:'15',notes:'Legacy actual draft'};
 const legacyRoot=await r.trackingRootController216(r.trackingSessionMemory212(legacySeed,today,lib),opts);
 const legacyBackup=await legacyRoot.backup(),legacyDecoded=await r.trackingBackupDecode209(legacyBackup,{today,library:lib});
 eq220(legacyDecoded.state.sessionDrafts,legacySeed.sessionDrafts,'legacy draft bytes exported without guessing duration');
 const byId220=a=>structuredClone(a).sort((x,y)=>x.id.localeCompare(y.id));
 eq220(byId220(legacyDecoded.state.workouts),byId220(legacySeed.workouts),'legacy workout evidence exported without conversion');
 await bad(()=>legacyRoot.reviewRoutine(raw,{id:'blocked-legacy220',start:today}),'legacy protection remains until dedicated resolution');
 const legacyReview=await rec.reviewRecovery('restore',legacyBackup);
 const legacyRestored=await rec.confirmRecovery(legacyReview,{confirmed:true,priorExported:true});
 eq220(legacyRestored.state.sessionDrafts,legacySeed.sessionDrafts,'legacy draft remains exact after cross-plan restoration');
 eq220(byId220(legacyRestored.state.workouts),byId220(legacySeed.workouts),'legacy workout remains exact after cross-plan restoration');
 await bad(()=>rec.openSession(today),'restored legacy slot remains protected');
 // Stage 20E2b2b2a: exact legacy draft recovery, lossless preservation,
 // no implicit record conversion or additional awards.
 const ck221=(v,l)=>check(v,'stage 20E2b2b2a legacy draft '+l),eq221=(a,b,l)=>ck221(JSON.stringify(a)===JSON.stringify(b),l);
 const seed221=r.trackingLegacyFixture221(r.prepareBackup146(r.defaults()),today);
 const original221=r.trackingMigration208(r.records9(seed221),today,lib).state;
 const key221=original221.plan.id+'|'+today,conflict221=original221.plan.id+'|'+r.shiftDate(today,-1);
 const adapter221=r.trackingSessionMemory212(original221,today,lib),root221=await r.trackingRootController216(adapter221,opts),other221=await r.trackingRootController216(adapter221,opts);
 const before221=root221.snapshot();
 const rr221=await root221.reviewLegacyDraft(key221),stale221=await other221.reviewLegacyDraft(key221);
 ck221(rr221.canResume&&!rr221.reason,'exact paused legacy draft eligible');
 eq221(JSON.parse(rr221.original),before221.state.sessionDrafts[key221],'review contains untouched original');
 ck221(!r.delta9((await r.trackingBackupDecode209(rr221.priorBackup,{today,library:lib})).map,r.trackingPack208(before221.state,today,lib)).length,'verified full prior backup exact');
 eq221(root221.snapshot(),before221,'review is read only');
 await bad(()=>root221.reviewLegacyDraft('unknown|'+today),'unknown legacy draft refused');
 await bad(()=>root221.confirmLegacyDraft({...rr221},{action:'resume',confirmed:true,priorExported:true}),'forged legacy review rejected');
 await bad(()=>root221.confirmLegacyDraft(rr221,{action:'resume',confirmed:true}),'prior backup consent required');
 await bad(()=>root221.confirmLegacyDraft(rr221,{action:'resume',priorExported:true}),'explicit legacy consent required');
 const accepted={confirmed:true,priorExported:true},restored221=await root221.confirmLegacyDraft(rr221,{...accepted,action:'resume'});
 ck221(restored221.revision===before221.revision+1&&!restored221.sessionOpen,'one acknowledged root transaction without session');
 ck221(!Object.hasOwn(restored221.state.sessionDrafts,key221)&&Object.hasOwn(restored221.state.v9.trackingJournal199.drafts,key221),'exact legacy draft moved into verified journal');
 eq221(restored221.state.legacy135.drafts.at(-1).record,before221.state.sessionDrafts[key221],'original retained byte-for-byte');
 eq221(restored221.state.workouts,before221.state.workouts,'existing historical workout unchanged');
 eq221(restored221.state.sessionDrafts[conflict221],before221.state.sessionDrafts[conflict221],'unselected original untouched');
 eq221(restored221.state.plan,before221.state.plan,'plan not modified');
 ck221(r.trackingReward205(restored221.state,{today}).totals.overall===r.trackingReward205(before221.state,{today}).totals.overall,'draft resolution grants no XP');
 await bad(()=>root221.confirmLegacyDraft(rr221,{...accepted,action:'resume'}),'cannot replay resolution');
 await bad(()=>other221.confirmLegacyDraft(stale221,{...accepted,action:'resume'}),'stale concurrent recovery refused');
 ck221(other221.snapshot().blocked,'stale root fenced');
 const opened221=await root221.openSession(today),session221=opened221.snapshot().session;
 eq221(session221.model.exercises[0].rows,before221.state.sessionDrafts[key221].rows[0],'resume retains completed and unfinished measurements, RPE and kind');
 ck221(session221.source==='draft'&&session221.meta.minutes===15&&session221.meta.notes==='Original legacy draft'&&session221.meta.clock.elapsedMs===90000&&session221.meta.clock.runningSince===null,'explicit metadata and paused clock exact');
 await bad(()=>root221.reviewLegacyDraft(conflict221),'legacy root review blocked by open session');
 await root221.closeSession(opened221);
 const conflictReview221=await root221.reviewLegacyDraft(conflict221);
 ck221(!conflictReview221.canResume&&conflictReview221.reason.includes('occupies'),'conflicting legacy workout cannot be overwritten');
 await bad(()=>root221.confirmLegacyDraft(conflictReview221,{...accepted,action:'resume'}),'incompatible resume rejected even with consent');
 const preserved221=await root221.confirmLegacyDraft(conflictReview221,{...accepted,action:'preserve'});
 ck221(!Object.keys(preserved221.state.sessionDrafts).length&&preserved221.state.legacy135.drafts.length===2,'separate preservation resolves legacy draft without deleting original');
 eq221(preserved221.state.legacy135.drafts.at(-1).record,before221.state.sessionDrafts[conflict221],'incompatible original preserved exactly');
 eq221(preserved221.state.workouts,before221.state.workouts,'legacy workout remains historical read-only');
 await bad(()=>root221.openSession(r.shiftDate(today,-1)),'original historical record still protected');
 const undo221=await root221.confirmRecovery(await root221.reviewRecovery('undo'),accepted);
 eq221(undo221.state.sessionDrafts[conflict221],before221.state.sessionDrafts[conflict221],'account undo restores original legacy draft');
 const redo221=await root221.confirmRecovery(await root221.reviewRecovery('undo'),accepted);
 ck221(!Object.hasOwn(redo221.state.sessionDrafts,conflict221),'account redo re-applies exact resolution');
 eq221((await adapter221.read()).state,redo221.state,'root matches acknowledged data');
 // A valid but insufficiently specified legacy draft must remain preservation-only.
 for(const [label,edit] of [['missing prescription',d=>delete d.prescription126],['running clock',d=>d.clock124.since=Date.now()-1000],['different original target',d=>d.prescription126.exercises[0].reps=9],['unsupported layout',d=>d.rows[0].pop()],['missing activity',d=>delete d.type122]]){
  const x=structuredClone(original221);edit(x.sessionDrafts[key221]);const c=await r.trackingRootController216(r.trackingSessionMemory212(x,today,lib),opts);
  const q=await c.reviewLegacyDraft(key221);ck221(!q.canResume,label+' withheld from recovery');eq221(JSON.parse(q.original),x.sessionDrafts[key221],label+' retained in original');
 }
 // An archived compatible legacy draft is recovered in its original context.
 const archived221=structuredClone(original221);archived221.v9.archives[archived221.plan.id]=archived221.plan;archived221.plan=null;
 const ar221=await r.trackingRootController216(r.trackingSessionMemory212(archived221,today,lib),opts);
 const arReview221=await ar221.reviewLegacyDraft(key221);ck221(arReview221.canResume,'archived original can be reviewed in original prescription');
 const arDone221=await ar221.confirmLegacyDraft(arReview221,{...accepted,action:'resume'});
 ck221(arDone221.state.plan===null&&arDone221.state.v9.trackingJournal199.drafts[key221].snapshot.model.planId===original221.plan.id,'archived recovery does not activate or shift campaign');
 // Stage 20E2b2b2b: exact recovery of explicitly complete measured records.
 const ck222=(v,l)=>check(v,'stage 20E2b2b2b legacy workout '+l),eq222=(a,b,l)=>ck222(JSON.stringify(a)===JSON.stringify(b),l),detailId='legacy-detailed222',summaryId='legacy-summary222';
 const seed222=r.trackingLegacyWorkoutFixture222(r.prepareBackup146(r.defaults()),today),legacy222=r.trackingMigration208(r.records9(seed222),today,lib).state;
 {
  const records=r.records9(seed222),options={today,library:lib};
  const formats=[await r.trackingBackup209(records,options),JSON.stringify(Object.fromEntries(records)),await r.trackingBackup209(records,{...options,raw:true})];
  for(const [i,raw] of formats.entries()){
   const decoded=await r.trackingBackupDecode209(raw,options);
   ck222(!r.delta9(records,decoded.map).length,'migration review preserves absent and explicit IDs '+i);
   const restored=r.trackingMigration208(decoded.map,today,lib).state;
   eq222(restored,legacy222,'direct and restored legacy migration agree '+i);
   eq222(r.trackingHistory203(restored,{today}),r.trackingHistory203(legacy222,{today}),'history parity '+i);
   eq222(r.trackingCharacter205(restored,today).m,r.trackingCharacter205(legacy222,today).m,'mastery parity '+i);
   eq222(r.trackingPRRecords202(restored,today),r.trackingPRRecords202(legacy222,today),'record parity '+i);
  }
  const archive=structuredClone(seed222);
  archive.v9.archives[archive.plan.id]=archive.plan;archive.plan=null;
  const archivedRecords=r.records9(archive),decoded=await r.trackingBackupDecode209(await r.trackingBackup209(archivedRecords,options),options);
  ck222(!r.delta9(archivedRecords,decoded.map).length,'archived legacy template retains missing IDs');
 }
 const a222=r.trackingSessionMemory212(legacy222,today,lib),root222=await r.trackingRootController216(a222,opts),other222=await r.trackingRootController216(a222,opts),before222=root222.snapshot();
 const detail222=before222.state.workouts.find(w=>w.id===detailId),summary222=before222.state.workouts.find(w=>w.id===summaryId);
 const detailReview222=await root222.reviewLegacyWorkout(detailId),competing222=await other222.reviewLegacyWorkout(detailId);
 ck222(detailReview222.canRecover,'exact detailed workout is recoverable: '+detailReview222.reason);
 eq222(JSON.parse(detailReview222.original),detail222,'review preserves exact historical original');
 ck222(!r.delta9((await r.trackingBackupDecode209(detailReview222.priorBackup,{today,library:lib})).map,r.trackingPack208(before222.state,today,lib)).length,'prior backup exact map');
 eq222(root222.snapshot(),before222,'review is read only');
 const summaryReview222=await root222.reviewLegacyWorkout(summaryId);
 ck222(!summaryReview222.canRecover&&summaryReview222.reason.includes('per-set'),'summary-only record cannot synthesize measured sets');
 eq222(JSON.parse(summaryReview222.original),summary222,'summary remains original exportable evidence');
 await bad(()=>root222.confirmLegacyWorkout(summaryReview222,accepted),'summary-only conversion refused even with consent');
 await bad(()=>root222.confirmLegacyWorkout({...detailReview222},accepted),'forged workout review rejected');
 await bad(()=>root222.confirmLegacyWorkout(detailReview222,{confirmed:true}),'prior backup consent required');
 await bad(()=>root222.confirmLegacyWorkout(detailReview222,{priorExported:true}),'explicit confirmation required');
 const recovered222=await root222.confirmLegacyWorkout(detailReview222,accepted),converted222=recovered222.state.workouts.find(w=>w.id===detailId);
 ck222(recovered222.revision===before222.revision+1&&!recovered222.sessionOpen,'acknowledged single account transaction');
 ck222(converted222.recordRevision199===1&&converted222.snapshot199.capturedAt===Date.parse(detail222.completedAt)&&converted222.completedAt===detail222.completedAt&&converted222.seq9===detail222.seq9&&converted222.date===detail222.date,'exact timestamp, sequence and date retained');
 eq222(converted222.exercises,detail222.exercises,'exact detailed actual measures and slot identities unchanged');
 eq222(recovered222.state.workouts.find(w=>w.id===summaryId),summary222,'summary-only neighboring workout unchanged');
 eq222(recovered222.state.legacy135.workouts.at(-1).record,detail222,'unmodified original retained separately');
 eq222(r.trackingHistory203(recovered222.state,{today}),r.trackingHistory203(before222.state,{today}),'all analytics history evidence unchanged');
 eq222(r.trackingPREvidence202(recovered222.state,today),r.trackingPREvidence202(before222.state,today),'PR evidence unchanged');
 eq222(r.trackingReward205(recovered222.state,{today}),r.trackingReward205(before222.state,{today}),'all workout awards, totals and reward evidence unchanged');
 eq222(recovered222.state.v9.trackingReceipts208,before222.state.v9.trackingReceipts208,'notification receipts unchanged');
 eq222(r.trackingCharacter205(recovered222.state,today),r.trackingCharacter205(before222.state,today),'rank, attributes and achievements unchanged');
 eq222(r.trackingMissions205(recovered222.state,today),r.trackingMissions205(before222.state,today),'mission and campaign progress unchanged');
 eq222(r.trackingMilitaryEvidence204(recovered222.state,today),r.trackingMilitaryEvidence204(before222.state,today),'military test and practice evidence unchanged');

 await bad(()=>root222.confirmLegacyWorkout(detailReview222,accepted),'review cannot replay');
 await bad(()=>other222.confirmLegacyWorkout(competing222,accepted),'stale competing review rejected');
 ck222(other222.snapshot().blocked,'stale root fenced');
 await bad(()=>root222.reviewLegacyWorkout(detailId),'already verified record cannot be recovered again');
 const session222=await root222.openSession(detail222.date),sv222=session222.snapshot().session;
 ck222(sv222.source==='completed'&&sv222.meta.minutes===15&&sv222.meta.notes===detail222.notes,'verified history can reopen as actual completed workout');
 eq222(sv222.model.exercises[0].rows.map(x=>[x.weight,x.reps,x.rpe,x.done]),[[30,8,7,true],[35,8,8,true]],'reopened actual measured rows exact');
 await bad(()=>root222.reviewLegacyWorkout(summaryId),'active session blocks account legacy recovery');
 await root222.closeSession(session222);
 await bad(()=>root222.openSession(summary222.date),'summary remains historical read-only');
 const undo222=await root222.confirmRecovery(await root222.reviewRecovery('undo'),accepted);
 eq222(undo222.state.workouts,before222.state.workouts,'undo restores original legacy workouts');
 const redo222=await root222.confirmRecovery(await root222.reviewRecovery('undo'),accepted);
 eq222(redo222.state.workouts,recovered222.state.workouts,'redo restores exact verified historical snapshot');
 eq222((await a222.read()).state,redo222.state,'exact acknowledged account');
 // Other valid legacy records that do not prove the complete snapshot stay read-only.
 for(const [label,edit] of [['missing timestamp',w=>delete w.completedAt],['missing explicit completion',w=>delete w.status124],['missing set slots',w=>w.exercises[0].setDetails.forEach(row=>delete row.slot135)],['mismatched historical summary',w=>w.exercises[0].weight=30],['missing recovery indicator',w=>delete w.deload124],['missing prescription',w=>delete w.prescription126]]){
  const x=structuredClone(legacy222),w=x.workouts.find(w=>w.id===detailId);edit(w);
  const c=await r.trackingRootController216(r.trackingSessionMemory212(x,today,lib),opts),q=await c.reviewLegacyWorkout(detailId);
  ck222(!q.canRecover,label+' withheld');eq222(JSON.parse(q.original),w,label+' original retained');
 }
 const conflictState222=structuredClone(legacy222),p222=conflictState222.plan;
 conflictState222.sessionDrafts[p222.id+'|'+detail222.date]={names:['Bench Press'],rows:[[{weight:30,reps:7,done:true}]],minutes:'15',notes:'Conflicting old draft'};
 const conflictRoot222=await r.trackingRootController216(r.trackingSessionMemory212(conflictState222,today,lib),opts);
 ck222(!(await conflictRoot222.reviewLegacyWorkout(detailId)).canRecover,'record with legacy draft conflict withheld');
 const archived222=structuredClone(legacy222);archived222.v9.archives[archived222.plan.id]=archived222.plan;archived222.plan=null;
 const ar222=await r.trackingRootController216(r.trackingSessionMemory212(archived222,today,lib),opts),arReview222=await ar222.reviewLegacyWorkout(detailId);
 ck222(arReview222.canRecover,'archived record recoverable in original context: '+arReview222.reason);
 const arDone222=await ar222.confirmLegacyWorkout(arReview222,accepted);
 ck222(arDone222.state.plan===null&&arDone222.state.workouts.find(w=>w.id===detailId).snapshot199.model.planId===legacy222.plan.id,'archived recovery never activates program');
 const capped222=structuredClone(legacy222);capped222.workouts.push({id:'later-activity222',date:detail222.date,type:'Strength',minutes:60,xp:0,activity:'Independent workout',notes:'',seq9:3});r.recalc123(capped222);
 const capRoot222=await r.trackingRootController216(r.trackingSessionMemory212(capped222,today,lib),opts),capReview222=await capRoot222.reviewLegacyWorkout(detailId);
 ck222(capReview222.canRecover,'same-day cap does not prevent exact recovery: '+capReview222.reason);
 const capDone222=await capRoot222.confirmLegacyWorkout(capReview222,accepted);
 eq222(r.trackingReward205(capDone222.state,{today}).awards,r.trackingReward205(capped222,{today}).awards,'original same-day chronological XP allocation retained');
 // Stage 20E3a1: profile and preferences never reinterpret historical evidence.
 const ck223=(v,l)=>check(v,'stage 20E3a1 settings '+l),eq223=(a,b,l)=>ck223(JSON.stringify(a)===JSON.stringify(b),l);
 const initial223=structuredClone(redo222.state),ad223=r.trackingSessionMemory212(initial223,today,lib),root223=await r.trackingRootController216(ad223,opts);
 const snap223=root223.snapshot(),saved223=snap223.state;
 const invariant223=(a,b,label)=>{
  for(const k of ['workouts','days','goals','goalHistory','sessionDrafts','plan','legacy135'])eq223(a[k],b[k],label+' preserves '+k);
  for(const k of ['archives','trackingReceipts208','trackingDrafts199'])eq223(a.v9[k],b.v9[k],label+' preserves '+k);
  eq223(r.trackingReward205(a,{today}),r.trackingReward205(b,{today}),label+' preserves awards');
  eq223(r.trackingHistory203(a,{today}),r.trackingHistory203(b,{today}),label+' preserves history');
 };
 const profile223={name:'Sample profile',weightUnit:'lb',heightUnit:'in',profile:{initial:'140.123456',target:'140.123456',height:'64.33333',age:'21',sex:'male',activity:'1.55',duration:'90',start:today}};
 const preferences223={units:{weight:'kg',water:'ml',height:'cm'},distanceUnit:'km',restSeconds:'120',carryDefault:'prescribed',theme:'light',textSize:19,contrast:true};
 const incomplete223=await root223.reviewAccountSettings('profile',{...profile223,profile:null});
 ck223(!JSON.parse(incomplete223.after).profileReady,'name only does not establish a body profile');
 const review223=await root223.reviewAccountSettings('profile',profile223);
 eq223(root223.snapshot().state,saved223,'profile review is read-only');
 ck223(JSON.parse(review223.after).profileReady,'complete adult profile recognized');
 await bad(()=>root223.confirmAccountSettings(review223,false),'profile confirmation required');
 await bad(()=>root223.confirmAccountSettings({...review223},true),'forged profile review rejected');
 const afterProfile223=await root223.confirmAccountSettings(review223,true);
 ck223(afterProfile223.revision===snap223.revision+1,'profile transaction acknowledged');
 ck223(afterProfile223.state.nutrition.initial===140.123456&&afterProfile223.state.nutrition.height===64.33333,'canonical measurements exact');
 ck223(JSON.parse(review223.after).targetsConfigured===JSON.parse(review223.before).targetsConfigured,'profile does not configure targets');
 invariant223(afterProfile223.state,saved223,'profile');
 await bad(()=>root223.confirmAccountSettings(incomplete223,true),'stale profile review rejected');
 const revPreferences223=await root223.reviewAccountSettings('preferences',preferences223);
 eq223(root223.snapshot().state,afterProfile223.state,'preferences review is read-only');
 const afterPrefs223=await root223.confirmAccountSettings(revPreferences223,true);
 ck223(afterPrefs223.revision===afterProfile223.revision+1,'preferences transaction acknowledged');
 eq223(afterPrefs223.state.nutrition,afterProfile223.state.nutrition,'unit changes do not convert stored canonical profile');
 eq223(afterPrefs223.state.units,preferences223.units,'display preference units saved');
 ck223(afterPrefs223.state.restSeconds===120&&afterPrefs223.state.v6.distanceUnit==='km'&&afterPrefs223.state.v9.preferences.carryDefault122==='prescribed','timer, distance and carry defaults saved');
 ck223(afterPrefs223.state.v9.preferences.theme==='light'&&afterPrefs223.state.v9.preferences.textSize===19&&afterPrefs223.state.v9.preferences.contrast===true,'accessibility preferences saved');
 invariant223(afterPrefs223.state,afterProfile223.state,'preferences');
 const convert223=(key,unit,kind)=>r.trackingProfileDisplay223(afterPrefs223.state.nutrition[key],unit,kind);
 const convertedProfile223={...profile223,weightUnit:'kg',heightUnit:'cm',profile:{...profile223.profile,initial:convert223('initial','kg','weight'),target:convert223('target','kg','weight'),height:convert223('height','cm','height')}};
 const same223=await root223.reviewAccountSettings('profile',convertedProfile223);
 ck223(!same223.changed,'unchanged rounded display preserves canonical precision');
 const noWrite223=await root223.confirmAccountSettings(same223,true);
 ck223(noWrite223.revision===afterPrefs223.revision,'no-op preserves revision');
 eq223(noWrite223.state,afterPrefs223.state,'no-op preserves exact bytes');
 await bad(()=>root223.reviewAccountSettings('profile',profile223),'stale measurement units rejected');
 for(const [key,value] of [['initial',''],['initial','0'],['target','-1'],['height','NaN'],['age','17'],['age','21.5'],['sex','invalid'],['activity','1.4'],['duration','731'],['start',r.shiftDate(today,1)]])await bad(()=>root223.reviewAccountSettings('profile',{...convertedProfile223,profile:{...convertedProfile223.profile,[key]:value}}),'reject invalid profile '+key+' '+value);
 for(const [key,value] of [['restSeconds','4'],['restSeconds','901'],['restSeconds','10.5'],['textSize','19'],['theme','blue'],['distanceUnit','m'],['carryDefault','unknown'],['contrast','true'],['units',{...preferences223.units,water:'cups'}]])await bad(()=>root223.reviewAccountSettings('preferences',{...preferences223,[key]:value}),'reject invalid preference '+key);
 await bad(()=>root223.reviewAccountSettings('preferences',{...preferences223,unknown:true}),'unknown field rejected');
 const active223=await root223.openSession(detail222.date);
 await bad(()=>root223.reviewAccountSettings('preferences',preferences223),'session lease blocks settings');
 await root223.closeSession(active223);
 const clear223=await root223.confirmAccountSettings(await root223.reviewAccountSettings('profile',{...convertedProfile223,profile:null}),true);
 ck223(clear223.state.nutrition===null,'explicit clear removes profile only');
 invariant223(clear223.state,afterPrefs223.state,'clear profile');
 const undo223=await root223.confirmRecovery(await root223.reviewRecovery('undo'),accepted);
 eq223(undo223.state.nutrition,afterPrefs223.state.nutrition,'undo restores precise profile');
 const redo223=await root223.confirmRecovery(await root223.reviewRecovery('undo'),accepted);
 ck223(redo223.state.nutrition===null,'redo clears profile again');
 eq223((await ad223.read()).state,redo223.state,'exact acknowledged settings account');
 // Stage 20E3a2a: reviewed user-entered target and cycling changes.
 const ck224=(v,l)=>check(v,'stage 20E3a2a goals '+l),eq224=(a,b,l)=>ck224(JSON.stringify(a)===JSON.stringify(b),l);
 const seed224=structuredClone(two),past224=r.shiftDate(today,-2),past2=r.shiftDate(today,-3),base224=structuredClone(seed224.goals);
 seed224.goalHistory.unshift({date:past2,goals:{...base224,water:93},configured189:true});
 seed224.days[past224]={weight:136,water:66,protein:90};seed224.days[past2]={water:50,targetSnapshot:{...base224,water:93},targetEstimated:false};
 r.manualHydration190(seed224,today,80,today);
 const adapter224=r.trackingSessionMemory212(seed224,today,lib),goalRoot224=await r.trackingRootController216(adapter224,opts),competitor224=await r.trackingRootController216(adapter224,opts),before224=goalRoot224.snapshot(),s224=before224.state;
 const req224={date:today,waterUnit:s224.units.water,targets:Object.fromEntries(Object.entries({...base224,water:110}).map(([k,v])=>[k,String(v)]))};
 const protect224=(a,b,label)=>{
  for(const k of ['workouts','nutrition','sessionDrafts','plan','legacy135'])eq224(a[k],b[k],label+' preserves '+k);
  for(const k of ['archives','trackingReceipts208'])eq224(a.v9[k],b.v9[k],label+' preserves '+k);
  eq224(a.v9.trackingJournal199.drafts,b.v9.trackingJournal199.drafts,label+' preserves verified drafts');
  eq224(r.trackingReward205(a,{today}),r.trackingReward205(b,{today}),label+' preserves all rewards');
  eq224(r.trackingPREvidence202(a,today),r.trackingPREvidence202(b,today),label+' preserves PRs');
  eq224(r.trackingMilitaryEvidence204(a,today),r.trackingMilitaryEvidence204(b,today),label+' preserves CFT');
 };
 const reviewed224=await goalRoot224.reviewAccountSettings('goals',req224),stale224=await competitor224.reviewAccountSettings('goals',req224);
 eq224(goalRoot224.snapshot().state,s224,'review read-only');ck224(JSON.parse(reviewed224.after).effective.water===110,'review shows new effective target');
 ck224(!JSON.parse(reviewed224.before).configured&&JSON.parse(reviewed224.after).configured,'explicit manual goals configure targets without profile');
 await bad(()=>goalRoot224.confirmAccountSettings(reviewed224,false),'goal approval required');
 await bad(()=>goalRoot224.confirmAccountSettings({...reviewed224},true),'forged goal review rejected');
 const manual224=await goalRoot224.confirmAccountSettings(reviewed224,true);
 ck224(manual224.revision===before224.revision+1,'one acknowledged transaction');
 ck224(manual224.state.days[today].hydrationFocusGoal190===s224.days[today].hydrationFocusGoal190,'original hydration cap exact');
 ck224(manual224.state.days[today].targetSnapshot.water===110&&manual224.state.days[today].water===80,'today display target changes not actual water');
 eq224(manual224.state.days[past2],s224.days[past2],'frozen earlier diary untouched');
 eq224(manual224.state.days[past224].targetSnapshot,r.trackingRoutineGoal206(s224,past224),'missing prior snapshot frozen from original effective targets');
 ck224(manual224.state.days[past224].weight===136&&manual224.state.days[past224].protein===90,'prior actuals untouched');
 eq224(manual224.state.goalHistory.filter(x=>x.date<today),s224.goalHistory.filter(x=>x.date<today),'prior dated goals intact');
 ck224(manual224.state.goalHistory.filter(x=>x.date===today).length===1,'unique current-day goal entry');
 protect224(manual224.state,s224,'manual');
 await bad(()=>competitor224.confirmAccountSettings(stale224,true),'competing stale goal review blocked');
 const noOp224=await goalRoot224.confirmAccountSettings(await goalRoot224.reviewAccountSettings('goals',req224),true);
 ck224(noOp224.revision===manual224.revision,'identical manual goal review is no-op');
 for(const [k,v] of [['water','0'],['sleep','25'],['calories',''],['calories','Infinity'],['protein','-1'],['carbs','2001'],['fat','1e2'],['fiber','501']])await bad(()=>goalRoot224.reviewAccountSettings('goals',{...req224,targets:{...req224.targets,[k]:v}}),'invalid goal '+k+' '+v);
 for(const date of [past224,r.shiftDate(today,1)])await bad(()=>goalRoot224.reviewAccountSettings('goals',{...req224,date}),'noncurrent goal date blocked '+date);
 await bad(()=>goalRoot224.reviewAccountSettings('goals',{...req224,waterUnit:'kg'}),'stale water unit rejected');
 const basic224={date:today,planId:manual224.state.plan.id,enabled:true,training:'100',rest:'-100'};
 const bReview224=await goalRoot224.reviewAccountSettings('basic-cycle',basic224);
 ck224(JSON.parse(bReview224.after).effective.calories===base224.calories+100,'training adjustment reviewed');
 const b224=await goalRoot224.confirmAccountSettings(bReview224,true);
 ck224(b224.state.days[today].targetSnapshot.calories===base224.calories+100,'training target snapshot refreshed');
 eq224(b224.state.goalHistory,manual224.state.goalHistory,'cycling does not change dated base targets');
 protect224(b224.state,manual224.state,'basic cycling');
 for(const v of ['501','-501','NaN','1e1',''])await bad(()=>goalRoot224.reviewAccountSettings('basic-cycle',{...basic224,training:v}),'invalid cycling delta '+v);
 await bad(()=>goalRoot224.reviewAccountSettings('basic-cycle',{...basic224,planId:'wrong'}),'stale campaign rejected');
 const train224={calories:'2400',protein:'130',carbs:'290',fat:'80'},rest224={calories:'2300',protein:'130',carbs:'265',fat:'80'},ind224={date:today,planId:b224.state.plan.id,enabled:true,train:train224,rest:rest224};
 const i224=await goalRoot224.confirmAccountSettings(await goalRoot224.reviewAccountSettings('macro-cycle',ind224),true);
 ck224(i224.state.days[today].targetSnapshot.calories===2400,'independent cycling takes priority');
 ck224(i224.state.days[today].targetSnapshot.water===110,'independent cycling preserves nonmacro targets');
 protect224(i224.state,b224.state,'independent cycling');
 await bad(()=>goalRoot224.reviewAccountSettings('macro-cycle',{...ind224,rest:{...rest224,calories:'7000'}}),'macro calorie inconsistency rejected');
 await bad(()=>goalRoot224.reviewAccountSettings('macro-cycle',{...ind224,train:{...train224,protein:'0'}}),'zero macro rejected');
 const off224=await goalRoot224.confirmAccountSettings(await goalRoot224.reviewAccountSettings('macro-cycle',{...ind224,enabled:false,train:null,rest:null}),true);
 ck224(off224.state.days[today].targetSnapshot.calories===base224.calories,'disabling independent cycling restores daily base');
 const undoGoal224=await goalRoot224.confirmRecovery(await goalRoot224.reviewRecovery('undo'),accepted);
 eq224(undoGoal224.state.v10.cycles,i224.state.v10.cycles,'undo exact independent cycle');eq224(undoGoal224.state.days,i224.state.days,'undo exact snapshots');
 const redoGoal224=await goalRoot224.confirmRecovery(await goalRoot224.reviewRecovery('undo'),accepted);
 eq224(redoGoal224.state.v10.cycles,off224.state.v10.cycles,'redo exact disabled cycle');
 protect224(redoGoal224.state,manual224.state,'redo');
 const back224=await goalRoot224.backup();const decoded224=await r.trackingBackupDecode209(back224,{today,library:lib});
 ck224(!r.delta9(decoded224.map,r.trackingPack208(redoGoal224.state,today,lib)).length,'verified backup includes exact goal and cycle evidence');
 const prefsNow224={...preferences223,units:{weight:'kg',water:'ml',height:'cm'}};
 const ml224=await goalRoot224.confirmAccountSettings(await goalRoot224.reviewAccountSettings('preferences',prefsNow224),true);
 const sameWater224={...req224,waterUnit:'ml',targets:{...req224.targets,water:r.trackingGoalWaterDisplay224(110,'ml')}};
 const sameMl224=await goalRoot224.confirmAccountSettings(await goalRoot224.reviewAccountSettings('goals',sameWater224),true);
 ck224(sameMl224.revision===ml224.revision&&sameMl224.state.goals.water===110,'rounded metric display no-op and exact canonical water');
 const activeGoal224=await goalRoot224.openSession(today);
 await bad(()=>goalRoot224.reviewAccountSettings('goals',sameWater224),'active workout lease prevents goal change');
 await goalRoot224.closeSession(activeGoal224);
 const freshRoot224=await r.trackingRootController216(r.trackingSessionMemory212(initial,today,lib),opts);
 await bad(()=>freshRoot224.reviewAccountSettings('basic-cycle',{...basic224,planId:null}),'cycling requires a campaign');
 const futurePlan224=await freshRoot224.reviewRoutine(JSON.stringify(r.aiRoutineExample207(today)),{id:'goal-cycle224',start:today});
 const activated224=await freshRoot224.activateRoutine(futurePlan224,true);
 await bad(()=>freshRoot224.reviewAccountSettings('macro-cycle',{...ind224,planId:activated224.state.plan.id}),'unconfigured sample defaults cannot enable cycling');
 await freshRoot224.confirmAccountSettings(await freshRoot224.reviewAccountSettings('goals',{...req224,waterUnit:activated224.state.units.water}),true);
 const recoveryCycle224=await freshRoot224.confirmAccountSettings(await freshRoot224.reviewAccountSettings('macro-cycle',{...ind224,planId:activated224.state.plan.id}),true);
 ck224(r.trackingRoutineGoal206(recoveryCycle224.state,r.shiftDate(today,1)).calories===2300,'scheduled recovery day independent target');
 ck224(r.trackingRoutineGoal206(recoveryCycle224.state,today).calories===2400,'scheduled training day independent target');
 ck224(r.trackingRoutineGoal206(recoveryCycle224.state,r.shiftDate(today,5)).calories===base224.calories,'outside campaign no independent override');
 const rollover224=await freshRoot224.reviewAccountSettings('goals',req224);
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>freshRoot224.confirmAccountSettings(rollover224,true)),'review cannot cross local midnight');
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>freshRoot224.reviewAccountSettings('goals',req224)),'stale account date cannot issue a goal review');
 // Stage 20E3a2b: synthetic maintenance reference only, never a weight-change prescription.
 const ck225=(v,l)=>check(v,'stage 20E3a2b maintenance '+l),eq225=(a,b,l)=>ck225(JSON.stringify(a)===JSON.stringify(b),l);
 const synth225={initial:170,target:170,height:70,age:30,sex:'male',activity:1.55,duration:90,start:today};
 const seed225=structuredClone(two);seed225.nutrition=null;
 seed225.days[past224]={weight:170,protein:90,water:60};seed225.days[today]={weight:170};r.manualHydration190(seed225,today,80,today);
 const ad225=r.trackingSessionMemory212(seed225,today,lib),root225=await r.trackingRootController216(ad225,opts);
 const req225={date:today,eligible:true,current:true,waterUnit:seed225.units.water,water:'110.123456789',sleep:'8'};
 await bad(()=>root225.reviewAccountSettings('maintenance',req225),'missing body profile cannot estimate');
 const original225=root225.snapshot();
 const p225={name:seed225.name,weightUnit:seed225.units.weight,heightUnit:seed225.units.height,profile:Object.fromEntries(Object.entries(synth225).map(([k,v])=>[k,String(v)]))};
 const savedProfile225=await root225.confirmAccountSettings(await root225.reviewAccountSettings('profile',p225),true);
 eq225(savedProfile225.state.goals,original225.state.goals,'profile save does not calculate targets');
 const s225=savedProfile225.state;
 for(const [field,value] of [['eligible',false],['current',false],['eligible','true'],['current',1],['date',past224],['waterUnit','ml'],['water',''],['water','0'],['sleep','25']])await bad(()=>root225.reviewAccountSettings('maintenance',{...req225,[field]:value}),'invalid or unconfirmed estimator '+field);
 await bad(()=>root225.reviewAccountSettings('maintenance',{...req225,calories:1000}),'external estimate injection rejected');
 const math225=r.trackingMaintenanceEstimate225(s225,req225,today);
 // Independent oracle: Mifflin resting estimate, activity factor, upward kcal rounding,
 // balanced general adult reference distribution, synthetic fixture only.
 const e225=Math.ceil((10*(170*0.45359237)+6.25*(70*2.54)-5*30+5)*1.55/10)*10;
 ck225(math225.calories===e225,'reference energy calculation independently verified');
 ck225(math225.protein===Math.round(e225/20)&&math225.fat===Math.round(e225/30)&&math225.carbs===Math.ceil((e225-4*math225.protein-9*math225.fat)/4)&&math225.fiber===Math.round(e225*.014),'macro allocation and rounding independently verified');
 ck225(math225.water===110.123456789&&math225.sleep===8,'water and sleep are user-entered, not estimated');
 const review225=await root225.reviewAccountSettings('maintenance',req225),comp225=await r.trackingRootController216(ad225,opts),other225=await comp225.reviewAccountSettings('maintenance',req225);
 eq225(root225.snapshot().state,s225,'estimate and review are read-only');
 await bad(()=>root225.confirmAccountSettings(review225,false),'estimate must be approved');
 await bad(()=>root225.confirmAccountSettings({...review225},true),'forged review rejected');
 const saved225=await root225.confirmAccountSettings(review225,true);
 ck225(saved225.revision===savedProfile225.revision+1,'one durable reviewed target update');
 eq225(saved225.state.goals,math225,'reviewed and acknowledged target values match exact estimate');
 eq225(saved225.state.nutrition,s225.nutrition,'profile retained');
 eq225(saved225.state.v9.cycling,s225.v9.cycling,'basic cycle config unchanged');
 eq225(saved225.state.v10.cycles,s225.v10.cycles,'independent cycle config unchanged');
 ck225(saved225.state.days[today].hydrationFocusGoal190===s225.days[today].hydrationFocusGoal190&&saved225.state.days[today].water===80,'frozen hydration cap and actual unchanged');
 eq225(saved225.state.days[past224].targetSnapshot,r.trackingRoutineGoal206(s225,past224),'previous missing diary target frozen from original');
 protect224(saved225.state,s225,'maintenance');
 await bad(()=>comp225.confirmAccountSettings(other225,true),'competing estimator review stale');
 await bad(()=>root225.confirmAccountSettings(review225,true),'applied estimator review cannot replay');
 const preserve225={...req225,water:null,sleep:null};
 const noOp225=await root225.confirmAccountSettings(await root225.reviewAccountSettings('maintenance',preserve225),true);
 ck225(noOp225.revision===saved225.revision,'identical acknowledged estimate is no-op');
 await bad(()=>root225.reviewAccountSettings('maintenance',{...preserve225,water:'100'}),'existing water targets cannot be overwritten by estimate');
 const undo225=await root225.confirmRecovery(await root225.reviewRecovery('undo'),accepted);
 eq225(undo225.state.goalHistory,s225.goalHistory,'undo exact goal history');eq225(undo225.state.days,s225.days,'undo exact diary snapshots');
 const redo225=await root225.confirmRecovery(await root225.reviewRecovery('undo'),accepted);
 eq225(redo225.state.goals,saved225.state.goals,'redo exact reviewed goals');
 const decoded225=await r.trackingBackupDecode209(await root225.backup(),{today,library:lib});
 ck225(!r.delta9(decoded225.map,r.trackingPack208(redo225.state,today,lib)).length,'backup preserves exact reviewed account');
 const stale225=await root225.reviewAccountSettings('maintenance',preserve225);
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>root225.confirmAccountSettings(stale225,true)),'midnight blocks confirmation');
 const pref225={...preferences223,units:{weight:'kg',water:'ml',height:'cm'}};
 const converted225=await root225.confirmAccountSettings(await root225.reviewAccountSettings('preferences',pref225),true);
 const metric225=await root225.reviewAccountSettings('maintenance',{...preserve225,waterUnit:'ml'});
 ck225(!metric225.changed&&converted225.state.goals.water===math225.water,'metric preference retains canonical estimate');
 await bad(()=>root225.confirmAccountSettings(stale225,true),'profile/preferences revision invalidates estimate review');
 const lease225=await root225.openSession(today);await bad(()=>root225.reviewAccountSettings('maintenance',{...preserve225,waterUnit:'ml'}),'session lease fences estimate');await root225.closeSession(lease225);
 // Reject unsupported/unsafe profiles without returning any targets.
 for(const [name,patch] of [['incomplete',{height:null}],['underage',{age:18}],['outside age support',{age:79}],['underweight',{initial:80,target:80}],['outside supported body range',{initial:300,target:300}],['weight loss',{target:160}],['weight gain',{target:180}],['extreme activity',{activity:1.9}],['expired',{start:r.shiftDate(today,-90)}],['future',{start:r.shiftDate(today,1)}],['unknown activity',{activity:1.6}],['unusually low estimate',{sex:'female',initial:110,target:110,height:60,age:55,activity:1.2}]]){
  const x=structuredClone(s225);x.nutrition={...synth225,...patch};x.days={};let threw=false;try{r.trackingMaintenanceEstimate225(x,req225,today)}catch{threw=true}ck225(threw,name+' withheld');
 }
 const conflict225=structuredClone(s225);conflict225.days[today].weight=155;let denied225=false;try{r.trackingMaintenanceEstimate225(conflict225,req225,today)}catch{denied225=true}ck225(denied225,'inconsistent current weight blocked');
 const lower225=structuredClone(saved225.state);lower225.goals.calories=math225.calories+200;lower225.goalHistory.at(-1).goals.calories=lower225.goals.calories;
 let noReduction225=false;try{r.trackingMaintenanceEstimate225(lower225,preserve225,today)}catch{noReduction225=true}ck225(noReduction225,'existing higher target never automatically reduced');
 for(const kind of ['basic','independent','future']){
  const x=structuredClone(saved225.state);
  if(kind==='basic')x.v9.cycling={enabled:true,training:100,rest:0,start:today};
  else x.v10.cycles.push({date:kind==='future'?r.shiftDate(today,1):today,enabled:true,planId:x.plan.id,train:{calories:2400,protein:130,carbs:290,fat:80},rest:{calories:2300,protein:130,carbs:265,fat:80}});
  let denied=false;try{r.trackingMaintenanceEstimate225(x,preserve225,today)}catch{denied=true}ck225(denied,kind+' cycling prevents estimate');
 }
 const female225=structuredClone(s225);female225.nutrition={...synth225,initial:160,target:160,height:66,age:35,sex:'female'};female225.days={};
 const f225=r.trackingMaintenanceEstimate225(female225,req225,today),expectedF225=Math.ceil((10*(160*.45359237)+6.25*(66*2.54)-5*35-161)*1.55/10)*10;
 ck225(f225.calories===expectedF225,'second equation branch verified independently');
 const estimated225=structuredClone(saved225.state);estimated225.days[today].targetEstimated=true;
 let uncertainty225=false;try{r.trackingMaintenanceEstimate225(estimated225,req225,today)}catch{uncertainty225=true}ck225(uncertainty225,'estimated imported personal targets cannot be silently overwritten');
 const conflictingGoals225=structuredClone(saved225.state);conflictingGoals225.goals.water=99;
 let conflicting225=false;try{r.trackingMaintenanceEstimate225(conflictingGoals225,preserve225,today)}catch{conflicting225=true}ck225(conflicting225,'inconsistent canonical targets require separate manual review');
 // Stage 20E3b1a: durable reviewed canonical measurements and hydration.
 const ck226=(v,l)=>check(v,'stage 20E3b1a body diary '+l),eq226=(a,b,l)=>ck226(JSON.stringify(a)===JSON.stringify(b),l);
 const seed226=structuredClone(two);seed226.days={};delete seed226.v9.hydrationFocusStart190;
 seed226.workouts.push({id:'synthetic-focus226',date:today,type:'Focus',minutes:20,activity:'Mobility',notes:'',xp:0});r.recalc123(seed226);
 const ad226=r.trackingSessionMemory212(seed226,today,lib),root226=await r.trackingRootController216(ad226,opts),origin226=root226.snapshot();
 const req226={date:today,action:'save',weightUnit:'lb',waterUnit:'oz',values:{water:'42.25',weight:'170.123456',sleep:'7.25'}};
 const empty226={...req226,values:{water:null,weight:null,sleep:null}};
 const initialNoop226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',empty226),true);
 ck226(initialNoop226.revision===origin226.revision&&!Object.hasOwn(initialNoop226.state.days,today),'all blank no-op creates no day');
 const preHydrationBackup226=await root226.backup();
 const review226=await root226.reviewAccountSettings('body',req226),comp226=await r.trackingRootController216(ad226,opts),other226=await comp226.reviewAccountSettings('body',req226);
 eq226(root226.snapshot().state,origin226.state,'preview read-only');
 ck226(JSON.parse(review226.after).hydrationXP===21.12&&JSON.parse(review226.after).focusXP===41.12,'fractional preview uses cent floor and activity cap');
 await bad(()=>root226.confirmAccountSettings(review226,false),'explicit measurement approval required');
 await bad(()=>root226.confirmAccountSettings({...review226},true),'forged measurement review rejected');
 const first226=await root226.confirmAccountSettings(review226,true),fs=first226.state,fd=fs.days[today];
 ck226(first226.revision===origin226.revision+1&&fd.water===42.25&&fd.weight===170.123456&&fd.sleep===7.25,'canonical actuals one acknowledged transaction');
 ck226(fs.v9.hydrationFocusStart190===today&&fd.hydrationFocusGoal190===100&&fd.waterTrail124.length===1&&fd.waterTrail124[0].focusEligibleBefore190===false,'first current positive log freezes ceiling');
 // Stage 20E3b1b: first-activation account undo/redo; old backups retain
 // the frozen cap but never restore eligibility for unmarked water.
 const ck227=(v,l)=>check(v,'stage 20E3b1b hydration recovery '+l);
 const reviewUndo227=await root226.reviewRecovery('undo');
 ck227(reviewUndo227.hydrationBefore.xp===21.12&&reviewUndo227.hydrationAfter.xp===0&&reviewUndo227.hydrationAfter.suspended===1&&reviewUndo227.hydrationAfter.activation===today,'review explicitly shows suspended cap and XP removal');
 await bad(()=>root226.confirmRecovery(reviewUndo227,{confirmed:true,priorExported:false}),'prior backup required');
 await bad(()=>root226.confirmRecovery({...reviewUndo227},accepted),'forged recovery review rejected');
 const undone227=await root226.confirmRecovery(reviewUndo227,accepted),tomb227=undone227.state.days[today];
 ck227(undone227.revision===first226.revision+1&&tomb227.hydrationFocusGoal190===100&&tomb227.hydrationFocusSuspended190===true,'missing day retains suspended original cap');
 ck227(tomb227.water===undefined&&tomb227.weight===undefined&&tomb227.sleep===undefined&&tomb227.waterTrail124===undefined,'original absent actuals remain absent');
 ck227(r.trackingBodyView226(undone227.state,today,today).hydrationXP===0,'undo removes only first hydration reward');
 eq226(undone227.state.workouts,fs.workouts,'undo leaves activity reward evidence intact');
 await bad(()=>root226.confirmRecovery(reviewUndo227,accepted),'recovery replay rejected');
 const redo227=await root226.confirmRecovery(await root226.reviewRecovery('undo'),accepted);
 eq226(redo227.state.days,fs.days,'redo restores exact first diary and trail');
 ck227(r.trackingBodyView226(redo227.state,today,today).hydrationXP===21.12,'redo recomputes fractional XP once');
 const activeBackup227=await root226.backup();
 const back227=await root226.confirmRecovery(await root226.reviewRecovery('restore',preHydrationBackup226),accepted);
 ck227(back227.state.v9.hydrationFocusStart190===today&&back227.state.days[today].hydrationFocusGoal190===100&&back227.state.days[today].hydrationFocusSuspended190===true,'older verified backup keeps activation plus suspended cap');
 ck227(r.trackingBodyView226(back227.state,today,today).hydrationXP===0,'older backup has no retroactive XP');
 const repeat227=await root226.confirmRecovery(await root226.reviewRecovery('restore',preHydrationBackup226),accepted);
 ck227(repeat227.revision===back227.revision,'repeated older restore is a no-op');
 const undoRestore227=await root226.confirmRecovery(await root226.reviewRecovery('undo'),accepted);
 eq226(undoRestore227.state.days,fs.days,'undo older restore restores exact positive water evidence');
 const redoRestore227=await root226.confirmRecovery(await root226.reviewRecovery('undo'),accepted);
 ck227(redoRestore227.state.days[today].hydrationFocusSuspended190===true&&r.trackingBodyView226(redoRestore227.state,today,today).hydrationXP===0,'redo older restore suspends again');
 const restoredActive227=await root226.confirmRecovery(await root226.reviewRecovery('restore',activeBackup227),accepted);
 eq226(restoredActive227.state.days,fs.days,'verified post-activation backup restores eligibility exactly');
 const afterRecoveryRevision227=restoredActive227.revision;
 eq226(fd.targetSnapshot,r.trackingRoutineGoal206(origin226.state,today),'day receives original effective dated target');
 eq226(fs.workouts,origin226.state.workouts,'workout measurements and activity XP unchanged');
 eq226(fs.goalHistory,origin226.state.goalHistory,'goal history unchanged');
 eq226(fs.v9.trackingReceipts208,origin226.state.v9.trackingReceipts208,'no fabricated notification receipts');
 eq226(r.trackingPREvidence202(fs,today),r.trackingPREvidence202(origin226.state,today),'PR evidence unchanged');
 eq226(r.trackingMilitaryEvidence204(fs,today),r.trackingMilitaryEvidence204(origin226.state,today),'CFT evidence unchanged');
 await bad(()=>comp226.confirmAccountSettings(other226,true),'competing stale review fenced');
 await bad(()=>root226.confirmAccountSettings(review226,true),'review cannot replay');
 const exact226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',req226),true);
 ck226(exact226.revision===afterRecoveryRevision227&&exact226.state.days[today].waterTrail124.length===1,'same water total is no-op, no duplicate XP');
 const secondReq226={...req226,values:{...req226.values,water:'101.5',sleep:'0'}};
 const second226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',secondReq226),true);
 ck226(second226.state.days[today].hydrationFocusGoal190===100&&r.trackingBodyView226(second226.state,today,today).hydrationXP===40&&r.trackingBodyView226(second226.state,today,today).focusXP===60,'original hydration ceiling and combined activity cap');
 ck226(second226.state.days[today].sleep===0,'recorded zero sleep distinct from blank');
 eq226(second226.state.days[today].waterTrail124[0],fd.waterTrail124[0],'prior trail preserved exactly');
 const undoWater226={date:today,action:'undo-water',waterUnit:'oz',weightUnit:'lb'};
 const undoW226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',undoWater226),true);
 ck226(undoW226.state.days[today].water===42.25&&undoW226.state.days[today].sleep===0&&undoW226.state.days[today].weight===170.123456,'water-only undo preserves other actuals');
 const undoFirst226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',undoWater226),true);
 ck226(undoFirst226.state.days[today].water===null&&undoFirst226.state.days[today].hydrationFocusGoal190===100&&undoFirst226.state.days[today].hydrationFocusSuspended190===true&&r.trackingBodyView226(undoFirst226.state,today,today).hydrationXP===0,'first water undo suspends eligibility but keeps frozen cap');
 await bad(()=>root226.reviewAccountSettings('body',undoWater226),'empty water undo rejected');
 const restored226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',req226),true);
 ck226(restored226.state.days[today].hydrationFocusGoal190===100&&!restored226.state.days[today].hydrationFocusSuspended190,'current re-log reuses exact original frozen cap');
 const goalChanged226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('goals',{...req224,targets:{...req224.targets,water:'120'}}),true);
 ck226(goalChanged226.state.days[today].targetSnapshot.water===120&&goalChanged226.state.days[today].hydrationFocusGoal190===100,'new display target cannot raise frozen award');
 const cleared226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',empty226),true);
 ck226(cleared226.state.days[today].water===null&&cleared226.state.days[today].weight===null&&cleared226.state.days[today].sleep===null&&r.trackingBodyView226(cleared226.state,today,today).hydrationXP===0,'explicit clear removes actuals and derived water reward');
 eq226(cleared226.state.days[today].targetSnapshot,goalChanged226.state.days[today].targetSnapshot,'clear retains dated targets');
 const globalUndo226=await root226.confirmRecovery(await root226.reviewRecovery('undo'),accepted);
 eq226(globalUndo226.state.days,goalChanged226.state.days,'account undo of existing eligible edit exact');
 const globalRedo226=await root226.confirmRecovery(await root226.reviewRecovery('undo'),accepted);
 eq226(globalRedo226.state.days,cleared226.state.days,'account redo of clear exact');
 for(const [k,v] of [['weight','0'],['weight','-3'],['weight','1501'],['water','501'],['water','-1'],['water','NaN'],['sleep','25'],['sleep','1e1'],['water','']])await bad(()=>root226.reviewAccountSettings('body',{...req226,values:{...req226.values,[k]:v}}),'invalid measurement '+k+' '+v);
 for(const date of ['2026-02-30',r.shiftDate(today,1)])await bad(()=>root226.reviewAccountSettings('body',{...req226,date}),'invalid or future date rejected');
 await bad(()=>root226.reviewAccountSettings('body',{...req226,waterUnit:'ml'}),'stale units rejected');
 const past226=r.shiftDate(today,-2);
 const oldReq226={...req226,date:past226,values:{water:'65',weight:'169',sleep:'6'}};
 const pastSaved226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',oldReq226),true);
 ck226(pastSaved226.state.days[past226].water===65&&!Object.hasOwn(pastSaved226.state.days[past226],'hydrationFocusGoal190')&&r.trackingBodyView226(pastSaved226.state,past226,today).hydrationXP===0,'past pre-activation entry never earns hydration');
 const pref226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('preferences',{...preferences223,units:{weight:'kg',water:'ml',height:'cm'}}),true);
 const current226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',{...req226,waterUnit:'ml',weightUnit:'kg',values:{water:String(42.25*29.5735295625),weight:String(170.123456*.45359237),sleep:'7.25'}}),true);
 const d226=current226.state.days[today],metric226={...req226,waterUnit:'ml',weightUnit:'kg',values:Object.fromEntries(['water','weight','sleep'].map(k=>[k,r.trackingBodyDisplay226(k,d226[k],current226.state.units)]))};
 const metricNoop226=await root226.confirmAccountSettings(await root226.reviewAccountSettings('body',metric226),true);
 ck226(metricNoop226.revision===current226.revision&&metricNoop226.state.days[today].water===d226.water&&metricNoop226.state.days[today].weight===d226.weight,'rounded metric display round-trips exact canonical actuals');
 const lease226=await root226.openSession(today);await bad(()=>root226.reviewAccountSettings('body',metric226),'active workout blocks diary mutation');await root226.closeSession(lease226);
 const rollover226=await root226.reviewAccountSettings('body',metric226);
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>root226.confirmAccountSettings(rollover226,true)),'midnight invalidates reviewed diary');
 const decoded226=await r.trackingBackupDecode209(await root226.backup(),{today,library:lib});
 ck226(!r.delta9(decoded226.map,r.trackingPack208(root226.snapshot().state,today,lib)).length,'backup exact body diary and water trail');
 // Existing eligible, unmarked and suspended historical records after activation.
 const hist226=structuredClone(seed226),dayA226=r.shiftDate(today,-3),dayB226=r.shiftDate(today,-2),dayC226=r.shiftDate(today,-1);
 hist226.v9.hydrationFocusStart190=dayA226;hist226.v9.trackingReceipts208=['new-hydration-recovery-receipt227'];
 hist226.goalHistory.unshift({date:dayA226,goals:{...hist226.goals,water:90},configured189:true});
 hist226.days[dayA226]={water:50,hydrationFocusGoal190:90};
 hist226.days[dayB226]={water:40};
 hist226.days[dayC226]={water:50,hydrationFocusGoal190:90,hydrationFocusSuspended190:true};
 const histRoot226=await r.trackingRootController216(r.trackingSessionMemory212(hist226,today,lib),opts);
 for(const date of [dayA226,dayB226,dayC226]){
  const q226={...req226,date,values:{water:'60',weight:null,sleep:null}};
  const result=await histRoot226.confirmAccountSettings(await histRoot226.reviewAccountSettings('body',q226),true),view=r.trackingBodyView226(result.state,date,today);
  ck226(view.values.water===60&&view.hydrationXP===(date===dayA226?30:0),'historical correction uses only prior entitlement '+date);
  ck226(view.frozenWater===(date===dayB226?null:90),'historical cap retained '+date);
 }
 const histDone226=histRoot226.snapshot().state;
 ck226(histDone226.days[dayC226].hydrationFocusSuspended190===true,'historical edit cannot unsuspend reward');
 ck226(histDone226.days[dayB226].targetSnapshot.water===90,'historical cycle/base target frozen from dated history');
 const histUndo226=await histRoot226.confirmAccountSettings(await histRoot226.reviewAccountSettings('body',{...undoWater226,date:dayA226}),true);
 ck226(histUndo226.state.days[dayA226].water===50&&r.trackingBodyView226(histUndo226.state,dayA226,today).hydrationXP===25,'historic water undo reconciles prior eligible value');
 // An older backup can contain actual water before reward activation and
 // several dates whose caps were subsequently established.
 const prev227=structuredClone(hist226);delete prev227.v9.hydrationFocusStart190;prev227.v9.trackingReceipts208=['older-hydration-recovery-receipt227'];
 prev227.days[dayA226]={water:12,weight:155,waterTrail124:[{at:dayA226+'T12:00:00.000Z',before:null,after:12}]};
 prev227.days[dayB226]={water:40};delete prev227.days[dayC226];
 const oldRoot227=await r.trackingRootController216(r.trackingSessionMemory212(prev227,today,lib),opts);
 const oldBackup227=await oldRoot227.backup();
 const oldReview227=await histRoot226.reviewRecovery('restore',oldBackup227);
 ck227(oldReview227.hydrationAfter.frozen===2&&oldReview227.hydrationAfter.suspended===2&&oldReview227.hydrationAfter.xp===0,'multiple missing caps retained suspended');
 const oldRestore227=await histRoot226.confirmRecovery(oldReview227,accepted),oldDay227=oldRestore227.state.days[dayA226];
 eq226(oldDay227.waterTrail124,prev227.days[dayA226].waterTrail124,'older actuals and unmarked trail preserved exactly');
 eq226(oldRestore227.state.v9.trackingReceipts208,['older-hydration-recovery-receipt227','new-hydration-recovery-receipt227'],'older restore preserves both old and newer verified receipts');
 ck227(oldDay227.water===12&&oldDay227.weight===155&&oldDay227.hydrationFocusGoal190===90&&oldDay227.hydrationFocusSuspended190===true,'older actuals separate from retained ceiling');
 ck227(!r.trackingBodyView226(oldRestore227.state,dayA226,today).canUndo,'ambiguous legacy water-only undo fenced rather than inventing eligibility');
 ck227(oldRestore227.state.days[dayC226].hydrationFocusGoal190===90&&oldRestore227.state.days[dayC226].hydrationFocusSuspended190===true&&!Object.hasOwn(oldRestore227.state.days[dayC226],'water'),'missing historical day remains metadata-only');
 const historicalEdit227=await histRoot226.confirmAccountSettings(await histRoot226.reviewAccountSettings('body',{...req226,date:dayA226,values:{water:'120',weight:'155',sleep:null}}),true);
 ck227(r.trackingBodyView226(historicalEdit227.state,dayA226,today).hydrationXP===0&&historicalEdit227.state.days[dayA226].hydrationFocusGoal190===90,'historical correction cannot activate suspended restored day');
 const oldPlain227=await oldRoot227.backup(),oldEncrypted227=await oldRoot227.backup('synthetic-backup-password-227');
 const encryptedReview227=await histRoot226.reviewRecovery('restore',oldEncrypted227,'synthetic-backup-password-227');
 ck227(encryptedReview227.encrypted&&encryptedReview227.hydrationAfter.suspended===2&&encryptedReview227.hydrationAfter.xp===0,'encrypted older backup follows same rules');
 await histRoot226.confirmRecovery(encryptedReview227,accepted);
 const repeatedOld227=await histRoot226.reviewRecovery('restore',oldPlain227);
 ck227(!repeatedOld227.changed,'plain and encrypted older recovery are idempotent');
 eq226(histRoot226.snapshot().state.v9.trackingReceipts208,oldRestore227.state.v9.trackingReceipts208,'repeated restores never duplicate notification receipts');
 // Conflicting verified caps and activation dates must not be silently overwritten.
 for(const [field,mutate] of [
  ['cap',x=>x.days[dayA226].hydrationFocusGoal190=95],
  ['activation',x=>x.v9.hydrationFocusStart190=r.shiftDate(dayA226,-1)],
  ['ambiguous eligible trail',x=>{delete x.days[dayA226].hydrationFocusGoal190;x.days[dayA226].waterTrail124=[{at:dayA226+'T12:00:00.000Z',before:null,after:50,focusEligibleBefore190:true}]}]
 ]){
  const conflict=structuredClone(hist226);mutate(conflict);
  const conflictRoot=await r.trackingRootController216(r.trackingSessionMemory212(conflict,today,lib),opts);
  const raw=await conflictRoot.backup(),before=histRoot226.snapshot();
  await bad(()=>histRoot226.reviewRecovery('restore',raw),'reject conflicting '+field);
  eq226(histRoot226.snapshot(),before,'conflicting '+field+' leaves durable state unchanged');
 }
 const relogRoot227=await r.trackingRootController216(r.trackingSessionMemory212(redoRestore227.state,today,lib),opts);
 const raised227=await relogRoot227.confirmAccountSettings(await relogRoot227.reviewAccountSettings('goals',{...req224,targets:{...req224.targets,water:'150'}}),true);
 const reactivated227=await relogRoot227.confirmAccountSettings(await relogRoot227.reviewAccountSettings('body',{...req226,values:{water:'150',sleep:null,weight:null}}),true);
 ck227(raised227.state.days[today].hydrationFocusGoal190===100&&reactivated227.state.days[today].hydrationFocusGoal190===100&&!reactivated227.state.days[today].hydrationFocusSuspended190,'current re-log reuses original cap after restore and goal increase');
 ck227(r.trackingBodyView226(reactivated227.state,today,today).hydrationXP===40&&r.trackingBodyView226(reactivated227.state,today,today).focusXP===60,'re-log shares exact activity-first cap');
 const relogWaterUndo227=await relogRoot227.confirmAccountSettings(await relogRoot227.reviewAccountSettings('body',undoWater226),true);
 ck227(relogWaterUndo227.state.days[today].hydrationFocusSuspended190===true&&r.trackingBodyView226(relogWaterUndo227.state,today,today).hydrationXP===0,'water-only undo cannot revive pre-activation reward');
 // Stage 20E3b2a: actual food entries, additive manual totals, dated copying,
 // explicit completion and source evidence through the same durable root.
 const ck228=(v,l)=>check(v,'stage 20E3b2a food diary '+l),eq228=(a,b,l)=>ck228(JSON.stringify(a)===JSON.stringify(b),l);
 const foodSeed=structuredClone(fs),sourceDate228=r.shiftDate(today,-3);
 const source228={id:'food-source228',name:'Saved label sample',meal:'Lunch',calories:100,protein:10,carbs:12,fat:2,fiber:1,grams:55,time:'12:00',micros:{sodium:12}};
 foodSeed.days[sourceDate228]={foods:[source228],calories:25};foodSeed.v6.completeDays[sourceDate228]=true;
 const foodAdapter=r.trackingSessionMemory212(foodSeed,today,lib),foodRoot=await r.trackingRootController216(foodAdapter,opts),foodOrigin=foodRoot.snapshot();
 const foodValues={calories:'400.5',protein:'25',carbs:'50',fat:'10',fiber:'5'};
 const add228={date:today,action:'add',name:'Lunch sample',meal:'Lunch',values:foodValues};
 const save228=async request=>foodRoot.confirmAccountSettings(await foodRoot.reviewAccountSettings('food',request),true);
 const get228=(snap,date=today)=>r.trackingFoodView228(snap.state,date,today);
 for(const [req,label] of [
  [{date:today,action:'complete',complete:true},'empty day cannot complete'],
  [{...add228,date:r.shiftDate(today,1)},'future date'],
  [{...add228,date:'2026-02-30'},'invalid date'],
  [{...add228,name:' '},'empty name'],
  [{...add228,meal:'Invalid'},'invalid meal'],
  [{...add228,values:{...foodValues,fiber:''}},'blank food nutrient'],
  [{...add228,values:{...foodValues,calories:'NaN'}},'NaN'],
  [{...add228,values:{...foodValues,protein:'1001'}},'out of bounds'],
  [{...add228,values:{...foodValues,calories:'1e3'}},'scientific notation'],
  [{...add228,values:{...foodValues,fat:'-1'}},'negative value'],
  [{...add228,extra:'unknown'},'unexpected property'],
  [{date:today,action:'delete',id:'not-present'},'unknown delete'],
  [{date:today,action:'copy',sourceDate:today},'same-date copy']
 ])await bad(()=>foodRoot.reviewAccountSettings('food',req),label);
 const addReview=await foodRoot.reviewAccountSettings('food',add228);
 eq228(foodRoot.snapshot(),foodOrigin,'preview leaves account unchanged');
 ck228(JSON.parse(addReview.after).totals.calories===400.5,'review contains exact calorie totals');
 await bad(()=>foodRoot.confirmAccountSettings(addReview,false),'explicit consent required');
 await bad(()=>foodRoot.confirmAccountSettings({...addReview},true),'forged review rejected');
 const logged=await foodRoot.confirmAccountSettings(addReview,true),row228=get228(logged).foods[0];
 ck228(logged.revision===foodOrigin.revision+1&&row228.name==='Lunch sample'&&row228.calories===400.5,'one acknowledged food transaction');
 await bad(()=>foodRoot.confirmAccountSettings(addReview,true),'food review replay rejected');
 eq228(logged.state.days[today].water,foodOrigin.state.days[today].water,'hydration actual preserved');
 eq228(logged.state.days[today].waterTrail124,foodOrigin.state.days[today].waterTrail124,'hydration trail preserved');
 eq228(logged.state.days[today].targetSnapshot,foodOrigin.state.days[today].targetSnapshot,'existing target snapshot preserved');
 eq228(logged.state.workouts,foodOrigin.state.workouts,'workouts unchanged');
 eq228(r.trackingReward205(logged.state,{today}),r.trackingReward205(foodOrigin.state,{today}),'derived rewards unchanged');
 const complete228=await save228({date:today,action:'complete',complete:true});
 ck228(get228(complete228).complete&&r.trackingMissions205(complete228.state,today).daily.food,'explicit completion affects mission evidence');
 const completeRepeat=await save228({date:today,action:'complete',complete:true});
 ck228(completeRepeat.revision===complete228.revision,'repeated completion is no-op');
 const editReq={...add228,action:'edit',id:row228.id};
 const editNoop=await save228(editReq);ck228(editNoop.revision===complete228.revision&&get228(editNoop).complete,'unchanged edit retains completion');
 const edited=await save228({...editReq,meal:'Dinner',values:{...foodValues,protein:'30'}});
 ck228(get228(edited).foods[0].id===row228.id&&get228(edited).foods[0].protein===30&&!get228(edited).complete,'edit retains identity and reopens completion');
 const manualReq={date:today,action:'manual',values:{calories:'35.125',protein:'3.5',carbs:null,fat:null,fiber:'0'}};
 const manual228=await save228(manualReq);
 ck228(get228(manual228).manual.calories===35.125&&get228(manual228).manual.carbs===null&&get228(manual228).manual.fiber===0,'manual totals preserve fractions blank and zero');
 ck228(get228(manual228).totals.calories===435.63&&get228(manual228).totals.protein===33.5,'individual and manual totals share existing totals engine');
 const copy228=await save228({date:today,action:'copy',sourceDate:sourceDate228}),copyFood=get228(copy228).foods[1];
 ck228(copyFood.id!==source228.id&&copyFood.id!==row228.id&&copyFood.copiedFrom228.date===sourceDate228&&copyFood.copiedFrom228.id===source228.id,'copy has new identity and source reference');
 eq228(copyFood.micros,source228.micros,'source micronutrient evidence preserved');
 ck228(copyFood.grams===55&&copyFood.time==='12:00'&&get228(copy228).manual.calories===35.125,'copy preserves source serving and excludes prior manual totals');
 eq228(copy228.state.days[sourceDate228],foodOrigin.state.days[sourceDate228],'copy leaves original date exactly unchanged');
 ck228(copy228.state.v6.completeDays[sourceDate228]===true,'copy leaves source completion intact');
 const sourcedReq={date:today,action:'edit',id:copyFood.id,name:copyFood.name,meal:'Other',values:Object.fromEntries(Object.keys(foodValues).map(k=>[k,String(copyFood[k])]))};
 await bad(()=>foodRoot.reviewAccountSettings('food',{...sourcedReq,values:{...sourcedReq.values,protein:'11'}}),'source-aware edit cannot rewrite nutrients');
 const moved=await save228(sourcedReq);eq228(get228(moved).foods[1],{...copyFood,meal:'Other'},'meal-only edit preserves source and quantities');
 await bad(()=>foodRoot.reviewAccountSettings('food',{...manualReq,values:{...manualReq.values,calories:'15000'}}),'combined total limit blocks overflow');
 const deleted=await save228({date:today,action:'delete',id:row228.id});
 ck228(get228(deleted).foods.length===1&&get228(deleted).foods[0].id===copyFood.id,'delete removes selected entry only');
 const undoFood=await foodRoot.confirmRecovery(await foodRoot.reviewRecovery('undo'),accepted);
 eq228(undoFood.state.days,moved.state.days,'account undo restores exact food evidence');
 const redoFood=await foodRoot.confirmRecovery(await foodRoot.reviewRecovery('undo'),accepted);
 eq228(redoFood.state.days,deleted.state.days,'account redo removes only selected entry');
 const foodBackup=await foodRoot.backup();const decodedFood=await r.trackingBackupDecode209(foodBackup,{today,library:lib});
 ck228(!r.delta9(decodedFood.map,r.trackingPack208(redoFood.state,today,lib)).length,'food backup exact round trip');
 const leaseFood=await foodRoot.openSession(today);await bad(()=>foodRoot.reviewAccountSettings('food',manualReq),'open session fences mutation');await foodRoot.closeSession(leaseFood);
 const staleFood=await foodRoot.reviewAccountSettings('food',manualReq),compFood=await r.trackingRootController216(foodAdapter,opts);
 await compFood.confirmAccountSettings(await compFood.reviewAccountSettings('food',{...manualReq,values:{...manualReq.values,protein:'9'}}),true);
 await bad(()=>foodRoot.confirmAccountSettings(staleFood,true),'competing revision rejected');await foodRoot.refresh(true);
 const dayFood=await foodRoot.reviewAccountSettings('food',manualReq);
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>foodRoot.confirmAccountSettings(dayFood,true)),'midnight fences food confirmation');
 const pastFood=await save228({...add228,date:r.shiftDate(today,-2),name:'Past sample'});
 ck228(get228(pastFood,r.shiftDate(today,-2)).foods.length===1&&get228(pastFood,r.shiftDate(today,-2)).targetEstimated===true,'historical entry freezes original estimated target');
 // Stage 20E3b2b: reusable source snapshots and exact amount corrections.
 const ck229=(v,l)=>check(v,'stage 20E3b2b reusable foods '+l),eq229=(a,b,l)=>ck229(JSON.stringify(a)===JSON.stringify(b),l);
 const date229=today,root229=foodRoot,save229=async req=>root229.confirmAccountSettings(await root229.reviewAccountSettings('food-library',{date:date229,...req}),true),view229=snap=>r.trackingFoodLibraryView229(snap.state,date229,today);
 const before229=root229.snapshot(),srcRow229=before229.state.days[today].foods[0];
 const favorite229=await save229({action:'favorite-save',foodId:srcRow229.id}),fav229=view229(favorite229).favorites.at(-1);
 ck229(fav229.id!==srcRow229.id&&fav229.favoriteOrigin229.id===srcRow229.id&&fav229.grams===55,'favorite snapshots original portion with independent identity');
 eq229(fav229.micros,srcRow229.micros,'favorite retains known micronutrients');
 eq229(favorite229.state.days,before229.state.days,'saving favorite leaves actual diary untouched');
 const favAgain229=await save229({action:'favorite-save',foodId:srcRow229.id});
 ck229(favAgain229.revision===favorite229.revision,'same measured favorite is a no-op');
 const renamed229=await save229({action:'favorite-edit',id:fav229.id,name:'Reusable lunch',meal:'Dinner'});
 ck229(view229(renamed229).favorites.at(-1).name==='Reusable lunch'&&view229(renamed229).favorites.at(-1).id===fav229.id,'favorite rename retains identity');
 const customReq229={action:'custom-save',id:null,name:'Reference label',meal:'Lunch',grams:'100',values:{calories:'250',protein:'20',carbs:'30',fat:'5',fiber:'2'},micros:{sodium:'100',potassium:null,calcium:'0'}};
 for(const [request,label] of [
  [{...customReq229,grams:'0'},'zero mass rejected'],
  [{...customReq229,values:{...customReq229.values,fiber:''}},'unknown macro not zero'],
  [{...customReq229,micros:{bogus:'1'}},'unknown micronutrient key'],
  [{...customReq229,micros:{sodium:'30001'}},'micronutrient bound'],
  [{...customReq229,name:' '},'blank source name'],
  [{action:'recipe-save',id:null,name:'Bad',servings:'0',ingredientIds:[srcRow229.id]},'invalid recipe servings'],
  [{action:'recipe-save',id:null,name:'Bad',servings:'2',ingredientIds:[srcRow229.id,srcRow229.id]},'duplicate ingredient identities'],
  [{action:'source-log',kind:'custom',id:'unknown',amount:'50',meal:'Lunch'},'unknown source']
 ])await bad(()=>root229.reviewAccountSettings('food-library',{date:today,...request}),label);
 const customReview229=await root229.reviewAccountSettings('food-library',{date:today,...customReq229});
 eq229(root229.snapshot(),renamed229,'custom review is read-only');
 await bad(()=>root229.confirmAccountSettings({...customReview229},true),'forged source review denied');
 await bad(()=>root229.confirmAccountSettings(customReview229,false),'explicit approval required');
 const customSaved229=await root229.confirmAccountSettings(customReview229,true),custom229=view229(customSaved229).custom.at(-1);
 ck229(custom229.grams===100&&custom229.micros.sodium===100&&custom229.micros.calcium===0&&!Object.hasOwn(custom229.micros,'potassium'),'explicit zero vs unknown detailed nutrients');
 await bad(()=>root229.confirmAccountSettings(customReview229,true),'source review replay denied');
 const noChange229=await save229({...customReq229,id:custom229.id});
 ck229(noChange229.revision===customSaved229.revision,'identical custom source is no-op');
 const loggedCustom229=await save229({action:'source-log',kind:'custom',id:custom229.id,amount:'75',meal:'Lunch'}),rowCustom229=loggedCustom229.state.days[today].foods.at(-1);
 ck229(rowCustom229.calories===187.5&&rowCustom229.protein===15&&rowCustom229.grams===75&&rowCustom229.micros.sodium===75&&rowCustom229.micros.calcium===0&&!Object.hasOwn(rowCustom229.micros,'potassium'),'custom gram scaling is exact and unknown micros stay absent');
 ck229(r.trackingFoodSourceRowOK229(rowCustom229),'immutable reference row validates');
 const sourceEdited229=await save229({...customReq229,id:custom229.id,values:{...customReq229.values,calories:'300'}});
 eq229(sourceEdited229.state.days[today].foods.at(-1),rowCustom229,'editing catalog does not rewrite logged portions');
 const deletedCustom229=await save229({action:'source-delete',kind:'custom',id:custom229.id});
 ck229(!deletedCustom229.state.v9.customFoods[custom229.id]&&r.trackingFoodSourceRowOK229(deletedCustom229.state.days[today].foods.at(-1)),'deleting catalog keeps independently verified source');
 const corrected229=await save229({action:'source-portion',id:rowCustom229.id,amount:'125',meal:'Dinner'}),correctedRow229=corrected229.state.days[today].foods.at(-1);
 ck229(correctedRow229.id===rowCustom229.id&&correctedRow229.calories===312.5&&correctedRow229.grams===125&&correctedRow229.micros.sodium===125,'correction scales original immutable catalog reference, not changed catalog or old portion');
 eq229(correctedRow229.source229,rowCustom229.source229,'original reference is unchanged by correction');
 const correctedAgain229=await save229({action:'source-portion',id:rowCustom229.id,amount:'125',meal:'Dinner'});
 ck229(correctedAgain229.revision===corrected229.revision,'same corrected quantity is no-op');
 const favoriteLog229=await save229({action:'source-log',kind:'favorite',id:fav229.id,amount:'0.5',meal:'Snack'}),favRow229=favoriteLog229.state.days[today].foods.at(-1);
 ck229(favRow229.calories===srcRow229.calories*.5&&favRow229.grams===27.5&&favRow229.micros.sodium===6,'favorite scales exact original measured portion');
 const recipeReq229={action:'recipe-save',id:null,name:'Batch sample',servings:'2',ingredientIds:[rowCustom229.id,favRow229.id]};
 const recipeSave229=await save229(recipeReq229),recipe229=view229(recipeSave229).recipes.at(-1);
 eq229(recipe229.ingredients,[correctedRow229,favRow229],'recipe retains exact ingredient snapshots');
 const corruptRecipe229=structuredClone(recipeSave229.state);corruptRecipe229.v6.recipes.at(-1).ingredients[0].calories++;
 await bad(()=>r.trackingPack208(corruptRecipe229,today,lib),'inconsistent frozen recipe ingredient source blocks storage');
 const catalogBackup229=await root229.backup();

 const recipeLog229=await save229({action:'source-log',kind:'recipe',id:recipe229.id,amount:'1.5',meal:'Dinner'}),recipeRow229=recipeLog229.state.days[today].foods.at(-1);
 ck229(recipeRow229.calories===(correctedRow229.calories+favRow229.calories)*.75&&recipeRow229.micros.sodium===(125+6)*.75,'recipe aggregates then scales once without repeated rounding');
 ck229(recipeRow229.micros.calcium===0&&recipeRow229.partialMicros137.includes('calcium')&&!Object.hasOwn(recipeRow229.micros,'potassium'),'recipe partial vs unknown vs zero coverage retained');
 const recipeEdit229=await save229({action:'recipe-save',id:recipe229.id,name:'New recipe label',servings:'3',ingredientIds:null});
 eq229(view229(recipeEdit229).recipes.at(-1).ingredients,recipe229.ingredients,'recipe metadata edit preserves ingredients');
 eq229(recipeEdit229.state.days[today].foods.at(-1),recipeRow229,'recipe edit does not rewrite actual portions');
 const recipeDelete229=await save229({action:'source-delete',kind:'recipe',id:recipe229.id});
 const recipeCorrect229=await save229({action:'source-portion',id:recipeRow229.id,amount:'1',meal:'Lunch'});
 ck229(recipeCorrect229.state.days[today].foods.at(-1).calories===(correctedRow229.calories+favRow229.calories)*.5,'recipe correction uses original batch after catalog deletion');
 const sameRecipe229=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq229(sameRecipe229.state.days,recipeDelete229.state.days,'undo source correction restores original recipe portion');
 const redoRecipe229=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq229(redoRecipe229.state.days,recipeCorrect229.state.days,'redo restores exact corrected portion');
 const catalogDelete229=await save229({action:'source-delete',kind:'favorite',id:fav229.id});
 ck229(!catalogDelete229.state.favorites.some(f=>f.id===fav229.id)&&r.trackingFoodSourceRowOK229(catalogDelete229.state.days[today].foods.find(f=>f.id===favRow229.id)),'delete favorite preserves logged source row');
 const copyDate229=r.shiftDate(today,-1),copyReq229={date:copyDate229,action:'copy',sourceDate:today};
 const crossCopy229=await root229.confirmAccountSettings(await root229.reviewAccountSettings('food',copyReq229),true),copiedSource229=crossCopy229.state.days[copyDate229].foods.find(f=>f.copiedFrom228?.id===recipeRow229.id);
 ck229(copiedSource229.id!==recipeRow229.id&&r.trackingFoodSourceRowOK229(copiedSource229),'copied source row retains valid original reference and independent identity');
 const editCopy229=await root229.confirmAccountSettings(await root229.reviewAccountSettings('food-library',{date:copyDate229,action:'source-portion',id:copiedSource229.id,amount:'1.25',meal:'Other'}),true);
 ck229(editCopy229.state.days[copyDate229].foods.find(f=>f.id===copiedSource229.id).calories===(correctedRow229.calories+favRow229.calories)*.625,'copied historical row scales immutable source');
 eq229(editCopy229.state.days[today],catalogDelete229.state.days[today],'historical correction does not change original current day');
 const restoreCatalog229=await root229.confirmRecovery(await root229.reviewRecovery('restore',catalogBackup229),accepted);
 ck229(restoreCatalog229.state.v6.recipes.some(f=>f.id===recipe229.id)&&restoreCatalog229.state.favorites.some(f=>f.id===fav229.id),'older verified backup restores exact reusable catalog');
 const sortedDays229=x=>Object.entries(x).sort(([a],[b])=>a.localeCompare(b));
 eq229(sortedDays229(restoreCatalog229.state.days),sortedDays229(recipeSave229.state.days),'older backup restores exact dated records independently of key iteration order');
 const undoCatalog229=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq229(sortedDays229(undoCatalog229.state.days),sortedDays229(editCopy229.state.days),'undo older catalog restoration recovers both dated portions exactly');

 eq229(catalogDelete229.state.workouts,before229.state.workouts,'workouts unchanged across library transactions');
 ck229(catalogDelete229.state.days[today].hydrationFocusGoal190===before229.state.days[today].hydrationFocusGoal190,'hydration cap unchanged');
 eq229(r.trackingReward205(catalogDelete229.state,{today}),r.trackingReward205(before229.state,{today}),'XP unchanged');
 const raw229=await root229.backup(),decoded229=await r.trackingBackupDecode209(raw229,{today,library:lib});
 ck229(!r.delta9(decoded229.map,r.trackingPack208(root229.snapshot().state,today,lib)).length,'immutable sources survive exact backup round trip');
 for(const k of ['calories','portion229','source229']){
  const damaged=structuredClone(catalogDelete229.state),row=damaged.days[today].foods.find(f=>f.id===recipeRow229.id);
  if(k==='source229')row.source229.base=99;else row[k]++;
  await bad(()=>r.trackingPack208(damaged,today,lib),'tampered '+k+' blocks storage');
 }
 for(const [amount,label] of [['0','zero'],['-1','negative'],['NaN','NaN'],['20.01','too large']])await bad(()=>root229.reviewAccountSettings('food-library',{date:today,action:'source-portion',id:recipeRow229.id,amount,meal:'Lunch'}),'invalid amount '+label);
 await bad(()=>root229.reviewAccountSettings('food-library',{date:today,action:'source-portion',id:srcRow229.id,amount:'1',meal:'Lunch'}),'legacy unverified row cannot be scaled');
 const stale229=await root229.reviewAccountSettings('food-library',{date:today,action:'favorite-save',foodId:srcRow229.id});
 const competitor229=await r.trackingRootController216(foodAdapter,opts);
 await competitor229.confirmAccountSettings(await competitor229.reviewAccountSettings('food-library',{date:today,...customReq229}),true);
 await bad(()=>root229.confirmAccountSettings(stale229,true),'competing revision blocks source review');
 await root229.refresh(true);
 const midnight229=await root229.reviewAccountSettings('food-library',{date:today,action:'favorite-save',foodId:srcRow229.id});
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>root229.confirmAccountSettings(midnight229,true)),'local date rollover blocks source confirmation');
 const open229=await root229.openSession(today);
 await bad(()=>root229.reviewAccountSettings('food-library',{date:today,...customReq229}),'active workout lease fences catalog write');
 await root229.closeSession(open229);
 // Stage 20E3b2c: meal scheduling, grocery quantities, atomic transfer and recovery.
 const ck230=(v,l)=>check(v,'stage 20E3b2c meal plan '+l),eq230=(a,b,l)=>ck230(JSON.stringify(a)===JSON.stringify(b),l);
 const future230=r.shiftDate(today,2),later230=r.shiftDate(today,3),save230=async req=>root229.confirmAccountSettings(await root229.reviewAccountSettings('meal-plan',req),true);
 const setupFav230=await save229({action:'favorite-save',foodId:srcRow229.id});
 const setupManual230=await save228({date:today,action:'add',name:'Unweighed ingredient',meal:'Lunch',values:{calories:'100',protein:'10',carbs:'5',fat:'2',fiber:'0'}});
 const unknownRow230=setupManual230.state.days[today].foods.at(-1);
 const setupUnknown230=await save229({action:'favorite-save',foodId:unknownRow230.id});
 const unknownFav230=setupUnknown230.state.favorites.at(-1);
 const setupRecipe230=await save229({action:'recipe-save',id:null,name:'Mixed mass recipe',servings:'2',ingredientIds:[srcRow229.id,unknownRow230.id]});
 const catalog230=r.trackingFoodLibraryView229(root229.snapshot().state,today,today),custom230=catalog230.custom.at(-1),favorite230=catalog230.favorites.find(x=>x.favoriteOrigin229?.id===srcRow229.id),recipe230=catalog230.recipes.at(-1);
 const add230={date:future230,action:'add',kind:'custom',id:custom230.id,amount:'75',meal:'Lunch',time:'12:30'};
 const base230=root229.snapshot(),review230=await root229.reviewAccountSettings('meal-plan',add230);
 eq230(root229.snapshot(),base230,'preview is read only');
 await bad(()=>root229.confirmAccountSettings({...review230},true),'forged meal review blocked');
 await bad(()=>root229.confirmAccountSettings(review230,false),'meal review requires consent');
 const added230=await root229.confirmAccountSettings(review230,true),item230=added230.state.v9.mealPlans[future230].at(-1);
 ck230(item230.grams===75&&item230.calories===187.5&&item230.planned230===true,'source-based measured portion');
 eq230(added230.state.days,base230.state.days,'future schedule leaves actual diary untouched');
 eq230(r.trackingReward205(added230.state,{today}),r.trackingReward205(base230.state,{today}),'future schedule leaves XP untouched');
 await bad(()=>root229.confirmAccountSettings(review230,true),'meal review replay');
 const view230=r.trackingMealPlanView230(added230.state,future230,today);
 ck230(view230.selected.actual===null&&view230.selected.totals.calories===187.5,'future planned totals are separate from actual');
 const g230=r.trackingMealGrocery230(added230.state,future230,later230);
 ck230(g230.some(f=>f.name===custom230.name&&f.grams===75&&f.unweighedPortions===0),'known grocery mass is exact');
 for(const [req,label] of [[{...add230,time:'24:00'},'invalid time'],[{...add230,amount:'0'},'invalid portion'],[{...add230,meal:'Unknown'},'invalid meal'],[{...add230,date:'2026-02-30'},'invalid date'],[{...add230,id:'unknown'},'missing source'],[{date:future230,action:'eat',id:item230.id},'future transfer'],[{date:future230,action:'copy',id:item230.id,destination:future230},'same date copy']])await bad(()=>root229.reviewAccountSettings('meal-plan',req),label);
 for(const [a,b] of [[later230,future230],[future230,r.shiftDate(future230,31)],['bad',future230]])await bad(()=>r.trackingMealGrocery230(added230.state,a,b),'invalid grocery range');
 const addF230=await save230({...add230,kind:'favorite',id:favorite230.id,amount:'1.5'}),f230=addF230.state.v9.mealPlans[future230].at(-1);
 const addR230=await save230({...add230,kind:'recipe',id:recipe230.id,amount:'1'}),rr230=addR230.state.v9.mealPlans[future230].at(-1);
 ck230(f230.calories===favorite230.calories*1.5&&rr230.source229.kind==='recipe','favorite and recipe sources scale');
 ck230(r.trackingMealGrocery230(addR230.state,future230,future230).length>=2,'recipe expands grocery ingredients');
 ck230(!Object.hasOwn(rr230,'grams')&&r.trackingMealGrocery230(addR230.state,future230,future230).some(x=>x.unweighedPortions===.5),'mixed recipe retains unknown mass separately');
 const u230=await save230({...add230,kind:'favorite',id:unknownFav230.id,amount:'1.5'}),ur230=u230.state.v9.mealPlans[future230].at(-1);
 ck230(!Object.hasOwn(ur230,'grams')&&r.trackingMealGrocery230(u230.state,future230,future230).some(x=>x.unweighedPortions>=1.5),'unweighed favorite retains unknown mass');
 const damaged230=structuredClone(u230.state);delete damaged230.v9.mealPlans[future230].at(-1).planned230;await bad(()=>r.trackingPack208(damaged230,today,lib),'unknown mass without verified plan marker rejected');
 const edit230={date:future230,action:'edit',id:item230.id,destination:future230,amount:'75',meal:'Lunch',time:'12:30'};
 const same230=await save230(edit230);
 ck230(same230.revision===u230.revision,'identical scheduled edit is no-op');
 await save229({action:'source-delete',kind:'custom',id:custom230.id});
 const moved230=await save230({...edit230,destination:later230,amount:'100',meal:'Dinner',time:'18:15'}),m230=moved230.state.v9.mealPlans[later230].at(-1);
 ck230(m230.id===item230.id&&m230.calories===250&&m230.grams===100&&m230.time==='18:15'&&!moved230.state.v9.mealPlans[future230].some(x=>x.id===item230.id),'move corrects portion from immutable deleted catalog');
 eq230(m230.source229,item230.source229,'source reference preserved');
 const copied230=await save230({date:later230,action:'copy',id:m230.id,destination:today}),copy230=copied230.state.v9.mealPlans[today].at(-1);
 ck230(copy230.id!==m230.id&&copy230.copiedPlan230.id===m230.id&&copy230.calories===m230.calories,'copy creates independent identity');
 const completed230=await save228({date:today,action:'complete',complete:true});
 const priorBackup230=await root229.backup(),prior230=root229.snapshot();
 const eatReq230={date:today,action:'eat',id:copy230.id},eatReview230=await root229.reviewAccountSettings('meal-plan',eatReq230);
 eq230(root229.snapshot(),prior230,'transfer preview is read only');
 const eaten230=await root229.confirmAccountSettings(eatReview230,true),actual230=eaten230.state.days[today].foods.at(-1);
 ck230(actual230.id!==copy230.id&&actual230.plannedFrom230.id===copy230.id&&actual230.plannedFrom230.date===today&&actual230.time===copy230.time&&actual230.calories===copy230.calories&&!Object.hasOwn(actual230,'planned230'),'actual transfer has new identity and retained provenance');
 ck230(!(eaten230.state.v9.mealPlans[today]??[]).some(x=>x.id===copy230.id)&&eaten230.state.v6.completeDays[today]!==true,'transfer atomically removes plan and reopens completion');
 eq230(eaten230.state.days[today].foods.slice(0,-1),prior230.state.days[today].foods,'existing entries untouched');
 eq230(r.trackingReward205(eaten230.state,{today}).totals,r.trackingReward205(prior230.state,{today}).totals,'transfer preserves XP totals');
 eq230(eaten230.state.days[today].waterTrail124,prior230.state.days[today].waterTrail124,'transfer preserves hydration trail');
 await bad(()=>root229.confirmAccountSettings(eatReview230,true),'transfer replay blocked');
 await bad(()=>root229.reviewAccountSettings('meal-plan',eatReq230),'already consumed plan cannot be transferred again');
 const dupe230=structuredClone(eaten230.state);dupe230.days[today].foods.push({...structuredClone(actual230),id:'duplicate-transfer230'});await bad(()=>r.trackingPack208(dupe230,today,lib),'duplicate transfer provenance rejected');
 const coexist230=structuredClone(eaten230.state);(coexist230.v9.mealPlans[today]??=[]).push(copy230);await bad(()=>r.trackingPack208(coexist230,today,lib),'same planned and transferred item rejected');
 const undo230=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq230(undo230.state.v9.mealPlans[today],prior230.state.v9.mealPlans[today],'undo restores planned entry');
 eq230(undo230.state.days[today].foods,prior230.state.days[today].foods,'undo removes transferred entry');
 const redo230=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq230(redo230.state.days[today].foods,eaten230.state.days[today].foods,'redo restores actual entry once');
 ck230(!redo230.state.v9.mealPlans[today]?.some(x=>x.id===copy230.id),'redo removes plan once');
 const restored230=await root229.confirmRecovery(await root229.reviewRecovery('restore',priorBackup230),accepted);
 eq230(restored230.state.v9.mealPlans[today],prior230.state.v9.mealPlans[today],'backup restores exact planned row');
 eq230(restored230.state.days[today].foods,prior230.state.days[today].foods,'backup does not retain later food transfer');
 const fresh230=await save230(eatReq230);
 const copiedActual230=await save228({date:r.shiftDate(today,-1),action:'copy',sourceDate:today});
 ck230(!copiedActual230.state.days[r.shiftDate(today,-1)].foods.at(-1).plannedFrom230,'actual diary copy does not duplicate active transfer identity');
 const rm230=await save230({date:future230,action:'delete',id:f230.id});
 ck230(!rm230.state.v9.mealPlans[future230].some(x=>x.id===f230.id)&&rm230.state.v9.mealPlans[future230].some(x=>x.id===rr230.id),'delete affects selected planned item only');
 const stale230=await root229.reviewAccountSettings('meal-plan',{date:future230,action:'delete',id:rr230.id});
 await save230({date:later230,action:'delete',id:m230.id});
 await bad(()=>root229.confirmAccountSettings(stale230,true),'stale plan review rejected');
 const midnight230=await root229.reviewAccountSettings('meal-plan',{date:future230,action:'delete',id:rr230.id});
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>root229.confirmAccountSettings(midnight230,true)),'midnight rejects meal confirmation');
 const lease230=await root229.openSession(today);
 await bad(()=>root229.reviewAccountSettings('meal-plan',{date:future230,action:'delete',id:rr230.id}),'workout lease rejects meal review');
 await root229.closeSession(lease230);
 // Stage 20E3b2d: searchable saved references and explicitly reviewed imports.
 const ck231=(v,l)=>check(v,'stage 20E3b2d catalog '+l),eq231=(a,b,l)=>ck231(JSON.stringify(a)===JSON.stringify(b),l);
 const source231={code:'0123456789012',product_name:'Label drink',brands:'Sample',nutriments:{'energy-kcal_100g':48,proteins_100g:'2',carbohydrates_100g:9,fat_100g:0}};
 const parsed231=r.trackingCatalogProduct231(source231,source231.code);
 ck231(parsed231.key===source231.code&&parsed231.values.fiber===null&&parsed231.values.fat===0,'code, unknown fiber and known zero preserved');
 ck231(r.trackingCatalogProduct231(source231,'123456789012')?.key===source231.code,'leading-zero GTIN representation accepted');
 ck231(r.trackingCatalogProduct231(source231,'9999999999999')===null,'mismatched product code rejected');
 for(const [key,val] of [['proteins_100g',null],['fat_100g',-1],['carbohydrates_100g',101],['fiber_100g','bad'],['energy-kcal_100g',Infinity],['energy-kcal_100g',1001]])ck231(r.trackingCatalogProduct231({...source231,nutriments:{...source231.nutriments,[key]:val}})===null,'malformed nutrient rejected '+key);
 const kj231=structuredClone(source231);delete kj231.nutriments['energy-kcal_100g'];kj231.nutriments.energy_100g=418.4;ck231(Math.abs(r.trackingCatalogProduct231(kj231).values.calories-100)<1e-10,'explicit kJ converts to kcal');
 const initial231=root229.snapshot(),find231=r.trackingCatalogLocal231(initial231.state,'chicken breast'),generic231=find231.find(x=>x.kind==='candidate').candidate;
 ck231(generic231.name==='Chicken breast, cooked'&&generic231.values.protein===31,'local common food search works without network');
 ck231(r.trackingCatalogLocal231(initial231.state,'Unweighed ingredient').some(x=>x.kind==='favorite'),'local saved food search');
 for(const raw of ['','  ','x'.repeat(101),'abc\u0000def'])await bad(()=>r.trackingCatalogLocal231(initial231.state,raw),'invalid local search');
 for(const raw of ['123','123456789012345','a2345678'])await bad(()=>r.trackingCatalogLocal231(initial231.state,raw,true),'invalid barcode');
 const import231={date:today,action:'catalog-import',candidate:generic231,basis:'g',fiber:null,meal:'Lunch'};
 const review231=await root229.reviewAccountSettings('food-library',import231);
 eq231(root229.snapshot(),initial231,'review is read only');
 await bad(()=>root229.confirmAccountSettings({...review231},true),'forged import rejected');
 await bad(()=>root229.confirmAccountSettings(review231,false),'unapproved import rejected');
 const genericSaved231=await root229.confirmAccountSettings(review231,true),genericRow231=genericSaved231.state.favorites.at(-1);
 ck231(genericRow231.grams===100&&genericRow231.catalog231.provider==='generic'&&genericRow231.protein===31,'generic snapshot saved with mass and source');
 eq231(genericSaved231.state.days,initial231.state.days,'save reference does not log actual intake');
 eq231(r.trackingReward205(genericSaved231.state,{today}),r.trackingReward205(initial231.state,{today}),'save reference preserves reward evidence');
 ck231((await save229(import231)).revision===genericSaved231.revision,'identical reference no-op');
 await bad(()=>root229.confirmAccountSettings(review231,true),'import review replay blocked');
 for(const [req,label] of [[{...import231,basis:'ml'},'generic volume rejected'],[{...import231,candidate:{...generic231,values:{...generic231.values,protein:99}}},'generic tampering blocked'],[{...import231,fiber:'1'},'known fiber cannot be overwritten'],[{...import231,candidate:parsed231,basis:'ml',fiber:null},'unknown fiber must be explicitly verified'],[{...import231,candidate:parsed231,basis:'ml',fiber:'101'},'invalid verified fiber'],[{...import231,candidate:parsed231,basis:'unknown',fiber:'0'},'unknown basis rejected']])await bad(()=>root229.reviewAccountSettings('food-library',req),label);
 const offReq231={...import231,candidate:parsed231,basis:'ml',fiber:'0'},offSaved231=await save229(offReq231),offRow231=offSaved231.state.favorites.at(-1);
 ck231(!Object.hasOwn(offRow231,'grams')&&offRow231.catalog231.basis==='ml'&&offRow231.catalog231.fiberReviewed===true&&offRow231.fiber===0,'volume reference does not invent grams, verified label zero retained');
 ck231(r.trackingCatalogLocal231(offSaved231.state,'123456789012',true).some(x=>x.id===offRow231.id),'saved barcode works offline with leading zeros');
 const log231=await save229({action:'source-log',kind:'favorite',id:offRow231.id,amount:'2.5',meal:'Lunch'}),logged231=log231.state.days[today].foods.at(-1);
 ck231(logged231.calories===120&&logged231.protein===5&&!Object.hasOwn(logged231,'grams')&&logged231.source229.items[0].catalog231.key===offRow231.catalog231.key,'volume serving scaling and frozen catalog identity');
 const plan231=await save230({date:future230,action:'add',kind:'favorite',id:offRow231.id,amount:'2',meal:'Lunch',time:'12:00'}),planned231=plan231.state.v9.mealPlans[future230].at(-1);
 ck231(!Object.hasOwn(planned231,'grams')&&planned231.source229.items[0].catalog231.basis==='ml','planned volume reference preserves unknown mass');
 const backup231=await root229.backup(),decoded231=await r.trackingBackupDecode209(backup231,{today,library:lib});
 ck231(!r.delta9(decoded231.map,r.trackingPack208(plan231.state,today,lib)).length,'catalog source and plan roundtrip in backup');
 const changed231=structuredClone(plan231.state);changed231.favorites.find(f=>f.id===offRow231.id).grams=100;await bad(()=>r.trackingPack208(changed231,today,lib),'volume reference falsely labeled mass rejected');
 const altered231=structuredClone(plan231.state);altered231.days[today].foods.at(-1).source229.items[0].catalog231.basis='g';await bad(()=>r.trackingPack208(altered231,today,lib),'corrupted immutable volume provenance rejected');
 const delete231=await save229({action:'source-delete',kind:'favorite',id:offRow231.id});
 const correct231=await save229({action:'source-portion',id:logged231.id,amount:'1.5',meal:'Lunch'});
 ck231(correct231.state.days[today].foods.at(-1).calories===72&&!Object.hasOwn(correct231.state.days[today].foods.at(-1),'grams'),'correction from deleted original volume reference');
 eq231(correct231.state.days[today].foods.at(-1).source229,logged231.source229,'original catalog reference remains exact');
 const undo231=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq231(undo231.state.days[today].foods,delete231.state.days[today].foods,'undo correction restores original source row');
 const reimport231=await save229({...offReq231,candidate:{...parsed231,values:{...parsed231.values,calories:50}}});
 ck231(reimport231.state.favorites.at(-1).id!==offRow231.id&&reimport231.state.favorites.at(-1).calories===50,'updated label creates independent reference');
 eq231(reimport231.state.days[today].foods.at(-1),logged231,'new external label does not rewrite prior entry');
 // Stage 20E3b2e: manual nutrients, supplements, photos and library files.
 const ck232=(v,l)=>check(v,'stage 20E3b2e nutrition '+l),eq232=(a,b,l)=>ck232(JSON.stringify(a)===JSON.stringify(b),l);
 const save232=async req=>root229.confirmAccountSettings(await root229.reviewAccountSettings('nutrition-extra',{date:today,...req}),true);
 const values232=Object.fromEntries(r.nutrientFields().map(([k])=>[k,null])),initial232=root229.snapshot(),view232=x=>r.trackingNutritionExtraView232(x.state,today,today);
 const microReq232={action:'micros',values:{...values232,sodium:'100',calcium:'0'}};
 const rev232=await root229.reviewAccountSettings('nutrition-extra',{date:today,...microReq232});
 eq232(root229.snapshot(),initial232,'review does not write');
 await bad(()=>root229.confirmAccountSettings({...rev232},true),'forged nutrition review');
 await bad(()=>root229.confirmAccountSettings(rev232,false),'explicit consent required');
 const micro232=await root229.confirmAccountSettings(rev232,true),report232=view232(micro232);
 ck232(micro232.state.days[today].micros.sodium===100&&micro232.state.days[today].micros.calcium===0&&!Object.hasOwn(micro232.state.days[today].micros,'potassium'),'known zero vs unknown');
 ck232(report232.nutrients.find(x=>x.key==='sodium').manual===100&&report232.nutrients.find(x=>x.key==='sodium').foodTotal!==100,'manual totals and food contribution stay separate');
 eq232(micro232.state.days[today].foods,initial232.state.days[today].foods,'source portions unchanged');
 eq232(micro232.state.days[today].waterTrail124,initial232.state.days[today].waterTrail124,'hydration unchanged');
 eq232(r.trackingReward205(micro232.state,{today}).totals,r.trackingReward205(initial232.state,{today}).totals,'XP totals unchanged');
 ck232((await save232(microReq232)).revision===micro232.revision,'identical nutrient review no-op');
 await bad(()=>root229.confirmAccountSettings(rev232,true),'replay rejected');
 for(const [req,label] of [[{action:'micros',values:{...values232,sodium:'-1'}},'negative nutrient'],[{action:'micros',values:{...values232,sodium:'30001'}},'bound'],[{action:'micros',values:{sodium:'1'}},'missing fields'],[{action:'targets',values:{...values232,calcium:'0'}},'zero target'],[{action:'targets',values:{...values232,calcium:'NaN'}},'invalid target'],[{...microReq232,date:future230},'future manual nutrition']])await bad(()=>root229.reviewAccountSettings('nutrition-extra',{date:today,...req}),label);
 const targets232=await save232({action:'targets',values:{...values232,calcium:'1000'}});
 ck232(view232(targets232).nutrients.find(n=>n.key==='calcium').target===1000,'explicit personal target');
 eq232(targets232.state.days,micro232.state.days,'targets do not rewrite dated totals');
 const cleared232=await save232({action:'micros',values:values232});
 ck232(!Object.hasOwn(cleared232.state.days[today],'micros')&&view232(cleared232).nutrients.find(x=>x.key==='calcium').manual===null,'clear returns to unknown');
 const suppReq232={action:'supplement-save',id:null,name:'Label sample',dose:'Recorded amount',time:'08:00'};
 const supp232=await save232(suppReq232),suppRow232=view232(supp232).supplements.at(-1);
 ck232(suppRow232.name==='Label sample'&&suppRow232.dose==='Recorded amount'&&suppRow232.time==='08:00','record supplement without inferring nutrition');
 eq232(supp232.state.days,cleared232.state.days,'supplement not counted as intake or hydration');
 for(const [req,label] of [[{...suppReq232,name:' '},'blank name'],[{...suppReq232,dose:'x'.repeat(81)},'overlong dose'],[{...suppReq232,time:'24:00'},'invalid time'],[{...suppReq232,id:'not-found'},'missing edited record'],[{...suppReq232,date:future230},'future supplement']])await bad(()=>root229.reviewAccountSettings('nutrition-extra',{date:today,...req}),label);
 const corrected232=await save232({...suppReq232,id:suppRow232.id,dose:'Corrected recorded amount',time:'09:30'});
 ck232(view232(corrected232).supplements.at(-1).id===suppRow232.id&&view232(corrected232).supplements.at(-1).time==='09:30','edit retains supplement identity');
 const sameSupp232=await save232({...suppReq232,id:suppRow232.id,dose:'Corrected recorded amount',time:'09:30'});
 ck232(sameSupp232.revision===corrected232.revision,'same supplement edit no-op');
 const image232='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAACAAIDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDZooorwD1T/9k=';
 const photos232=await save232({action:'photo-add',meal:'Lunch',images:[image232,image232]});
 const attached232=view232(photos232).photos;
 ck232(attached232.length===2&&attached232[0].id!==attached232[1].id&&attached232.every(x=>x.meal==='Lunch'&&x.data===image232),'multiple reference photos retain distinct identities and bytes');
 eq232(photos232.state.days,corrected232.state.days,'photo does not infer nutrition or modify day');
 for(const req of [{action:'photo-add',meal:'Lunch',images:[]},{action:'photo-add',meal:'Unknown',images:[image232]},{action:'photo-add',meal:'Lunch',images:['https://example.com/a.jpg']},{action:'photo-add',meal:'Lunch',images:['data:image/jpeg;base64,AA==']},{action:'photo-add',meal:'Lunch',images:Array(21).fill(image232)}])await bad(()=>root229.reviewAccountSettings('nutrition-extra',{date:today,...req}),'invalid photo request');
 const backup232=await root229.backup(),decoded232=await r.trackingBackupDecode209(backup232,{today,library:lib});
 ck232(!r.delta9(decoded232.map,r.trackingPack208(photos232.state,today,lib)).length,'photo and nutrient backup exact roundtrip');
 const removed232=await save232({action:'photo-delete',id:attached232[0].id});
 ck232(view232(removed232).photos.length===1&&view232(removed232).photos[0].id===attached232[1].id,'only selected photo removed');
 const undo232=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq232(view232(undo232).photos,attached232,'undo restores original photo bytes');
 const redo232=await root229.confirmRecovery(await root229.reviewRecovery('undo'),accepted);
 eq232(view232(redo232).photos,view232(removed232).photos,'redo deletes exactly one photo');
 const restored232=await root229.confirmRecovery(await root229.reviewRecovery('restore',backup232),accepted);
 eq232(view232(restored232).photos,attached232,'restore preserves photos');
 const deleted232=await save232({action:'supplement-delete',id:suppRow232.id});
 ck232(!view232(deleted232).supplements.some(x=>x.id===suppRow232.id),'selected supplement delete');
 const food232={id:'library232-origin',name:'Imported measured food',meal:'Lunch',time:'12:00',grams:100,calories:100,protein:10,carbs:10,fat:2,fiber:1,micros:{sodium:20}};
 const libReq232={action:'library-import',raw:JSON.stringify({format:'VICEFIT-food-v1',foods:[food232]})};
 const imported232=await save232(libReq232),imp232=Object.values(imported232.state.v9.customFoods).find(f=>f.name===food232.name);
 ck232(imp232.id!==food232.id&&imp232.micros.sodium===20&&imp232.grams===100,'library adds independent reference with nutrient evidence');
 eq232(imported232.state.days,deleted232.state.days,'library import does not modify actual diary');
 ck232(Object.entries(deleted232.state.v9.customFoods).every(([k,f])=>JSON.stringify(imported232.state.v9.customFoods[k])===JSON.stringify(f)),'existing references unchanged');
 for(const raw of ['bad','{"format":"wrong","foods":[]}',JSON.stringify({format:'VICEFIT-food-v1',foods:[{...food232,grams:0}]}),JSON.stringify({format:'VICEFIT-food-v1',foods:[{...food232,micros:{sodium:-1}}]})])await bad(()=>root229.reviewAccountSettings('nutrition-extra',{date:today,action:'library-import',raw}),'invalid library rejected atomically');
 const stale232=await root229.reviewAccountSettings('nutrition-extra',{date:today,...suppReq232});await save232({action:'targets',values:values232});
 await bad(()=>root229.confirmAccountSettings(stale232,true),'stale nutrition review blocked');
 const midnight232=await root229.reviewAccountSettings('nutrition-extra',{date:today,...suppReq232});
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>root229.confirmAccountSettings(midnight232,true)),'date rollover guard');
 const lease232=await root229.openSession(today);await bad(()=>root229.reviewAccountSettings('nutrition-extra',{date:today,...suppReq232}),'active session lease guard');await root229.closeSession(lease232);
 const wk232=view232(root229.snapshot()).week;ck232(wk232.logged>=1&&wk232.complete<=wk232.logged&&wk232.targetDays<=wk232.days&&wk232.consumed>=0,'weekly report counts actual and completed days separately');
 // Stage 20E3c: standalone activities, recovery and missions via reviewed root writes.
 const ck233=(v,l)=>check(v,'stage 20E3c activity '+l),eq233=(a,b,l)=>ck233(JSON.stringify(a)===JSON.stringify(b),l);
 const seed233=structuredClone(root229.snapshot().state);seed233.workouts=[];seed233.v6.runs=[];seed233.v6.checkins={};seed233.v7??={};seed233.v7.missions=[];seed233.v9.trackingReceipts208=[];
 const adapter233=r.trackingSessionMemory212(seed233,today,lib),root233=await r.trackingRootController216(adapter233,opts),initial233=root233.snapshot();
 const save233=async req=>root233.confirmAccountSettings(await root233.reviewAccountSettings('training-activity',{date:today,...req}),true),view233=(x,date=today)=>r.trackingActivityView233(x.state,date,today);
 const reps233={action:'activity-save',id:null,kind:'reps',type:'Strength',activity:'Pull-ups',count:'11',notes:'Fixture'};
 const rev233=await root233.reviewAccountSettings('training-activity',{date:today,...reps233});
 eq233(root233.snapshot(),initial233,'preview is read only');
 await bad(()=>root233.confirmAccountSettings({...rev233},true),'forged activity review');
 await bad(()=>root233.confirmAccountSettings(rev233,false),'explicit consent required');
 const first233=await root233.confirmAccountSettings(rev233,true),w233=first233.state.workouts.at(-1);
 ck233(w233.rep182===11&&w233.minutes===0&&w233.xp===5.5&&view233(first233).day.Strength===5.5,'half point per recorded repetition');
 ck233(view233(first233).totals.sessions===0&&view233(first233).totals.extraReps===11,'additional fitness does not count as a session');
 eq233(first233.state.days,initial233.state.days,'repetition activity preserves food and frozen hydration');
 await bad(()=>root233.confirmAccountSettings(rev233,true),'replay denied');
 const plank233=await save233({...reps233,activity:'Plank',count:'9'}),plankW233=plank233.state.workouts.at(-1);
 ck233(plankW233.xp===4.5&&view233(plank233).totals.extraPlankSeconds===9&&view233(plank233).totals.extraReps===11,'plank seconds separate from rep counts');
 const minute233={action:'activity-save',id:null,kind:'minutes',type:'Strength',activity:'Weight training',count:'55',notes:''};
 const strength233=await save233(minute233),strengthW233=strength233.state.workouts.at(-1);
 ck233(strengthW233.xp===50&&view233(strength233).day.Strength===60&&view233(strength233).totals.sessions===1,'shared daily Strength cap');
 const capped233=await save233({...reps233,activity:'Squats',count:'20'}),capW233=capped233.state.workouts.at(-1);
 ck233(capW233.xp===0&&view233(capped233).day.Strength===60,'additional reps beyond cap recorded without XP');
 const updated233=await save233({...reps233,id:w233.id,count:'1'});
 ck233(updated233.state.workouts.find(w=>w.id===w233.id).xp===.5&&updated233.state.workouts.find(w=>w.id===strengthW233.id).xp===55&&view233(updated233).day.Strength===60,'same-day reallocation after edit');
 const delete233=await save233({action:'activity-delete',id:strengthW233.id});
 ck233(view233(delete233).day.Strength===15&&delete233.state.workouts.find(w=>w.id===capW233.id).xp===10,'deletion reallocates released XP');
 const undo233=await root233.confirmRecovery(await root233.reviewRecovery('undo'),accepted);
 eq233(undo233.state.workouts,updated233.state.workouts,'undo exact activity and XP reversal');
 const redo233=await root233.confirmRecovery(await root233.reviewRecovery('undo'),accepted);
 eq233(redo233.state.workouts,delete233.state.workouts,'redo exact deleted state');
 for(const [req,label] of [[{...reps233,count:'0'},'zero count'],[{...reps233,count:'1.5'},'fractional count'],[{...reps233,count:'10001'},'rep count limit'],[{...reps233,type:'Cardio'},'rep type'],[{...reps233,activity:'Other'},'unsupported exercise'],[{...minute233,count:'241'},'duration limit'],[{...minute233,id:w233.id},'mode conversion'],[{...minute233,activity:' '},'blank activity'],[{...reps233,date:future230},'future action'],[{action:'activity-delete',id:'unknown'},'unknown deletion']])await bad(()=>root233.reviewAccountSettings('training-activity',{date:today,...req}),label);
 const focusReq233={...minute233,type:'Focus',activity:'Breathing practice',count:'40'};
 const focus233=await save233(focusReq233),vFocus233=view233(focus233);
 ck233(vFocus233.day.activityFocusXP===40&&vFocus233.day.Focus<=60&&vFocus233.day.hydrationXP<=20,'shared Focus and water cap');
 eq233(focus233.state.days,initial233.state.days,'focus does not mutate hydration evidence');
 const back233=await save233({...minute233,date:r.shiftDate(today,-2),type:'Cardio',activity:'Cycling',count:'12'});
 ck233(view233(back233,r.shiftDate(today,-2)).day.Cardio===12&&view233(back233).day.Focus===vFocus233.day.Focus,'historical edit isolated by date');
 eq233(back233.state.v9.trackingReceipts208,focus233.state.v9.trackingReceipts208,'backdated activity produces no notification');
 const mission233=await save233({action:'mission-save',index:null,name:'Activity mission',kind:'workouts',target:'2'});
 const um233=view233(mission233).missions.custom[0];ck233(um233.count===1&&!um233.done,'mission excludes additional fitness and earlier dates');
 const beforeHabits233=r.trackingReward205(mission233.state,{today}).totals;
 const checkin233=await save233({action:'checkin-save',energy:'2',soreness:'4'});
 ck233(view233(checkin233).checkin.energy===2&&view233(checkin233).missions.daily.recovery,'recorded recovery evidence');
 const rest233=await save233({action:'rest',rest:true});
 ck233(view233(rest233).rest&&view233(rest233).missions.monthly.rest>=1,'rest evidence saved');
 eq233(r.trackingReward205(rest233.state,{today}).totals,beforeHabits233,'mission and recovery grant no XP');
 const editMission233=await save233({action:'mission-save',index:0,name:'Recovery mission',kind:'recovery',target:'1'});
 ck233(view233(editMission233).missions.custom[0].done&&editMission233.state.v7.missions[0].start===today,'edited mission retains start and derives actual habits');
 const sameMission233=await save233({action:'mission-save',index:0,name:'Recovery mission',kind:'recovery',target:'1'});ck233(sameMission233.revision===editMission233.revision,'identical mission edit no-op');
 const clear233=await save233({action:'checkin-clear'});
 ck233(!view233(clear233).missions.custom[0].done&&!view233(clear233).missions.daily.recovery,'removing check-in reverses mission progress');
 const removeMission233=await save233({action:'mission-delete',index:0});
 ck233(view233(removeMission233).missions.custom.length===0,'mission removed without altering logs');
 const unsetRest233=await save233({action:'rest',rest:false});ck233(!view233(unsetRest233).rest,'rest flag reversible');
 for(const [req,label] of [[{action:'checkin-save',energy:'0',soreness:'2'},'invalid energy'],[{action:'checkin-save',energy:'3',soreness:'6'},'invalid soreness'],[{action:'rest',rest:'true'},'boolean rest'],[{action:'mission-save',index:null,name:'x',kind:'reps',target:'1'},'invalid mission metric'],[{action:'mission-save',index:null,name:'',kind:'food',target:'1'},'empty mission'],[{action:'mission-save',index:null,name:'x',kind:'food',target:'366'},'mission target limit'],[{action:'mission-delete',index:9},'missing mission']])await bad(()=>root233.reviewAccountSettings('training-activity',{date:today,...req}),label);
 const afterBackup233=await root233.backup(),decoded233=await r.trackingBackupDecode209(afterBackup233,{today,library:lib});
 ck233(!r.delta9(decoded233.map,r.trackingPack208(unsetRest233.state,today,lib)).length,'backup roundtrip for activities and receipts');
 const stale233=await root233.reviewAccountSettings('training-activity',{date:today,...reps233});
 await save233({action:'checkin-save',energy:'3',soreness:'3'});
 await bad(()=>root233.confirmAccountSettings(stale233,true),'stale review rejected');
 const midnight233=await root233.reviewAccountSettings('training-activity',{date:today,...reps233});
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>root233.confirmAccountSettings(midnight233,true)),'date rollover guard');
 const lease233=await root233.openSession(today);await bad(()=>root233.reviewAccountSettings('training-activity',{date:today,...reps233}),'active workout lease guard');await root233.closeSession(lease233);
 // A clean account must award a new-session milestone once, atomically with save.
 const noticeSeed233=structuredClone(seed233);delete noticeSeed233.v9.militaryTests204;noticeSeed233.v6.tests=[];
 const noticeRoot233=await r.trackingRootController216(r.trackingSessionMemory212(noticeSeed233,today,lib),opts);
 const noticeReview233=await noticeRoot233.reviewAccountSettings('training-activity',{date:today,...minute233,type:'Cardio',activity:'Walking / rucking',count:'5'});
 const noticePre233=noticeRoot233.snapshot(),noticeSaved233=await noticeRoot233.confirmAccountSettings(noticeReview233,true);
 ck233(noticeReview233.notices.some(n=>n.includes('first'))&&noticeSaved233.state.v9.trackingReceipts208.some(n=>JSON.parse(n)[2]==='first'),'first session has atomic milestone receipt');
 const nUndo233=await noticeRoot233.confirmRecovery(await noticeRoot233.reviewRecovery('undo'),accepted);
 ck233(nUndo233.state.workouts.length===0&&nUndo233.state.v9.trackingReceipts208.length>=noticeSaved233.state.v9.trackingReceipts208.length,'undo preserves receipt history');
 const again233=await noticeRoot233.reviewAccountSettings('training-activity',{date:today,...minute233,type:'Cardio',activity:'Walking / rucking',count:'5'});
 ck233(!again233.notices.some(n=>n.includes('first')),'re-earned milestone cannot notify twice');
 // Stage 20E3d independent run journal and utility timer gate.
 const ck234=(v,l)=>check(v,'stage 20E3d run/timer '+l),eq234=(a,b,l)=>ck234(JSON.stringify(a)===JSON.stringify(b),l);
 const seed234=structuredClone(noticeSeed233),priorDate234=r.shiftDate(today,-1);let n234=0;
 const root234=await r.trackingRootController216(r.trackingSessionMemory212(seed234,today,lib),{today,library:lib,now:()=>Date.now(),newToken:()=>('run234-'+(++n234))});
 const initial234=root234.snapshot(),unit234=initial234.state.v6.distanceUnit??'mi',factor234=unit234==='km'?1.609344:1;
 const req234={action:'save',id:null,date:today,distance:String(factor234),seconds:'600',unit:unit234,includeXP:true,separate:false};
 const save234=async req=>root234.confirmAccountSettings(await root234.reviewAccountSettings('run-journal',req),true);
 const review234=await root234.reviewAccountSettings('run-journal',req234);
 eq234(root234.snapshot(),initial234,'review read-only');
 await bad(()=>root234.confirmAccountSettings({...review234},true),'forged run review rejected');
 await bad(()=>root234.confirmAccountSettings(review234,false),'explicit consent required');
 const first234=await root234.confirmAccountSettings(review234,true),run234=first234.state.v6.runs[0],w234=first234.state.workouts[0];
 ck234(run234.miles===1&&run234.seconds===600&&w234.runId123===run234.id&&w234.minutes===10&&w234.xp===10,'manual run stored with one linked Cardio award');
 eq234(first234.state.days,initial234.state.days,'all hydration and diary evidence unchanged');
 await bad(()=>root234.confirmAccountSettings(review234,true),'review cannot replay');
 await bad(()=>root234.reviewAccountSettings('run-journal',req234),'duplicate run rejected');
 await bad(()=>root234.reviewAccountSettings('run-journal',{...req234,distance:String(factor234*1.1)}),'similar cardio requires explicit distinct run assertion');
 const separate234=await save234({...req234,distance:String(factor234*1.1),separate:true});
 ck234(separate234.state.workouts.length===2&&separate234.state.v6.runs.length===2,'explicit distinct run linked independently');
 const noXP234=await save234({...req234,id:run234.id,includeXP:false});
 ck234(noXP234.state.v6.runs.length===2&&noXP234.state.workouts.length===1,'removing XP retains run');
 const move234=await save234({...req234,id:run234.id,date:priorDate234});
 ck234(move234.state.v6.runs.find(x=>x.id===run234.id).date===priorDate234&&move234.state.workouts.find(x=>x.runId123===run234.id).date===priorDate234,'date correction moves linked evidence exactly');
 const unchanged234=await save234({...req234,id:run234.id,date:priorDate234});
 ck234(unchanged234.revision===move234.revision,'unchanged run review no-op');
 const deleted234=await save234({action:'delete',id:run234.id,date:priorDate234});
 ck234(!deleted234.state.v6.runs.some(x=>x.id===run234.id)&&!deleted234.state.workouts.some(x=>x.runId123===run234.id),'deletion removes one linked award');
 const undo234=await root234.confirmRecovery(await root234.reviewRecovery('undo'),accepted);
 eq234(undo234.state.v6.runs,move234.state.v6.runs,'undo restores exact runs');
 eq234(undo234.state.workouts,move234.state.workouts,'undo restores exact activity allocation');
 const redo234=await root234.confirmRecovery(await root234.reviewRecovery('undo'),accepted);
 eq234(redo234.state.v6.runs,deleted234.state.v6.runs,'redo restores deletion');
 const t234=Date.now()-300000,points234=[{lat:0,lon:0,t:t234,acc:5},{lat:0,lon:.004,t:t234+180000,acc:5}];
 const gpsReq234={action:'gps',id:null,date:today,points:points234,includeXP:false,separate:false};
 const gps234=await save234(gpsReq234),gpsRun234=gps234.state.v6.runs.at(-1);
 ck234(gpsRun234.route.length===2&&gpsRun234.seconds===180&&gpsRun234.miles>0&&gps234.state.workouts.length===redo234.state.workouts.length,'GPS measurement derived from accepted points with no extra XP');
 const keep234=await save234({...req234,id:gpsRun234.id,includeXP:false,distance:String(+((gpsRun234.miles*factor234).toFixed(5))),seconds:String(gpsRun234.seconds)});
 eq234(keep234.state.v6.runs.at(-1),gpsRun234,'unchanged rounded distance preserves exact GPS route');
 const changed234=await save234({...req234,id:gpsRun234.id,includeXP:false,distance:String(+((gpsRun234.miles*factor234).toFixed(5))),seconds:'181'});
 ck234(!Object.hasOwn(changed234.state.v6.runs.at(-1),'route')&&!Object.hasOwn(changed234.state.v6.runs.at(-1),'splits'),'distance or duration correction removes stale route and splits');
 for(const [req,label] of [[{...gpsReq234,points:[points234[0]]},'insufficient GPS points'],[{...gpsReq234,points:[points234[0],{...points234[1],acc:80}]},'GPS accuracy'],[{...gpsReq234,points:[points234[0],{...points234[1],t:Date.now()+60000}]},'future GPS sample'],[{...gpsReq234,date:priorDate234},'GPS date mismatch'],[{...req234,seconds:'30',distance:'.01'},'subminute XP'],[{...req234,seconds:'1'},'implausible pace'],[{...req234,distance:'0'},'zero distance'],[{...req234,unit:'wrong'},'wrong units'],[{...req234,date:r.shiftDate(today,1)},'future run'],[{...req234,includeXP:'true'},'strict boolean XP']])await bad(()=>root234.reviewAccountSettings('run-journal',req),label);
 const midnight234=await root234.reviewAccountSettings('run-journal',{...req234,distance:String(factor234*.5),seconds:'400',includeXP:false});
 await bad(()=>r.withDay190(r.shiftDate(today,1),()=>root234.confirmAccountSettings(midnight234,true)),'date rollover blocks run save');
 const lease234=await root234.openSession(today);await bad(()=>root234.reviewAccountSettings('run-journal',req234),'open session fences run');await root234.closeSession(lease234);
 const backup234=await root234.backup(),decoded234=await r.trackingBackupDecode209(backup234,{today,library:lib});
 ck234(!r.delta9(decoded234.map,r.trackingPack208(root234.snapshot().state,today,lib)).length,'run journal backup roundtrip');
 let timer234=r.trackingUtilityTimer234(null,'start',1000,{rounds:'2',work:'10',rest:'5'});
 ck234(r.intervalStatus(timer234,11000).phase==='Recovery','interval phase boundary');
 timer234=r.trackingUtilityTimer234(timer234,'pause',13000);ck234(r.intervalStatus(timer234,23000).left===3,'paused timer does not advance');
 timer234=r.trackingUtilityTimer234(timer234,'resume',23000);ck234(r.intervalStatus(timer234,26000).phase==='Work','resumed timer advances without counting paused time');
 ck234(r.intervalStatus(timer234,36000).done,'timer completes once elapsed');
 ck234(r.trackingUtilityTimer234(timer234,'clear',36000)===null,'clear timer');
 eq234(root234.snapshot().state.days,initial234.state.days,'timer and run corrections preserve all diary measurements');
 const prefsBefore234=root234.snapshot(),dashReq234={accent:'amber',compactHome:true,backupDays:7};
 const dash234=await root234.confirmAccountSettings(await root234.reviewAccountSettings('dashboard',dashReq234),true);
 ck234(dash234.state.v9.preferences.accent==='amber'&&dash234.state.v9.preferences.compactHome===true&&dash234.state.v9.preferences.backupDays124===7,'dashboard and backup reminder preferences saved');
 eq234(dash234.state.workouts,prefsBefore234.state.workouts,'dashboard preferences preserve workout evidence');
 eq234(dash234.state.days,prefsBefore234.state.days,'dashboard preferences preserve diary');
 const dashRepeat234=await root234.confirmAccountSettings(await root234.reviewAccountSettings('dashboard',dashReq234),true);ck234(dashRepeat234.revision===dash234.revision,'dashboard no-op');
 await bad(()=>root234.reviewAccountSettings('dashboard',{...dashReq234,backupDays:8}),'unsupported reminder interval');
 const linkedSeed234=structuredClone(first234.state);linkedSeed234.workouts[0].planRun124=run234.id;delete linkedSeed234.workouts[0].runId123;
 let plannedBlocked234=false;try{r.trackingRunChange234(linkedSeed234,{...req234,id:run234.id},today,()=> 'unused')}catch{plannedBlocked234=true}ck234(plannedBlocked234,'planned run correction fenced');
 // Stage 20E4: frozen legacy utility state and strict primary utility checkpoints.
 const ck235=(v,l)=>check(v,'stage 20E4 '+l),now235=Date.now(),empty235={gps:null,interval:null,rest:null};
 // The capture-phase gate should admit only the separately verified primary
 // controller while the legacy account is fenced, never a global unlock.
 const eventGate235={exclusive:false,ready:false,busy:false,recovery:false,timer:false,primary:false};
 for(const type of ['click','submit','change','input']){
  ck235(r.trackingEventBlocked235(type,eventGate235),'legacy '+type+' blocked during protection');
  ck235(!r.trackingEventBlocked235(type,{...eventGate235,primary:true,busy:true}),'verified account '+type+' allowed while legacy is fenced');
  ck235(r.trackingEventBlocked235(type,{...eventGate235,primary:true,exclusive:true}),'exclusive operation blocks account '+type);
  ck235(!r.trackingEventBlocked235(type,{...eventGate235,recovery:true}),'recovery '+type+' remains available');
 }
 ck235(!r.trackingPrimaryEventAllowed235({id:'primaryWorkspace235'}),'matching id cannot grant privileged events');
 ck235(r.trackingEventBlocked235('click',{...eventGate235,ready:true,busy:true}),'legacy busy click still blocked');
 ck235(!r.trackingEventBlocked235('input',{...eventGate235,ready:true,busy:true}),'legacy busy input keeps prior behavior');

 // The precise legacy migration fixture used by the primary mobile acceptance
 // flow must support a read-only invalid/valid review and one confirmed program.
 const migration235=r.prepareBackup146(r.defaults());migration235.name='Primary migration fixture';migration235.days[today]={water:24};
 const migrated235=r.trackingMigration208(r.records9(migration235),today,lib).state;
 const migratedRoot235=await r.trackingRootController216(r.trackingSessionMemory212(migrated235,today,lib),{today,library:lib}),migratedBefore235=migratedRoot235.snapshot();
 let malformed235=false;try{await migratedRoot235.reviewRoutine('{',{id:'broken-primary235',start:today})}catch(e){malformed235=/Invalid JSON routine/.test(e.message)}
 ck235(malformed235&&JSON.stringify(migratedRoot235.snapshot())===JSON.stringify(migratedBefore235),'invalid input leaves migrated diary untouched');
 const migratedReview235=await migratedRoot235.reviewRoutine(JSON.stringify(r.aiRoutineExample207(today)),{id:'workspace-plan-primary235',start:r.shiftDate(today,-2)});
 ck235(migratedReview235.trainingDays===3&&migratedReview235.recoveryDays===1&&JSON.stringify(migratedRoot235.snapshot())===JSON.stringify(migratedBefore235),'valid past-start preview on a migrated account is read-only');
 await migratedRoot235.activateRoutine(migratedReview235,true);const migratedAfter235=migratedRoot235.snapshot();
 ck235(migratedAfter235.revision===migratedBefore235.revision+1&&migratedAfter235.state.days[today].water===24&&migratedAfter235.state.name===migration235.name,'confirmed campaign preserves prior diary and identity');

 ck235(!r.trackingLegacyUtilityBusy235(empty235,now235),'no pending legacy utility work');
 ck235(r.trackingLegacyUtilityBusy235({...empty235,gps:'{}'},now235),'legacy GPS data must be resolved');
 ck235(r.trackingLegacyUtilityBusy235({...empty235,rest:String(now235+1000)},now235),'active legacy rest timer blocks activation');
 ck235(!r.trackingLegacyUtilityBusy235({...empty235,rest:String(now235-1000)},now235),'expired legacy rest timer does not block activation');
 const savedTimer235={start:now235-5000,pause:now235-2000,rounds:2,work:30,rest:15};
 ck235(r.trackingLegacyUtilityBusy235({...empty235,interval:JSON.stringify(savedTimer235)},now235),'paused legacy interval blocks activation');
 ck235(r.trackingLegacyUtilityBusy235({...empty235,interval:'bad'},now235),'malformed utility record preserved rather than ignored');
 const checkpoint235={gps:{date:today,points:points234},timer:savedTimer235};
 eq234(r.trackingUtilityData235(JSON.stringify(checkpoint235),now235),checkpoint235,'exact GPS and timer checkpoint round trip');
 eq234(r.trackingUtilityData235(null,now235),{gps:null,timer:null},'cleared utility checkpoint');
 for(const [value,label] of [[{gps:{date:priorDate234,points:points234},timer:null},'GPS date mismatch'],[{gps:{date:today,points:[{...points234[0],acc:90}]},timer:null},'invalid GPS accuracy'],[{gps:null,timer:{...savedTimer235,pause:now235+500}},'future pause'],[{gps:null,timer:{...savedTimer235,work:0}},'invalid work duration'],[{gps:null,timer:null,extra:true},'unknown property']]){
  let rejected=false;try{r.trackingUtilityData235(JSON.stringify(value),now235)}catch{rejected=true}ck235(rejected,label)
 }




















}

{
 // Stage 21: one chronological account journey across the real feature engines.
 const ck=(v,l)=>check(v,'stage 21 combined '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l);
 const today=r.day(),lib=r.exerciseLibrary(),base=r.prepareBackup146(r.defaults()),prior=r.shiftDate(today,-2);
 base.name='Cross-feature account';const migrated=r.trackingMigration208(r.records9(base),today,lib).state;
 let seq=0;const adapter=r.trackingSessionMemory212(migrated,today,lib),opts={today,library:lib,now:()=>Date.now(),newToken:()=>('cross-feature-'+(++seq))};
 const root=await r.trackingRootController216(adapter,opts),raw=JSON.stringify(r.aiRoutineExample207(today)),approval={confirmed:true,priorExported:true};
 async function apply(kind,req){const before=root.snapshot(),review=await root.reviewAccountSettings(kind,req);eq(root.snapshot(),before,kind+' review read-only');return root.confirmAccountSettings(review,true)}
 async function activate(id,start){const preview=await root.reviewRoutine(raw,{id,start});return root.activateRoutine(preview,true)}
 const first=await activate('combined-campaign-a',prior);
 const mixed=await root.openSession(prior),model=mixed.snapshot().session.model;
 eq(model.exercises.map(x=>x.mode),['weighted','assisted','timed'],'mixed-day exercise identities');
 for(const [i,rows] of model.exercises.entries())for(const [j] of rows.rows.entries()){
  const changes=rows.mode==='timed'?{seconds:'30'}:rows.mode==='assisted'?{weight:'20',reps:'5'}:{weight:'45',reps:'8'};
  mixed.change({action:'set',i,j,changes,unit:'lb',done:true})
 }
 mixed.change({action:'meta',values:{minutes:25,notes:'Mixed mode workout'}});await mixed.saveWorkout({confirmed:true,id:'combined-mixed'});await root.closeSession(mixed);
 const timed=await root.openSession(today);ck(timed.snapshot().session.model.exercises[0].mode==='timed-reps','independent timed-rep day');
 timed.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'12',seconds:'15'},unit:'lb',done:true});
 timed.change({action:'meta',values:{minutes:10,notes:'Partial timed effort'}});await timed.saveDraft();await root.closeSession(timed);
 const draft=await root.openSession(today);ck(draft.snapshot().session.source==='draft','saved timed draft resumed');await draft.saveWorkout({confirmed:true,allowPartial:true,id:'combined-timed'});await root.closeSession(draft);
 const workoutState=root.snapshot().state,training=structuredClone(workoutState.workouts);ck(training.length===2&&training[0].id==='combined-mixed'&&training[1].id==='combined-timed','actual workouts not confused with drafts');
 const hydration=await apply('body',{date:today,action:'save',weightUnit:'lb',waterUnit:'oz',values:{water:'80',weight:'140',sleep:'7'}});
 const water=hydration.state.days[today],cap=water.hydrationFocusGoal190,trail=structuredClone(water.waterTrail124);
 ck(water.water===80&&cap>0&&trail.length===1,'hydration freezes actual ceiling and trail');
 await apply('food',{date:today,action:'add',name:'Sample meal',meal:'Lunch',values:{calories:'400',protein:'25',carbs:'50',fat:'10',fiber:'5'}});
 const completed=await apply('food',{date:today,action:'complete',complete:true});
 ck(r.trackingFoodView228(completed.state,today,today).complete,'food completion on same workout/hydration date');
 eq(completed.state.days[today].waterTrail124,trail,'food completion preserves water evidence');eq(completed.state.workouts,training,'food completion preserves workouts');
 await apply('training-activity',{date:today,action:'activity-save',id:null,kind:'minutes',type:'Focus',activity:'Breathing practice',count:'40',notes:''});
 const extra=await apply('training-activity',{date:today,action:'activity-save',id:null,kind:'reps',type:'Strength',activity:'Pull-ups',count:'11',notes:''});
 ck(extra.state.workouts.at(-1).rep182===11,'additional fitness preserves actual rep evidence');
 const active=r.trackingActivityView233(extra.state,today,today);ck(active.day.Focus<=60&&active.day.hydrationXP<=20&&active.day.activityFocusXP===40,'water and Focus share cap');
 const run=await apply('run-journal',{action:'save',id:null,date:today,distance:'1',seconds:'600',unit:'mi',includeXP:true,separate:false});
 ck(run.state.v6.runs.length===1&&run.state.workouts.filter(w=>w.runId123===run.state.v6.runs[0].id).length===1,'one linked Cardio evidence for run');
 const beforeCFT=r.trackingReward205(run.state,{today});
 const cft=r.trackingCFTForm214({date:today,kind:'full-practice',age:'21',sex:'male',altitude:false,recruit:false,grenade:'adjusted',mtc:'158',ammo:'115',manuf:'124',mtcPoints:'',ammoPoints:'',manufPoints:'',officialSource:'',confirmFull:true,confirmOfficial:false},today);
 await root.militaryTest({action:'create',id:'combined-cft',expectedRevision:0,confirmed:true,record:cft.record,confirmFull:true,confirmOfficial:false});
 const cftState=root.snapshot().state;
 ck(r.trackingMilitaryLedger204(cftState).records.length===1,'CFT retained independently');
 eq(r.trackingReward205(cftState,{today}),beforeCFT,'CFT does not duplicate activity rewards');
 const beforeUnits=root.snapshot(),converted=await apply('preferences',{units:{weight:'kg',water:'ml',height:'cm'},distanceUnit:'km',restSeconds:'120',carryDefault:'prescribed',theme:'light',textSize:19,contrast:true});
 for(const key of ['workouts','days','goals','goalHistory'])eq(converted.state[key],beforeUnits.state[key],'unit switch preserves '+key);
 eq(r.trackingReward205(converted.state,{today}),beforeCFT,'unit switch preserves reward calculation');
 const beforeSwitch=root.snapshot(),archived=await activate('combined-campaign-b',today);
 ck(archived.state.v9.archives['combined-campaign-a'].id===first.state.plan.id&&archived.state.plan.id==='combined-campaign-b','switch archives original plan identity');
 eq(archived.state.workouts,beforeSwitch.state.workouts,'switch retains historic activities');
 eq(archived.state.days[today].waterTrail124,trail,'switch retains hydration trail');
 const priorBackup=await root.backup(),saved=root.snapshot(),savedReward=r.trackingReward205(saved.state,{today}),savedPR=r.trackingPREvidence202(saved.state,today);
 const original=structuredClone(saved.state.workouts.find(w=>w.id==='combined-timed'));
 await root.deleteWorkout({id:original.id,expectedRecord:JSON.stringify(original),confirmed:true});
 const deleted=root.snapshot();ck(!deleted.state.workouts.some(w=>w.id===original.id),'workout deletion removes its evidence only');eq(deleted.state.days,saved.state.days,'deletion preserves diary');
 const undo=await root.confirmRecovery(await root.reviewRecovery('undo'),approval);eq(undo.state.workouts,saved.state.workouts,'undo restores exact workout');eq(r.trackingReward205(undo.state,{today}),savedReward,'undo restores combined rewards');
 const redo=await root.confirmRecovery(await root.reviewRecovery('undo'),approval);eq(redo.state.workouts,deleted.state.workouts,'redo repeats deletion exactly');
 const restored=await root.confirmRecovery(await root.reviewRecovery('restore',priorBackup),approval);
 eq(restored.state.workouts,saved.state.workouts,'backup restores exact combined activity');eq(restored.state.days,saved.state.days,'backup restores combined diary');eq(r.trackingReward205(restored.state,{today}),savedReward,'backup restores all reward totals once');eq(r.trackingPREvidence202(restored.state,today),savedPR,'backup restores PR evidence');
 const roundtrip=r.trackingReadMap208(r.trackingPack208(restored.state,today,lib),today,lib).state;
 eq(roundtrip,restored.state,'combined account survives versioned storage round trip');eq((await adapter.read()).state,roundtrip,'acknowledged persisted snapshot matches');
}


{
 // Stage 22: deterministic bounded stress on the actual version-2 engines.
 const ck=(v,l)=>check(v,'stage 22 stress '+l),eq=(a,b,l)=>ck(JSON.stringify(a)===JSON.stringify(b),l),today=r.day(),lib=r.exerciseLibrary();
 const fresh=()=>r.trackingMigration208(r.records9(r.prepareBackup146(r.defaults())),today,lib).state;
 const bad=async(fn,label)=>{let rejected=false;try{await fn()}catch{rejected=true}ck(rejected,label)};
 const benchmarks={},measure=async(label,fn)=>{const start=performance.now(),result=await fn();benchmarks[label]=Math.round(performance.now()-start);ck(benchmarks[label]<60000,label+' completes within generous CI bound');return result};
 const seed=fresh(),original=JSON.stringify(seed);
 const exercises=Array.from({length:30},(_,i)=>i===0?{name:'Stress interval (timed-reps)',sets:60,weight:30,reps:12,seconds:15}:i===1?{name:'Stress lift (assisted)',sets:60,weight:20,reps:5}:i===2?{name:'Stress hold (timed)',sets:60,weight:0,reps:30}:{name:'Stress lift '+String(i).padStart(2,'0'),sets:60,weight:45,reps:8});
 const modes=Object.fromEntries(exercises.map((e,i)=>[e.name.toLowerCase(),['timed-reps','assisted','timed'][i]??'weighted']));
 const templates=Array.from({length:180},(_,i)=>({id:'stress-template-'+i,name:'Stress day '+i,exercises:structuredClone(exercises)}));
 templates[0].exercises[0].setDetails=Array.from({length:60},()=>({weight:30,reps:12,seconds:15,kind:'normal'}));
 const max={format:'VICEFIT-routine',version:2,units:{weight:'lb',duration:'sec'},plan:{id:'stress-source',name:'Maximum implicit programme',start:today,duration:180,programMode:true,carryMode:'prescribed',phaseStyle:'classic',templates,cycle:templates.map(t=>t.id),trackingModes139:modes}};
 const raw=JSON.stringify(max),preview=await measure('maximum plan review',()=>r.trackingRoutinePreview206(seed,raw,{today,id:'stress-maximum',start:today},lib));
 ck(preview.trainingDays===180&&preview.recoveryDays===0,'180 templates and 180 dated slots accepted');
 for(const i of [0,179]){const day=r.trackingRoutineDay206(seed,preview,i,'kg',lib);ck(day.exercises.length===30&&day.exercises.reduce((n,e)=>n+e.rows.length,0)===1800,'30 exercises × 60 sets on day '+i);ck(day.exercises[0].rows[59].seconds===15&&day.exercises[0].mode==='timed-reps','timed measurement survives largest preview '+i)}
 eq(JSON.stringify(seed),original,'maximum preview is non-mutating');
 const activation=await measure('maximum plan activation',()=>r.trackingRoutineActivate206(seed,preview,{today,confirmed:true},lib)),activated=JSON.parse(activation.next);
 const packed=await measure('maximum plan storage roundtrip',()=>r.trackingReadMap208(r.trackingPack208(activated,today,lib),today,lib).state);
 ck(!r.delta9(r.trackingPack208(packed,today,lib),r.trackingPack208(activated,today,lib)).length,'maximum plan preserves exact storage records');eq(packed.plan,activated.plan,'maximum plan roundtrips losslessly');
 const nextView=await measure('maximum plan account view',()=>r.trackingAccountView217(packed,{today,index:179,library:lib,unit:'kg'}));
 ck(nextView.campaign.days.length===180&&nextView.campaign.preview.exercises.length===30,'large planner renders bounded day preview');
 let maxSeq=0;const maxRoot=await measure('maximum plan root open',()=>r.trackingRootController216(r.trackingSessionMemory212(packed,today,lib),{today,library:lib,now:()=>Date.now(),newToken:()=>('stress-max-'+(++maxSeq))}));
 const maxSession=await measure('1800 set session open',()=>maxRoot.openSession(today));
 ck(maxSession.snapshot().session.model.exercises.reduce((n,e)=>n+e.rows.length,0)===1800,'largest session contains every set');
 maxSession.change({action:'set',i:0,j:0,changes:{weight:'30',reps:'0',seconds:'15'},unit:'lb',done:true});
 maxSession.change({action:'set',i:29,j:59,changes:{weight:'45',reps:'8'},unit:'lb',done:true});
 maxSession.change({action:'meta',values:{minutes:20,notes:'Stress fixture'}});
 await measure('1800 set draft save',()=>maxSession.saveDraft());await maxRoot.closeSession(maxSession);
 const resumed=await measure('1800 set draft reopen',()=>maxRoot.openSession(today)),rows=resumed.snapshot().session.model.exercises;
 ck(rows[0].rows[0].reps===0&&rows[0].rows[0].seconds===15&&rows[29].rows[59].reps===8,'first and final set persist with valid zero actual reps');
 await measure('1800 set partial commit',()=>resumed.saveWorkout({confirmed:true,allowPartial:true,id:'stress-large-partial'}));await maxRoot.closeSession(resumed);
 const partial=maxRoot.snapshot().state.workouts[0];ck(partial.status124==='partial'&&partial.exercises.length===2&&partial.exercises[0].reps===0&&partial.exercises[0].seconds===15&&partial.xp===20,'only confirmed sets persist in maximum-session partial workout');

 await bad(()=>r.trackingRoutinePreview206(packed,raw,{today,id:'stress-maximum'},lib),'repeat import cannot reuse active campaign ID');
 // One mutation at each actual limit, with immutable source evidence.
 for(const [label,mutate] of [
  ['181 days',p=>p.duration=181],['181 templates',p=>p.templates.push({...structuredClone(p.templates[0]),id:'overflow'})],
  ['31 exercises',p=>p.templates[0].exercises.push({name:'Overflow lift',sets:1,weight:10,reps:1})],
  ['61 sets',p=>{p.templates[0].exercises[1].sets=61}],['zero duration',p=>{p.templates[0].exercises[0].seconds=0}],
  ['negative reps',p=>{p.templates[0].exercises[1].reps=-1}],['unrecognized mode',p=>{p.trackingModes139['stress lift (assisted)']='unknown'}],
  ['unsafe name',p=>{p.templates[0].exercises[1].name='__proto__'}],['overlong note',p=>{p.dayNotes=Array.from({length:180},()=> '');p.dayNotes[0]='x'.repeat(10001)}]
 ]){const copy=structuredClone(max);mutate(copy.plan);await bad(()=>r.trackingRoutinePreview206(seed,JSON.stringify(copy),{today,id:'stress-invalid'},lib),label+' rejected')}
 for(const text of ['{','{"format":"VICEFIT-routine","format":"other"}','{"__proto__":{}}','['.repeat(66)+'0'+']'.repeat(66),' '.repeat(16000001)])await bad(()=>r.trackingRoutinePreview206(seed,text,{today,id:'stress-malformed'},lib),'malformed/oversized routine '+text.length+' rejected');
 for(const [label,change] of [['nonfinite',s=>{s.days[today]={water:Infinity}}],['undefined',s=>{s.days[today]={water:undefined}}],['sparse',s=>{s.workouts=new Array(1)}],['unsafe property',s=>{s.extra=JSON.parse('{"__proto__":{"polluted":true}}')}],['cycle',s=>{s.extra=s}]]){const s=fresh();change(s);await bad(()=>r.trackingPack208(s,today,lib),label+' storage rejected')}
 // Multi-year version-2 history; independently calculate expected day cap.
 const longBase=r.prepareBackup146(r.defaults()),dayCount=300,perDay=10;
 for(let d=0;d<dayCount;d++){const date=r.shiftDate(today,-d);longBase.days[date]={water:40+d%40};for(let n=0;n<perDay;n++)longBase.workouts.push({id:'stress-history-'+d+'-'+n,date,type:['Strength','Cardio','Focus'][n%3],minutes:20,xp:0,activity:'Stress activity',notes:''})}
 r.recalc123(longBase);const history=await measure('3000 record migration',()=>r.trackingMigration208(r.records9(longBase),today,lib).state),records=r.trackingPack208(history,today,lib);
 const rewards=await measure('3000 record reward calculation',()=>r.trackingReward205(history,{today}));
 ck(rewards.days.length===dayCount&&rewards.totals.overall===180*dayCount&&rewards.totals.hydrationXP===0,'3000 records respect daily caps and legacy water has no retroactive XP');
 const view=await measure('3000 record account view',()=>r.trackingAccountView217(history,{today,library:lib}));
 ck(view.historyCount===3000&&view.totalXP===180*dayCount,'account and reward totals agree over 3000 history records');
 const backup=await measure('3000 record backup',()=>r.trackingBackup209(records,{today,library:lib})),decoded=await measure('3000 record backup decode',()=>r.trackingBackupDecode209(backup,{today,library:lib}));
 ck(!r.delta9(records,decoded.map).length,'large backup exact-byte roundtrip');
 const corrupted=JSON.parse(backup);corrupted.sha256='0'.repeat(64);await bad(()=>r.trackingBackupDecode209(JSON.stringify(corrupted),{today,library:lib}),'large backup digest tampering rejected');
 // Concurrent reviews, repeated add/edit/delete/undo/redo on an actual
 // session adapter; independent ledger model only for the expected rep total.
 let seq=0;const adapter=r.trackingSessionMemory212(fresh(),today,lib),opts={today,library:lib,now:()=>Date.now(),newToken:()=>('stress-op-'+(++seq))};
 const root=await r.trackingRootController216(adapter,opts),approval={confirmed:true,priorExported:true};
 const reps=(count,id=null)=>({date:today,action:'activity-save',id,kind:'reps',type:'Strength',activity:'Pull-ups',count:String(count),notes:'Stress burst'});
 const save=async req=>root.confirmAccountSettings(await root.reviewAccountSettings('training-activity',req),true);
 for(let i=0;i<12;i++){
  const count=5+i,created=await save(reps(count)),id=created.state.workouts.at(-1).id;
  const changed=await save(reps(count+1,id)),beforeDelete=changed.state.workouts;
  ck(beforeDelete.length===1&&beforeDelete[0].rep182===count+1&&beforeDelete[0].xp===(count+1)/2,'burst edit exact half-point evidence '+i);
  const removed=await save({date:today,action:'activity-delete',id});ck(removed.state.workouts.length===0,'burst deletion exact '+i);
  const undo=await root.confirmRecovery(await root.reviewRecovery('undo'),approval);eq(undo.state.workouts,beforeDelete,'burst undo exact '+i);
  const redo=await root.confirmRecovery(await root.reviewRecovery('undo'),approval);eq(redo.state.workouts,[],'burst redo exact '+i);
 }
 const beforeRace=root.snapshot();
 const contenders=await Promise.all(Array.from({length:8},()=>r.trackingRootController216(adapter,opts)));
 const reviews=await Promise.all(contenders.map((x,i)=>x.reviewAccountSettings('training-activity',reps(2+i))));
 const results=await Promise.allSettled(contenders.map((x,i)=>x.confirmAccountSettings(reviews[i],true)));
 const winner=results.findIndex(x=>x.status==='fulfilled'),afterRace=await adapter.read();
 ck(results.filter(x=>x.status==='fulfilled').length===1&&afterRace.revision===beforeRace.revision+1,'eight competing confirms yield exactly one commit');
 ck(afterRace.state.workouts.length===1&&afterRace.state.workouts[0].rep182===winner+2&&afterRace.state.workouts[0].xp===(winner+2)/2,'race grants exactly one correct award');
 await bad(()=>root.reviewAccountSettings('training-activity',reps(4)),'pre-race root must refresh');
 await root.refresh(true);
 const snapshot=root.snapshot(),rawBackup=await root.backup(),same=await root.confirmRecovery(await root.reviewRecovery('restore',rawBackup),approval);
 ck(same.revision===snapshot.revision,'repeated exact import is no-op');
 eq(same.state.workouts,snapshot.state.workouts,'repeat import no duplicate award');
 console.log('STAGE 22 STRESS TIMINGS (ms) '+JSON.stringify(benchmarks));
}


{
 const original=JSON.stringify(r.get()),example=r.aiRoutineExample191(),prompt=r.aiRoutinePrompt191();
 check(prompt.includes(JSON.stringify(example,null,2)),'AI prompt embeds the exact tested example');
 check(prompt.includes('programMode: true')&&prompt.includes('dayNotes')&&prompt.includes('downloadable UTF-8 .json file'),'AI prompt includes full program rules');
 const p=r.importRoutine8(JSON.parse(JSON.stringify(example)));
 check(p.programMode===true&&p.carryMode==='prescribed'&&p.cycle.length===p.duration&&p.dayNotes.length===p.duration,'AI example imported with full mode and notes');
 check(r.slots(p).map(d=>d.template?.id||'').join('|')==='strength-a||mobility-a','AI example preserves workout/rest order');
 check(p.templates[1].exercises[0].weight===0&&p.templates[1].exercises[0].reps===20,'AI example preserves timed set seconds');
 let full=structuredClone(example);full.plan.duration=180;full.plan.cycle=Array.from({length:180},(_,i)=>i%2?'':'strength-a');full.plan.dayNotes=Array.from({length:180},(_,i)=>'Day '+(i+1));let imported=r.importRoutine8(full);
 check(r.slots(imported).length===180&&imported.dayNotes[179]==='Day 180','AI full 180-day explicit schedule import');
 for(const mutate of [x=>x.plan.cycle[0]='missing',x=>x.plan.dayNotes.pop(),x=>x.plan.templates[1].exercises[0].weight=5,x=>x.plan.templates[0].exercises.push({...x.plan.templates[0].exercises[0]})]){let bad=structuredClone(example);mutate(bad);let rejected=false;try{r.importRoutine8(bad)}catch{rejected=true}check(rejected,'AI malformed routine rejected by actual importer')}
 check(JSON.stringify(r.get())===original,'AI prompting and import review do not mutate committed state');
}

{const d=r.day(),p=r.shiftDate(d,-1),old=r.shiftDate(d,-40),future=r.shiftDate(d,1),s=r.prepareBackup146(r.defaults());s.v9.hydrationFocusStart190=p;
s.days={[old]:{water:100},[p]:{water:80,hydrationFocusGoal190:100},[d]:{water:100,hydrationFocusGoal190:100},[future]:{water:100,hydrationFocusGoal190:100}};
s.workouts=[{id:'report-focus',date:d,type:'Focus',activity:'Mobility',minutes:40,xp:40,notes:''},{id:'report-strength',date:d,type:'Strength',activity:'Lift',minutes:30,xp:30,notes:''},{id:'report-cardio',date:p,type:'Cardio',activity:'Run',minutes:15,xp:15,notes:''}];
let before=JSON.stringify(s),rows=r.progressionDays190(s),tot=r.progressionTotals190(s),report=r.progressionReport190(s),range=r.progressionReport190(s,d);
check(rows.length===3&&rows[0].date===old&&rows[2].date===d,'daily report sorted and excludes future');
check(report.overall===tot.overall&&report.hydrationXP===tot.hydrationXP&&report.activityXP===85&&report.overall===145,'daily report reconciles lifetime totals');
check(range.overall===90&&range.hydrationXP===20&&range.activityXP===70,'date range report isolates selected day');
check(rows[0].hydrationXP===0&&!rows[0].eligible&&rows[1].hydrationXP===40&&rows[2].hydrationXP===20,'daily report distinguishes legacy water and shared cap');
let csv=r.progressionCSV190(s).split('\r\n');check(csv.length===4&&csv[0].includes('"hydration_focus_xp"')&&csv[3]===['date-placeholder',100,100,'yes',30,0,40,20,60,70,90].map((x,i)=>'"'+(i===0?d:x)+'"').join(','),'daily progression CSV uses exact canonical fields');
check(r.activityCSV168(s.workouts).split('\r\n').length===4,'existing activity CSV has only actual sessions');
check(JSON.stringify(s)===before,'analytics and exports never mutate journal');
s.days[d].hydrationFocusSuspended190=true;check(r.progressionReport190(s,d).hydrationXP===0&&r.progressionDays190(s,d)[0].eligible===false,'suspended hydration excluded from report');
s.days[d].water=.02;delete s.days[d].hydrationFocusSuspended190;check(r.progressionReport190(s,d).overall===70.01,'fractional daily XP preserved in reporting');
check(r.progressionDays190(s,future).length===0,'future range reports no XP');
}

{const d=r.day(),p=r.shiftDate(d,-1),future=r.shiftDate(d,1);
const summary=(days,workouts=[])=>r.parseHealthJSON(JSON.stringify({format:'vicefit-health-v1',days,workouts}));
const result=await r.applyHealth(summary({[d]:{waterFlOz:80},[p]:{waterFlOz:20}},[{id:'import-hydration-190',date:d,activity:'Walking',minutes:30}]));
let s=r.get();check(result.n===2&&result.w===1&&result.hydrationDelta===40,'Health import activates eligible current hydration only');
check(s.days[d].water===80&&s.days[d].hydrationFocusGoal190===100&&s.days[p].water===20&&!s.days[p].hydrationFocusGoal190,'Health import preserves nonretroactive activation');
check(r.progressionTotals190(s).Focus===40&&s.workouts.length===0&&s.healthWorkouts.length===1,'imported workouts remain separate from progression');
check(s.days[d].waterTrail124.length===1&&s.days[d].waterTrail124[0].focusEligibleBefore190===false,'imported water retains undo eligibility');
let raw=JSON.stringify(s),repeat=await r.applyHealth(summary({[d]:{waterFlOz:80},[p]:{waterFlOz:20}},[{id:'import-hydration-190',date:d,activity:'Walking',minutes:30}]));check(repeat.n===0&&repeat.w===0&&repeat.waterSkipped===2&&repeat.hydrationDelta===0&&JSON.stringify(r.get())===raw,'repeat Health import is idempotent');
let conflict=await r.applyHealth(summary({[d]:{waterFlOz:120}}));check(conflict.n===0&&conflict.waterSkipped===1&&r.get().days[d].water===80,'conflicting imported water never overwrites saved total');
await r.undoLast9();let undone=r.get();check(r.progressionTotals190(undone).hydrationXP===0&&Object.keys(undone.days).length===0&&undone.healthWorkouts.length===0&&!undone.v9?.hydrationFocusStart190,'transaction undo restores pre-import progression');
await r.undoLast9();check(r.progressionTotals190(r.get()).hydrationXP===40&&r.get().healthWorkouts.length===1,'transaction redo restores import exactly');
let invalid=[{days:{[future]:{water:10}},workouts:[]},{days:{[d]:{water:501}},workouts:[]},{days:{[d]:{hydrationFocusGoal190:500}},workouts:[]},{days:{[d]:{water:'80'}},workouts:[]},{days:{[d]:{water:10}},workouts:[{id:'bad',date:d,activity:'Walk',minutes:-1}]}];
for(const h of invalid){let prior=JSON.stringify(r.get()),rejected=false;try{await r.applyHealth(h)}catch{rejected=true}check(rejected&&JSON.stringify(r.get())===prior,'invalid Health import rejected atomically')}
let prior=JSON.stringify(r.get()),rejected=false;failWrite=true;try{await r.applyHealth(summary({[r.shiftDate(d,-2)]:{waterFlOz:12}}))}catch{rejected=true}finally{failWrite=false}check(rejected&&JSON.stringify(r.get())===prior,'failed Health import rolls back all changes');
await r.hydrationEdit190(d,null);let cleared=await r.applyHealth(summary({[d]:{waterFlOz:100}}));check(cleared.n===0&&cleared.waterSkipped===1&&r.get().days[d].water===null&&r.progressionTotals190(r.get()).hydrationXP===0,'import cannot revive intentionally cleared water');
await r.hydrationUndo190(d);check(r.get().days[d].water===80&&r.progressionTotals190(r.get()).hydrationXP===40,'water undo after imported history restores exact reward');
await r.hydrationEdit190(d,12);let saved=await r.applyHealth(summary({[d]:{waterFlOz:80}}));check(saved.n===0&&r.get().days[d].water===12&&r.progressionTotals190(r.get()).hydrationXP===6,'manual water wins after import');
}
store.clear();r=harness();await r.boot9();
{const d=r.day();await r.manual('Focus',40);let got=await r.applyHealth({days:{[d]:{water:100}},workouts:[]});check(got.hydrationDelta===20&&r.progressionTotals190(r.get(),d).Focus===60,'imported hydration shares cap with actual Focus activity');}
store.clear();r=harness();await r.boot9();

{const d=r.day(),p=r.shiftDate(d,-1),old=r.shiftDate(d,-2),f=r.shiftDate(d,1),s=r.prepareBackup146(r.defaults());
s.days[old]={water:80};r.manualHydration190(s,old,90,d);
check(r.progressionTotals190(s).hydrationXP===0&&!s.v9.hydrationFocusStart190,'pre-activation history cannot activate reward');
r.manualHydration190(s,d,80,d);check(s.v9.hydrationFocusStart190===d&&s.days[d].hydrationFocusGoal190===100,'first eligible local date freezes activation and goal');
r.manualHydration190(s,p,100,d);check(r.progressionTotals190(s).hydrationXP===40&&!s.days[p].hydrationFocusGoal190,'editing earlier day cannot retroactively award XP');
s.goals.water=120;s.goalHistory=[{date:d,goals:{...s.goals,water:100}},{date:f,goals:{...s.goals,water:120}}];
r.withDay190(f,()=>{r.manualHydration190(s,f,100,f);check(s.days[f].hydrationFocusGoal190===120&&r.progressionTotals190(s).hydrationXP===90,'new local day uses effective new goal');check(r.valid(s),'next day record validates');});
s.goalHistory=s.goalHistory.filter(x=>x.date<=d);s.days[d].targetSnapshot={...s.goals,water:120};r.manualHydration190(s,d,120,d);check(s.days[d].hydrationFocusGoal190===100&&r.progressionTotals190(s).hydrationXP===50,'changing historical snapshot cannot raise frozen reward');
const back=r.withDay190(p,()=>r.prepareBackup146(s));check(back.v9.hydrationFocusStart190===d&&r.withDay190(p,()=>r.valid(back)),'clock rollback preserves future activation marker and valid backup');
check(!back.days[d]&&!back.days[f]&&r.withDay190(p,()=>r.progressionTotals190(back)).hydrationXP===0,'future water records deferred without rewards');
r.withDay190(p,()=>{r.manualHydration190(back,p,110,p);check(!back.days[p].hydrationFocusGoal190&&r.progressionTotals190(back).hydrationXP===0,'clock rollback cannot move activation date backward');});
const recovered=r.withDay190(f,()=>r.prepareBackup146(back));check(recovered.days[d]?.hydrationFocusGoal190===100&&recovered.days[f]?.hydrationFocusGoal190===120,'forward clock restores original daily reward ceilings');
check(r.withDay190(f,()=>r.progressionTotals190(recovered)).hydrationXP===100,'restored dates recover exact XP without duplication');
let round=r.withDay190(f,()=>r.prepareBackup146(recovered));check(r.withDay190(f,()=>r.progressionTotals190(round)).hydrationXP===100,'repeated date recovery idempotent');
let groups=r.splitDeferred141([{kind:'day',key:d,record:{water:80,waterTrail124:[],hydrationFocusGoal190:100,hydrationFocusSuspended190:true,weight:140,calories:200}}]);let water=groups.find(x=>x.diaryGroup144==='water');check(Object.keys(water.record).length===4&&water.record.hydrationFocusGoal190===100&&water.record.hydrationFocusSuspended190===true,'deferred hydration eligibility remains in atomic water recovery group');
const invalid=r.prepareBackup146(r.defaults());invalid.days[d]={water:80,hydrationFocusGoal190:100};check(r.progressionTotals190(invalid).hydrationXP===0&&!r.hydrationMarkersOK190(invalid),'orphan eligibility fails closed');invalid.v9.hydrationFocusStart190=f;check(r.progressionTotals190(invalid).hydrationXP===0&&!r.hydrationMarkersOK190(invalid),'pre-activation forged marker fails closed');
const frozen=r.prepareBackup146(r.defaults());r.manualHydration190(frozen,d,40,d);r.undoHydration190(frozen,d);frozen.goals.water=0;frozen.days[d].targetSnapshot={...frozen.goals};r.manualHydration190(frozen,d,40,d);check(r.progressionTotals190(frozen).hydrationXP===20&&frozen.days[d].hydrationFocusGoal190===100,'existing frozen ceiling survives changed goal provenance');
}

{const d=r.day(),s=r.prepareBackup146(r.defaults()),empty=JSON.parse(JSON.stringify(s));
s.v9.hydrationFocusStart190=r.shiftDate(d,-99);
s.v9.preferences.character12={emblem:'bolt',title:'master',pin:null,goals:[{id:'focus-goal190',name:'Practice',metric:'focusDays',target:3},{id:'water-goal190',name:'Hydration',metric:'waterDays',target:3},{id:'training-goal190',name:'Train',metric:'trainingDays',target:1}]};
for(let i=0;i<100;i++)s.days[r.shiftDate(d,-i)]={water:80,hydrationFocusGoal190:100};
const m=r.metrics11(s),tree=r.tree11(s),ev=r.evidence12(s),before=r.snapshot12(empty),after=r.snapshot12(s),diff=r.diffUnlock12(before,after);
check(r.valid(s)&&ev.rank.xp===4000&&ev.rank.lv>=5,'hydration-only history advances rank with valid records');
check(tree.length===9&&tree.reduce((n,b)=>n+b.total,0)===144,'144 skill nodes including all original milestones');
const targets248={"pull": [5, 10, 15, 20, 22, 25, 27, 30], "bench": [45, 95, 135, 185, 205, 225, 255, 285], "distance": [1, 3, 5, 10, 13.1, 15, 20, 26.2], "runTime": [1800, 1560, 1440, 1320, 1260, 1200, 1140, 1080], "plank": [60, 120, 180, 225, 240, 270, 300, 360], "ammo": [40, 60, 80, 100, 110, 120, 130, 140], "mtc": [240, 210, 190, 170, 165, 160, 155, 150], "manuf": [240, 210, 180, 150, 145, 140, 135, 130], "focusDays": [3, 10, 30, 60, 90, 120, 180, 365], "focusMinutes": [60, 180, 450, 900, 1500, 3000, 6000, 10000], "trainingDays": [5, 15, 30, 100, 150, 200, 300, 365], "strengthDays": [5, 15, 30, 75, 100, 150, 200, 300], "foodDays": [3, 10, 30, 100, 150, 200, 300, 365], "waterDays": [3, 10, 30, 100, 150, 200, 300, 365], "recoveryDays": [3, 10, 30, 60, 90, 120, 180, 365], "restDays": [3, 10, 25, 50, 75, 100, 150, 200], "pftCount": [1, 2, 4, 8, 10, 12, 16, 20], "cftCount": [1, 2, 4, 8, 10, 12, 16, 20]};
for(const [key,list] of Object.entries(targets248)){
 const track=x=>r.treeFromMetrics205({[key]:x}).flatMap(b=>b.tracks).find(t=>t.key===key);
 check(track(null).nodes.every(x=>!x.unlocked)&&track(null).nodes.length===8,key+' starts locked');
 for(const [i,target] of list.entries()){
  const t=track(target),short=track(target+(t.low?0.01:-0.01));
  check(t.nodes[i].target===target&&t.nodes[i].id===key+'-'+i&&t.nodes.filter(x=>x.unlocked).length===i+1,key+' unlock tier '+(i+1));
  check(short.nodes[i].available&&!short.nodes[i].unlocked&&short.nodes.filter(x=>x.unlocked).length===i,key+' just short tier '+(i+1))
 }
}
const all248=r.treeFromMetrics205(Object.fromEntries(Object.entries(targets248).map(([k,v])=>[k,v.at(-1)])));
check(all248.every(b=>b.count===16&&b.total===16),'all skill branches complete');
for(const [title,limit,name] of [['master',72,'Skill Master'],['legend248',144,'Master of All']]){
 const copy=structuredClone(s);copy.v9.preferences.character12.title=title;
 const read=n=>r.title12(copy,{m:{skills:n},rank:ev.rank});
 check(r.valid(copy)&&read(limit-1)===ev.rank.title&&read(limit)===name&&read(144)===name,'title threshold '+name)
}
for(const branch of tree)for(const track of branch.tracks)for(const node of track.nodes)check(node.unlocked===(track.key==='waterDays'&&node.target<=100),'hydration-only skill isolation '+node.id);
check(m.waterDays===100&&m.focusDays===0&&m.focusMinutes===0&&m.trainingDays===0&&m.strengthDays===0,'hydration does not fabricate activity evidence');
check(m.foodDays===0&&m.recoveryDays===0&&m.restDays===0&&m.pftCount===0&&m.cftCount===0,'hydration leaves other habits and fitness tests unchanged');
check(after.awards.size===0&&diff.awards.length===0,'all 12 practice and performance awards remain locked');
check(after.skills.size===4&&diff.skills.length===4&&diff.skills.every(x=>x.startsWith('waterDays-')),'only existing hydration skill tiers unlock');
check(diff.level===ev.rank.lv&&r.emblem12(s)==='bolt','rank notification and rank-based emblem unlock correctly');
check(r.title12(s)===ev.rank.title,'Skill Master remains locked without actual skill evidence');
check(r.allGoals12(s).filter(x=>x.done).map(x=>x.id).join(',')==='water-goal190','only hydration custom goal completes');
check(r.monthly12(s).days===0&&r.monthly12(s).food===0&&r.monthly12(s).rest===0,'hydration alone does not complete monthly objectives');
check(r.committedPR151(empty,s).length===0,'hydration alone never triggers personal records');
let same=r.diffUnlock12(after,r.snapshot12(s));check(same.level===null&&same.skills.length===0&&same.awards.length===0&&same.goals.length===0,'unchanged hydration never repeats unlock notification');
let restored=r.prepareBackup146(s);check(r.snapshot12(restored).level===after.level&&r.emblem12(restored)==='bolt','rank-based unlocks survive backup round trip');
let dry=JSON.parse(JSON.stringify(s));for(const x of Object.values(dry.days))x.water=null;let lost=r.snapshot12(dry),down=r.diffUnlock12(after,lost);check(lost.level===1&&r.emblem12(dry)==='shield'&&down.level===null&&down.skills.length===0&&down.awards.length===0&&down.goals.length===0,'water removal revokes rank eligibility without false unlocks');
s.workouts=Array.from({length:30},(_,i)=>({id:'practice190-'+i,date:r.shiftDate(d,-i),type:'Focus',activity:'Mobility',minutes:90,xp:0,notes:''}));r.recalc123(s);const mixed=r.metrics11(s),practiced=r.snapshot12(s);
check(mixed.focusDays===30&&mixed.focusMinutes===2700&&mixed.trainingDays===30&&mixed.waterDays===100,'actual Focus minutes count even after daily cap');
check(practiced.awards.has('focus')&&practiced.awards.has('habit')&&practiced.awards.has('first')&&!practiced.awards.has('century'),'actual practice unlocks correct awards');
check(r.progressionTotals190(s,d).Focus===60&&r.progressionTotals190(s,d).hydrationXP===0,'full activity cap does not erase hydration skill evidence');
const without=JSON.parse(JSON.stringify(s));for(const x of Object.values(without.days))delete x.hydrationFocusGoal190;
const a=r.metrics11(s),b=r.metrics11(without);check(JSON.stringify(a)===JSON.stringify(b),'XP eligibility alone cannot alter any practice or fitness metric');
check(JSON.stringify(r.monthly12(s))===JSON.stringify(r.monthly12(without)),'monthly campaign unaffected by XP eligibility');
check(r.committedPR151(without,s).length===0,'reward recalculation never announces a PR');
}

{const d=r.day(),s=r.prepareBackup146(r.defaults());r.manualHydration190(s,d,80,d);
const mk=(id,type,minutes,parts)=>({id,date:d,type,minutes,xp:0,activity:type,notes:'',...(parts?{parts123:parts}: {})});
const split=(Strength,Cardio,Focus)=>({Strength,Cardio,Focus});
const verify=(parts,id,label)=>{let snapshot=JSON.stringify(s),p=r.workoutXPPreview190(s,d,parts,id),next=JSON.parse(snapshot),w=mk(id||'new-preview','Strength',Object.values(parts).reduce((a,b)=>a+b,0),parts);if(id)next.workouts=next.workouts.map(x=>x.id===id?w:x);else next.workouts.push(w);r.recalc123(next);let actual=r.progressionTotals190(next,d);check(p&&p.after.overall===actual.overall&&p.after.Focus===actual.Focus&&p.after.hydrationXP===actual.hydrationXP&&p.netXP===Math.round((actual.overall-p.before.overall)*100)/100&&Object.keys(parts).every(t=>p.awards[t]===w.xpParts123[t])&&snapshot===JSON.stringify(s),label);return p};
let p=verify(split(0,0,50),null,'Focus preview matches saved net and displaced hydration');check(p.awards.Focus===50&&p.netXP===20&&p.hydrationChange===-30,'Focus preview distinguishes awarded and net XP');
check(r.workoutPreviewText190(p,split(0,0,50)).includes('Hydration XP -30')&&r.workoutPreviewText190(p,split(0,0,50)).includes('Net daily XP +20'),'Focus preview labels displaced hydration clearly');
p=verify(split(30,30,30),null,'mixed preview matches all three caps');check(p.netXP===80&&p.after.Focus===60,'mixed preview net calculation');
s.workouts=[mk('a','Focus',30),mk('b','Focus',30),mk('c','Strength',25)];r.recalc123(s);
p=verify(split(0,0,10),'a','edit earlier workout recalculates later ledger allocations');check(p.awards.Focus===10&&p.hydrationChange===20&&p.netXP===0,'earlier Focus edit allows later hydration without false rank gain');
p=verify(split(30,10,5),'b','edit mixed replacement preserves ledger order');check(p.awards.Focus===5&&p.after.Focus===60,'mixed edit preserves shared Focus cap');
p=verify(split(0,0,60),null,'full Focus cap preview matches actual save');check(p.awards.Focus===0&&p.netXP===0,'full cap produces zero additional net XP');
s.workouts=[{id:'rep190',date:d,type:'Strength',minutes:0,xp:0,activity:'Pull-ups',rep182:3,notes:''}];r.recalc123(s);p=verify(split(60,0,0),null,'fractional rep capacity preserved in workout preview');check(p.awards.Strength===58.5,'half-point Strength preview remains exact');
check(r.workoutXPPreview190(s,d,split(1,1,1),'missing')===null&&r.workoutXPPreview190(s,r.shiftDate(d,1),split(1,1,1))===null&&r.workoutXPPreview190(s,d,split(0,0,0))===null,'invalid workout preview rejected');
s.days[d].water=.02;s.workouts=[];r.recalc123(s);p=verify(split(0,0,60),null,'fractional hydration displaced exactly at cap');check(p.netXP===59.99&&p.hydrationChange===-.01,'fractional net gain is exact cents');
s.days[d].hydrationFocusSuspended190=true;p=verify(split(10,10,10),null,'suspended hydration eligibility respected by workout preview');check(p.hydrationChange===0&&p.netXP===30,'suspended water does not displace XP');
}

{const d=r.day(),s=r.prepareBackup146(r.defaults());s.days[d]={water:8};r.manualHydration190(s,d,16,d);check(r.progressionTotals190(s).hydrationXP===8,'activation from preexisting water');
check(r.undoHydration190(s,d)&&s.days[d].water===8&&r.progressionTotals190(s).hydrationXP===0,'undo first activation restores zero prior XP');
check(r.valid(s)&&s.days[d].hydrationFocusGoal190===100,'suspended eligibility retains valid frozen goal');
s.goals.water=200;r.manualHydration190(s,d,140,d);check(r.progressionTotals190(s).hydrationXP===50,'undo re-add cannot increase frozen reward ceiling');
r.manualHydration190(s,d,40,d);check(r.undoHydration190(s,d)&&s.days[d].water===140&&r.progressionTotals190(s).hydrationXP===50,'undo correction restores previous eligible reward');
check(r.undoHydration190(s,d)&&s.days[d].water===8&&r.progressionTotals190(s).hydrationXP===0,'second undo restores inactive legacy total');
check(!r.undoHydration190(s,d),'empty history undo is harmless');
r.saveBodyMeasurements190(s,d,{water:20,sleep:null,weight:null});check(r.valid(s)&&s.days[d].water===20&&r.progressionTotals190(s).hydrationXP===10,'body form values and trail save atomically');
r.saveBodyMeasurements190(s,d,{water:12,sleep:7,weight:140});check(r.valid(s)&&s.days[d].water===12&&s.days[d].sleep===7&&s.days[d].weight===140&&r.progressionTotals190(s).hydrationXP===6,'body form edits all fields without invalid trail');
r.saveBodyMeasurements190(s,d,{water:null,sleep:null,weight:null});check(r.valid(s)&&r.progressionTotals190(s).hydrationXP===0,'body form clear removes XP');
r.undoHydration190(s,d);check(r.valid(s)&&r.progressionTotals190(s).hydrationXP===6,'water-only undo restores water without changing other body fields');
let before=JSON.stringify(s);for(const values of [{water:501,sleep:7,weight:140},{water:12,sleep:25,weight:140},{water:12,sleep:7,weight:0},{water:12,sleep:7,weight:NaN}]){let rejected=false;try{r.saveBodyMeasurements190(s,d,values)}catch{rejected=true}check(rejected&&JSON.stringify(s)===before,'invalid body measurements atomic rejection')}
let round=r.prepareBackup146(s);check(r.valid(round)&&r.progressionTotals190(round).hydrationXP===6,'undo eligibility and trail round trip');
s.workouts=[{id:'focus-edit-190',date:d,type:'Focus',minutes:50,xp:50,activity:'Focus',notes:''}];r.recalc123(s);r.manualHydration190(s,d,80,d);check(r.progressionTotals190(s).Focus===60&&r.progressionTotals190(s).hydrationXP===10,'actual activity retains priority after water edit');
s.workouts[0].minutes=20;r.recalc123(s);check(r.progressionTotals190(s).Focus===60&&r.progressionTotals190(s).hydrationXP===40,'focus correction reallocates reward');
s.workouts=[];r.recalc123(s);check(r.progressionTotals190(s).Focus===40&&r.metrics11(s).focusDays===0,'deleting last practice reduces rank evidence independently');
}

{const d=r.day(),p=r.shiftDate(d,-1),f=r.shiftDate(d,1),s=r.defaults();
s.days[p]={water:30};check(r.manualHydration190(s,p,40,d)&&r.progressionTotals190(s).hydrationXP===0&&!s.v9?.hydrationFocusStart190,'historical manual edit before activation earns no hydration XP');
s.days[d]={water:8,targetSnapshot:{...s.goals,water:100},targetEstimated:false};
check(!r.manualHydration190(s,d,8,d)&&r.progressionTotals190(s).hydrationXP===0,'unchanged legacy water cannot activate hydration XP');
check(r.manualHydration190(s,d,16,d)&&s.v9.hydrationFocusStart190===d&&s.days[d].hydrationFocusGoal190===100&&r.progressionTotals190(s).hydrationXP===8,'first changed eligible daily total activates hydration');
check(r.manualHydration190(s,d,32,d)&&r.progressionTotals190(s).hydrationXP===16,'quick additions use saved total');
s.goals.water=200;s.days[d].targetSnapshot.water=200;check(r.manualHydration190(s,d,140,d)&&r.progressionTotals190(s).hydrationXP===50&&s.days[d].hydrationFocusGoal190===100,'daily reward goal remains frozen after goal change');
check(r.manualHydration190(s,d,null,d)&&r.progressionTotals190(s).hydrationXP===0&&s.days[d].hydrationFocusGoal190===100,'clearing removes reward but preserves frozen daily limit');
check(r.manualHydration190(s,d,80,d)&&r.progressionTotals190(s).hydrationXP===40&&s.workouts.length===0,'re-adding water derives reward without synthetic workout');
let before=JSON.stringify(s);for(const [date,n] of [[f,10],[d,-1],[d,501],[d,Infinity],[d,NaN],[d,'80'],['2026-02-30',8]]){let rejected=false;try{r.manualHydration190(s,date,n,d)}catch{rejected=true}check(rejected&&JSON.stringify(s)===before,'invalid manual hydration rejected atomically '+date+'/'+String(n))}
check(r.hydrationMarkersOK190(s),'valid activation and goal markers');
s.days[p].hydrationFocusGoal190=100;check(!r.hydrationMarkersOK190(s),'pre-activation marker rejected');delete s.days[p].hydrationFocusGoal190;
s.days[d].hydrationFocusGoal190='100';check(!r.hydrationMarkersOK190(s),'non-numeric daily marker rejected');s.days[d].hydrationFocusGoal190=100;
const restored=r.prepareBackup146(s);check(r.valid(restored)&&r.progressionTotals190(restored).hydrationXP===40,'manual hydration eligibility survives backup preparation');
const legacy=r.defaults();legacy.days[d]={water:100};check(r.hydrationMarkersOK190(legacy)&&r.progressionTotals190(legacy).hydrationXP===0,'legacy water remains valid and unawarded');
}

{const d=r.day(),p=r.shiftDate(d,-1),f=r.shiftDate(d,1),s=r.defaults();
s.workouts=[{id:'s190',type:'Strength',date:d,minutes:30,xp:30,activity:'Strength',notes:''},{id:'c190',type:'Cardio',date:d,minutes:10,xp:10,activity:'Cardio',notes:''},{id:'f190',type:'Focus',date:d,minutes:20,xp:20,activity:'Focus',notes:''},{id:'p190',type:'Focus',date:p,minutes:5,xp:5,activity:'Focus',notes:''},{id:'future190',type:'Focus',date:f,minutes:60,xp:60,activity:'Focus',notes:''}];
s.v9={hydrationFocusStart190:p};s.days={[d]:{water:80,hydrationFocusGoal190:100},[p]:{water:16,hydrationFocusGoal190:100},[f]:{water:120,hydrationFocusGoal190:120}};
const before=JSON.stringify(s),x=r.progressionTotals190(s),today=r.progressionTotals190(s,d),previous=r.progressionTotals190(s,p);
check(x.Strength===30&&x.Cardio===10&&x.Focus===73&&x.hydrationXP===48&&x.activityFocusXP===25&&x.overall===113,'hydration progression combines lifetime totals');
check(today.Strength===30&&today.Cardio===10&&today.Focus===60&&today.overall===100,'hydration daily totals share cap');
check(previous.Focus===13&&previous.hydrationXP===8&&r.progressionTotals190(s,f).overall===0,'hydration date scope excludes future');
check(r.rank12(s).lv===2&&r.rank12(s).xp===113,'hydration unified rank threshold');
check(JSON.stringify(s)===before,'hydration progression never mutates workout journal');
let m=r.metrics11(s);check(m.focusDays===2&&m.focusMinutes===25&&m.trainingDays===2,'hydration leaves practice and workout evidence unchanged');
let v=r.progressionView190(s);check(v.xp===73&&v.today===60&&v.summary.overall.xp===113&&v.summary.attributes.find(a=>a.name==='Focus').xp===73&&v.summary.attributes.find(a=>a.name==='Focus').todayXP===60,'hydration live rank and attribute view agree');
delete s.days[d].hydrationFocusGoal190;check(r.progressionTotals190(s,d).Focus===20,'unmarked legacy hydration earns no XP');
s.days[d].hydrationFocusGoal190='100';check(r.progressionTotals190(s,d).Focus===20,'invalid hydration eligibility fails closed');
s.days[d].hydrationFocusGoal190=100;s.days[d].water=0.02;check(r.progressionTotals190(s,d).Focus===20.01,'fractional hydration exact cents');
s.days[d].water=80;s.workouts[2].minutes=40;r.recalc123(s);check(r.progressionTotals190(s,d).Focus===60&&r.progressionTotals190(s,d).hydrationXP===20,'activity edit reallocates hydration without workout mutation');
s.workouts=s.workouts.filter(w=>w.id!=='f190');r.recalc123(s);check(r.progressionTotals190(s,d).Focus===40,'activity deletion restores available hydration XP');
s.days[d].water=40;check(r.progressionTotals190(s,d).Focus===20,'water edit derives corrected XP');s.days[d].water=null;check(r.progressionTotals190(s,d).Focus===0,'cleared water removes derived XP');
const mixed=r.defaults();mixed.v9={hydrationFocusStart190:d};mixed.workouts=[{date:d,type:'Strength',minutes:50,xp:50,parts123:{Strength:20,Cardio:10,Focus:20},xpParts123:{Strength:20,Cardio:10,Focus:20}}];mixed.days[d]={water:100,hydrationFocusGoal190:100};let mt=r.progressionTotals190(mixed,d);check(mt.Strength===20&&mt.Cardio===10&&mt.Focus===60&&mt.overall===90,'mixed session Focus shares hydration cap');
const many=r.defaults();many.v9={hydrationFocusStart190:r.shiftDate(d,-364)};for(let i=0;i<365;i++){let date=r.shiftDate(d,-i);many.days[date]={water:.02,hydrationFocusGoal190:100}}check(r.progressionTotals190(many).overall===3.65,'integer cents prevent long-history drift');
}
{let d=r.day(),x={...r.get(),workouts:[{id:'rep-a',date:d,type:'Strength',activity:'Pull-ups',minutes:0,rep182:3,xp:0},{id:'rep-b',date:d,type:'Strength',activity:'Plank',minutes:0,rep182:115,xp:0},{id:'rep-c',date:d,type:'Strength',activity:'Weight training',minutes:20,xp:0}]};r.recalc123(x);check(x.workouts[0].xp===1.5&&x.workouts[1].xp===57.5&&x.workouts[2].xp===1,'half-point reps share daily cap');check(r.valid(x),'rep records validate');check(r.level11(99.5).xp===99.5&&r.level11(99.5).lv===1&&r.level11(100).lv===2,'fractional rank progress preserves exact XP');check(r.level11(1.5).earned===1.5,'fractional attribute progress');let extraOnly={...x,workouts:[x.workouts[0]]};check(r.metrics11(extraOnly).strengthDays===1&&r.metrics11(extraOnly).trainingDays===1,'rep-only training counts toward consistency');check(r.metrics11(extraOnly).pull===null,'aggregate repetitions cannot certify a single-set PR');check(r.rank12(extraOnly).xp===1.5,'rank includes fractional exercise XP');let y=r.prepareBackup146(JSON.stringify(x));check(y.workouts[0].rep182===3&&y.workouts[0].xp===1.5,'rep backup preserves half points');x.workouts.shift();r.recalc123(x);check(x.workouts[1].xp===2.5,'delete reallocates fractional XP');x.workouts[0].rep182=1;r.recalc123(x);check(x.workouts[0].xp===.5&&x.workouts[1].xp===20,'edit recalculates XP');for(let n of [-1,0,1.5,10001,NaN])check(!r.repOK182({...x.workouts[0],rep182:n}),'reject invalid rep count '+n);check(!r.repOK182({...x.workouts[0],minutes:1}),'reject fabricated duration');}check(r.status().dbReady9,'fresh database initializes');check(await r.profile('Regression Athlete'),'profile saved');check(await r.activate(),'routine activation');check(await r.planWorkout()&&r.complete()&&r.xp('Strength')===45,'planned workout and XP');check(await r.manual('Strength',30)&&r.xp('Strength')===60,'daily XP cap');check(await r.manual('Cardio',20)&&await r.manual('Focus',15)&&r.xp('Cardio')===20&&r.xp('Focus')===15,'independent attributes');check(await r.nutrition()&&r.totals().calories===400,'nutrition and hydration');let backup=r.get();check(r.valid(backup),'populated database valid');
r=harness();await r.boot9();check(r.get().name===backup.name&&r.get().workouts.length===4&&r.complete(),'restart persistence');let prior=store.get('vicefit.v1');failWrite=true;check(!(await r.water(64))&&!r.status().locked&&store.get('vicefit.v1')===prior&&r.get().days[r.day()].water===32,'quota rollback');failWrite=false;check(await r.water(64),'quota retry');await r.undoLast9();check(r.get().days[r.day()].water===32,'undo');await r.undoLast9();check(r.get().days[r.day()].water===64,'redo');check(await r.restoreBackup147(backup)&&r.get().days[r.day()].water===32,'backup restore');
{let date=r.day(),base=r.get(),prev=r.shiftDate(date,-1);check(await r.repAdd183('Pull-ups',3,prev),'rep transaction commits');check(r.get().workouts.at(-1).xp===1.5,'half-point transaction exact');let raw=store.get('vicefit.v1'),before=r.get();failWrite=true;let ok=await r.repAdd183('Squats',5,prev);failWrite=false;check(!ok&&JSON.stringify(r.get())===JSON.stringify(before)&&store.get('vicefit.v1')===raw&&!r.status().locked,'rep quota failure atomic rollback');check(await r.repAdd183('Plank',119,prev),'rep retry commits');check(r.get().workouts.at(-1).xp===58.5,'rep cap preserves fractional remaining award');check(await r.repAdd183('Push-ups',7,prev)&&r.get().workouts.at(-1).xp===0,'zero XP extra exercise still recorded');let report=r.weeklyReport9();check(report.sessions===4&&report.extraEntries===3&&report.extraReps===10&&report.plankSeconds===119,'weekly workload separates reps seconds and timed sessions');check(r.recoveryInfo().groups.Back===prev&&r.recoveryInfo().groups.Core===prev&&r.recoveryInfo().groups.Chest===prev,'rep recovery evidence includes trained muscle groups');check(r.chartData('extraReps',7).at(-2).val===10&&r.chartData('plankSeconds',7).at(-2).val===119&&r.chartData('minutes',7).at(-2).val===null,'rep analytics avoid artificial duration');await r.undoLast9();check(r.get().workouts.length===6,'undo capped rep record');await r.undoLast9();check(r.get().workouts.length===7&&r.get().workouts.at(-1).rep182===7,'redo capped rep record');let snapshot=r.get(),reopened=harness();await reopened.boot9();check(reopened.get().workouts.at(-2).xp===58.5&&reopened.get().workouts.at(-1).rep182===7,'reopen preserves half-point and zero-point records');check(await r.restoreBackup147(base),'restore pre-rep fixture');check(await r.restoreBackup147(snapshot)&&r.get().workouts.at(-2).xp===58.5,'restore rep fixture');check(await r.restoreBackup147(base),'return to original fixture');}

{let unchanged=store.get('vicefit.v1'),name=r.get().name;failWrite=true;let ok=await r.profile(name);failWrite=false;check(ok&&store.get('vicefit.v1')===unchanged&&!r.status().locked,'unchanged fallback save skips quota-sensitive rewrite');}
let other=harness();await other.boot9();check(await r.profile('Newer writer'),'first instance writes');check(!(await other.profile(other.get().name))&&!other.status().locked,'stale unchanged fallback save still checks concurrency');check(!(await other.profile('Stale writer'))&&!other.status().locked,'stale fallback instance refused');let fresh=harness();await fresh.boot9();check(fresh.get().name==='Newer writer','stale instance did not overwrite');
let legacy=r.defaults();legacy.name='Legacy v1';legacy.workouts=[{id:'legacy-a',type:'Focus',date:r.day(),minutes:15,xp:15,activity:'Mobility',notes:''}];let migrated=r.prepareBackup146(legacy);check(r.valid(migrated)&&migrated.workouts.length===1&&migrated.workouts[0].xp===15,'legacy v1 migration');check(!r.delta9(r.records9(backup),r.records9(r.unpack9(r.records9(backup)))).length,'populated raw round trip');
let malformed=0;for(let x of [null,[],{},'not json',{meta:'{}'}])try{r.prepareBackup146(x)}catch{malformed++}check(malformed===5,'malformed backup rejection');let rec=r.records9(backup);rec.set('day:__proto__','{}');let denied=false;try{r.checkKeys128(rec)}catch{denied=true}check(denied,'unsafe storage keys rejected');
for(let v of ['=1+1','   =1','\t@SUM(A1)','\u200b+1','\uff1d1','\n-1'])check(r.csvCell(v).startsWith("\"'"),'CSV formula escaped '+JSON.stringify(v));check(r.csvCell(-1)==='"-1"','numeric export preserved');check(r.csvCell('normal, "food"')==='"normal, ""food"""','CSV quotes preserved');
check(r.classify10([80,80,75]).classification==='First class','235 first class');check(r.classify10([100,39,100]).classification==='Fail','individual event minimum');check(r.classify10([70,70,70],[40,40,40],true).combatStandard&&!r.classify10([70,70,69],[40,40,40],true).combatStandard,'combat PFT 210 boundary');check(r.classify10([100,100,100],[0,NaN,0])===null,'invalid minima rejected');
for(let [xp,lv] of [[0,1],[99,1],[100,2],[219,2],[220,3],[360,4]])check(r.level11(xp).lv===lv,'level boundary '+xp);
check(r.dateOK('2024-02-29')&&!r.dateOK('2026-02-29')&&r.shiftDate('2026-12-31',1)==='2027-01-01','calendar boundaries');check(r.intervalStatus({start:1000,work:10,rest:5,rounds:2,pause:null},26000).done,'interval finish');
check(!r.encryptedShape154({format:'VICEFIT-encrypted-v1',salt:'A'.repeat(1000),iv:'A'.repeat(16),data:'A'.repeat(24)}),'malformed encryption parameters rejected');
if(globalThis.crypto?.subtle&&typeof TextEncoder==='function'&&typeof btoa==='function'){let encrypted=await r.encryptBackup9(backup,'test-only-passphrase-123');check((await r.decryptBackup9(encrypted,'test-only-passphrase-123')).name===backup.name,'AES-GCM backup round trip');let refused=false;try{await r.decryptBackup9(encrypted,'incorrect-password')}catch{refused=true}check(refused,'wrong backup password rejected')}
let data=Array.from({length:150000},(_,i)=>({date:r.day(),weight:i===500?9999:i%100}));let q=r.trendStats159(data,'weight');check(q.max===9999&&q.min===0&&q.points.length<=240,'bounded chart preserves extrema');let runs=r.runStats8(Array.from({length:100000},()=>({date:r.day(),miles:1,seconds:600})));check(runs.count===100000&&runs.bestPace===600,'100000-run statistics');
check(html.includes('name="referrer" content="no-referrer"')&&html.includes("object-src 'none'"),'privacy policy present');check(!sw.includes('cdn.jsdelivr.net')&&sw.includes("r.type==='opaque'"),'unverified scanner excluded from service worker; opaque core responses rejected');
let runState=structuredCloneForTests(backup),date=r.day();function structuredCloneForTests(s){return JSON.parse(JSON.stringify(s))}
runState.v6.runs=[{id:'r-test',date,miles:1.234567,seconds:600,route:[[1,2],[1.01,2]],splits:[490],kmSplits:[300]}];runState.workouts.push({id:'w-test',type:'Cardio',date,minutes:10,xp:10,activity:'Running',notes:'',runId123:'r-test'});
r.changeRun161(runState,'r-test',{date,miles:1.234567,seconds:600});check(runState.v6.runs[0].route.length===2,'unchanged run retains exact GPS route');
r.changeRun161(runState,'r-test',{date,miles:2,seconds:1200});check(runState.v6.runs[0].route===undefined&&runState.workouts.find(w=>w.id==='w-test').minutes===20,'run correction updates XP-linked minutes and clears obsolete route');
let rejectedRun=false;try{r.changeRun161(runState,'r-test',{date,miles:.01,seconds:30})}catch{rejectedRun=true}check(rejectedRun&&runState.v6.runs[0].seconds===1200,'invalid XP-linked short correction rejected');
r.changeRun161(runState,'r-test',{date,miles:2,seconds:1200,includeXP:false});check(!runState.workouts.some(w=>w.runId123==='r-test')&&runState.v6.runs.length===1,'run correction removes XP without deleting run');
r.changeRun161(runState,'r-test',{date,miles:2,seconds:1200,includeXP:true});check(runState.workouts.filter(w=>w.runId123==='r-test').length===1&&runState.workouts.find(w=>w.runId123==='r-test').minutes===20,'run correction restores one linked activity');
r.changeRun161(runState,'r-test',{date,miles:2,seconds:1200,includeXP:true});check(runState.workouts.filter(w=>w.runId123==='r-test').length===1,'repeated XP selection is idempotent');
r.changeRun161(runState,'r-test',{date,miles:.01,seconds:30,includeXP:false});check(runState.v6.runs[0].seconds===30&&!runState.workouts.some(w=>w.runId123==='r-test'),'short run correction explicitly removes XP');
r.changeRun161(runState,'r-test',{date,miles:2,seconds:1200,includeXP:true});
runState.v6.runs.push({id:'r-duplicate',date,miles:3,seconds:1800});rejectedRun=false;try{r.changeRun161(runState,'r-test',{date,miles:3,seconds:1800})}catch{rejectedRun=true}check(rejectedRun,'duplicate correction rejected');
r.changeRun161(runState,'r-test',null);check(runState.v6.runs.length===1&&!runState.workouts.some(w=>w.id==='w-test'),'run deletion removes linked activity atomically');
runState.workouts.push({id:'planned-test',planId:'p',planRun124:'r-duplicate'});rejectedRun=false;try{r.changeRun161(runState,'r-duplicate',null)}catch{rejectedRun=true}check(rejectedRun&&runState.v6.runs.length===1,'planned run protected from standalone deletion');
if(typeof atob==='function'&&typeof btoa==='function'){let source='x'.repeat(100001),decoded=r.from64_9(btoa(source));check(decoded.length===source.length&&decoded.every(x=>x===120),'chunked base64 decoding across boundaries');let rejected=false;try{r.from64_9('a===')}catch{rejected=true}check(rejected,'malformed base64 padding rejected')}
if(typeof TextDecoder==='function'){let canceled=false,released=false,oversized={body:{getReader:()=>({read:async()=>({done:false,value:new Uint8Array(4000001)}),cancel:async()=>{canceled=true},releaseLock:()=>{released=true}})}};let rejected=false;try{await r.boundedFoodJSON160(oversized)}catch{rejected=true}check(rejected&&canceled&&released,'oversized streamed food response canceled');check((await r.boundedFoodJSON160({text:async()=> '{"products":[]}' })).products.length===0,'food JSON fallback parses normal payload')}
let route=[[0,179.9],[0,-179.9],[0,-179.8]],unwrapped=r.routePoints162(route);check(Math.abs(unwrapped[1][1]-180.1)<1e-8&&route[1][1]===-179.9,'antimeridian route unwrapped without mutating GPS data');
let back=r.routePoints162([[0,-179.9],[0,179.9]]);check(Math.abs(back[1][1]+180.1)<1e-8,'reverse antimeridian crossing');
let healthDate=r.shiftDate(r.day(),-1),health=r.parseHealthJSON(JSON.stringify({format:'vicefit-health-v1',days:{[healthDate]:{waterFlOz:15,sleepHours:7}},workouts:[{id:'health-unique',date:healthDate,activity:'Walking',minutes:20}]}));let imported=await fresh.applyHealth(health);check(imported.n===2&&imported.w===1,'Health import adds previously absent measurements and workout');let healthDay=fresh.get().days[healthDate];check(healthDay.water===15&&healthDay.waterTrail124.length===1&&healthDay.waterTrail124[0].before===null,'first imported water entry has undo history');let second=await fresh.applyHealth(health);check(second.n===0&&second.w===0,'repeated Health import is idempotent');let conflict=false;try{await fresh.applyHealth({...health,workouts:[{...health.workouts[0],minutes:25}]})}catch{conflict=true}check(conflict&&fresh.get().healthWorkouts.find(x=>x.id==='health-unique').minutes===20,'conflicting Health IDs cannot overwrite records');
let healthList=Array.from({length:121},(_,i)=>({id:'import-'+i,date:r.day(),activity:'Walk',minutes:10}));let slice=r.healthSlice163(healthList,2);check(slice.records.length===21&&slice.records[0].id==='import-20'&&slice.max===2,'Health history exposes all older records');check(r.healthSlice163(healthList,99).index===2,'Health page clamps after deletion');let hs={healthWorkouts:healthList,workouts:[{id:'manual'}],days:{[r.day()]:{water:10}}};r.deleteHealth163(hs,'import-50');check(hs.healthWorkouts.length===120&&hs.workouts.length===1&&hs.days[r.day()].water===10,'individual Health deletion preserves manual data');let mixed=r.parseHealthJSON(JSON.stringify({format:'vicefit-health-v1',days:{[r.day()]:{weightLb:140,sleepHours:90},bad:{waterFlOz:12}},workouts:[{id:'valid',date:r.day(),activity:'Walk',minutes:10},{id:'valid',date:r.day(),activity:'Walk',minutes:10},{id:'bad',date:r.day(),activity:'Walk',minutes:-1}]}));check(mixed.skipped===3&&mixed.duplicateWorkouts===1&&mixed.workouts.length===1&&mixed.days[r.day()].weight===140,'Health parser reports malformed and duplicate entries');
let seed=1336;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let i=0;i<1000;i++){let x=rand(10000000),v=r.level11(x),n=v.lv-1;check(v.start===10*n*n+90*n&&v.next===10*(n+1)*(n+1)+90*(n+1)&&v.start<=x&&x<v.next&&v.percent>=0&&v.percent<100,'seeded XP level invariant '+i)}
for(let i=0;i<120;i++){let inventory=[[5,rand(6)],[10,rand(6)],[25,rand(6)]],target=45+rand(250),want=45,count=0;for(let a=0;a<=inventory[0][1];a++)for(let b=0;b<=inventory[1][1];b++)for(let c=0;c<=inventory[2][1];c++){let w=45+2*(5*a+10*b+25*c),n=a+b+c;if(w<=target&&(w>want||w===want&&n<count)){want=w;count=n}}let p=r.exactPlates9(target,45,inventory);check(p&&p.loaded===want&&p.remaining===target-want&&p.counts.reduce((n,x)=>n+x[1],0)===count,'seeded plate oracle '+i)}
let profile={initial:140,target:140,height:64,age:21,sex:'male',activity:1.55,duration:90,start:r.day()},m=r.macroCalc(profile);check(!m.error&&m.maintenance===Math.round((10*140*.45359237+6.25*64*2.54-5*21+5)*1.55)&&Math.abs(m.calories-4*m.protein-4*m.carbs-9*m.fat)<=2,'maintenance and macro energy arithmetic');check(!!r.macroCalc({...profile,target:66}).error,'unsafe low-BMI goal rejected');check(!!r.macroCalc({...profile,start:r.shiftDate(r.day(),1)}).error,'future nutrition goal rejected');
store.clear();const cycleHarness=harness();await cycleHarness.boot9();check(await cycleHarness.cycleTest164()&&cycleHarness.goalsAt(cycleHarness.day()).calories===2600&&cycleHarness.get().days[cycleHarness.day()].targetSnapshot.calories===2600,'recordGoals retains effective cycling target');let oldGoal=cycleHarness.get().days[cycleHarness.shiftDate(cycleHarness.day(),-1)].targetSnapshot.calories;check(await cycleHarness.changeGoal164()&&cycleHarness.goalsAt(cycleHarness.day()).calories===2700&&cycleHarness.get().days[cycleHarness.shiftDate(cycleHarness.day(),-1)].targetSnapshot.calories===oldGoal,'base goal change updates current cycle without rewriting past');check(await cycleHarness.independent164()&&cycleHarness.goalsAt(cycleHarness.day()).calories===2000,'independent cycling takes precedence');check(await cycleHarness.changeGoal164()&&cycleHarness.goalsAt(cycleHarness.day()).calories===2000,'base goal changes preserve independent target');check(await cycleHarness.shiftToday165()&&cycleHarness.goalsAt(cycleHarness.day()).calories===1800,'shifting today to recovery refreshes independent macro target');check(await cycleHarness.newPlan165()&&cycleHarness.goalsAt(cycleHarness.day()).calories===2300,'active rest day uses the base minus 200 while archived custom rules stay dormant');check(await cycleHarness.archiveBack167()&&cycleHarness.goalsAt(cycleHarness.day()).calories===1800&&cycleHarness.valid(cycleHarness.get()),'archived campaign activation preserves effective target and archive integrity');check(await cycleHarness.expiry164()&&cycleHarness.nutritionAdvice().text.includes('timeline has ended'),'expired nutrition goal does not recommend further adjustment');
let added=r.nextSet166({weight:50,reps:8,kind:'normal',done:true,rpe:9,slot135:3});check(added.weight===50&&added.reps===8&&!added.done&&added.rpe===undefined&&added.slot135===undefined,'new set carries targets but not historical effort or slot identity');let target={weight:60,reps:10,actionable:true},rows=[{weight:50,reps:8,done:true,rpe:8},{weight:50,reps:8,done:false,rpe:7},{weight:20,reps:5,kind:'warmup',done:false}];check(r.applyTrainingProposal166(rows,target,{name:'Deload'})===0&&rows[1].weight===50,'progression blocked on prescribed deload');check(r.applyTrainingProposal166(rows,target,{name:'Strength'},true)===0,'progression blocked by session recovery toggle');check(r.applyTrainingProposal166(rows,{...target,actionable:false},{name:'Strength'})===0,'non-actionable recommendation cannot overwrite targets');check(r.applyTrainingProposal166(rows,target,{name:'Strength'})===1&&rows[0].weight===50&&rows[0].rpe===8&&rows[1].weight===60&&rows[1].rpe===undefined&&rows[2].weight===20,'progression preserves completed and warmup sets and clears stale effort');check(r.applyTrainingProposal166(rows,target,{name:'Strength'})===0,'repeated progression is idempotent');let rx={exercises:[{name:'Bench Press',sets:1,reps:8,weight:50}]},link=r.prescriptionFor125(rx,'Bench Press');check(link==='ex:bench press'&&r.prescriptionFor125(null,'Bench Press')===null,'prescription lookup is null-safe and links restored exercise');check(r.completion124(rx,[{name:'Bench Press',prescription125:link}],[[{weight:50,reps:8,done:true}]])==='complete','relinked exercise completes original prescription');
let clock=r.initialClock167(null,{status124:'partial',minutes:30});check(clock.elapsed===1800000&&clock.since===null,'partial resume initializes cumulative timer');check(r.clockElapsed167({...clock,since:1000},61000)===1860000,'resumed timer adds newly elapsed time');check(r.clockElapsed167({...clock,since:1000},500)===1800000,'clock rollback cannot subtract saved minutes');check(r.initialClock167({clock124:{elapsed:1234,since:500}}, {status124:'partial',minutes:30}).elapsed===1234,'persisted draft timer takes precedence');check(r.initialClock167(null,{status124:'complete',minutes:30}).elapsed===0,'completed-workout correction does not automatically accumulate time');let portable=r.portable8({id:'source-mode',name:'Portable mode',start:r.day(),duration:1,cycle:['t'],templates:[{id:'t',name:'Workout',exercises:[{name:'Unique custom movement',sets:1,reps:10,weight:0}]}]});check(portable.plan.trackingModes139['unique custom movement']==='weighted','portable routine explicitly records default tracking mode');
let ics=r.calendar9({id:'bad\r\nX-Injected:yes',name:'Export',start:r.day(),duration:1,cycle:['t'],templates:[{id:'t',name:'A\rX-Injected:yes,;\\'+'🏋'.repeat(40),exercises:[{name:'Bench Press',sets:1,reps:8,weight:50}]}]});check(!ics.includes('\r\nX-Injected:')&&!ics.includes('\rX-Injected:')&&ics.includes('\\nX-Injected:yes\\,\\;\\\\'),'calendar export prevents property injection and escapes text');check(ics.split('\r\n').every(l=>Buffer.byteLength(l)<=75),'calendar UTF-8 lines folded to 75 octets');let pts=[{lat:0,lon:0,t:1000,acc:5},{lat:0,lon:.001,t:61000,acc:5}];check(r.validGPSDraft168(pts,100000),'valid GPS draft accepted');check(!r.validGPSDraft168([{...pts[0]}, {...pts[1],t:86402000}],90000000),'GPS recovery rejects duration over 24 hours');check(!r.validGPSDraft168([pts[0],{...pts[1],t:1001}],100000),'GPS recovery rejects impossible speed');check(!r.validGPSDraft168([pts[0],{...pts[1],acc:36}],100000),'GPS recovery rejects poor accuracy');let summary=r.activityCSV168([{id:'manual',date:r.day(),activity:'=1+1',type:'Focus',minutes:20,xp:20,notes:'manual'},{id:'mixed',date:r.day(),activity:'Workout',type:'Strength',minutes:50,xp:50,parts123:{Strength:30,Cardio:15,Focus:5},xpParts123:{Strength:30,Cardio:15,Focus:5}}]);check(summary.split('\r\n').length===3&&summary.includes(`"manual","'=1+1"`)&&summary.includes('"30","15","5","30","15","5"'),'activity summary includes standalone and mixed sessions with safe CSV values');
check(r.readRevision169(undefined,0)===0&&r.readRevision169(0,0)===0,'fresh empty database has initial revision zero');check(r.readRevision169(1,0)===null&&r.readRevision169(99,0)===null,'empty previously committed database must fail closed');check(r.readRevision169(undefined,1)===null&&r.readRevision169(0,1)===null,'populated database must have persisted positive revision');check(r.readRevision169(15,20)===15&&r.readRevision169(-1,0)===null&&r.readRevision169('15',1)===null,'revision type and range checked');check(r.undoShape154([['day:'+r.day(),null]])&&!r.undoShape154([]),'valid deletion inverse accepted; empty undo discarded');check(!r.undoShape154([['bad:key',null]])&&!r.undoShape154([['workout:x','{"id":"y"}']])&&!r.undoShape154([['day:bad',null]]),'undo rejects unknown keys, wrong record identity and malformed dates');check(!r.undoShape154([['meta',null]])&&!r.undoShape154([['day:'+r.day(),'{broken']])&&!r.undoShape154([['day:'+r.day(),null],['day:'+r.day(),null]]),'undo rejects metadata removal, malformed JSON and duplicate keys');
for(const sex of ['constructor','__proto__','toString','hasOwnProperty','invalid',null])check(r.pullScore10(21,sex,10)===null,'pull-up scoring rejects invalid selector '+String(sex));check(r.classify10(Array(3))===null&&r.classify10([100,100,100],Array(3))===null,'classification rejects missing event values');let longJournal=r.prepareBackup146(r.defaults());for(let i=0;i<2190;i++){let date=r.shiftDate(r.day(),-Math.floor(i/3));longJournal.workouts.push({id:'stress-'+i,type:['Strength','Cardio','Focus'][i%3],date,minutes:30,xp:0,activity:'Stress test',notes:''});longJournal.days[date]={water:80,weight:140,sleep:8}}let large=r.prepareBackup146(longJournal),packed=r.records9(large);check(large.workouts.length===2190&&Object.keys(large.days).length===730&&r.valid(r.unpack9(packed))&&!r.delta9(packed,r.records9(r.unpack9(packed))).length,'two-year journal round-trip preserves 2190 workouts and 730 daily logs');let seed170=7412;for(let i=0;i<128;i++){seed170=(Math.imul(seed170,1664525)+1013904223)>>>0;let map=new Map(packed),key=['unknown:','workout:','day:','run:'][seed170%4]+(seed170>>>2);map.set(key,JSON.stringify({id:'different',date:'invalid'}));let rejected=false;try{r.checkKeys128(map)}catch{rejected=true}check(rejected,'seeded malformed record rejected '+i)}check(r.valid(large)&&large.workouts.length===2190,'adversarial testing preserves original journal');
let start171='2024-02-27',t171={id:'t',name:'Test',exercises:[]},p171={start:start171,duration:180,cycle:['t',''],templates:[t171]},hist171=Array.from({length:730},(_,i)=>({date:r.shiftDate(start171,i),goals:{calories:2000+i}})).reverse();for(let i=-2;i<182;i++){let date=r.shiftDate(start171,i),expected=r.slots(p171).find(s=>s.date===date)||null;check(JSON.stringify(r.slotAt171(p171,date))===JSON.stringify(expected),'direct repeated schedule lookup '+i)}p171.schedule=Array.from({length:180},(_,i)=>i%3?'':'t');for(let i=0;i<180;i++)check(JSON.stringify(r.slotAt171(p171,r.shiftDate(start171,i)))===JSON.stringify(r.slots(p171)[i]),'direct explicit schedule lookup '+i);for(let i=-1;i<731;i+=7){let d=r.shiftDate(start171,i),expected=hist171.filter(x=>x.date<=d).sort((a,b)=>a.date.localeCompare(b.date)).at(-1)||null;check(r.latestGoal171(hist171,d)===expected,'historical goal lookup '+i)}let days171={};for(let i=0;i<730;i++)if(i%3)days171[r.shiftDate(start171,i)]={weight:120+i%20};for(let i=0;i<730;i+=7){let d=r.shiftDate(start171,i),a=Object.entries(days171).filter(([k,v])=>k>=r.shiftDate(d,-6)&&k<=d&&v.weight>0).map(([,v])=>v.weight),expected=a.length?a.reduce((n,w)=>n+w,0)/a.length:null;check(r.weightTrend171(days171,d)===expected,'bounded weight trend '+i)}
for(const bad of ['AB==','AAB=','AA==AAAA','AAAA AAA','AAAA\nAAA','a===']){let rejected=false;try{r.from64_9(bad)}catch{rejected=true}check(rejected,'reject noncanonical backup base64 '+JSON.stringify(bad))}for(const key of ['__proto__','constructor','prototype']){let bad=r.defaults();bad.extra=JSON.parse('{"'+key+'":{"polluted":true}}');let rejected=false;try{r.prepareBackup146(bad)}catch{rejected=true}check(rejected,'reject nested unsafe backup property '+key)}let deep={},ptr=deep;for(let i=0;i<70;i++){ptr.child={};ptr=ptr.child}let refused172=false;try{r.safeBackupTree172(deep)}catch{refused172=true}check(refused172,'reject deeply nested backup');if(globalThis.crypto?.subtle){let a=await r.encryptBackup9(r.defaults(),'security-test-only-123');let raw=r.from64_9(a.data);raw[0]^=1;a.data=btoa(String.fromCharCode(...raw));let rejected=false;try{await r.decryptBackup9(a,'security-test-only-123')}catch{rejected=true}check(rejected,'AES-GCM tampered ciphertext rejected')}

// Run a month of actual persistence transactions in an isolated store; restart weekly.
store.clear();let daily173=harness();await daily173.boot9();let expected173=new Map(),seed173=189;
for(let i=29;i>=0;i--){let date=daily173.shiftDate(daily173.day(),-i);seed173=(Math.imul(seed173,1664525)+1013904223)>>>0;let minutes=[20+seed173%60,10+seed173%65,5+seed173%70,25],water=64+seed173%65,calories=1800+seed173%700;
if(i%7===0){let before=daily173.get(),raw=store.get('vicefit.v1');failWrite=true;let ok=await daily173.daily173(date,minutes,water,calories);failWrite=false;check(!ok&&store.get('vicefit.v1')===raw&&JSON.stringify(daily173.get())===JSON.stringify(before),'daily quota failure rolls back all records '+i)}
check(await daily173.daily173(date,minutes,water,calories),'daily workout and diary transaction '+i);expected173.set(date,{minutes,water,calories});let s=daily173.get();check(daily173.valid(s)&&s.workouts.length===expected173.size*4&&s.days[date].water===water&&s.days[date].foods[0].calories===calories,'daily journal preserves nutrition and workouts '+i);
let xp173=s.workouts.filter(w=>w.date===date).map(w=>w.xp);let oracle=[Math.min(60,minutes[0]),Math.min(60,minutes[1]),Math.min(60,minutes[2]),Math.min(25,Math.max(0,60-minutes[0]))];check(JSON.stringify(xp173)===JSON.stringify(oracle),'daily XP oracle '+i);
if(i%7===0){daily173=harness();await daily173.boot9();check(daily173.valid(daily173.get())&&daily173.get().workouts.length===expected173.size*4,'weekly restart preserves journal '+i)}}
let final173=daily173.get();for(let [date,x] of expected173)check(final173.days[date].water===x.water&&final173.days[date].foods[0].calories===x.calories&&final173.workouts.filter(w=>w.date===date).length===4,'month-end date isolation '+date);
check(final173.workouts.length===120&&Object.keys(final173.days).length===30,'complete 30-day diary contains 120 sessions');
let timer174={start:1000,work:30,rest:10,rounds:3,pause:null};check(r.restoreInterval174(JSON.stringify(timer174),2000)?.start===1000,'active interval restores');check(r.restoreInterval174(JSON.stringify(timer174),111000)===null,'completed interval discarded');check(r.restoreInterval174(JSON.stringify({...timer174,pause:31000}),1000000)?.pause===31000,'long-paused interval retains position');for(let invalid of ['{bad',JSON.stringify({...timer174,work:0}),JSON.stringify({...timer174,pause:3000}),JSON.stringify({...timer174,start:5000})])check(r.restoreInterval174(invalid,2000)===null,'invalid interval recovery rejected '+invalid);
let stamp174=Date.now()-86400000;check(r.recoveredGPSDate174('9999-01-01',stamp174)===r.shiftDate(r.day(),-1)||r.recoveredGPSDate174('9999-01-01',stamp174)===r.day(),'future GPS date replaced by timestamp date');check(r.recoveredGPSDate174('2024-01-01',stamp174)==='2024-01-01','valid historical GPS date retained');
for(let weight of ['lb','kg'])for(let water of ['oz','ml','l'])for(let height of ['in','cm']){let values=[...Array.from({length:50},(_,i)=>['weight',66+i*17.123]),...Array.from({length:50},(_,i)=>['water',i*10.123]),...Array.from({length:50},(_,i)=>['height',48+i*.93])];let out=r.unitRoundtrip174({weight,water,height},values);check(out.every(([display,back],i)=>Number.isFinite(display)&&back===values[i][1]),'unchanged measurements preserve exact storage in '+[weight,water,height].join('/'))}

check(!/maximum-scale\s*=\s*1(?:[,"]|\s)|user-scalable\s*=\s*no/i.test(html.match(/<meta name="viewport"[^>]*>/)[0]),'viewport permits user zoom');
let full175={id:'program175',name:'180-day acceptance fixture',start:r.day(),duration:180,programMode:true,carryMode:'prescribed',phaseStyle:'blocks',cycle:['a','b',''],schedule:Array.from({length:180},(_,i)=>i%3===2?'':i%3===0?'a':'b'),dayNotes:Array.from({length:180},(_,i)=>'Training day '+(i+1)),templates:[{id:'a',name:'Strength',exercises:[{name:'Bench Press',sets:2,reps:8,weight:95,setDetails:[{weight:90,reps:8},{weight:95,reps:8}]}]},{id:'b',name:'Recovery',deload124:true,exercises:[{name:'Acceptance Hold (timed)',sets:2,reps:45,weight:0}]}]};
let original175=r.portable8(full175).plan;let fingerprint175=p=>JSON.stringify(Object.fromEntries(Object.entries(p).filter(([k])=>!['id','start'].includes(k))));let prev175=original175;
for(let i=0;i<12;i++){let next=r.importRoutine8(JSON.parse(JSON.stringify({format:'VICEFIT-routine',version:1,plan:prev175})));check(next.id!==prev175.id&&fingerprint175(next)===fingerprint175(original175),'180-day routine import cycle '+i);prev175=next}
check(r.slots(prev175).length===180&&r.slots(prev175).filter(x=>x.template).length===120&&r.slots(prev175).filter(x=>x.template?.deload124).length===60,'180-day program preserves training/rest/deload days');
for(const change of [p=>p.schedule.pop(),p=>p.schedule[12]='missing',p=>p.dayNotes.pop(),p=>p.duration=181,p=>p.templates[1].exercises[0].weight=5,p=>p.trackingModes139['acceptance hold (timed)']='invalid',p=>p.extra=JSON.parse('{"__proto__":{"bad":true}}')]){let p=structuredClone(original175);change(p);let rejected=false;try{r.importRoutine8({format:'VICEFIT-routine',version:1,plan:p})}catch{rejected=true}check(rejected,'invalid program rejected')}
let originalRecords175=r.records9(final173),cycle175=final173;for(let i=0;i<12;i++){cycle175=r.prepareBackup146(i%2?JSON.stringify(cycle175):JSON.stringify(Object.fromEntries(r.records9(cycle175))));check(r.valid(cycle175)&&!r.delta9(originalRecords175,r.records9(cycle175)).length,'full journal repeat backup round trip '+i)}

let huge176=r.defaults();for(let i=0;i<10000;i++){let date=r.shiftDate(r.day(),-Math.floor(i/10));huge176.workouts.push({id:'stress176-'+i,type:['Strength','Cardio','Focus'][i%3],date,minutes:1+i%240,xp:0,activity:'Large journal',notes:''});huge176.days[date]={water:64+i%50,weight:140,sleep:8}}let large176=r.prepareBackup146(huge176),packed176=r.records9(large176);check(large176.workouts.length===10000&&Object.keys(large176.days).length===1000&&r.valid(r.unpack9(packed176))&&!r.delta9(packed176,r.records9(r.unpack9(packed176))).length,'10000 workouts and 1000 dates survive raw backup round trip');
store.clear();let stress176=harness();await stress176.boot9();let rng176=123456789,random176=()=>{rng176=(Math.imul(rng176,1664525)+1013904223)>>>0;return rng176};let model176=[],water176=new Map();
for(let i=0;i<160;i++){let before=stress176.get(),raw=store.get('vicefit.v1'),action=['add','add','edit','delete','water'][random176()%5];if(!model176.length&&['edit','delete'].includes(action))action='add';let target=model176.length?model176[random176()%model176.length]:null;let op={action,date:stress176.shiftDate(stress176.day(),-(random176()%45)),type:['Strength','Cardio','Focus'][random176()%3],minutes:1+random176()%240,water:random176()%501,id:target?.id};let failure=i%9===0,noOp=action==='edit'&&target?.minutes===op.minutes||action==='water'&&water176.get(op.date)===op.water;failWrite=failure;let ok=await stress176.stress176(op);failWrite=false;if(failure){check(ok===!!noOp&&store.get('vicefit.v1')===raw&&JSON.stringify(stress176.get())===JSON.stringify(before),(noOp?'random unchanged transaction succeeds without write ':'random failed transaction rolls back ')+i);continue}check(ok,'random transaction commits '+i);let after=stress176.get();if(action==='add'){let w=after.workouts.at(-1);model176.push({id:w.id,date:op.date,type:op.type,minutes:op.minutes})}else if(action==='edit')target.minutes=op.minutes;else if(action==='delete')model176=model176.filter(w=>w.id!==op.id);else water176.set(op.date,op.water);let caps=new Map();check(after.workouts.length===model176.length&&after.workouts.every((w,j)=>{let m=model176[j],key=m.date+'|'+m.type,prior=caps.get(key)||0,earned=Math.min(m.minutes,60-prior);caps.set(key,prior+earned);return w.id===m.id&&w.date===m.date&&w.type===m.type&&w.minutes===m.minutes&&w.xp===earned})&&[...water176].every(([d,v])=>after.days[d].water===v)&&stress176.valid(after),'random sequence matches independent journal and XP model '+i);if(i%17===0){stress176=harness();await stress176.boot9();check(!stress176.delta9(stress176.records9(after),stress176.records9(stress176.get())).length,'random journal restart exact '+i)}}

// Food library import must not introduce records that cannot be restored from backup.
{let f={id:'food181',name:'Test food',meal:'Lunch',time:'12:00',grams:100,calories:200,protein:10,carbs:25,fat:6,fiber:2,micros:{sodium:100,iron:2},partialMicros137:['iron']};let file=foods=>JSON.stringify({format:'VICEFIT-food-v1',foods});check(r.parseFoodLibrary150(file([f])).length===1,'valid nutrient library imports');for(const key of ['__proto__','constructor','prototype']){let bad={...f,extra:JSON.parse('{"'+key+'":{"bad":true}}')};let rejected=false;try{r.parseFoodLibrary150(file([bad]))}catch{rejected=true}check(rejected,'food library rejects unsafe nested key '+key)}let deep={},ptr=deep;for(let i=0;i<70;i++){ptr.child={};ptr=ptr.child}for(let bad of [{...f,extra:deep},{...f,micros:{sodium:-1}},{...f,micros:{sodium:30001}},{...f,micros:{unknown:1}}]){let rejected=false;try{r.parseFoodLibrary150(file([bad]))}catch{rejected=true}check(rejected,'invalid food library nutrient or nested structure rejected')}for(let ratio of [.25,.5,1,1.5,2,3]){let x=r.scaleFood9(f,100*ratio);check(x.grams===100*ratio&&x.calories===200*ratio&&x.protein===10*ratio&&x.micros.sodium===100*ratio&&x.micros.iron===2*ratio&&x.partialMicros137[0]==='iron'&&x.id!==f.id&&f.micros.sodium===100,'macro and micronutrient portion scaling '+ratio)}let rejected=false;try{r.scaleFood9({...f,micros:{sodium:20000}},200)}catch{rejected=true}check(rejected,'oversized scaled micronutrient rejected');}
check(js.includes("req=++foodRequest;if(!q)")&&js.includes("req=++foodRequest;if(!/^")&&js.includes("$(id).oninput=()=>{foodRequest++}"),'empty, invalid or edited lookup invalidates older requests');
for(let name of ['destructive9','destruct10Base','recordsFor10','prEvents10','oldTargets8','targets121Base','prior121Base','targetExtra124'])check(!new RegExp('\\b'+name+'\\b').test(js),'retired helper remains removed: '+name);
for(let name of ['exerciseTargets','lastExercise','priorSet9','exerciseSeries','xp','todayXP'])check((js.match(new RegExp('\\bfunction '+name+'\\(', 'g'))||[]).length===1&&!new RegExp('\\b'+name+'\\s*=\\s*function').test(js),'single implementation: '+name);
for(let name of ['memory121','oldSeries8','recalc'])check(!new RegExp('\\b'+name+'\\b').test(js),'obsolete implementation removed: '+name);
for(let n of ['home','coach','body'])check((js.match(new RegExp('\\bfunction '+n+'\\(', 'g'))||[]).length===1&&!new RegExp('\\b'+n+'\\s*=\\s*function').test(js),'single screen entry: '+n);
check(js.includes("function settings(){settingsCore178();settingsRecoveryStage178();settingsIntegrityStage178();settingsEncryptionStage178();settingsPreferencesStage178();settingsRecoveryToolsStage178();settingsProfileTabsStage178();settingsBackupReminderStage178();settingsRecoveredRecordsStage178();trackingSettings211();}"),'settings render stages retained in order');
check(js.includes("function planner(){if(planMode==='results213'){if(trackingResultsUI213&&trackingResultsUI213.current())trackingRenderResults213($('planner'),trackingResultsUI213);else resetPlannerView(),planner();return}if(planMode==='practice212'){trackingPracticeRender212();return}if(planMode==='review210'){trackingRenderReview210();return}plannerCore178();plannerManagementStage178();plannerPortableRoutineStage178();plannerArchiveStage178();plannerAdditionalSessionsStage178();plannerFoldersStage178();plannerProgressionStage178();plannerExercisePreferencesStage178();}"),'planner render stages retained in order');
for(const name of ["baseSettings","settings9Base","settings9MoreBase","settings9PrefsBase","settings10Base","settings122","settingsExtra124","settings136Base","basePlanner","oldPlanner8","planner9Base","planner9MoreBase","planner10Base","planner121Base","plannerExtra124"])check(!new RegExp('\\b'+name+'\\b').test(js),'removed obsolete render alias '+name);
for(const name of ['settings','planner'])check((js.match(new RegExp('function '+name+'\\(','g'))||[]).length===1&&!new RegExp('\\b'+name+'\\s*=\\s*function').test(js),'single renderer entry point '+name);
for(const name of ['repair133Base','repair134Base','repair135Base','repair136Base','repair137Base','repair138Base'])check(!new RegExp('\\b'+name+'\\b').test(js),'obsolete migration alias removed '+name);
check(js.includes('migrate135(s);migrate134(s);repairXPCore179(s);repairDiaryStage179(s);migrate136(s);repairXPCore179(s)'),'migration order and both repair passes preserved');
check(js.includes('repairMigrationStage179(candidate)'),'deferred restore uses bounded migration stage');
for(let i=0;i<120;i++){let days=Object.fromEntries(Array.from({length:31},(_,j)=>[r.shiftDate('2024-02-15',30-j),{weight:(j+i)%4===0?0:100+j}]));let date=r.shiftDate('2024-02-15',i%40-4);let old=Object.entries(days).filter(([k,x])=>k<=date&&x.weight>0).sort((a,b)=>a[0].localeCompare(b[0])).at(-1)?.[1]?.weight;check(r.latestWeight179(days,date)===old,'latest weight oracle '+i)}
check(r.latestWeight179({},'2024-02-15')===undefined,'empty weight history');
for(let [k,label,max] of r.nutrientFields()){check(r.microOK10({[k]:0})&&r.microOK10({[k]:max})&&!r.microOK10({[k]:max+1})&&!r.microOK10({[k]:-1}),'nutrient range '+k)}
check(r.microOK10(undefined)&&!r.microOK10(null)&&!r.microOK10([])&&!r.microOK10({unknown:1}),'invalid micronutrient shapes rejected');
{let d='2024-02-15',runs=new Map([['r',{date:d,seconds:1200}]]),w={runId123:'r',type:'Cardio',date:d,minutes:20};check(r.directLinks179([w,{}],runs)&&!r.directLinks179([w,w],runs)&&!r.directLinks179([{...w,minutes:19}],runs)&&!r.directLinks179([{...w,type:'Strength'}],runs),'direct link uniqueness and consistency');}
{let s={v9:{trackingModes:{'plank':'timed'}},sessionDrafts:{a:{names:['Plank'],rows:[[{weight:8},{weight:0}]]},b:{names:['Plank'],rows:[[{weight:0}]]}}};r.migrate137(s);check(s.sessionDrafts.a.rows[0][0].weight===0&&s.legacy135?.drafts?.length===1&&s.legacy135.drafts[0].record.rows[0][0].weight===8&&s.sessionDrafts.b.rows[0][0].weight===0,'draft migration preserves pre-change snapshot only when needed');}
check(js.includes('commit9(db9,changes??delta9(committed9,next),revision9,inverse,committed9)')&&js.includes('await persist129(next,inverse,changes)'),'queued transactions reuse precomputed delta');
check(js.includes('else fallbackCheck128();'),'unchanged fallback writes still verify concurrency');
check(js.includes('if(el&&el.textContent!==text)el.textContent=text'),'unchanged status and timer text skipped');
check(js.includes('validBefore177(s)&&validateStage126(s)&&validateStage127(s)&&validateStage128(s)&&validateStage129(s)&&validateStage130(s)&&validateStage131(s)&&validateStage133(s)&&validateStage134(s)&&validateStage135(s)&&validateStage137(s)'),'late validation stages retained in order');
// Stage 11: isolate corrupt reward metadata without losing water or ordinary diary records.
{const d=r.day(),old=r.shiftDate(d,-1),base=r.prepareBackup146(r.defaults());
base.days[old]={water:24};r.manualHydration190(base,d,80,d);
const copy=()=>JSON.parse(JSON.stringify(base));
for(const bad of [null,'invalid',42,{}]){
  const s=copy();s.v9.hydrationFocusStart190=bad;const fixed=r.prepareBackup146(s);
  check(fixed.days[d].water===80&&fixed.days[old].water===24&&r.progressionTotals190(fixed).hydrationXP===0&&r.valid(fixed),'invalid activation safely quarantined '+JSON.stringify(bad));
  check(fixed.legacy135.recoveryMetadata.some(x=>x.kind==='hydrationFocusActivation190'),'activation original retained');
  check(JSON.stringify(r.prepareBackup146(fixed))===JSON.stringify(fixed),'activation repair idempotent');
}
for(const bad of [0,501,'100',null]){
  const s=copy();s.days[d].hydrationFocusGoal190=bad;const fixed=r.prepareBackup146(s);
  check(fixed.days[d].water===80&&!Object.hasOwn(fixed.days[d],'hydrationFocusGoal190')&&r.progressionTotals190(fixed).hydrationXP===0&&r.valid(fixed),'invalid frozen goal preserves water '+JSON.stringify(bad));
}
for(const field of ['hydrationFocusSuspended190','focusEligibleBefore190']){
  const s=copy();if(field==='hydrationFocusSuspended190')s.days[d][field]='false';else s.days[d].waterTrail124[0][field]='false';
  const fixed=r.prepareBackup146(s);
  check(fixed.days[d].water===80&&fixed.days[d].hydrationFocusGoal190===100&&fixed.days[d].hydrationFocusSuspended190===true&&r.progressionTotals190(fixed).hydrationXP===0,'invalid '+field+' suspends award and preserves ceiling');
  check(r.valid(r.prepareBackup146(Object.fromEntries(r.records9(fixed)))),'repaired '+field+' survives raw record backup');
  check(r.undoHydration190(fixed,d)&&r.progressionTotals190(fixed).hydrationXP===0,'undo cannot revive unverified eligibility');
}
const clean=r.prepareBackup146(base);check(r.progressionTotals190(clean).hydrationXP===40&&clean.days[d].water===80,'healthy hydration backup retains valid reward');
}
// Stage 11: exercise full persistence with fractional hydration, meals and actual workouts.
{const savedStore=new Map(store);try{
  store.clear();let h=harness();await h.boot9();const d=h.day();
  check(await h.nutrition()&&await h.manual('Focus',15)&&await h.repAdd183('Pull-ups',3,d),'mixed journal fixture persists');
  check(await h.hydrationEdit190(d,61.24),'fractional hydration transaction commits');
  const baseline=h.get(),raw=store.get('vicefit.v1'),xp=h.progressionTotals190(baseline);
  check(xp.hydrationXP===30.62&&xp.Focus===45.62&&xp.Strength===1.5&&baseline.workouts.length===2&&h.totals().calories===400,'mixed persisted XP and nutrition exact');
  failWrite=true;let failed;try{failed=await h.hydrationEdit190(d,80)}finally{failWrite=false}
  check(!failed&&store.get('vicefit.v1')===raw&&JSON.stringify(h.get())===JSON.stringify(baseline)&&!h.status().locked,'failed manual hydration save rolls back XP, history, and activation');
  h=harness();await h.boot9();
  check(h.progressionTotals190(h.get()).hydrationXP===30.62&&h.get().days[d].water===61.24&&h.totals().calories===400,'restart preserves exact water, XP and food');
  check(await h.hydrationEdit190(d,100)&&h.progressionTotals190(h.get()).hydrationXP===45,'retry commits with shared Focus cap');
  await h.undoLast9();check(h.progressionTotals190(h.get()).hydrationXP===30.62&&h.get().days[d].water===61.24,'global undo restores fractional hydration');
  await h.undoLast9();check(h.progressionTotals190(h.get()).hydrationXP===45&&h.get().days[d].water===100,'global redo restores shared cap');
  const rawBackup=Object.fromEntries(h.records9(baseline)),round=h.prepareBackup146(rawBackup);
  check(h.delta9(h.records9(baseline),h.records9(round)).length===0,'raw backup round-trips every record exactly');
  if(globalThis.crypto?.subtle&&typeof btoa==='function'){
    const encrypted=await h.encryptBackup9(baseline,'hydration-test-passphrase-190'),decoded=await h.decryptBackup9(encrypted,'hydration-test-passphrase-190');
    check(h.delta9(h.records9(baseline),h.records9(decoded)).length===0,'encrypted mixed backup preserves every hydration and workout record');
    const tampered={...encrypted,data:(encrypted.data[0]==='A'?'B':'A')+encrypted.data.slice(1)};
    let refused=false;try{await h.decryptBackup9(tampered,'hydration-test-passphrase-190')}catch{refused=true}
    check(refused,'tampered hydration encrypted backup rejected');
    check(await h.restoreBackup147(decoded)&&h.progressionTotals190(h.get()).hydrationXP===30.62&&h.totals().calories===400,'encrypted backup replacement preserves fractional XP and nutrition');
  }
}finally{failWrite=false;store.clear();for(const [k,v] of savedStore)store.set(k,v)}}
// Hydration input boundaries are explicit in every supported measurement unit.
for(const unit of ['oz','ml','l']){
  const max=r.waterInput190(unit,0).displayMax;
  check(r.waterInput190(unit,max).canonical===500,'exact displayed water maximum '+unit);
  check(r.waterInput190(unit,0).canonical===0,'zero water input '+unit);
  for(const bad of [-1,max+0.0001,Infinity,NaN,'8',null])check(Number.isNaN(r.waterInput190(unit,bad).canonical),'reject invalid displayed water '+unit+' '+String(bad));
  const prior=61.24,display=r.unitRoundtrip174({weight:'lb',water:unit,height:'in'},[['water',prior]])[0][0];
  check(r.waterInput190(unit,display,prior).canonical===prior,'unchanged fractional water retains exact canonical amount '+unit);
}
// Stage 12: UI reward display must agree with the engine and must not mutate records.
{const d=r.day(),old=r.shiftDate(d,-1),s=r.prepareBackup146(r.defaults());
s.days[old]={water:80};let v=r.hydrationView190(s,old);
check(!v.eligible&&v.hydrationXP===0&&v.message.includes('historical'),'historical UI explains zero reward');
check(r.hydrationView190(s,d).message.includes('activates'),'fresh UI explains activation');
r.manualHydration190(s,d,80,d);let before=JSON.stringify(s);v=r.hydrationView190(s,d);
check(v.eligible&&v.hydrationXP===40&&v.activityXP===0&&v.totalXP===40&&v.remaining===20&&v.goal===100,'hydration UI matches canonical award');
check(JSON.stringify(s)===before,'hydration presentation is read only');
s.workouts=[{id:'ui-focus-190',date:d,type:'Focus',activity:'Mobility',minutes:60,xp:60,notes:''}];r.recalc123(s);v=r.hydrationView190(s,d);
check(v.hydrationXP===0&&v.totalXP===60&&v.message.includes('activity has used'),'UI explains activity cap priority');
s.workouts=[];r.manualHydration190(s,d,100,d);v=r.hydrationView190(s,d);
check(v.hydrationXP===50&&v.message.includes('reward limit reached'),'UI explains frozen reward limit');
r.undoHydration190(s,d);r.undoHydration190(s,d);v=r.hydrationView190(s,d);
check(!v.eligible&&v.hydrationXP===0&&v.message.includes('inactive'),'UI explains suspended rewards');
}
// Stage 13: cross-feature matrix; rewards, practice evidence, session counters, reports and persistence agree.
{const today=r.day(),prior=r.shiftDate(today,-1),s=r.prepareBackup146(r.defaults());
r.manualHydration190(s,today,80,today);const base=JSON.stringify(s);
for(const water of [0,8,61.24,100,140])for(const focus of [0,15,45,60,120]){
  const n=JSON.parse(base);r.manualHydration190(n,today,water,today);
  n.workouts=[{id:'matrix-rep',date:today,type:'Strength',activity:'Pull-ups',minutes:0,rep182:3,xp:0,notes:''},{id:'matrix-lift',date:prior,type:'Strength',activity:'Weight training',minutes:20,xp:0,notes:''}];
  if(focus)n.workouts.push({id:'matrix-focus',date:today,type:'Focus',activity:'Mobility',minutes:focus,xp:0,notes:''});
  r.recalc123(n);
  const f=Math.min(60,focus),w=Math.min(Math.floor(Math.min(water,100)*50+1e-9)/100,60-f),total=Math.round((21.5+f+w)*100)/100;
  const counts=r.activityCounts190(n),todayCounts=r.activityCounts190(n,today),p=r.progressionTotals190(n),view=r.hydrationView190(n,today),report=r.progressionReport190(n),m=r.metrics11(n),rank=r.rank12(n);
  const label=water+'/'+focus;
  check(counts.sessions===1+(focus>0)&&counts.extraEntries===1&&todayCounts.sessions===Number(focus>0)&&todayCounts.extraEntries===1,'cross-feature session isolation '+label);
  check(p.hydrationXP===w&&p.Focus===Math.round((f+w)*100)/100&&p.Strength===21.5&&p.overall===total,'cross-feature canonical XP '+label);
  check(view.hydrationXP===w&&view.totalXP===p.Focus&&report.overall===total&&report.hydrationXP===w&&rank.xp===total,'cross-feature UI analytics rank agreement '+label);
  check(m.trainingDays===2&&m.strengthDays===2&&m.focusDays===Number(focus>0)&&m.focusMinutes===focus,'cross-feature actual activity evidence '+label);
  const restored=r.prepareBackup146(n);check(r.valid(restored)&&r.progressionTotals190(restored).overall===total&&r.activityCounts190(restored).sessions===counts.sessions&&r.delta9(r.records9(restored),r.records9(r.prepareBackup146(restored))).length===0,'cross-feature backup roundtrip '+label);
}
}
// Stage 14: abuse hydration history, dates and high-volume mixed progression.
{const today=r.day(),future=r.shiftDate(today,1),s=r.prepareBackup146(r.defaults());
const before=JSON.stringify(s);check(!r.manualHydration190(s,today,null)&&JSON.stringify(s)===before,'clearing an unrecorded day never creates an empty record');
r.manualHydration190(s,today,80);const first=r.progressionTotals190(s).hydrationXP;
for(let i=0;i<1500;i++){const n=i%2===0?500:1.24;check(r.manualHydration190(s,today,n),'bounded repeated water correction '+i);const p=r.progressionTotals190(s);check(p.hydrationXP===(i%2===0?50:.62)&&p.Focus<=60&&s.days[today].waterTrail124.length<=1000,'correction cannot accumulate XP '+i)}
check(s.days[today].waterTrail124.length===1000,'water history bounded at 1000 records');
for(let i=0;i<1000;i++){check(r.undoHydration190(s,today),'bounded water undo '+i);check(r.progressionTotals190(s).hydrationXP<=50,'undo cannot accumulate reward '+i)}
check(!r.undoHydration190(s,today)&&s.days[today].waterTrail124.length===0&&s.workouts.length===0,'exhausted undo is harmless and no synthetic sessions');
check(r.valid(r.prepareBackup146(s)),'abused diary remains recoverable');
s.days[future]={water:100,hydrationFocusGoal190:100};s.workouts.push({id:'future-abuse',date:future,type:'Focus',activity:'Mobility',minutes:60,xp:60,notes:''});
check(r.progressionTotals190(s,future,future).overall===0&&r.progressionTotals190(s,null,future).overall===r.progressionTotals190(s).overall,'future scope cannot bypass clock boundary');
}
{const today=r.day(),s=r.prepareBackup146(r.defaults()),days=1500;
s.v9.hydrationFocusStart190=r.shiftDate(today,1-days);
let expected={Strength:0,Cardio:0,Focus:0,hydrationXP:0,overall:0};
for(let i=0;i<days;i++){const date=r.shiftDate(today,-i),water=(i*137%50000)/100,goal=50+i%151,activity=i%61;
  s.days[date]={water,hydrationFocusGoal190:goal};
  s.workouts.push({id:'large-focus-'+i,date,type:'Focus',activity:'Mobility',minutes:activity||1,xp:0,notes:''},{id:'large-rep-'+i,date,type:'Strength',activity:'Pull-ups',rep182:3,minutes:0,xp:0,notes:''});
  const f=activity||1,w=Math.min(Math.floor(Math.min(water,goal)*50+1e-9),6000-f*100);
  expected.Strength+=150;expected.Focus+=f*100+w;expected.hydrationXP+=w;
}
expected.overall=expected.Strength+expected.Focus;
r.recalc123(s);const result=r.progressionTotals190(s),rows=r.progressionDays190(s),report=r.progressionReport190(s);
check(Object.keys(expected).every(k=>result[k]===expected[k]/100),'1500-day mixed hydration and activity independent cent oracle');
check(rows.length===days&&rows.every(x=>x.Focus<=60&&x.hydrationXP<=60&&x.Strength===1.5),'1500-day daily cap and rep isolation');
check(report.overall===result.overall&&report.hydrationXP===result.hydrationXP&&report.focusXP===result.Focus,'large report reconciles lifetime progression');
check(r.progressionCSV190(s).split('\r\n').length===days+1,'large progression export complete');
const normalized=r.prepareBackup146(s),round=r.prepareBackup146(Object.fromEntries(r.records9(normalized)));
check(r.delta9(r.records9(normalized),r.records9(round)).length===0&&r.progressionTotals190(round).overall===result.overall,'large mixed journal backup roundtrip');
}
// Stage 16: all projections must use identical reward eligibility, even for malformed provenance.
{const date=r.day(),s=r.prepareBackup146(r.defaults());r.manualHydration190(s,date,80);
for(const marker of [100,0,501,'100',null,undefined,Infinity]){
 const n=structuredClone(s);if(marker===undefined)delete n.days[date].hydrationFocusGoal190;else n.days[date].hydrationFocusGoal190=marker;
 const expected=marker===100,p=r.progressionTotals190(n,date),v=r.hydrationView190(n,date),row=r.progressionDays190(n,date)[0],preview=r.workoutXPPreview190(n,date,{Strength:10,Cardio:0,Focus:0});
 check(r.hydrationEligible190(n,date)===expected&&v.eligible===expected&&row.eligible===expected&&p.hydrationXP===(expected?40:0)&&preview.after.hydrationXP===p.hydrationXP,'shared hydration eligibility '+String(marker));
}
check((js.match(/function hydrationEligible190\(/g)||[]).length===1,'single reward eligibility implementation');
}
// Final release stress: independently model fractional awards over a large mixed journal.
{let seed=0x9e3779b9;const rand=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return Math.floor((seed>>>0)/4294967296*n)},types=['Strength','Cardio','Focus'],names=['Pull-ups','Push-ups','Plank','Squats'],dates=Array.from({length:30},(_,i)=>r.shiftDate(r.day(),-i));let make=i=>{let w={id:'final-stress-'+i,date:dates[rand(30)],notes:'',xp:0},k=rand(3);if(k===0)Object.assign(w,{type:'Strength',activity:names[rand(4)],rep182:[1,3,119,120,121,10000][rand(6)],minutes:0});else if(k===1){let p=Object.fromEntries(types.map(t=>[t,1+rand(80)]));Object.assign(w,{type:types.reduce((a,t)=>p[t]>p[a]?t:a,types[0]),activity:'Mixed',parts123:p,minutes:Object.values(p).reduce((a,b)=>a+b,0)})}else Object.assign(w,{type:types[rand(3)],activity:'Manual',minutes:1+rand(240)});return w};let verify=ws=>{let daily=new Map();for(let w of ws){let cap=daily.get(w.date)||[120,120,120];daily.set(w.date,cap);let demand=w.rep182!==undefined?[w.rep182,0,0]:w.parts123?types.map(t=>2*w.parts123[t]):types.map(t=>t===w.type?2*w.minutes:0);let total=0;for(let i=0;i<3;i++){let got=Math.min(cap[i],demand[i]);cap[i]-=got;total+=got;let actual=w.xpParts123?w.xpParts123[types[i]]:w.type===types[i]?w.xp:0;if(actual!==got/2)return false}if(w.xp!==total/2)return false}return true};let ws=Array.from({length:20000},(_,i)=>make(i));r.recalc123({workouts:ws});check(verify(ws),'20,000 mixed activities match integer half-point oracle');for(let i=0;i<25;i++){ws.splice(rand(ws.length),1);let w=ws[rand(ws.length)];if(w.rep182!==undefined)w.rep182=1+rand(10000);else if(!w.parts123)w.minutes=1+rand(240);ws.push(make(20000+i));r.recalc123({workouts:ws});check(verify(ws),'20,000-record journal edit/delete/reinsert cycle '+i)}let raw=JSON.stringify(ws);r.recalc123({workouts:ws});check(JSON.stringify(ws)===raw,'large mixed journal recalculation idempotent');for(let x of [null,undefined,{},[],{rep182:0},{rep182:1.5},{rep182:'1'},{rep182:Infinity}])check(!r.repOK182(x),'malformed rep shape '+String(x?.rep182));}
return tests
}
async function serviceWorkerSuite(sw,html){
const results=[],check=(ok,name)=>{if(!ok)throw Error(name);results.push(name)};
class U{constructor(input,base){let x=typeof input==='string'?input:input.href;if(x.startsWith('https://'))this.href=x;else{let root=(typeof base==='string'?base:base.href).replace(/[^/]*$/,'');this.href=root+x.replace(/^\.\//,'')}let m=this.href.match(/^(https:\/\/[^/]+)(\/[^?#]*)?(?:[?#].*)?$/);this.origin=m[1];this.pathname=m[2]||'/'}}
class R{constructor(body='',opts={}){this.body=body;this.status=opts.status||200;this.ok=this.status>=200&&this.status<300;this.type=opts.type||'basic'}clone(){return new R(this.body,{status:this.status,type:this.type})}async text(){return this.body}async arrayBuffer(){return typeof this.body==='string'?new TextEncoder().encode(this.body).buffer:Uint8Array.from(this.body).buffer}static error(){return new R('',{status:500})}}
const title=sw.match(/RELEASE='([^']+)'/)[1],handlers={},db=new Map();let offline=false,failCache=false,failPut=false,wrong=false,wrongAsset=false,opaque=false,claimed=0;
const caches={async open(name){if(failCache)throw Error('cache denied');if(!db.has(name))db.set(name,new Map());let m=db.get(name);let key=x=>typeof x==='string'?x:x.url||x.href;return {match:async x=>m.get(key(x)),put:async(x,r)=>{if(failPut)throw Error('cache write denied');m.set(key(x),r)},delete:async x=>m.delete(key(x))}},async keys(){return [...db.keys()]},async delete(k){return db.delete(k)}};
const self={location:{href:'https://example.test/VICEFIT/sw.js'},addEventListener:(k,v)=>handlers[k]=v,clients:{claim:async()=>{claimed++}}};
const assetNames=['manifest.webmanifest','icon-192.png','icon-512.png'],assetBytes=assetNames.map(name=>readFileSync(new URL('../'+name,import.meta.url)));
const fetch=async x=>{if(offline)throw Error('offline');let u=x.url||x.href,idx=assetNames.indexOf(u.split('?')[0].split('/').at(-1));return new R(u.includes('index.html')||u.endsWith('/VICEFIT/')?(wrong?html+'<!-- modified -->':html):wrongAsset?'modified asset':assetBytes[idx],{type:opaque?'opaque':'basic'})};
const hash=x=>createHash('sha256').update(x).digest('hex'),assetHashes=['manifest.webmanifest','icon-192.png','icon-512.png'].map(name=>hash(readFileSync(new URL('../'+name,import.meta.url))));
const canonical=worker=>worker.replace(/RELEASE_SHA256='[a-f0-9]{64}'/,"RELEASE_SHA256='"+'0'.repeat(64)+"'");
const buildHash=(worker,body,assets=assetHashes)=>hash([hash(canonical(worker)),hash(body),...assets].join('\n'));
const seal=(worker,body)=>{const htmlPinned=worker.replace(/HTML_SHA256='[a-f0-9]{64}'/,"HTML_SHA256='"+hash(body)+"'");return htmlPinned.replace(/RELEASE_SHA256='[a-f0-9]{64}'/,"RELEASE_SHA256='"+buildHash(htmlPinned,body)+"'")};
new Function('self','caches','fetch','URL','Response','crypto',sw)(self,caches,fetch,U,R,globalThis.crypto);
check(sw.includes("HTML_SHA256='"+hash(html)+"'"),'SW pins exact application bytes');
const releaseHash=buildHash(sw,html);check(sw.includes("RELEASE_SHA256='"+releaseHash+"'"),'SW cache identity pins worker and all core asset bytes');
check(title==='<title>VICEFIT v13.133</title>'&&html.includes(title)&&sw.includes("const CACHE='vicefit-v13133-'+RELEASE_SHA256;"),'release title and offline namespace agree');
check(buildHash(sw,html,[hash('changed manifest'),...assetHashes.slice(1)])!==releaseHash,'asset-only build change gets distinct cache identity');
function life(name){let p;handlers[name]({waitUntil:x=>p=x});return p}
function request(url,mode='navigate',method='GET'){let p;handlers.fetch({request:{url,method,mode},respondWith:x=>p=x});return p}
async function cacheStatus(){let p,result;handlers.message({data:{type:'VICEFIT_CACHE_STATUS'},ports:[{postMessage:x=>result=x}],waitUntil:x=>p=x});await p;return result?.type==='VICEFIT_CACHE_STATUS'&&result.ready===true}
check(!await cacheStatus()&&db.size===0,'offline readiness does not create an obsolete or empty cache');
await life('install');check([...db.values()][0].size===4,'SW installs all core assets');
check(await cacheStatus(),'offline readiness verifies active exact core assets');
for(const [i,name] of assetNames.entries())check(sw.includes("'./"+name+"':'"+assetHashes[i]+"'"),'SW pins exact '+name+' bytes');
wrongAsset=true;let wrongAssetsRejected=false;try{await life('install')}catch{wrongAssetsRejected=true}finally{wrongAsset=false}
check(wrongAssetsRejected&&await cacheStatus(),'mismatched core assets reject install without damaging active cache');
offline=true;check((await request('https://example.test/VICEFIT/')).body===html,'SW offline navigation uses matching cached HTML');offline=false;
const oldCache=[...db.keys()][0],nextBody=html+'<!-- modified -->',nextHandlers={};
const nextSW=seal(sw,nextBody),nextHash=buildHash(nextSW,nextBody);
new Function('self','caches','fetch','URL','Response','crypto',nextSW)({...self,addEventListener:(k,v)=>nextHandlers[k]=v},caches,fetch,U,R,globalThis.crypto);
let pending;wrong=true;failPut=true;nextHandlers.install({waitUntil:x=>pending=x});let failed=false;try{await pending}catch{failed=true}finally{failPut=false}
check(failed&&db.has(oldCache)&&db.get(oldCache).size===4,'failed same-version update preserves active release cache');
nextHandlers.install({waitUntil:x=>pending=x});await pending;wrong=false;
check(db.size===2&&db.has(oldCache)&&[...db.keys()].some(k=>k.endsWith(nextHash)),'distinct HTML builds receive distinct cache names');
const workerOnly=seal(sw+'\n// worker-only test change',html),workerOnlyHash=buildHash(workerOnly,html),workerOnlyHandlers={};
check(workerOnlyHash!==releaseHash,'identical HTML with new worker receives distinct cache identity');
new Function('self','caches','fetch','URL','Response','crypto',workerOnly)({...self,addEventListener:(k,v)=>workerOnlyHandlers[k]=v},caches,fetch,U,R,globalThis.crypto);
failPut=true;workerOnlyHandlers.install({waitUntil:x=>pending=x});let workerOnlyFailed=false;try{await pending}catch{workerOnlyFailed=true}finally{failPut=false}
check(workerOnlyFailed&&db.has(oldCache)&&db.get(oldCache).size===4&&!db.has('vicefit-v13133-'+workerOnlyHash),'failed worker-only upgrade preserves original cache');
failPut=true;let sameFailed=false;try{await life('install')}catch{sameFailed=true}finally{failPut=false}
check(sameFailed&&db.has(oldCache)&&db.get(oldCache).size===4,'failed exact-release reinstall retains existing complete cache');
offline=true;check((await request('https://example.test/VICEFIT/')).body===html,'old worker remains usable while new build waits');offline=false;
await caches.delete([...db.keys()].find(k=>k.endsWith(nextHash)));
wrong=true;let rejected=false;try{await life('install')}catch{rejected=true}check(rejected&&[...db.values()][0].size===4,'failed prefetch preserves existing cache');wrong=false;
failCache=true;check((await request('https://example.test/VICEFIT/')).body===html,'cache denial falls back to matching network HTML');wrong=true;check((await request('https://example.test/VICEFIT/')).status===503,'mismatched network release refused');wrong=false;offline=true;check((await request('https://example.test/VICEFIT/')).status===503,'offline cache failure provides recovery message');offline=false;failCache=false;
const scanner='https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/umd/zxing-browser.min.js';check(request(scanner,'cors')===undefined,'unverified third-party script not intercepted or cached');db.set('vicefit-scanner-v1',new Map());let core=[...db.values()][0];core.set('https://example.test/VICEFIT/index.html',new R(html+'<!-- modified -->'));offline=true;check((await request('https://example.test/VICEFIT/')).status===503,'modified offline HTML with correct title rejected');offline=false;check((await request('https://example.test/VICEFIT/')).body===html,'valid network HTML recovered after cache tampering');
offline=true;check((await request('https://example.test/VICEFIT/')).body===html,'verified online repair repopulates cache for next offline launch');offline=false;
core.set('https://example.test/VICEFIT/icon-192.png',new R('modified icon'));
check(!await cacheStatus(),'tampered cached icon prevents verified readiness');
offline=true;check(!(await request('https://example.test/VICEFIT/icon-192.png','cors')).ok,'corrupt cached core asset not served offline');offline=false;
wrongAsset=true;check(!(await request('https://example.test/VICEFIT/icon-192.png','cors')).ok,'mismatched network core asset refused');wrongAsset=false;
check(!await cacheStatus(),'failed network repair does not report ready');
check((await request('https://example.test/VICEFIT/icon-192.png?refresh=1','cors')).ok,'missing core asset recovered from network');
offline=true;check((await request('https://example.test/VICEFIT/icon-192.png?refresh=2','cors')).ok,'repaired asset uses canonical cache key offline');offline=false;
check(await cacheStatus(),'repaired core asset restores verified readiness');
db.set('unrelated-site-cache',new Map());db.set('vicefit-v1000',new Map());db.set('vicefit-v1000-'+'a'.repeat(64),new Map());await life('activate');check(!db.has('vicefit-v1000')&&!db.has('vicefit-v1000-'+'a'.repeat(64))&&!db.has('vicefit-scanner-v1')&&claimed===1,'activation removes obsolete releases');check(db.has('unrelated-site-cache'),'activation preserves unrelated caches');check(request('https://example.test/api','cors','POST')===undefined,'non-GET requests untouched');
return results}

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');const tests=[...await runSuite(html,sw),...await serviceWorkerSuite(sw,html)];for(const t of tests)console.log('PASS '+t);console.log(tests.length+' checks passed');
