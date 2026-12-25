const fs=require('fs'),vm=require('vm'),assert=require('assert');
const els=new Map(),storage=new Map();const el=()=>({innerHTML:'',textContent:'',hidden:false,style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},querySelectorAll(){return []},addEventListener(){}});const context={console,Date,Math,JSON,Number,String,Map,Set,Array,Object,crypto:require('crypto').webcrypto,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document:{body:el(),documentElement:el(),querySelectorAll:()=>[],querySelector:s=>{if(!els.has(s))els.set(s,el());return els.get(s)},addEventListener(){}},window:{addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false,addEventListener(){}})},navigator:{onLine:true},location:{protocol:'file:'},setInterval(){},setTimeout(){},clearTimeout(){},alert:msg=>{throw Error(msg)},confirm:()=>true};vm.createContext(context);vm.runInContext(fs.readFileSync((process.env.ASCEND_SOURCE||__dirname)+'/plan.js','utf8')+'\n'+(fs.existsSync((process.env.ASCEND_SOURCE||__dirname)+'/guide-visuals.js')?fs.readFileSync((process.env.ASCEND_SOURCE||__dirname)+'/guide-visuals.js','utf8'):'')+'\n'+fs.readFileSync((process.env.ASCEND_SOURCE||__dirname)+'/app.js','utf8'),context);let run=s=>vm.runInContext(s,context);const equipment31=run('typeof equipmentInput31===\"function\"');assert.equal(run('PLAN.length'),11);assert.equal(run('Object.keys(SKILLS).length'),9);assert.equal(run('buildQueue(getPlan("foundation"),true,false).filter(x=>x.exerciseId==="foundation-7").length'),2);assert.equal(run('buildQueue(getPlan("foundation"),false,true).filter(x=>x.exerciseId==="foundation-6").length'),2);assert(run('buildQueue(getPlan("ignition"),true,false).some(x=>x.alternative==="Controlled Marches & Running Drills")'));assert.equal(run('buildQueue(getPlan("ascent"),false,true).filter(x=>["ascent-11","ascent-12"].includes(x.exerciseId)).map(x=>x.exerciseId).join(",")'),'ascent-11,ascent-12,ascent-11,ascent-12');run('startSession({get:k=>({id:"foundation",minutes:"60"})[k],has:k=>k==="reduced"})');run('state.active.index=3');assert.equal(run('current().name'),'Machine Hip Thrust');run('logSet({get:k=>({weight:"100",reps:"8",rir:"3",convention:"total",equipment31:state.settings.equipment31?.[0]?.id||"new",equipmentName31:"Synthetic device",equipmentStep31:"5",equipmentConvention31:"total"})[k]??null,has:()=>false})');assert.equal(run('state.active.logs[0].weight'),100);assert.equal(run('state.active.logs[0].reps'),8);assert(run('state.timer.deadline>Date.now()'));assert.equal(run('JSON.parse(localStorage.getItem(KEY)).active.logs.length'),1);run('logSet({get:k=>({weight:"100",reps:"8",rir:"3",convention:"total",equipment31:state.settings.equipment31?.[0]?.id||"new",equipmentName31:"Synthetic device",equipmentStep31:"5",equipmentConvention31:"total"})[k]??null,has:()=>false})');run('finish({get:k=>({rpe:"6",notes:"test"})[k]??null})');assert.equal(run('state.sessions.length'),1);assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));if(run('typeof progressionDecision31==="function"')){assert.equal(run('suggestion(getPlan("foundation").exercises[6]).decision'),'hold');assert.equal(run('suggestion(getPlan("foundation").exercises[6]).load'),100);}else{assert(run('suggestion(getPlan("foundation").exercises[6]).message.includes("All targets met")'));}assert(run('pages3.strength3().includes("Exercise performance")'));assert(run('dashboard().includes("Weekly summary")'));assert(run('historyBase4().includes("Machine Hip Thrust")'));assert.equal(run('pace(25,3)'), '8:20');assert.equal(run('state.active'),null);console.log('PASS: 11 workout modules, 9 skill categories, reduced/impact queues, supersets, logging, saved timer deadline, storage, session completion, progression, history, dashboard, backup structure, pace. Mocked DOM only.');
assert(run('baseline22().includes("Athlete baseline")'));assert(run('planner22().includes("SAVE WEEK")'));assert(run('recovery22().includes("Recovery trends")'));assert(run('skill22()').includes(run('typeof linkedSkillAttempts34==="function"')?'LOG SEPARATE PRACTICE':'LOG SKILL ATTEMPT'));run('saveCommunity22({get:k=>({title:"TEST COMMUNITY",date:today(),duration:"60",rpe:"7",category:"Athletic",details:"Test stations"})[k]??null})');assert.equal(run('state.sessions.length'),2);assert(run('snapshot22().includes("Test stations")'));assert(run('load22().load>=420'));run('saveCommunity22({get:k=>({title:"TEST COMMUNITY",date:today(),duration:"60",rpe:"7",category:"Athletic"})[k]??null})');assert.equal(run('state.sessions.length'),2);assert(run('historyBase4().includes("Edit log")'));run('state.planner[today()]="rest"');assert.equal(run('planned22(today())'),'rest');assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));console.log('PASS: 2.2 rendering, community creation and duplicate guard, workload, snapshot, planner override, backup. Mocked DOM only.');
// 2.2.1 regression checks, deliberately synthetic data.
run(`state.settings.baseline221=false;state.baselines={'L-Sit Hold':'15 seconds','L-Sit':'15 seconds','Uneven Push-Up':'regular push-ups 10–15; uneven baseline unknown'};migrate221()`);
assert.equal(run('Object.keys(state.baselines).filter(n=>n.startsWith("L-Sit")).length'),1);
assert.equal(run('state.baselines["Push-Ups"]'),'10–15 reps');assert.equal(run('state.baselines["Uneven Push-Up"]'),'Not tested');
run('delete state.baselines["L-Sit"];migrate221()');assert(!run('Object.hasOwn(state.baselines,"L-Sit")'));
assert.equal(run('canonical221("L-Sit Hold")'),'L-Sit');
run('state.seasonStart="2026-12-13";state.settings.calendarSeasonWeeks=true');assert.equal(run('seasonWeek221("2026-12-14")'),2);run('state.settings.calendarSeasonWeeks=false');assert.equal(run('seasonWeek221("2026-12-14")'),1);
assert(run('previewRows221(getPlan("foundation"),true,false).includes("2 × 6–8")'));assert(run('previewRows221(getPlan("foundation"),true,false).includes("Not included")'));assert(run('previewRows221(getPlan("foundation"),false,true).includes("3 × 6–8")'));
assert(run('dashboard().includes("Community log")'));assert(run('train().includes("Log community / past activity")'));assert(run('more().includes("backup3")'));
assert(run('dates22(1)[0]>dates22(0)[6]'));assert(run('planner22().includes("TEST COMMUNITY")'));assert(run('planner22().includes("week-next")'));
for(const [section,heading] of [['strength','Exercise performance'],['skills','Explore skill tree'],["running","Distance by week"],['workload','Detailed statistics']]){run(`progressSection=${JSON.stringify(section)}`);assert(run(({strength:'pages3.strength3()',skills:'pages3.skills3()',running:'pages3.running3()',workload:'pages3.workload3()'})[section]).includes(heading))}
assert(run('snapshot22()').includes(run('typeof homeRoot37!=="undefined"')?'App: 3.1-beta.5-preview':run('typeof validateRecommendation35==="function"')?'App: 3.1-beta.4-preview':run('typeof exerciseCatalog33==="function"')?'App: 3.1-beta.3-preview':run('typeof adaptivePlan32==="function"')?'App: 3.1-beta.2':run('typeof progressionDecision31==="function"')?'App: 3.1-beta.1':'App: 3.0-rc.2'));assert(run('snapshot22().includes("Season week mode")'));assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
console.log('PASS: 2.2.1 baseline deduplication, reference split, deletion persistence, calendar season weeks, queue preview, community links, weekly navigation, progress sections and snapshot. Mocked DOM only.');
// Beta workload: current and prior week are distinct, missing RPE is not scored.
run(`state.sessions=[{id:'current',planId:'community',title:'Synthetic circuit',category:'Athletic',date:dates22(0)[0],durationMinutes:60,rpe:7,logs:[],updatedAt:iso()},{id:'missing',planId:'community',title:'Synthetic unrated',category:'Athletic',date:dates22(0)[0],durationMinutes:20,rpe:null,logs:[],updatedAt:iso()},{id:'past',planId:'community',title:'Synthetic past',category:'Athletic',date:dates22(-1)[0],durationMinutes:30,rpe:5,logs:[],updatedAt:iso()}];state.runs=[]`);
assert.equal(run('weekLoadBeta(0).load'),420);assert.equal(run('weekLoadBeta(0).minutes'),80);assert.equal(run('weekLoadBeta(0).rated'),1);assert.equal(run('weekLoadBeta(0).total'),2);assert.equal(run('weekLoadBeta(0).community'),2);assert.equal(run('weekLoadBeta(-1).load'),150);assert(run('snapshot22()').includes(run('typeof validateRecommendation35==="function"')?'Data context: LOCAL BETA':'Data context: BETA'));assert.equal(run('KEY'),'ascend.beta.v1');console.log('PASS: beta four-week workload, missing RPE and isolated data key.');
run('state.active=null;state.timer=null;startSession({get:k=>({id:"foundation",minutes:"60"})[k],has:()=>false})');
run('initFlow4();goExercise4(3);logSet({get:k=>({weight:"100",reps:"8",rir:"3",convention:"total",equipment31:state.settings.equipment31?.[0]?.id||"new",equipmentName31:"Synthetic device",equipmentStep31:"5",equipmentConvention31:"total"})[k]??null,has:()=>false})');
assert.equal(run('state.active.logs.length'),1);assert(run('done4(state.active,3)'));assert(!run('done4(state.active,0)'));run('goExercise4(0)');assert.equal(run('state.active.index'),0);assert.equal(run('state.active.skipped.length'),0);run('skip4(false)');assert(run('done4(state.active,0)'));assert(!run('done4(state.active,1)'));run('goExercise4(3);logSet({get:k=>({weight:"100",reps:"8",rir:"3"})[k]??null,has:()=>false})');assert.equal(run('state.active.logs.length'),1);assert(run('train().includes("exercise-nav4")'));assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));console.log('PASS: out-of-order navigation, open sets remain open, explicit skip, duplicate guard, persisted state. Mocked DOM only.');
assert(run('community22().includes("data-community-stage")'));assert(run('pages3.equipment4().includes("Add band")'));assert(run('checkin().includes("complaints")'));console.log('PASS: community stages, equipment and complaint markup.');

if(run('typeof progressionDecision31==="function"')){
 const evaluate=spec=>JSON.parse(run('JSON.stringify(progressionDecision31('+JSON.stringify(spec)+'))'));
 const sets=(weight,reps,rir,count=3)=>Array.from({length:count},(_,i)=>({set:i+1,weight,reps,rir}));
 const base={mode:'weight',target:'6–8',sets:3,rirMin:3,step:2.5,logs:sets(40,8,3)};
 const check=(patch,decision,load,reps)=>{const actual=evaluate({...base,...patch});assert.deepEqual([actual.decision,actual.load,actual.reps],[decision,load,reps]);};
 check({},'increase',42.5,6);
 check({logs:sets(40,7,3)},'hold',40,8);
 check({logs:sets(40,8,1)},'hold',40,8);
 check({logs:sets(40,5,0)},'reduce',37.5,6);
 check({logs:sets(40,8,3,2)},'hold',40,8);
 check({logs:sets(40,8,null)},'hold',40,8);
 check({logs:[...sets(40,8,3,2),{set:3,weight:42.5,reps:8,rir:3}]},'unknown',null,null);
 check({logs:[{...base.logs[0],notes:'Review technique'},...base.logs.slice(1)]},'review',null,null);
 check({sameContext:false},'unknown',null,null);
 check({feedback:true},'review',null,null);
 check({step:0},'unknown',null,null);
 const assisted=Array.from({length:3},(_,i)=>({set:i+1,assistance:25,reps:8,rir:3}));
 check({mode:'assist',step:5,logs:assisted},'increase',20,6);
 check({mode:'assist',step:5,logs:assisted.map(l=>({...l,reps:5,rir:0}))},'reduce',30,6);
 check({mode:'weightSide',target:'6–8/side',logs:base.logs.map(l=>({...l,right:6}))},'hold',40,7);
 check({mode:'weightSide',target:'6–8/side',logs:base.logs},'unknown',null,null);
 assert(run('isTestSession31({date:"2026-12-13",planId:"foundation",logs:Array.from({length:3},()=>({name:"Machine Hip Thrust",weight:100,reps:8,rir:3,warmup:false}))})'));
 console.log('PASS: load increase/hold/reduce, rep targets, missing RIR, partial sets, mixed loads, feedback, assisted direction, unilateral results, test data guard.');
}

if(run('typeof adaptivePlan32==="function"')){
 const plan=(id,mode,minutes,impact=true)=>JSON.parse(run('JSON.stringify(adaptivePlan32(getPlan('+JSON.stringify(id)+'),'+JSON.stringify(mode)+','+minutes+','+impact+'))'));
 for(const id of ['foundation','ascent','ignition','sculpt','elevate','momentum','strike','restore-a','restore-b','restore-c','home-core']){
  const full=plan(id,'full',60),short=plan(id,'adaptive',25),reduced=plan(id,'reduced',60);
  assert(full.queue.length>=short.queue.length&&full.queue.length>=reduced.queue.length);
  assert.equal(full.buffer,15);assert.equal(short.buffer,0);
  assert.equal(full.trimmed,0);assert(short.seconds<=full.seconds);
  const protectedIds=JSON.parse(run('JSON.stringify(getPlan('+JSON.stringify(id)+').exercises.filter(e=>exercisePriority32(e,getPlan('+JSON.stringify(id)+'))===3).map(e=>e.id))'));
  for(const key of protectedIds)assert.equal(short.queue.filter(q=>q.exerciseId===key).length,full.queue.filter(q=>q.exerciseId===key).length);
  assert.equal(short.overBudget,short.seconds>25*60);
  const grouped=JSON.parse(run('JSON.stringify(getPlan('+JSON.stringify(id)+').exercises.filter(e=>e.group).map(e=>[e.id,e.block,e.group]))'));
  for(const [key,block,group] of grouped){
   const peers=grouped.filter(e=>e[1]===block&&e[2]===group).map(e=>e[0]);
   for(const peer of peers)assert.equal(short.queue.filter(q=>q.exerciseId===key).length,short.queue.filter(q=>q.exerciseId===peer).length);
  }
 }
 assert(plan('foundation','adaptive',20).trimmed>0);
 assert(plan('foundation','full',20).overBudget);
 assert(plan('momentum','full',60,false).queue.some(q=>run('getPlan("momentum").exercises.find(e=>e.id==='+JSON.stringify(q.exerciseId)+').name')==='Weighted Bear Crawl'));
 assert(!plan('foundation','full',60,false).queue.some(q=>q.exerciseId==='foundation-4'));
 assert.equal(run('sessionClock32("2026-01-01T00:00:00Z",Date.parse("2026-01-01T01:02:03Z"))'),'01:02:03');
 assert(run('clockStatus32({startedAt:"2026-01-01T00:00:00Z",minutes:60},Date.parse("2026-01-01T01:05:00Z")).includes("buffer")'));
 assert(run('clockStatus32({startedAt:"2026-01-01T00:00:00Z",minutes:60},Date.parse("2026-01-01T01:16:00Z")).includes("Beyond")'));
 run('state.settings.workout2={volume:63}');assert.equal(run('prefs2().voiceVolume'),63);assert.equal(run('prefs2().soundVolume'),63);
 assert.equal(run('timerCue2({label:"WORK TIMER",duration:40,last:21},19,prefs2())'),'Halfway done');
 assert.equal(run('timerCue2({label:"WORK TIMER",duration:40,last:12},9,prefs2())'),'Ten seconds left');
 assert.equal(run('timerCue2({label:"WORK TIMER",duration:40,last:12,cues32:["ten"]},9,prefs2())'),'');
 assert.equal(run('timerCue2({label:"WORK TIMER",duration:40,last:40},2,prefs2())'),'2');
 console.log('PASS: protected training, adaptive budgets, flows, full mode, impact choice, clock, flexible buffer, legacy audio volume and crossed cues.');
}

if(run('typeof replacementFor32==="function"')){
 run('state.active=null;state.timer=null;state.planner[today()]="foundation"');
 const before=run('JSON.stringify(state.planner)');
 run('saveCommunity22({get:k=>({title:"Synthetic replacement",date:today(),duration:"35",rpe:"6",category:"Athletic",replacesPlan32:"foundation"})[k]??null})');
 assert.equal(run('replacementFor32(today()).title'),'Synthetic replacement');
 assert.equal(run('JSON.stringify(state.planner)'),before);
 assert(run('typeof FIELD42!=="undefined" ? dashboard().includes("replaced · no additional session required") : dashboard().includes("SESSION REPLACED")'));assert(run('planner22().includes("FOUNDATION replaced by Synthetic replacement")'));
 const count=run('state.sessions.length');
 run('saveCommunity22({get:k=>({title:"Synthetic duplicate replacement",date:today(),duration:"40",rpe:"6",category:"Athletic",replacesPlan32:"foundation"})[k]??null})');
 assert.equal(run('state.sessions.length'),count);
 run('state.planner[today()]="ascent"');assert(!run('replacementFor32(today())'));
 console.log('PASS: explicit community replacement, unchanged underlying planner, duplicate guard and later explicit plan override.');
}

if(run('typeof exerciseCatalog33==="function"')){
 assert.equal(run('EXERCISE_CATALOG33.length'),119);
 assert.equal(run('new Set(EXERCISE_CATALOG33.map(e=>e.id)).size'),119);
 assert(run('EXERCISE_CATALOG33.every(e=>e.slots.length&&e.pattern&&e.muscles&&e.equipment&&e.difficulty)'));
 assert.equal(run('exerciseFilter33({q:"assisted pull-ups"}).length'),1);
 assert.equal(run('exerciseByName33("Assisted Pull-Ups").slots.length'),2);
 assert(run('exerciseFilter33({muscle:"Glutes",equipment:"Machine"}).some(e=>e.name==="Machine Hip Thrust")'));
 assert(run('exerciseFilter33({discipline:"Combat",pattern:"Combat technique"}).every(e=>e.disciplines.includes("Combat"))'));
 assert.equal(run('Object.keys(EXERCISE_GUIDES33).length'),21);
 assert(run('exerciseIllustration33("bird-dog").includes("svg")'));
 run('state.settings.customExercises33=[]');
 const before=run('JSON.stringify(state.sessions)');
 const form=JSON.stringify({name:"Synthetic band row",muscles:"Back",equipment:"Band",pattern:"Horizontal pull",difficulty:"Beginner",discipline:"Strength",mode:"reps",description:"Synthetic test"});
 run('saveCustomExercise33({get:k=>('+form+')[k]})');
 assert.equal(run('exerciseCatalog33().length'),120);
 assert.equal(run('exerciseFilter33({q:"Synthetic band row"}).length'),1);
 assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 assert.equal(run('JSON.stringify(state.sessions)'),before);
 run('saveCustomExercise33({get:k=>('+form+')[k]})');
 assert.equal(run('exerciseCatalog33().length'),120);
 assert(!run('validCustomExercises33([{id:"bad",name:"bad"}])'));
 console.log('PASS: exercise catalogue identity and coverage, combined filters, authored guides, local custom profiles, validation and unchanged history.');
}

if(run('typeof swapOptions33==="function"')){
 assert(run('Object.keys(EXERCISE_SWAPS33).every(n=>exerciseByName33(n)&&swapOptions33(n).length===EXERCISE_SWAPS33[n].length&&swapOptions33(n).every(o=>swapTargetValid33(exerciseProfile33(o.id).mode,o.target)))'));
 assert(run('swapTargetValid33("side","5/direction")'));
 assert(!run('swapTargetValid33("time","8")'));
 assert(!run('swapTargetValid33("weightSide","8")'));
 assert(!run('swapTargetValid33("reps","12–6")'));
 run('state.active=null;state.timer=null;startSession({get:k=>({id:"foundation",minutes:"60",mode32:"full"})[k],has:k=>k==="impact"})');
 run('goExercise4(state.active.queue.findIndex(q=>q.exerciseId==="foundation-7"));logSet({get:k=>({weight:"40",reps:"8",rir:"3"})[k]??null,has:()=>false})');
 const before=run('JSON.stringify(state.active.logs)');
 const master=run('JSON.stringify(PLAN)');
 run('openSwap33()');
 assert(run('swapRouteCurrent33()!==null'));
 run('applySwap33({get:k=>({session:state.active.id,slot:"foundation-7",replacement:exerciseKeyForName("Cable Glute Kickback"),target:"12–15/side"})[k]})');
 assert.equal(run('current().name'),'Cable Glute Kickback');
 assert.equal(run('current().mode'),'weightSide');
 assert.equal(run('current().exerciseKey'),run('exerciseKeyForName("Cable Glute Kickback")'));
 assert.equal(run('state.active.queue.filter(q=>q.alternative==="Cable Glute Kickback").length'),2);
 assert.equal(run('JSON.stringify(state.active.logs)'),before);
 assert.equal(run('JSON.stringify(PLAN)'),master);
 assert.equal(run('suggestion(current()).weight'),'');
 run('logSet({get:k=>({weight:"7.5",reps:"12",right:"12",rir:"3"})[k]??null,has:()=>false})');
 assert.equal(run('state.active.logs.at(-1).exerciseKey'),run('exerciseKeyForName("Cable Glute Kickback")'));
 assert.equal(run('state.active.logs.at(-1).replacement33.originalSlotId'),'foundation-7');
 run('openSwap33()');
 run('applySwap33({get:k=>({session:state.active.id,slot:"foundation-7",replacement:"original",target:"6–8"})[k]})');
 assert.equal(run('current().name'),'Machine Hip Thrust');
 assert.equal(run('state.active.logs.length'),2);
 assert.equal(run('state.active.queue.filter(q=>q.alternative==="Cable Glute Kickback").length'),1);
 assert.equal(run('JSON.stringify(PLAN)'),master);
 assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 console.log('PASS: curated swaps and target validation, only open sets modified, separate exercise key and history, restoring original, unchanged masterplan and backup.');
}

if(run('typeof linkedSkillAttempts34==="function"')){
 assert(run('Object.values(SKILL_LINKS34).every(d=>skillKeyValid34(d.key))'));
 const fixture={id:'synthetic-skill-session',date:'2026-01-03',updatedAt:'2026-01-03T10:00:00Z',logs:[
  {id:'hold-one',exerciseId:'sculpt-4',name:'L-Sit Hold',mode:'time',seconds:15,skill34:{key:'CORE:L-Sit',metric:'seconds',variant:'Tuck',reserve:4},prescription31:{target:'10–15 sec',plannedSets:2},warmup:false},
  {id:'hold-two',exerciseId:'sculpt-4',name:'L-Sit Hold',mode:'time',seconds:15,skill34:{key:'CORE:L-Sit',metric:'seconds',variant:'Tuck',reserve:3},prescription31:{target:'10–15 sec',plannedSets:2},warmup:false},
  {id:'warmup',exerciseId:'sculpt-4',name:'L-Sit Hold',mode:'time',seconds:99,warmup:true},
  {id:'one-side',exerciseId:'ascent-6',name:'Uneven Push-Up',mode:'side',reps:8,right:5,skill34:{key:'PUSH:Uneven Push-Up',metric:'reps',variant:'Same hand elevation and range',reserve:2},warmup:false},
  {id:'missing-side',exerciseId:'ascent-6',name:'Uneven Push-Up',mode:'side',reps:8,warmup:false},
  {id:'assisted',exerciseId:'ascent-5',name:'Assisted Pull-Ups',mode:'assist',reps:6,assistance:25,equipmentId:'synthetic-machine',convention:'machine assistance',skill34:{key:'PULL:Pull-Up',metric:'reps',variant:'Machine assistance: synthetic-machine',reserve:2},warmup:false},
  {id:'strict',exerciseId:'ascent-4',name:'Strict Pull-Ups',mode:'reps',reps:2,skill34:{key:'PULL:Pull-Up',metric:'reps',variant:'Pronated grip',reserve:2},warmup:false}
 ]};
 run('globalThis.skillFixture34='+JSON.stringify(fixture));
 assert.equal(run('linkedSkillAttempts34([skillFixture34,skillFixture34]).length'),5);
 assert.equal(run('linkedSkillAttempts34([{...skillFixture34,test:true}]).length'),0);
 assert.equal(run('linkedSkillAttempts34([skillFixture34]).find(a=>a.logId==="one-side").value'),5);
 assert.equal(run('linkedSkillAttempts34([skillFixture34]).find(a=>a.logId==="hold-one").reserve'),4);
 assert(run('skillComparableKey34(linkedSkillAttempts34([skillFixture34]).find(a=>a.logId==="assisted"))!==skillComparableKey34(linkedSkillAttempts34([skillFixture34]).find(a=>a.logId==="strict"))'));
 assert.notEqual(run('skillRecommendation34(linkedSkillAttempts34([skillFixture34]).filter(a=>a.key==="CORE:L-Sit")).decision'),'consider');
 const rec='skillRecommendation34(linkedSkillAttempts34([skillFixture34,{...skillFixture34,id:"second-session",date:"2026-01-04"}]).filter(a=>a.key==="CORE:L-Sit"))';
 assert.equal(run(rec+'.decision'),'consider');assert(run(rec+'.message.includes("one-leg-extended")'));
 assert.notEqual(run('skillRecommendation34(linkedSkillAttempts34([skillFixture34,{...skillFixture34,id:"second-session",date:"2026-01-04",logs:skillFixture34.logs.filter(l=>l.id!=="hold-two")}]).filter(a=>a.key==="CORE:L-Sit")).decision'),'consider');
 assert.equal(run('skillRecommendation34([{variant:"",metric:"seconds",value:15}]).decision'),'manual');
 assert.equal(run('skillRecommendation34([{variant:"Tuck",metric:"seconds",value:15,review:true}]).decision'),'review');
 const oldSkills=run('JSON.stringify(state.skills)');
 run('state.active=null;state.timer=null;startSession({get:k=>({id:"sculpt",minutes:"60",mode32:"full"})[k],has:k=>k==="impact"});goExercise4(state.active.queue.findIndex(q=>activePlan().exercises.find(e=>e.id===q.exerciseId).name==="L-Sit Hold"))');
 const oldCount=run('state.skillLogs.length');
 run('saveExerciseFeedback34({get:k=>({session:state.active.id,slot:current().id,exercise:feedbackIdentity34(current()),technique:"limited",targetMuscle:"clear",complaints:"yes",notes:"Synthetic test"})[k]})');
 assert.equal(run('state.active.exerciseFeedback34.length'),1);
 assert(run('reviewFeedback34(feedbackFor34(state.active,current()))'));
 run('logSet({get:k=>({seconds:"12",secondsReserve34:"4",skillVariant34:"Tuck"})[k]??null,has:()=>false})');
 assert.equal(run('state.active.logs.at(-1).skill34.reserve'),4);
 assert.equal(run('state.active.logs.at(-1).rir'),null);
 assert.equal(run('state.skillLogs.length'),oldCount);
 assert(run('linkedSkillAttempts34([state.active]).at(-1).review'));
 assert.equal(run('JSON.stringify(state.skills)'),oldSkills);
 assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 assert(!run('validFeedback34([{slotId:"x"}])'));
 console.log('PASS: linked skill projection and deduplication, bilateral minimum, distinct assistance, reserve, repeated-session recommendation, optional feedback and no automatic mastery.');
}

if(run('typeof validateRecommendation35==="function"')){
 run('state.active=null;state.timer=null;state.coachHistory35=[]');
 const before=run('JSON.stringify(state.sessions)'),master=run('JSON.stringify(PLAN)');
 run('globalThis.coachDate35=localDate(new Date(Date.now()+86400000));globalThis.coachBatch35=coachEnvelope35([{type:"exercise",planId:"foundation",slotId:"foundation-7",exerciseKey:exerciseKeyForName("Machine Hip Thrust"),effectiveFrom:today(),effectiveUntil:null,patch:{sets:2,target:"8–10",rir:3}},{type:"schedule",date:coachDate35,planId:"rest"}],"Synthetic coaching test")');
 assert.equal(run('coachPreview35(validateRecommendation35(coachBatch35)).length'),2);
 assert.equal(run('getPlan("foundation").exercises[6].sets'),3);
 assert.equal(run('effectivePlan35("foundation").exercises[6].sets'),3);
 assert.throws(()=>run('validateRecommendation35({...coachBatch35,extra:true})'));
 assert.throws(()=>run('validateRecommendation35({...coachBatch35,base:{...coachBatch35.base,context:"stale"}})'));
 assert.throws(()=>run('validateRecommendation35({...coachBatch35,createdAt:"2000-01-01T00:00:00Z"})'));
 assert.throws(()=>run('validateRecommendation35({...coachBatch35,changes:[{...coachBatch35.changes[0],patch:{sets:0}}]})'));
 assert.throws(()=>run('validateRecommendation35({...coachBatch35,changes:[{...coachBatch35.changes[0],patch:{replacementKey:exerciseKeyForName("Dead Hang"),target:"8–10"}}]})'));
 assert.throws(()=>run('validateRecommendation35({...coachBatch35,changes:[{...coachBatch35.changes[0],patch:{workingLoad:{equipmentId:"missing",value:40}}}]})'));
 assert(run('applyRecommendation35(coachBatch35)'));
 assert.throws(()=>run('applyRecommendation35(coachBatch35)'));
 assert.equal(run('effectivePlan35("foundation").exercises[6].sets'),2);
 assert.equal(run('effectivePlan35("foundation").exercises[6].target'),'8–10');
 assert.equal(run('planned22(coachDate35)'),'rest');
 assert.equal(run('JSON.stringify(state.sessions)'),before);
 assert.equal(run('JSON.stringify(PLAN)'),master);
 run('startSession({get:k=>({id:"foundation",minutes:"60",mode32:"full"})[k],has:k=>k==="impact"});goExercise4(state.active.queue.findIndex(q=>q.exerciseId==="foundation-7"))');
 assert.equal(run('current().target'),'8–10');
 assert.equal(run('rirFor35(current())'),'3');
 assert.equal(run('state.active.queue.filter(q=>q.exerciseId==="foundation-7").length'),2);
 assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 assert.throws(()=>run('undoCoach35(coachBatch35.id)'));
 assert.throws(()=>run('validateRecommendation35(coachEnvelope35([{type:"exercise",planId:"foundation",slotId:"foundation-7",exerciseKey:exerciseKeyForName("Machine Hip Thrust"),effectiveFrom:today(),effectiveUntil:null,patch:{sets:1}}],"Active guard"))'));
 run('state.active=null;state.timer=null;save()');
 assert(run('undoCoach35(coachBatch35.id)'));
 assert.equal(run('effectivePlan35("foundation").exercises[6].sets'),3);
 assert.equal(run('JSON.stringify(state.sessions)'),before);
 assert.equal(run('JSON.stringify(PLAN)'),master);
 assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 assert(run('snapshot22().includes("COACH PROTOCOL V1")'));
 assert(run('snapshot22().includes("masterExerciseKey")'));
 console.log('PASS: strict local coach protocol, stale/duplicate guards, preview, effective plan, frozen active prescription, undo and immutable masterplan/history.');
}

if(run('typeof collectAchievements36==="function"')){
 run('state.active=null;state.timer=null;state.sessions=[];state.runs=[];state.checkins=[];state.skillLogs=[];state.skills={};state.seasonReflections36=[];delete state.achievements36;achievementContext36=null');
 run('save()');assert.equal(run('achievementRecords36().length'),0);
 assert.equal(run('ACHIEVEMENTS36.length'),13);
 run('state.sessions.push({id:"synthetic-marked-test",date:today(),updatedAt:iso(),planId:"foundation",category:"Strength",test:true,logs:[{id:"fake",mode:"weight",weight:50,reps:5,warmup:false}]});save()');
 assert.equal(run('achievementRecords36().length'),0);
 run('state.sessions.push({id:"synthetic-eligible-session",date:today(),updatedAt:iso(),planId:"foundation",category:"Strength",logs:[{id:"set1",name:"Machine Hip Thrust",mode:"weight",weight:20,reps:5,warmup:false}]});save()');
 assert.equal(run('achievementPending36().length'),2);
 const before=run('JSON.stringify(state.sessions)');
 run('markAchievementSeen36("first-session")');assert.equal(run('achievementPending36().length'),1);
 run('save()');assert.equal(run('achievementRecords36().length'),2);
 assert.equal(run('JSON.stringify(state.sessions)'),before);
 run('state=JSON.parse(localStorage.getItem(KEY));achievementContext36=null;save()');assert.equal(run('achievementPending36().length'),1);
 run('state.sessions=[];save()');assert.equal(run('achievementRecords36().length'),2);
 assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 assert(!run('validAchievementState36({version:1,unlocked:[{id:"unknown"}]})'));
 run('state.runs.push({date:today(),updatedAt:iso(),km:3,minutes:25});save()');assert(run('achievementRecords36().some(a=>a.id==="endurance-start")'));
 assert(!run('achievementRecords36().some(a=>a.id==="hybrid-foundation")'));
 console.log('PASS: durable achievements, existing unlocks retained, test exclusions, persistent unseen queue and duplicate guard.');
}

if(run('typeof EXERCISE_GUIDES38==="object"')){
 assert.equal(run('Object.keys(EXERCISE_GUIDES38).length'),119);
 assert(run('EXERCISE_CATALOG33.every(e=>{const g=EXERCISE_GUIDES38[e.id];return !!g&&[g.description,g.cue,g.error,g.secondary,g.variants||GUIDE_VARIANTS38[e.name]].every(v=>typeof v==="string"&&v.trim().length>0)})'));
 assert(run('Object.keys(GUIDE_DRAWINGS38).every(n=>exerciseByName33(n)&&exerciseIllustration33(GUIDE_DRAWINGS38[n]).includes("svg"))'));
 assert(run('Object.keys(GUIDE_MEDIA38).every(n=>exerciseByName33(n)&&GUIDE_MEDIA38[n].url.startsWith("https://commons.wikimedia.org/wiki/File:")&&GUIDE_MEDIA38[n].licenseUrl.startsWith("https://creativecommons.org/licenses/"))'));
 console.log('PASS: all 119 masterplan movements have authored written guides, variants and valid media references.');
}
if(run('typeof classifyActivity38==="function"')){
 run('state.active=null;state.timer=null;state.sessions=[];state.runs=[];state.checkins=[];save()');
 run('state.sessions.push({id:"synthetic-classification-fixture",title:"Synthetic test activity",date:today(),updatedAt:iso(),planId:"foundation",category:"Strength",durationMinutes:20,rpe:5,logs:[{id:"synthetic-set",exerciseId:"foundation-7",name:"Machine Hip Thrust",mode:"weight",weight:42,reps:7,warmup:false}]});save()');
 const before=run('JSON.stringify(state.sessions[0].logs)');
 assert.equal(run('weekly().counts.Strength'),1);assert.equal(run('weekLoadBeta().load'),100);
 assert(run('classifyActivity38("synthetic-classification-fixture","session",true)'));
 assert.equal(run('weekly().counts.Strength'),0);assert.equal(run('weekLoadBeta().load'),0);assert.equal(run('records().length'),0);
 assert.equal(run('JSON.stringify(state.sessions[0].logs)'),before);
 assert(run('snapshot22().includes("\\"performanceEligible\\": false")'));
 assert.equal(run('state.sessions.length'),1);assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 assert(run('classifyActivity38("synthetic-classification-fixture","session",false)'));
 assert.equal(run('weekly().counts.Strength'),1);assert.equal(run('weekLoadBeta().load'),100);
 run('state.runs.push({id:"synthetic-run-classification",date:today(),updatedAt:iso(),km:3,minutes:20,rpe:5});save()');
 assert(run('classifyActivity38("synthetic-run-classification","run",true)'));
 assert.equal(run('weekly().counts.Running'),0);
 assert.equal(run('weekLoadBeta().total'),1);
 console.log('PASS: explicit local test classification excludes activity from analytics and coach eligibility without deleting logs.');
}

if(run('typeof linkCommunitySet39==="function"')){
 run('state.active=null;state.timer=null;state.sessions=[];state.runs=[];state.settings.equipment31=[{id:"synthetic-profile39",name:"Synthetic rack",exerciseKey:exerciseKeyForName("Barbell Back Squat"),exerciseName:"Barbell Back Squat",step:2.5,convention:"total"}]');
 run('globalThis.community39={id:"synthetic-community39",title:"Synthetic circuit",date:today(),updatedAt:iso(),planId:"community",category:"Strength",durationMinutes:25,rpe:6,logs:[],stations:[{name:"Barbell Back Squat",weight:42,reps:8,convention:"total",distance:null,seconds:null,notes:""},{name:"Barbell Back Squat",weight:42,reps:8,convention:"per dumbbell",notes:""},{name:"Unknown exercise",weight:20,reps:8,convention:"total"}]};state.sessions.push(community39);save()');
 assert.equal(run('communityCandidates39(community39).length'),1);
 const workload=run('weekLoadBeta().load');
 run('globalThis.linkFd39={get:k=>({sessionId:"synthetic-community39",stationIndex:"0",fingerprint:communityCandidates39(community39)[0]?.fingerprint,equipmentId:"synthetic-profile39",rir:"3"})[k]??null,has:k=>k==="confirmed"}');
 assert(!run('linkCommunitySet39({...linkFd39,has:()=>false})'));
 assert(run('linkCommunitySet39(linkFd39)'));
 assert.equal(run('community39.logs.length'),1);
 assert.equal(run('records().length'),1);
 assert.equal(run('records()[0].equipmentId'),'synthetic-profile39');
 assert(!run('linkCommunitySet39(linkFd39)'));
 assert.equal(run('weekLoadBeta().load'),workload);
 assert(run('validBackup(JSON.parse(localStorage.getItem(KEY)))'));
 run('globalThis.squat39=getPlan("foundation").exercises.find(e=>e.name==="Barbell Back Squat")');
 assert.equal(run('suggestion(squat39,equipmentList31()[0]).decision'),'unknown');
 assert.equal(run('suggestion(squat39,equipmentList31()[0]).p.weight'),42);
 assert.equal(run('signaturePRsRC2({...community39,id:"synthetic-new39",logs:community39.logs.map(l=>({...l,weight:44.5}))},[community39]).length'),1);
 assert(run('unlinkCommunitySet39(community39.id,community39.logs[0].id)'));
 assert.equal(run('records().length'),0);
 assert.equal(run('community39.stations.length'),3);
 assert.equal(run('weekLoadBeta().load'),workload);
 console.log('PASS: explicit community single-set links, duplicate and convention guards, unchanged workload, PR comparison and safe unlink.');
}

if(run('typeof GUIDE_VISUALS41!=="undefined"')){
 assert.equal(run('GUIDE_VISUALS41.ids.length'),119);
 assert(run('EXERCISE_CATALOG33.every(e=>{const h=GUIDE_VISUALS41.render(e.id,esc);return (h.match(/<svg /g)||[]).length===2&&!/undefined|NaN/.test(h)})'));
 run('state=defaults();state.settings.customExercises33=[];');
 assert(run('personalBuilderPage41().includes("SAVE WORKOUT")'));
 run('var workout41=makePersonalWorkout41({title:"Synthetic test workout",category:"Strength",minutes:35,rows:[newPersonalRow41(exerciseKeyForName("Bird Dog"))]});');
 assert(run('getPlan(workout41.id).exercises.length===1&&PLAN.length===11'));
 assert(run('plannerChoices41().some(x=>x[0]===workout41.id)'));
 assert(run('coachSnapshot35().includes("Synthetic test workout")'));
 run('startSession({get:k=>({id:workout41.id,mode32:"full",minutes:"35"})[k],has:()=>false})');
 assert(run('current().name==="Bird Dog"&&state.active.planSnapshot35.id===workout41.id'));
 assert(run('backupIntegrity41(JSON.parse(localStorage.getItem(KEY)))'));
 run('var personalBackup41=clone35(state);state=defaults()');
 assert(run('restoreBackup41(personalBackup41)'));
 assert(run('current().name==="Bird Dog"&&getPlan(workout41.id).id===workout41.id'));
 assert.throws(()=>run('restoreBackup41(personalBackup41)'),/active workout/);
 assert.throws(()=>run('(()=>{let o=clone35(personalBackup41);o.active.queue.push(o.active.queue[0]);return backupIntegrity41(o)})()'),/duplicate active/);
 assert.throws(()=>run('(()=>{let o=clone35(personalBackup41);o.sessions=[{id:"duplicate",title:"Synthetic",date:today(),updatedAt:iso(),logs:[]},{id:"duplicate",title:"Synthetic",date:today(),updatedAt:iso(),logs:[]}];return backupIntegrity41(o)})()'),/Duplicate/);
 run('state=defaults();var e41=getPlan("foundation").exercises.find(e=>e.name==="Machine Hip Thrust");var p41={id:"synthetic-profile41",step:2.5,convention:"total"};var logs41=Array.from({length:e41.sets},(_,i)=>({exerciseId:e41.id,name:e41.name,mode:e41.mode,equipmentId:p41.id,convention:p41.convention,weight:40,reps:12,rir:5,set:i+1,prescription31:{target:e41.target,plannedSets:e41.sets}}));state.sessions=[{id:"context1",title:"Synthetic original slot",date:today(),updatedAt:"2026-01-01T01:00:00Z",logs:logs41},{id:"context2",title:"Synthetic different slot",date:today(),updatedAt:"2026-01-01T02:00:00Z",logs:[{...logs41[0],exerciseId:"other-slot",weight:30,reps:5}]}]');
 assert.equal(run('suggestion(e41,p41).load'),42.5);
 run('state.sessions[1].complaints="Synthetic review"');
 assert.equal(run('suggestion(e41,p41).decision'),'review');
 console.log('PASS: 119 two-phase original diagrams, personal templates, isolated masterplan, cross-device backup, duplicate guards, active-session protection, slot-specific progression and newer feedback.');
}
if(run('typeof FIELD42!=="undefined"')){
 assert.equal(run('new Set(PLAN.map(w=>tone42(w.id,w.category))).size'),5);
 assert(run('["foundation","ascent","sculpt","elevate"].every(id=>tone42(id)==="strength")'));
 assert(run('["ignition","momentum"].every(id=>tone42(id)==="athletic")'));
 assert.equal(run('tone42("strike")'),'combat');
 assert.equal(run('tone42("run")'),'running');
 assert.equal(run('tone42("home-core")'),'core');
 assert.equal(run('tone42("restore-b")'),'mobility');
 assert.equal(run('recordTone42({planId:"community",category:"Strength"})'),'strength');
 assert.equal(run('recordTone42({planId:"community",category:"Athletic"})'),'athletic');
 assert.equal(run('recordTone42({planId:"community",category:"Mixed"})'),'neutral');
 assert.equal(run('tone42("custom-w-example","Combat")'),'combat');
 assert.equal(run('recordTone42({km:5})'),'running');
 assert.equal(run('dayTone43({id:"community",sessions:[{planId:"community",category:"Mobility"}],runs:[],logged:1})'),'mobility');
 assert.equal(run('dayTone43({id:"community",sessions:[{planId:"community",category:"Strength"},{planId:"community",category:"Athletic"}],runs:[],logged:2})'),'neutral');
 assert.equal(run('dayTone43({id:"foundation",replacement:{planId:"community",category:"Combat"},sessions:[],runs:[],logged:1})'),'combat');
 run('state.active=null;state.timer=null;state.planner[today()]="foundation"');
 assert(run('dashboard().includes("Today")'));
 assert(run('library().includes("Workout library")'));
 assert(run('weekCalendar42().includes("Current week")'));
 assert(run('restore().includes("Recovery details")'));
 console.log('PASS: Field design tokens, plan, semantic calendar and recovery presentation.');
}
assert.equal(run('RECOVERY_PLANS45.length'),3);
assert(run('RECOVERY_PLANS45.every(w=>!!getPlan(w.id)&&plannerChoices41().some(x=>x[0]===w.id)&&w.exercises.every(e=>exerciseProfile33(e.exerciseKey)))'));
assert(run('pages3.restorelib3().includes("DOWNSHIFT")&&!pages3.librestore().includes("DOWNSHIFT")'));
assert(run('pages3.libstrength().includes("Build strength")&&!pages3.libstrength().includes("Choose according to recovery")'));
assert(run('exerciseFilter33({muscle:"GLUTES|CHEST"}).every(x=>x.muscles.toLowerCase().split(" / ").some(m=>["glutes","chest"].includes(m)))'));
assert(run('pages3.exerciseLibrary33().includes("r2-muscle-filter")'));
assert(run('pages3.workoutBuilder41().includes("r2-picker")'));
assert(run('guideAtlas44(exerciseProfile33("ex-bird-dog"),EXERCISE_GUIDES38["ex-bird-dog"],"").includes("xo7Qpb_NTKE")'));
assert(run('guideAtlas44(exerciseProfile33("ex-kb-swing"),EXERCISE_GUIDES38["ex-kb-swing"],"").includes("yHxcTn1UeAc")'));
assert(run('run().includes("data-r2-pace")&&run().includes("Not connected")'));
assert(run('pages3.recovery3().includes("r2-habit-grid")&&!checkin().includes("r2-habit-grid")'));
assert(run('garden45().includes("SKILL GARDEN")'));
assert(run('pages3.weeksummary().includes("r2-week-chart")'));
console.log('PASS: R2 separate optional recovery templates, planner choices, canonical muscle filter, visual movement picker, explicit video references, pace display, separated habit tracker, actual skill garden and week charts.');
assert.equal(run('Object.keys(atlasSkillRefs46).length'),92);
assert.equal(run('Object.keys(A46).length'),92);
assert.equal(run('Object.values(SKILLS).flat().length'),95);
assert(run('Object.values(SKILLS).flat().every(n=>A46[n]&&atlasSkillRefs46[n]&&skillArt46(n).includes("r3-skill-visual"))'));
assert.equal(run('new Set(Object.values(A46).map(x=>JSON.stringify(x))).size'),92);
assert(run('Object.entries(SKILLS).every(([k,a])=>pages3["branch4_"+k]().match(/class="r3-skill-row"/g).length===a.length)'));
assert(run('muscleMap45(false).includes("r3-anatomy")&&muscleMap45(true).includes("data-muscle=\\"Glutes\\"")'));
console.log('PASS: R3 all 95 pathway entries, 92 distinct movement illustrations and source references, anatomical front and back map.');
