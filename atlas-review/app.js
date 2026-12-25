'use strict';
const KEY='ascend.beta.v1', $=s=>document.querySelector(s), uid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`, esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), today=()=>localDate(new Date()), localDate=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`, parseDate=s=>new Date(s+'T12:00:00'), number=v=>v===''||v==null?null:Number(v), fmt=n=>n==null?'—':Number(n).toLocaleString('en-GB',{maximumFractionDigits:2}), iso=()=>new Date().toISOString();
const defaults=()=>({schemaVersion:1,deviceId:uid(),seasonStart:today(),sessions:[],runs:[],checkins:[],skills:{},active:null,timer:null,updatedAt:iso(),targets:{Strength:4,Athletic:0,Running:0,Combat:0,Mobility:3},settings:{impact:false},baselines:{},deleted:[],planner:{},skillLogs:[]});
let state, startupFault=null;try{const raw=localStorage.getItem(KEY);state=raw===null?defaults():JSON.parse(raw);if(!state||typeof state!=='object'||Array.isArray(state)||state.schemaVersion!==1)throw Error('Unsupported local data')}catch(e){startupFault=e;state=defaults()};state={...defaults(),...state,settings:{...defaults().settings,...state.settings}};
let weekOffset=0, progressSection="strength";
let tab=state.active?'train':'welcomeRC2', selectedExercise='', installEvent=null, toastHandle, audio=null;
function save(){if(startupFault)return false;state.updatedAt=iso();try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch(e){alert('Storage failed. Export a backup now. Your latest changes are only in memory.');const warning=document.getElementById?.('storage-warning42');if(warning)warning.hidden=false;return false}}
function toast(msg){const t=$('#toast');t.textContent=msg;t.style.display='block';clearTimeout(toastHandle);toastHandle=setTimeout(()=>t.style.display='none',2600)}
// Navigation uses the actual browser History API, never the history() view function.
const homeRoot37=true;
const BETA_NAV='ascend-beta-nav-4-home', topTabs=new Set(['today','library','train','progress','restore','more']);
let routeBeta={type:'page',tab:'welcomeRC2'}, depthBeta=0, pendingBeta=null;
const browserHistory=()=>window.history && typeof window.history.pushState==='function'?window.history:null;
function routeOK(r){return r&&['page','preview','edit','finish'].includes(r.type)&&['today','library','train','progress','restore','more','history','skills','run','checkin','community',...Object.keys(pages3)].includes(r.tab)}
function drawRouteBeta(r){const changed=routeBeta.tab!==r.tab||routeBeta.type!==r.type||routeBeta.id!==r.id;routeBeta=r;tab=r.tab;render();if(r.type==='preview'&&getPlan(r.id))drawPreviewBeta(r.id);if(r.type==='edit'){communityStep4=0;let x=(r.kind==='run'?state.runs:state.sessions).find(s=>s.id===r.id);if(x)$('#app').innerHTML=x.planId==='community'?community22(x):edit22(x,r.kind)}if(r.type==='finish'&&state.active)$('#app').innerHTML=`<h1>Finish ${esc(state.active.title)}?</h1>${finishForm()}${sessionLog(state.active)}`;$('#back').hidden=depthBeta===0;showCommunityStep4();window.scrollTo(0,0);if(changed&&r.tab!=='train'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){$('#app').animate?.([{opacity:.78,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:170,easing:'cubic-bezier(.2,.7,.2,1)'})}}
function stampBeta(r,depth,replace=false){const h=browserHistory();if(h)h[replace?'replaceState':'pushState']({ascend:BETA_NAV,route:r,depth},'');depthBeta=depth;drawRouteBeta(r)}
function navigate(t){
 const r={type:'page',tab:t},h=browserHistory();
 if(!routeOK(r)||pendingBeta)return;
 if(!h){tab=t;routeBeta=r;render();return;}
 if(t==='welcomeRC2'){
  if(depthBeta>0){pendingBeta=r;h.go(-depthBeta);}else stampBeta(r,0,true);
  return;
 }
 if(topTabs.has(t)){
  if(depthBeta===1&&routeBeta.type==='page'&&topTabs.has(routeBeta.tab)){stampBeta(r,1,true);return;}
  if(depthBeta>0){pendingBeta=r;h.go(-depthBeta);return;}
  stampBeta(r,1);return;
 }
 if(routeBeta.type==='page'&&routeBeta.tab===t)return;
 if(t==='history'&&depthBeta>0&&(routeBeta.type==='edit'||['community','run'].includes(routeBeta.tab))){
  if(routeBeta.parentTab==='history'||routeBeta.type==='edit'&&routeBeta.tab==='history'){h.back();return;}
  stampBeta(r,depthBeta,true);return;
 }
 stampBeta({...r,parentTab:routeBeta.tab},depthBeta+1);
}
function subRouteBeta(r){if(pendingBeta)return;if(browserHistory())stampBeta(r,depthBeta+1);else drawRouteBeta(r)}
function initBeta(){
 const h=browserHistory(),root={type:'page',tab:'welcomeRC2'};
 if(!h){tab=state.active?'train':'welcomeRC2';routeBeta={type:'page',tab};render();return;}
 const v=h.state,valid=v?.ascend===BETA_NAV&&routeOK(v.route)&&Number.isInteger(v.depth)&&v.depth>=0&&(v.depth!==0||v.route.tab==='welcomeRC2');
 if(valid){depthBeta=v.depth;drawRouteBeta(v.route);}
 else{stampBeta(root,0,true);if(state.active)stampBeta({type:'page',tab:'train'},1);}
 window.addEventListener('popstate',e=>{
  const v=e.state,valid=v?.ascend===BETA_NAV&&routeOK(v.route)&&Number.isInteger(v.depth)&&v.depth>=0&&(v.depth!==0||v.route.tab==='welcomeRC2');
  const next=pendingBeta;pendingBeta=null;
  depthBeta=valid?v.depth:0;
  if(!valid)stampBeta(root,0,true);
  if(next){if(next.tab==='welcomeRC2')stampBeta(root,0,true);else stampBeta(next,1);return;}
  if(valid)drawRouteBeta(v.route);
 });
 $('#back').addEventListener('click',()=>{if(depthBeta&&!pendingBeta)h.back()});
}

const getPlan=id=>PLAN.find(w=>w.id===id)||RECOVERY_PLANS45.find(w=>w.id===id)||personalWorkouts41().find(w=>w.id===id), activePlan=()=>state.active?.planSnapshot35||getPlan(state.active?.planId), records=()=>state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)).flatMap(s=>s.logs.map(l=>({...l,date:s.date,sessionId:s.id}))), byName=n=>records().filter(l=>l.name===n&&!l.warmup), sameName=(a,b)=>a===b;
function weekStart(d=new Date()){d=new Date(d);d.setDate(d.getDate()-(d.getDay()+6)%7);return localDate(d)}
function weekNumber(){return seasonWeek221(today())}function dateParts(s){let [y,m,d]=s.split('-').map(Number);return[y,m-1,d]}
function phase(w){return w>12?'Next season review':w===12?'ASSESS':w===4||w===8?'REVIEW':w<4?'REBUILD':w<8?'DEVELOP':'ASCEND'}function rirGoal(){let w=weekNumber();return w<=4?'3':w<=8?'2–3':'1–3'}
function weekly(){let start=weekStart(),end=today();let ss=state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)&&s.date>=start&&s.date<=end);let counts={Strength:0,Athletic:0,Running:state.runs.filter(r=>actualRecord36(r)&&r.date>=start&&r.date<=end).length,Combat:0,Mobility:0};ss.forEach(s=>{if(s.category in counts)counts[s.category]++});return {ss,counts}}
const NAV=[["today","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 10 12 3l9 7v10H15v-6H9v6H3z\"/></svg>","Today"],["library","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"16\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"16\" rx=\"1\"/></svg>","Library"],["train","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/></svg>","Train"],["progress","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m3 17 6-6 4 4 8-10m-6 0h6v6\"/></svg>","Progress"],["restore","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 12h4l3-6 4 12 3-6h4\"/><path d=\"M20 5c-3-3-6-2-8 1-2-3-5-4-8-1\"/></svg>","Restore"],["more","<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"5\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/></svg>","More"]];
const btn=(label,action,cls='',attrs='')=>`<button type="button" class="${cls}" data-action="${action}" ${attrs}>${label}</button>`;
const panel=html=>`<section class="panel">${html}</section>`;
const field=(label,name,type='number',value='',attrs='')=>`<label>${label}<input name="${name}" type="${type}" value="${esc(value)}" ${attrs}></label>`;
const form=(action,body)=>`<form data-form="${action}">${body}</form>`;
function render(){ensure22();migrate221();const nav=$('#nav');nav.innerHTML=NAV.filter(([id])=>id!=='more').map(([id,icon,label])=>`<button data-tab="${id}" class="${(tab===id||parent3[tab]===id)?'active':''}" ${(tab===id||parent3[tab]===id)?'aria-current="page"':''}><span aria-hidden="true">${icon}</span>${id==='library'?'Plan':id==='restore'?'Recover':label}</button>`).join('');$('#app').innerHTML=({today:dashboard,library:library,train:train,progress:progress,restore:restore,more:more,history:historyView,skills:skills,run:run,checkin:checkin,community:community22,...pages3})[tab]();updateTimer();syncWake2();}
function old_dashboard(){let w=weekNumber(), {ss,counts}=weekly(), day=new Date().getDay(), ids=['strike','foundation','ascent',null,null,'sculpt','elevate'], scheduled=planned22(today()), plan=scheduled&&getPlan(scheduled), last=state.sessions.at(-1), done=state.sessions.filter(s=>s.date===today()).concat(state.runs.filter(r=>r.date===today())), runDay=[0,2,4].includes(day), mainCount=counts.Strength+counts.Athletic+counts.Combat+counts.Running;let exhausted=mainCount>=4;return `<p class="eyebrow">SEASON 01 / WEEK ${String(w).padStart(2,'0')} · ${phase(w)}</p><h1>Ready to ascend?</h1><p>${esc(new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</p><section class="panel hero"><p class="eyebrow">TODAY'S SCHEDULE IDEA</p><h1>${done.length?'SESSION LOGGED':plan?plan.title:scheduled==='run'?'ENDURANCE':scheduled==='community'?'COMMUNITY':scheduled==='unplanned'?'NO PLAN SAVED':'RECOVERY'}</h1><p>${done.length?'You have already logged a session today. Rest is a valid choice.':plan?plan.description:scheduled==='run'?'NRC 5K · optional, depending on recovery':scheduled==='community'?'Log a completed community session or plan a replacement.':scheduled==='unplanned'?'Choose a session or rest according to recovery.':'Rest · optional gentle mobility'}</p>${state.active?btn('RESUME WORKOUT','resume','primary full'):plan&&!done.length?btn('VIEW & START','preview','primary full',`data-id="${plan.id}"`):btn('VIEW LIBRARY','library','primary full')}${scheduled==='community'?btn('Log community workout','community','full'):''}${runDay||scheduled==='run'?btn('Log NRC run','run','full'):''}</section>${exhausted?panel('<p class="warning">Four or more main sessions logged this calendar week. Do not automatically add missed sessions; consider rest and your established workload.</p>'):''}${panel(`<div class="row"><h2>Weekly overview</h2>${btn('Targets','more','quiet')}</div>${Object.entries(counts).map(([k,v])=>{let m=state.targets[k]||0;return `<div class="row"><span>${k}</span><small>${v}${m?'/'+m:' · optional'}</small></div><div class="bar"><span style="width:${m?Math.min(100,v/m*100):0}%"></span></div>`}).join('')}<small>Calendar week (Mon–Sun) · season weeks ${state.settings.calendarSeasonWeeks?'aligned to Monday':'use your season start date'}. Targets are preferences, not obligations. Maintain at least one full rest day.</small>`)}${panel(`<h2>Recovery & readiness</h2><p>${state.checkins.at(-1)?`Last check-in: ${esc(state.checkins.at(-1).date)}`:'No check-in logged yet.'}</p>${btn('Daily check-in','checkin','full')}${btn('RESTORE routines','restore','full')}`)}${planner22()}${last?panel(`<h2>Last session</h2><p>${esc(last.title)} · ${esc(last.date)} · ${last.planId==='community'?(last.stations?.length?last.stations.length+' stations':'Community activity'):last.logs.length+' logged sets'}</p>${btn('View history','history','full')}`):''}`}
function libraryOld3(category){let items=category?PLAN.filter(w=>category.includes(w.category)):PLAN;return `<p class="eyebrow">TRAINING LIBRARY</p><h1>${category?esc(category.join(' & ')):'Choose your session'}</h1><p>Choose according to recovery. Athletic and combat sessions initially replace other main sessions.</p>${items.map(w=>`<button class="listbutton" data-action="preview" data-id="${w.id}"><div class="row"><b>${w.title}</b><span class="chip">${w.minutes} min</span></div><small>${w.description}</small><small>${w.exercises.length} exercises · ${w.category}</small></button>`).join('')}`}
// 3.1 Beta 2 — duration estimates and protected training priorities.
const workoutModes32=['adaptive','full','reduced'];
function workoutPreferences32(w){
 const p=state.settings.preview32||{};
 return {mode:workoutModes32.includes(p.mode)?p.mode:'adaptive',minutes:Math.max(5,Math.min(180,Number(p.minutesByPlan?.[w.id])||w.minutes)),impact:p.impact!==false};
}
function exercisePriority32(e,w){
 const b=e.block.toLowerCase();
 if(w.category==='Mobility'||w.id==='home-core'||/movement prep|skill|main strength|main hypertrophy|upper strength|strength flow|hypertrophy superset|technical shadowboxing|bag work|footwork/.test(b))return 3;
 if(/accessory|core(?! skills)|calves|cooldown/.test(b))return 0;
 if(/optional|plyometric|agility|acceleration/.test(b))return 1;
 return 2;
}
function estimateQueue32(w,queue){
 const byId=new Map(w.exercises.map(e=>[e.id,e]));
 return queue.reduce((total,q,i)=>{
  const e=byId.get(q.exerciseId);if(!e)return total;
  const mode=q.mode||e.mode,target=String(q.target||e.target);
  const match=target.match(/^(\d+)(?:\s*[–-]\s*(\d+))?/),n=Number(match?.[2]||match?.[1]||10);
  const sides=/Side$|^side$/.test(mode)||/\/(side|direction)/i.test(target)?2:1;
  const work=mode.startsWith('time')?n*sides:mode==='distance'||mode==='carry'?Math.max(20,n*2)*sides:Math.max(12,n*3)*sides;
  const changed=i===0||queue[i-1].exerciseId!==q.exerciseId;
  const rest=i===queue.length-1?0:e.rest;
  const sideChange=sides===2?10:0;
  return total+work+rest+sideChange+(changed?30:8);
 },0);
}
function fullQueue32(w,impact){
 if(impact)return buildQueue(w,false,true);
 // Do not suppress an entire preparation block because one drill is optional.
 return buildQueue(w,false,true).flatMap(q=>{
  const e=w.exercises.find(x=>x.id===q.exerciseId);
  if(!e)return [];
  if(e.name==='Weighted Bear Crawl')return [q];
  if(/movement prep/i.test(e.block)&&!/pogo|hop|jump|bound/i.test(e.name))return [q];
  if(!/optional impact|combat plyometrics|acceleration \(optional/i.test(e.block))return [q];
  if(e.name==='Short Accelerations'&&q.set===1)return [{...q,alternative:'Controlled Marches & Running Drills',mode:'time',target:'60 sec'}];
  return [];
 });
}
function adaptivePlan32(w,mode,minutes,impact){
 const full=fullQueue32(w,impact),fullSeconds=estimateQueue32(w,full);
 let queue=full.slice();
 const buffer=minutes>=60?15:0,limit=(minutes+buffer)*60;
 // Reduced deliberately trims lower-priority work, not the protected core.
 const goal=mode==='reduced'?Math.min(limit,Math.round(fullSeconds*.75)):limit;
 const byId=new Map(w.exercises.map(e=>[e.id,e]));
 if(mode!=='full'){
  for(const priority of [0,1,2]){
   while(estimateQueue32(w,queue)>goal){
    const candidates=[...new Set(queue.filter(q=>exercisePriority32(byId.get(q.exerciseId),w)===priority).map(q=>q.exerciseId))];
    if(!candidates.length)break;
    const units=candidates.map(id=>{
     const e=byId.get(id),ids=e.group?w.exercises.filter(x=>x.group===e.group&&x.block===e.block).map(x=>x.id):[id];
     const items=queue.filter(q=>ids.includes(q.exerciseId)),last=Math.max(...items.map(q=>q.set));
     return {ids,last,items,score:last>1?1:0};
    }).filter(u=>u.items.length&&u.ids.every(id=>exercisePriority32(byId.get(id),w)===priority));
    if(!units.length)break;
    units.sort((a,b)=>b.score-a.score||b.items.length-a.items.length);
    const u=units[0];queue=queue.filter(q=>!(u.ids.includes(q.exerciseId)&&q.set===u.last));
   }
  }
 }
 const seconds=estimateQueue32(w,queue);
 return {queue,seconds,fullSeconds,minutes,buffer,overBudget:seconds>limit,trimmed:full.length-queue.length};
}
function previewPlanRows32(w,p){
 const plan=adaptivePlan32(w,p.mode,p.minutes,p.impact);
 const summary='<section class="panel"><div class="row"><b>Estimated duration</b><strong>'+Math.ceil(plan.seconds/60)+' min</strong></div><small>'+esc(p.mode==='full'?(w.id.startsWith('custom-w-')?'Full personal workout':'Full masterplan'):plan.trimmed?plan.trimmed+' lower-priority sets omitted':'All selected sets retained')+(plan.buffer?' · '+plan.buffer+' min flexible buffer':'')+'</small>'+(plan.overBudget?'<p class="warning">Protected work exceeds the time budget. Allow more time or choose what to skip; rest is not shortened automatically.</p>':'')+'<small>Estimate includes work, programmed rest and exercise changes.</small></section>';
 return summary+w.exercises.map(e=>{const items=plan.queue.filter(q=>q.exerciseId===e.id);return '<div class="line atlas-preview44 '+(items.length?'':'excluded')+'">'+thumb44(exerciseByName33(items[0]?.alternative||e.name)||exerciseProfile33(e.exerciseKey))+'<div class="atlas-preview-copy44"><small>'+esc(e.block)+(exercisePriority32(e,w)===3?' · Priority':'')+'</small><div class="row"><b>'+esc(items[0]?.alternative||e.name)+'</b><span>'+ (items.length?items.length+' × '+esc(items[0]?.target||e.target):'Not included')+'</span></div></div></div>';}).join('');
}
function preview(id){if(getPlan(id))subRouteBeta({type:'preview',tab,id})}
function drawPreviewBeta(id){
 const w=effectivePlan35(id);if(!w)return;const p=workoutPreferences32(w);
 $('#app').innerHTML='<p class="eyebrow">'+esc(w.category.toUpperCase())+' / WORKOUT PREVIEW</p><h1>'+esc(w.title)+'</h1><p>'+esc(w.description)+'</p>'+
 (state.active?panel('<p>An unfinished session exists.</p>'+btn('Resume','resume','primary full')):panel(form('start','<input type="hidden" name="id" value="'+esc(w.id)+'">'+select22('Session mode','mode32',[['adaptive','Adaptive · fit available time'],['full','Full · all programmed sets'],['reduced','Reduced · lower accessory volume']],p.mode)+field('Available minutes','minutes','number',p.minutes,'min="5" max="180" required inputmode="numeric"')+'<label><input type="checkbox" name="impact" '+(p.impact?'checked':'')+'>Include programmed impact drills</label><button class="primary full" type="submit">START SESSION</button>')))+
 '<div id="preview-queue">'+previewPlanRows32(w,p)+'</div>'+btn('Back to library','library','full');window.scrollTo(0,0);
}
function startSession(fd){
 const w=effectivePlan35(fd.get('id'));if(!w||state.active)return;
 const mode=fd.get('mode32'),minutes=Number(fd.get('minutes')),impact=fd.has('impact');
 if(!Number.isFinite(minutes)||minutes<5||minutes>180)return;
 const modern=workoutModes32.includes(mode),reduced=modern?mode==='reduced':fd.has('reduced'),plan=modern?adaptivePlan32(w,mode,minutes,impact):null;
 if(modern){state.settings.preview32={...state.settings.preview32,mode,impact,minutesByPlan:{...state.settings.preview32?.minutesByPlan,[w.id]:minutes}};}
 state.active={id:uid(),planId:w.id,planSnapshot35:clone35(w),planRevision35:coachHistory35().length,title:w.title,category:w.category,date:today(),startedAt:iso(),minutes,queue:plan?.queue||buildQueue(w,reduced,impact),index:0,logs:[],skipped:[],updatedAt:iso(),reduced,impact,...(modern?{mode32:mode,estimatedSeconds32:plan.seconds,bufferMinutes32:plan.buffer,omittedSets32:plan.trimmed}:{})};
 state.timer=null;save();navigate('train');
}
function buildQueue(w,reduced,impact){let q=[];for(let i=0;i<w.exercises.length;){let e=w.exercises[i], group=e.group? w.exercises.slice(i).filter(x=>x.group===e.group&&x.block===e.block):[e];if(e.group){for(let s=1;s<=Math.min(e.sets,reduced?2:99);s++)group.forEach(x=>q.push({exerciseId:x.id,set:s}));i+=group.length;continue}let optional=/optional impact|combat plyometrics|acceleration \(optional/i.test(e.block);if(!optional||impact)for(let s=1;s<=Math.min(e.sets,reduced?2:99);s++)q.push({exerciseId:e.id,set:s});else if(e.name==='Short Accelerations')q.push({exerciseId:e.id,set:1,alternative:'Controlled Marches & Running Drills',mode:'time',target:'60 sec'});else if(e.name==='Weighted Bear Crawl')for(let s=1;s<=2;s++)q.push({exerciseId:e.id,set:s});i++}return q}

function current(){let s=state.active, item=s?.queue[s.index],e=activePlan()?.exercises.find(x=>x.id===item?.exerciseId);return item&&e?{...e,...item,name:item.alternative||e.name,exerciseKey:item.alternative?(item.alternativeKey33||exerciseKeyForName(item.alternative)||null):e.exerciseKey,mode:item.mode||e.mode,target:item.target||e.target,...(item.alternative?{workingLoad35:null,rir35:null}:{})}:null}
function lastSession(name){return [...state.sessions].filter(s=>actualRecord36(s)&&!isTestSession31(s)).sort((a,b)=>a.date.localeCompare(b.date)||a.updatedAt.localeCompare(b.updatedAt)).reverse().find(s=>s.logs.some(l=>l.name===name&&!l.warmup))}
function compareSets(name){let s=lastSession(name);return s?s.logs.filter(l=>l.name===name&&!l.warmup):[]}
// ASCEND 3.1: conservative, context-specific double progression.
function isTestSession31(s){
 if(!s)return false;
 if(s.classification38==='test'||s.test===true||s.synthetic===true||['test','synthetic','simulation'].includes(s.source)||s.isTest===true)return true;
 return s.date==='2026-12-13'&&s.planId==='foundation'&&Array.isArray(s.logs)&&s.logs.filter(l=>!l.warmup).length===3&&s.logs.filter(l=>!l.warmup&&l.name==='Machine Hip Thrust'&&l.weight===100&&l.reps===8&&l.rir===3).length===3;
}
function progressionDecision31({mode,target,sets,rirMin,step,logs,feedback=false,sameContext=true}){
 const result=(decision,load,reps,reason)=>({decision,load,reps,reason});
 const range=/^(\d+)(?:\s*[–-]\s*(\d+))?\s*(?:\/side)?$/.exec(String(target).trim());
 if(!['weight','weightSide','assist'].includes(mode)||!range||!Number.isInteger(sets)||sets<1||!Number.isFinite(rirMin)||!Number.isFinite(step)||step<=0||!logs.length)return result('unknown',null,null,'No verified working-load recommendation.');
 const lo=Number(range[1]),hi=Number(range[2]||range[1]),field=mode==='assist'?'assistance':'weight',last=logs.at(-1),load=last[field];
 const usable=logs.every(l=>Number.isFinite(l[field])&&l[field]>=0&&Number.isInteger(l.reps)&&l.reps>=0&&(mode!=='weightSide'||Number.isInteger(l.right)&&l.right>=0)&&!l.bandNames);
 if(!usable||hi<lo||lo<1||!Number.isFinite(load))return result('unknown',null,null,'Incomplete or incompatible performance data.');
 const minimum=l=>mode==='weightSide'?Math.min(l.reps,l.right):l.reps;
 const nextReps=Math.max(lo,Math.min(hi,minimum(last)+1));
 if(feedback||logs.some(l=>l.progressionConcern===true||String(l.notes||'').trim()))return result('review',null,null,'Review technique, notes or discomfort before choosing a load.');
 if(!sameContext)return result('unknown',null,null,'Different workout target or set count; latest load is reference only.');
 const uniform=logs.every(l=>l[field]===load),rirKnown=logs.every(l=>Number.isFinite(l.rir)&&l.rir>=0&&l.rir<=10);
 if(!uniform)return result('unknown',null,null,'Mixed working loads: choose the next load manually.');
 if(logs.length<sets||!rirKnown)return result('hold',load,Math.max(lo,Math.min(hi,minimum(last))),'Hold load: incomplete work sets or missing RIR.');
 if(logs.length!==sets||new Set(logs.map(l=>l.set)).size!==sets)return result('unknown',null,null,'Conflicting set count: review the history.');
 const round=n=>Math.round(n*1e6)/1e6, direction=mode==='assist'?-1:1;
 if(logs.every(l=>minimum(l)>=hi&&l.rir>=rirMin)){
   const next=round(load+direction*step);
   if(next<0||next===load)return result('hold',load,hi,'Equipment limit reached; choose the next variation manually.');
   return result('increase',next,lo,'All targets met with recorded RIR; one confirmed equipment step.');
 }
 if(logs.filter(l=>minimum(l)<lo&&l.rir<=1).length>=Math.min(2,sets)){
   const next=round(load-direction*step);
   return next<0?result('review',null,null,'Load floor reached; review exercise difficulty.'):result('reduce',next,lo,'Below minimum reps with low reserve; one easier equipment step.');
 }
 return result('hold',load,logs.every(l=>l.rir>=rirMin)?nextReps:Math.max(lo,Math.min(hi,minimum(last))),'Maintain load and work within the prescribed rep and RIR range.');
}
function suggestion(e,selectedProfile=undefined){
 const profile=equipmentMode31(e)?(selectedProfile===undefined?lastEquipment31(e):selectedProfile):null;
 if(!equipmentMode31(e)){
  const prior=[...state.sessions].filter(s=>actualRecord36(s)&&!isTestSession31(s)).sort((a,b)=>a.date.localeCompare(b.date)||String(a.updatedAt||'').localeCompare(String(b.updatedAt||''))).reverse().find(s=>s.logs.some(l=>l.name===e.name&&l.mode===e.mode&&!l.warmup)),prev=prior?.logs.filter(l=>l.name===e.name&&l.mode===e.mode&&!l.warmup)||[],p=prev.at(-1);return {p,weight:'',assist:'',decision:'unknown',load:null,reps:null,message:p?'Last session: '+prev.map(logText).join(' · '):'No comparable history yet.'};
 }
 const eligible=state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)).slice().sort((a,b)=>a.date.localeCompare(b.date)||String(a.endedAt||a.updatedAt||'').localeCompare(String(b.endedAt||b.updatedAt||''))).reverse();
 const matching=l=>profile&&l.equipmentId===profile.id&&l.convention===profile.convention&&l.mode===e.mode&&l.name===e.name&&!l.warmup;
 const latest=eligible.find(s=>s.logs.some(matching));
 const sameSlot=l=>matching(l)&&l.exerciseId===e.id;
 const latestSlot=eligible.find(s=>s.logs.some(sameSlot));
 const priorContext=latestSlot&&latestSlot.logs.filter(sameSlot).every(l=>!l.prescription31||l.prescription31.target===e.target)?latestSlot:null;
 const prior=priorContext||latest,sameContext=!!priorContext;
 const prev=prior?.logs.filter(l=>matching(l)&&(!sameContext||l.exerciseId===e.id))||[],p=prev.at(-1);
 const baseline=state.baselines?.[e.name];
 if(!p)return {p,weight:'',assist:'',decision:'unknown',load:null,reps:null,message:baseline?'Starting reference: '+baseline+'. Confirm your equipment and working load.':'No verified matching equipment history. Choose a working load.'};
 if(e.mode==='carry')return {p,weight:p.weight??'',assist:'',decision:'unknown',load:null,reps:null,message:'Last matching device: '+prev.map(logText).join(' · ')+' · Carry progression is not automated.'};
 const active=state.active, planned=active?.planId&&activePlan()?.exercises.some(x=>x.id===e.id)?active.queue.filter(q=>q.exerciseId===e.id&&(q.alternative||activePlan()?.exercises.find(x=>x.id===e.id)?.name)===e.name).length:e.sets;
 const feedback=!!String(prior.complaints||'').trim()||prev.some(l=>reviewFeedback34(feedbackFor34(prior,l)))||!!(latest&&latest!==prior&&(String(latest.complaints||'').trim()||latest.logs.filter(matching).some(l=>l.progressionConcern===true||String(l.notes||'').trim()||reviewFeedback34(feedbackFor34(latest,l)))));
 const setTarget=planned||e.sets;
 const previousTargets=prev.map(l=>l.prescription31?.plannedSets).filter(n=>Number.isInteger(n)&&n>0);
 const requiredSets=Math.max(setTarget,...previousTargets);
 let decision=progressionDecision31({mode:e.mode,target:e.target,sets:requiredSets,rirMin:Number(rirFor35(e).charAt(0)),step:profile.step,logs:prev,feedback,sameContext});
 if(decision.decision==='increase'&&previousTargets.some(n=>n!==setTarget))decision={...decision,decision:'hold',load:e.mode==='assist'?p.assistance:p.weight,reason:'Hold the last working load: programmed set count changed. Confirm the new prescription before increasing.'};
 const label={increase:'PROGRESS',hold:'MAINTAIN',reduce:'REDUCE',review:'REVIEW',unknown:'MANUAL'}[decision.decision];
 return {...decision,p,weight:e.mode!=='assist'?(decision.load??''):'',assist:e.mode==='assist'?(decision.load??''):'',message:'Last matching performance ('+prior.title+' · '+prior.date+'): '+prev.map(logText).join(' · ')+(latest!==prior?' · Newer different prescription: '+latest.date:'')+' · '+label+': '+(decision.load!=null?fmt(decision.load)+' kg'+(e.mode==='assist'?' assist':'')+' × '+decision.reps+' reps. ':'')+decision.reason};
}
function activeEquipmentLog31(e,profile){
 return profile?[...(state.active?.logs||[])].reverse().find(l=>l.exerciseId===e.id&&l.name===e.name&&l.mode===e.mode&&l.equipmentId===profile.id&&!l.warmup):null;
}
function logText(l){let s=[];if(l.weight!=null)s.push(`${fmt(l.weight)} kg`);if(l.bandNames)s.push('Bands: '+l.bandNames);if(l.assistance!=null)s.push(`${fmt(l.assistance)} kg assist`);if(l.reps!=null)s.push(`${l.reps} reps${l.right!=null?' L / '+l.right+' R':''}`);if(l.seconds!=null)s.push(`${l.seconds}s${l.right!=null?' L / '+l.right+'s R':''}`);if(l.distance!=null)s.push(`${l.distance} m`);if(l.rir!=null)s.push(`RIR ${l.rir}`);return s.join(' · ')||'Done'}

// ASCEND 3.1 equipment profiles. Additive v1 storage; no legacy log rewriting.
const equipmentConventions31=[['total','Total load'],['per dumbbell','Per dumbbell'],['per side','Per side'],['machine setting','Machine display'],['including bar','Including bar'],['excluding bar','Excluding bar'],['per cable','Per cable'],['added load','Added load']];
function validEquipmentData31(list){
 if(list===undefined)return true;
 if(!Array.isArray(list))return false;
 const seen=new Set();
 return list.every(p=>{if(!p||typeof p.id!=='string'||!p.id||seen.has(p.id)||typeof p.name!=='string'||!p.name.trim()||typeof p.exerciseKey!=='string'||!p.exerciseKey||!Number.isFinite(p.step)||p.step<=0||!(p.convention==='machine assistance'||equipmentConventions31.some(x=>x[0]===p.convention)))return false;seen.add(p.id);return true;});
}
const equipmentMode31=e=>e&&(['weight','weightSide','carry','assist'].includes(e.mode));
const equipmentKey31=e=>e.exerciseKey||exerciseKeyForName(e.name)||'custom:'+e.name;
const equipmentList31=()=>Array.isArray(state.settings.equipment31)?state.settings.equipment31.filter(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&typeof p.exerciseKey==='string'&&Number.isFinite(p.step)&&p.step>0&&(p.convention==='machine assistance'||equipmentConventions31.some(x=>x[0]===p.convention))):[];
const equipmentFor31=e=>equipmentList31().filter(p=>p.exerciseKey===equipmentKey31(e)&&((e.mode==='assist')===(p.convention==='machine assistance')));
function lastEquipment31(e){
 const logs=[...(state.active?.logs||[])].reverse().concat(state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)).slice().sort((a,b)=>b.date.localeCompare(a.date)||String(b.endedAt||b.updatedAt||'').localeCompare(String(a.endedAt||a.updatedAt||''))).flatMap(s=>[...s.logs].reverse()));
 const last=logs.find(l=>l.name===e.name&&l.mode===e.mode&&(!l.warmup||l.equipmentId));
 return equipmentFor31(e).find(p=>p.id===last?.equipmentId)||null;
}
function equipmentFields31(e){
 const list=equipmentFor31(e),selected=lastEquipment31(e)?.id||(list.length?'':'new');
 return '<div class="equipment-profile31">'+select22('Equipment','equipment31',[['','Select / log without profile'],...list.map(p=>[p.id,p.name]),['new','+ New equipment']],selected)+
 '<div data-equipment-new31 '+(selected==='new'?'':'hidden')+'>'+
 field('Device / setup name','equipmentName31','text','','maxlength="80" placeholder="e.g. Gym A · leg press"')+
 (e.mode==='assist'?'<p><small>Machine assistance (kg)</small></p>':select22('Weight convention','equipmentConvention31',[['','Choose convention'],...equipmentConventions31],''))+
 field('Smallest weight step (kg)','equipmentStep31','number','','min="0.001" step="any" inputmode="decimal"')+
 '</div><small data-equipment-hint31>Use a separate profile for a different machine or weight convention.</small></div>';
}
function equipmentInput31(e,fd){
 if(!equipmentMode31(e)||e.mode==='assist'&&String(fd.get('bandNames')||'').trim())return {profile:null,created:false};
 const id=String(fd.get('equipment31')||'');
 if(!id)return {profile:null,created:false};
 if(id!=='new'){const profile=equipmentFor31(e).find(p=>p.id===id);if(!profile)throw Error('Choose a valid equipment profile.');return {profile,created:false};}
 const name=String(fd.get('equipmentName31')||'').trim(),step=Number(fd.get('equipmentStep31')),convention=e.mode==='assist'?'machine assistance':String(fd.get('equipmentConvention31')||'');
 if(!name||name.length>80||!Number.isFinite(step)||step<=0||!(e.mode==='assist'?convention==='machine assistance':equipmentConventions31.some(x=>x[0]===convention)))throw Error('Enter equipment name, weight convention and smallest weight step, or log without a profile.');
 if(equipmentFor31(e).some(p=>p.name.toLowerCase()===name.toLowerCase()))throw Error('Equipment name already used for this exercise. Select it or use a distinct name.');
 return {profile:{id:uid(),exerciseKey:equipmentKey31(e),exerciseName:e.name,name,step,convention},created:true};
}
function syncEquipment31(f,clear=false){
 const e=current(),select=f?.querySelector?.('[name=equipment31]');if(!select||!equipmentMode31(e))return;
 const box=f.querySelector('.equipment-profile31'),fresh=box.querySelector('[data-equipment-new31]'),band=e.mode==='assist'&&f.querySelector('#assist-mode4')?.value==='bands',p=equipmentFor31(e).find(x=>x.id===select.value),input=f.querySelector('[name='+ (e.mode==='assist'?'assistance':'weight') +']');
 box.hidden=!!band;select.disabled=!!band;fresh.hidden=!!band||select.value!=='new';
 fresh.querySelectorAll('input,select').forEach(el=>{el.disabled=fresh.hidden;el.required=!fresh.hidden});
 if(input){input.step='any';input.dataset.equipmentStep31=p?String(p.step):'';if(clear){const last=activeEquipmentLog31(e,p),rec=suggestion(e,p||null);input.value=last?.[input.name]??(e.mode==='assist'?rec.assist:rec.weight)??'';for(const key of ['reps','right']){const field=f.querySelector('[name='+key+']');if(field)field.value=last?.[key]??rec.reps??Number(e.target.match(/^\d+/)?.[0]||1);}}}
 box.querySelector('[data-equipment-hint31]').textContent=p?p.convention+' · '+p.step+' kg step':'Use a separate profile for a different machine or weight convention.';
 if(clear){const message=document.querySelector('.previous3 p');if(message)message.textContent=suggestion(e,p||null).message;}
}

function oldTrain(){let s=state.active;if(!s)return `<p class="eyebrow">LIVE TRAINING</p><h1>No active workout</h1><p>Choose your next session from the library.</p>${btn('Open library','library','primary full')}${btn('Log community / past activity','community','full')}${btn('Training history','history','full')}`;let e=current(),elapsed=Math.floor((Date.now()-Date.parse(s.startedAt))/60000);if(!e)return `<p class="eyebrow">SESSION COMPLETE</p><h1>${esc(s.title)}</h1><p>${s.logs.length} sets recorded</p>${liveClockMarkup32(s)}${finishForm()}${sessionLog(s)}`;let sg=suggestion(e), mode=e.mode, side=/Side$|^side$/.test(mode), isTime=mode.startsWith('time'), isDist=['distance','carry'].includes(mode), isWeight=mode.startsWith('weight')||mode==='carry', isAssist=mode==='assist', lastCurrent=[...s.logs].reverse().find(l=>l.name===e.name&&l.mode===e.mode&&!l.warmup), working=equipmentMode31(e)?activeEquipmentLog31(e,lastEquipment31(e)):null,p=equipmentMode31(e)?working:skillLink34(e)?lastCurrent:lastCurrent||sg.p, target=Number(e.target.match(/^\d+/)?.[0])||1;return `<p class="eyebrow">LIVE / ${esc(s.title)} / ${esc(e.block)}</p><div class="row"><small>${s.index+1} of ${s.queue.length} steps · ${elapsed}/${s.minutes} min</small>${btn('Finish','finish-view','quiet')}</div><div class="bar"><span style="width:${s.index/s.queue.length*100}%"></span></div>${elapsed>=s.minutes?'<p class="warning">Time cap reached. Finish or skip remaining accessories; do not rush heavy sets.</p>':''}<h1>${esc(e.name)}</h1><p>Set ${e.set} · Target ${esc(e.target)}${e.group?' · Flow / superset '+e.group:''}</p><div class="grid"><div class="metric"><small>Target RIR (strength)</small><b>${rirFor35(e)}</b></div><div class="metric"><small>Rest</small><b>${e.rest}s</b></div></div>${panel(`<small>PREVIOUS PERFORMANCE</small><p>${esc(sg.message)}</p>`)}${panel(form('set',`<div class="grid">${isWeight?field('Load (kg)','weight','number',p?.weight??sg.weight??'', 'min="0" step="0.25" required inputmode="decimal"'):''}${isAssist?field('Assistance (kg)','assistance','number',p?.assistance??sg.assist??'', 'min="0" step="0.25" required'):''}${isTime?field(side?'Hold left (sec)':'Duration (sec)','seconds','number',p?.seconds??target,'min="0" step="1" required'):isDist?field('Distance (m)','distance','number',p?.distance??target,'min="0" step="0.1" required'):field(side?'Reps left / first direction':'Reps','reps','number',p?.reps??sg.reps??target,'min="0" step="1" required')}${side?field(isTime?'Hold right (sec)':'Reps right / other direction','right','number',p?.right??sg.reps??target,'min="0" step="1" required'):''}${mode==='distance'?field('Elapsed seconds (optional)','seconds','number','','min="0" step="0.01"'): /Broad Jump|Vertical Jump|Box Jumps|Forward Hop/.test(e.name)?field('Measured distance / height (m, optional)','distance','number','','min="0" step="0.01"'):''} ${skillLink34(e)?.metric==='seconds'?'':field('RIR (optional)','rir','number','', 'min="0" max="10" step="1"')}</div>${skillFields34(e)}<label>Notes / technique / pain<textarea name="notes" placeholder="Optional"></textarea></label>${equipmentMode31(e)?'<label><input type="checkbox" name="progressionConcern31">Technique or discomfort affected this set</label>'+equipmentFields31(e):''}<label><input type="checkbox" name="warmup">Warm-up set (does not advance)</label><button class="primary full" type="submit">LOG SET & ${e.rest?'START REST':'CONTINUE'}</button>`))}<div class="grid">${isTime?btn('Start target timer','work-timer','',`data-sec="${target}"`):btn('Manual rest','manual-rest','',`data-sec="${e.rest||60}"`)}${btn('Skip step','skip')}${btn('Swap exercise','swap')}${btn('Skip exercise','skip-exercise')}</div>${sessionLog(s)}<p class="muted">A timer runs from an absolute deadline. Keep the screen awake for reliable end-of-timer alerts.</p>`}
function sessionLog(s){return panel(`<h2>Session log · ${s.logs.length}</h2>${s.logs.length?`<div class="scroll"><table><thead><tr><th>Exercise</th><th>Set</th><th>Result</th><th></th></tr></thead><tbody>${s.logs.map((l,i)=>`<tr><td>${esc(l.name)}${l.warmup?' (warm-up)':''}</td><td>${l.set}</td><td>${esc(logText(l))}${l.notes?`<br><small>${esc(l.notes)}</small>`:''}</td><td>${s===state.active?btn('Undo','undo-log','quiet',`data-id="${esc(l.id)}"`):''}</td></tr>`).join('')}</tbody></table></div>`:'<p>No sets recorded yet.</p>'}${s.skipped?.length?`<small>${s.skipped.length} skipped steps</small>`:''}`)}
function finishForm(){return panel(form('finish',`${field('Session RPE (optional, 1–10)','rpe','number','','min="1" max="10"') }<label>Session notes<textarea name="notes"></textarea></label><label>Physical complaints (optional)<textarea name="complaints"></textarea></label><button type="submit" class="primary full">SAVE & FINISH WORKOUT</button>${btn('Resume session','resume','full')}`))}
function logSet(fd){let s=state.active,e=current();if(!e)return;initFlow4();if(e.mode==='assist'&&(!fd.get('bandNames')?.trim()&&!fd.get('assistance')||fd.get('bandNames')?.trim()&&fd.get('assistance'))){toast('Choose bands or machine assistance.');return}if(done4(s,s.index)){toast('Set already recorded or skipped');return}if(state.timer?.label==='WORK TIMER'&&!state.timer.alerted){toast('Finish or stop the work timer before logging.');return}let equipment;try{equipment=equipmentInput31(e,fd)}catch(err){toast(err.message);return}let recommendation=equipment.profile&&!fd.has('warmup')?suggestion(e,equipment.profile):null,plannedLoad=recommendation?.load??null,actualLoad=number(fd.get(e.mode==='assist'?'assistance':'weight'));let l={id:uid(),skill34:captureSkill34(e,fd,equipment),progressionConcern:fd.has('progressionConcern31'),recommendation31:recommendation?{decision:recommendation.decision,load:plannedLoad,reps:recommendation.reps,override:(plannedLoad!==null&&plannedLoad!==actualLoad)||(recommendation.reps!=null&&(number(fd.get('reps'))!==recommendation.reps||(e.mode==='weightSide'&&number(fd.get('right'))!==recommendation.reps))),loadOverride:plannedLoad!==null&&plannedLoad!==actualLoad,repOverride:recommendation.reps!=null&&(number(fd.get('reps'))!==recommendation.reps||(e.mode==='weightSide'&&number(fd.get('right'))!==recommendation.reps)),rirGoal:rirFor35(e),reason:recommendation.reason||null}:null,exerciseId:e.id,prescription31:{target:e.target,plannedSets:s.queue.filter(q=>q.exerciseId===e.id&&(q.alternative||activePlan()?.exercises.find(x=>x.id===e.id)?.name)===e.name).length,rirGoal:rirFor35(e),planRevision35:s.planRevision35??null},exerciseKey:e.exerciseKey||exerciseKeyForName(e.name),replacement33:e.alternative?{originalSlotId:e.id,originalExerciseKey:activePlan()?.exercises.find(x=>x.id===e.id)?.exerciseKey||null,selectedExerciseKey:e.exerciseKey||null,scope:'session'}:null,equipmentId:equipment.profile?.id||null,equipmentSnapshot:equipment.profile?{name:equipment.profile.name,convention:equipment.profile.convention,step:equipment.profile.step}:null,name:e.name,set:e.set,mode:e.mode,weight:number(fd.get('weight')),assistance:fd.get('bandNames')?.trim()?null:number(fd.get('assistance')),bandNames:String(fd.get('bandNames')||'').trim(),reps:number(fd.get('reps')),right:number(fd.get('right')),seconds:number(fd.get('seconds')),distance:number(fd.get('distance')),rir:number(fd.get('rir')),notes:String(fd.get('notes')||''),convention:equipment.profile?.convention||null,warmup:fd.has('warmup'),queueIndex:s.index,createdAt:iso()};if(equipment.created){state.settings.equipment31??=[];state.settings.equipment31.push(equipment.profile)}s.logs.push(l);s.updatedAt=iso();if(s.timerResults3)delete s.timerResults3[s.index];if(!l.warmup)s.index=next4(s);save();if(e.rest>0&&s.index<s.queue.length)startTimer(e.rest,'REST TIMER');else if(state.timer){state.timer=null;save()}render();focusExercise2();toast('Set logged')}
function finish(fd){let s=initFlow4();if(!s)return;let open=s.queue.filter((q,i)=>!done4(s,i)).length;if(open&&!confirm(open+' steps remain open. Finish anyway?'))return;if(!s.logs.length){if(!confirm('No sets logged. Discard this session?'))return;state.active=null;state.timer=null;save();navigate('today');return}s.endedAt=iso();s.durationSeconds32=Math.max(0,Math.floor((Date.parse(s.endedAt)-Date.parse(s.startedAt))/1000));s.durationMinutes=Math.max(1,Math.round(s.durationSeconds32/60));s.rpe=number(fd.get('rpe'));s.notes=String(fd.get('notes')||'');s.complaints=String(fd.get('complaints')||'');s.updatedAt=iso();s.completedSteps=s.logs.filter(l=>!l.warmup).length;s.plannedSteps=s.queue.length;delete s.flow4;delete s.queue;delete s.index;const newPRs=signaturePRsRC2(s,state.sessions);state.sessions.push(s);state.active=null;state.timer=null;if(save()){pendingPRRC2=newPRs;prSeenRC2=false;}navigate('history');toast('Workout saved')}
function oldStartTimer(sec,label){if(!Number.isFinite(sec)||sec<=0)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{})}catch{}state.timer={deadline:Date.now()+sec*1000,label,alerted:false};save();updateTimer()}
function oldAlertTimer(){try{if(audio?.state==='running'){let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=820;g.gain.value=.14;o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.25)}navigator.vibrate?.([180,80,180])}catch{}toast('Timer complete')}
function oldUpdateTimer(){let t=state.timer,el=$('#timer');el.hidden=!t;if(!t)return;let rem=Math.max(0,Math.ceil((t.deadline-Date.now())/1000));$('#clock').textContent=`${String(Math.floor(rem/60)).padStart(2,'0')}:${String(rem%60).padStart(2,'0')}`;$('#timerLabel').textContent=rem?t.label:'COMPLETE';if(!rem&&!t.alerted){t.alerted=true;save();alertTimer()}}
setInterval(()=>{updateTimer();updateSessionClock32()},250);document.addEventListener('visibilitychange',()=>{updateTimer();updateSessionClock32();});
function historyView(){return `<p class="eyebrow">TRAINING HISTORY</p><h1>Activity log</h1>${btn('Log community / past activity','community','primary full')}${state.sessions.length||state.runs.length?'':'<p>No completed sessions yet.</p>'}${[...state.sessions.map(s=>({...s,kind:'session'})),...state.runs.map(r=>({...r,kind:'run',title:r.type+' run'}))].sort((a,b)=>b.date.localeCompare(a.date)||b.updatedAt.localeCompare(a.updatedAt)).map(s=>panel(`<div class="row"><b>${esc(s.title)}</b><small>${esc(s.date)}</small></div><p>${s.kind==='session'?`${s.planId==='community'?(s.stations?.length?s.stations.length+' stations':'Community activity'):s.logs.length+' sets'} · ${s.durationMinutes} min · RPE ${fmt(s.rpe)}`:`${fmt(s.km)} km · ${fmt(s.minutes)} min · ${pace(s.minutes,s.km)}/km`}</p>${s.kind==='session'&&s.logs.length?`<details><summary>View sets</summary>${s.logs.map(l=>`<div class="line">${esc(l.name)} · ${esc(logText(l))}${l.notes?`<br><small>${esc(l.notes)}</small>`:''}</div>`).join('')}</details>`:''}${s.stations?.length?`<details open><summary>Stations (${s.stations.length})</summary>${s.stations.map(x=>`<div class="line"><b>${esc(x.name)}</b><p>${esc(stationTextBeta(x))}</p></div>`).join('')}</details>`:''}${s.details?`<p class="prewrap">${esc(s.details)}</p>`:''}${s.back?`<small>Lower back: ${esc(s.back)}</small>`:''}${s.complaints?`<p>Complaints: ${esc(s.complaints)}</p>`:''}${s.notes?`<p>${esc(s.notes)}</p>`:''}${btn('Edit log','edit22','full',`data-id="${esc(s.id)}" data-kind="${s.kind}"`)}${btn('Delete log','delete','quiet danger',`data-id="${esc(s.id)}" data-kind="${s.kind}"`)}`)).join('')}`}
function pace(m,k){if(!m||!k)return '—';let n=Math.round(m/k*60);return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`}
function run(){return `<p class="eyebrow">NRC 5K / MANUAL LOG</p><h1>Log a run</h1><p>Follow your NRC plan; no automatic sync. Running is part of total workload.</p>${panel(form('run',`${field('Date','date','date',today(),'required')}<label>Run type<select name="type"><option>Easy</option><option>Intervals</option><option>Long</option><option>Recovery</option><option>Other</option></select></label><div class="grid">${field('Distance (km)','km','number','','min="0.01" step="0.01" required')}${field('Duration (minutes, decimal)','minutes','number','','min="0.1" step="0.1" required')}${field('RPE (optional)','rpe','number','','min="1" max="10"')}${field('Average HR (optional)','hr','number','','min="30" max="250"')}</div><label>Intervals / notes<textarea name="notes"></textarea></label><button class="primary full">SAVE RUN</button>`))}`}
function checkin(){return `<p class="eyebrow">RECOVERY</p><h1>Daily check-in</h1>${panel(form('checkin',`${field('Date','date','date',today(),'required')}<div class="grid">${field('Sleep (hours)','sleep','number','','min="0" max="24" step="0.1"')}${field('Energy (1–10)','energy','number','','min="1" max="10"')}${field('Recovery (1–10)','recovery','number','','min="1" max="10"')}${field('Body weight (kg, optional)','weight','number','','min="1" step="0.1"')}</div>${field('Muscle soreness (0–10)','soreness','number','','min="0" max="10"')}<details><summary>Lower-back tracking (optional)</summary>${field('Lower back tension (0–10, optional)','backTension','number','','min="0" max="10"')}</details><label>Fuel & hydration<select name="fuel"><option>Not recorded</option><option>Adequate</option><option>Insufficient</option></select></label><label>Pain / cycle changes / other notes<textarea name="notes"></textarea></label><p class="warning">New or increasing pain, persistent performance loss, weight loss or cycle changes warrant appropriate medical review. A good check-in is not medical clearance.</p><button class="primary full">SAVE CHECK-IN</button>`))}${recovery22()}${state.checkins.slice(-5).reverse().map(c=>panel(`<b>${esc(c.date)}</b><p>Sleep ${fmt(c.sleep)} h · Energy ${fmt(c.energy)} · Recovery ${fmt(c.recovery)} · Fuel ${esc(c.fuel)}</p><small>${esc(c.notes)}</small>`)).join('')}`}
function chart(points,label,goal=null){if(!points.length)return '<p>No recorded data yet.</p>';let vals=points.map(p=>p.value),min=Math.min(...vals),max=Math.max(...vals),range=Number.isFinite(goal)?vals.concat(goal):vals,low=Math.min(...range),high=Math.max(...range);let pad=Math.max((high-low)*.12,1),lo=low-pad,hi=high+pad;let x=i=>30+(points.length===1?145:i*290/(points.length-1)),y=v=>112-(v-lo)/(hi-lo)*92;return `<svg class="chart" role="img" aria-label="${esc(label)} trend" viewBox="0 0 350 145">${[20,66,112].map(a=>`<line x1="30" y1="${a}" x2="320" y2="${a}" stroke="var(--line)" stroke-dasharray="4 4"/>`).join('')}${Number.isFinite(goal)?`<line x1="30" y1="${y(goal)}" x2="320" y2="${y(goal)}" stroke="var(--metal-ink)" stroke-dasharray="6 4"/><text x="318" y="${Math.max(10,y(goal)-5)}" text-anchor="end" fill="var(--metal-ink)" font-size="10">Reference ${fmt(goal)} kg</text>`:''}<polyline fill="none" stroke="var(--lime)" stroke-width="2.5" points="${points.map((p,i)=>`${x(i)},${y(p.value)}`).join(' ')}"/>${points.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.value)}" r="3" fill="var(--lime)"><title>${esc(p.date)}: ${p.value}</title></circle>`).join('')}<text x="30" y="12" font-size="10" fill="var(--muted)">${fmt(max)} max</text><text x="30" y="137" font-size="10" fill="var(--muted)">${esc(points[0].date)}</text><text x="320" y="137" text-anchor="end" font-size="10" fill="var(--muted)">${esc(points.at(-1).date)}</text></svg>`}
function old_progress(){let all=records().filter(l=>!l.warmup),names=[...new Set(all.map(l=>l.name))].sort();if(!selectedExercise||!names.includes(selectedExercise))selectedExercise=names[0]||'';let rows=all.filter(l=>l.name===selectedExercise),last=rows.at(-1), metric=last?.weight!=null?'weight':last?.assistance!=null?'assistance':last?.seconds!=null?'seconds':last?.distance!=null?'distance':'reps', comparable=rows.filter(l=>l[metric]!=null&&l.convention===last?.convention&&l.mode===last?.mode&&l.equipmentId===last?.equipmentId), sessions=[...new Set(comparable.map(l=>l.sessionId))], points=sessions.map(id=>{let a=comparable.filter(l=>l.sessionId===id);return {date:a[0].date,value:(metric==='assistance'?Math.min:Math.max)(...a.map(l=>l[metric]))}}).slice(-20), best=comparable.length?(metric==='assistance'?Math.min:Math.max)(...comparable.map(p=>p[metric])):null;let {ss,counts}=weekly(), glute=ss.filter(s=>['foundation','sculpt'].includes(s.planId)).flatMap(s=>s.logs).filter(l=>!l.warmup&&/Hip Thrust|Back Squat|Bulgarian|Romanian Deadlift|Leg Press|Lateral Step-Up|Glute Kickback|Hip Abductor/.test(l.name)).length;return `<p class="eyebrow">PERFORMANCE ANALYTICS</p><h1>Progress</h1>${panel(`<h2>This week</h2><div class="grid"><div class="metric"><small>Main sessions</small><b>${counts.Strength+counts.Athletic+counts.Combat+counts.Running}</b></div><div class="metric"><small>Glute-involving sets</small><b>${glute}</b></div><div class="metric"><small>Mobility</small><b>${counts.Mobility}</b></div><div class="metric"><small>Logged minutes</small><b>${Math.round(ss.reduce((a,s)=>a+s.durationMinutes,0)+state.runs.filter(r=>r.date>=weekStart()&&r.date<=today()).reduce((a,r)=>a+r.minutes,0))}</b></div></div><small>Glute count covers core lower days only; not equivalent to isolated sets.</small>`)}${panel(`<h2>Exercise performance</h2>${names.length?`<label>Exercise<select id="exercise-select">${names.map(n=>`<option ${n===selectedExercise?'selected':''}>${esc(n)}</option>`).join('')}</select></label><div class="grid"><div class="metric"><small>${metric==='assistance'?'Lowest assistance':'Best recorded '+metric}</small><b>${fmt(best)}</b></div><div class="metric"><small>Last comparable</small><b>${fmt(points.at(-1)?.value)}</b></div></div>${chart(points,selectedExercise+' '+metric)}<p>${esc(last?logText(last):'')}</p><small>Peak values are not strength estimates; rep counts, technique and load convention matter.</small>`:'<p>Complete a workout to unlock your real training trends.</p>'}`)}${analytics22()}${panel(`<h2>Pull-up rebuild</h2><p>Strict reps: ${fmt(all.filter(l=>l.name==='Strict Pull-Ups').reduce((m,l)=>Math.max(m,l.reps||0),0)||null)} · starting reference: ${esc(state.baselines?.['Strict Pull-Ups']||'not set')}.</p><small>ASCENT: clean singles/doubles + assisted volume. ELEVATE: 3 × 6–8 assisted. Retest every 4–6 weeks; no automatic progression to failure.</small>`)}${panel(`<h2>Running</h2>${chart(state.runs.slice(-20).map(r=>({date:r.date,value:r.km})),'Distance km')}<p>${state.runs.length} runs logged</p>${btn('Log run','run','full')}`)}${panel(`<h2>Skills & history</h2>${btn('Calisthenics skill tree','skills','full')}${btn('Training history','history','full')}${btn('Export coach snapshot','snapshot','full')}`)}`}
function restoreOld3(){return recovery22()+btn('Daily check-in','checkin','primary full')+library(['Mobility','Core'])}
function skills(){return `<p class="eyebrow">CALISTHENICS</p><h1>Master roadmap</h1>${skill22()}<p>Set each skill to Later, Focus or Achieved. Progress by control, not by calendar.</p>${Object.entries(SKILLS).map(([cat,arr])=>panel(`<h2>${esc(cat)}</h2>${arr.map((n,i)=>{let key=cat+':'+n;return `<label class="row line"><span>${esc(n)}</span><select style="max-width:130px;margin:0" data-skill="${esc(key)}"><option value="later" ${state.skills[key]!=='focus'&&state.skills[key]!=='achieved'?'selected':''}>Later</option><option value="focus" ${state.skills[key]==='focus'?'selected':''}>Focus</option><option value="achieved" ${state.skills[key]==='achieved'?'selected':''}>Achieved</option></select></label>`}).join('')}`)).join('')}`}
function oldMore(){return `<p class="eyebrow">SYSTEM SETTINGS</p><h1>Your ASCEND</h1>${panel(`<h2>Season & targets</h2>${form('settings',`${field('Season start date','seasonStart','date',state.seasonStart,'required')}<label><input type="checkbox" name="calendarSeasonWeeks" ${state.settings.calendarSeasonWeeks?'checked':''}>Align season weeks to Monday–Sunday (week 1 contains start date)</label><div class="grid">${Object.entries(state.targets).map(([k,v])=>field(k+' / week',k,'number',v,'min="0" max="7" required')).join('')}</div><label><input type="checkbox" name="impact" ${state.settings.impact?'checked':''}>Default to including optional impact drills (only if cleared and tolerated)</label><button class="primary full">SAVE SETTINGS</button>`)}<p class="warning">Targets do not authorize a higher training load. Start from your established tolerated total; keep at least one full rest day.</p>`)}${panel(`<h2>Data & backup</h2><p>BETA ONLY: data is isolated from your live ASCEND app. No account or automatic sync. Import only a copy of a backup for testing. Do not restore a beta backup into the live app until migration is verified.</p>${btn('Export JSON backup','json','full')}${btn('Export CSV sets + activities','csv','full')}${btn('Export coach snapshot','snapshot','full')}<label>Restore JSON backup (replaces local data)<input id="import" type="file" accept="application/json,.json"></label>${btn('Request persistent storage','persist','full')}`)}${panel(`<h2>Quick links</h2>${btn('Log community / past activity','community','full')}${btn('Training history','history','full')}${btn('Skill tree','skills','full')}${btn('Log NRC run','run','full')}${btn('Recovery check-in','checkin','full')}`)}${panel(`<h2>Training principles</h2><p>Weeks 1–3: REBUILD · 3 RIR · land and control. Week 4 review. Weeks 5–7: DEVELOP · 2–3 RIR · produce force. Week 8 review. Weeks 9–11: ASCEND · 1–3 RIR · react and transfer if appropriate. Week 12 assess. No automatic volume escalation.</p><p>Double progression: reach the top of the rep range across all working sets with good form and intended RIR before the smallest sensible increase. Lower assistance gradually. Compare like with like.</p><p>Glutes: hip extension, lengthened work, unilateral strength and abduction. Full lower-day template includes 22 glute-involving sets, reduced entry target 12–16 when tolerated. Athletic flows add workload.</p><p>Core: anti-extension, anti-rotation, anti-lateral flexion, controlled rotation, compression and lumbopelvic stability. Home core replaces another finisher.</p><p>Fuel adequately, no calorie deficit, aim for sufficient sleep, review health concerns with a professional before significantly increasing training load. No weighted shadowboxing. Keep explosive drills high-quality.</p>`)}${panel(`<h2>Install / offline</h2><p>On Android Chrome open the HTTPS hosted app, use the menu → Install app / Add to Home screen. After the first online load, offline mode caches the app files. Timers may be delayed when Android suspends the app.</p><small>ASCEND 3.0 BETA 3 · Isolated local data · Schema v1</small>`)}`}
function download(name,data,type){let a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function exportJSON(){download(`ascend-beta-backup-${today()}.json`,JSON.stringify(state,null,2),'application/json')}
function csvCell(x){let s=String(x??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
function exportCSV(){let fields=['kind','date','session_id','workout','exercise','set','weight_kg','assistance_kg','reps','right','seconds','distance_m','rir','convention','warmup','notes','duration_min','rpe','run_km','run_hr','sleep_h','energy','recovery','fuel','body_weight_kg','resistance_bands','physical_complaints','performance_eligible','record_source'];let lines=[fields];state.sessions.concat(state.active?[state.active]:[]).forEach(s=>{s.logs.forEach(l=>lines.push(['set',s.date,s.id,s.title,l.name,l.set,l.weight,l.assistance,l.reps,l.right,l.seconds,l.distance,l.rir,l.convention,l.warmup,l.notes,s.durationMinutes,s.rpe,'','','','','','','',l.bandNames,s.complaints]));(s.stations||[]).forEach((x,i)=>lines.push(['community-station',s.date,s.id,s.title,x.name,i+1,x.weight,'',x.reps,'',x.seconds,x.distance,'',x.convention,'',x.notes,s.durationMinutes,s.rpe]));lines.push(['session',s.date,s.id,s.title,'','','','','','','','','','','',s.notes,s.durationMinutes,s.rpe,'','','','','','','','',s.complaints])});state.runs.forEach(r=>lines.push(['run',r.date,r.id,r.type,'','','','','','','','','','','',r.notes,r.minutes,r.rpe,r.km,r.hr]));state.checkins.forEach(c=>lines.push(['checkin',c.date,c.id,'','','','','','','','','','','','',c.notes,'','','','',c.sleep,c.energy,c.recovery,c.fuel,c.weight,'',c.complaints]));download(`ascend-beta-log-${today()}.csv`,'\uFEFF'+lines.map(a=>fields.map((_,i)=>{if(a===fields||i<fields.length-2)return csvCell(a[i]);const r=state.sessions.find(s=>s.id===a[2])||state.runs.find(s=>s.id===a[2])||state.checkins.find(s=>s.id===a[2]);return csvCell(i===fields.length-2?r?String(a[0]!=='community-station'&&actualRecord36(r)&&!isTestSession31(r)):'false':a[0]==='community-station'?'station totals (not a working set)':r?.planId==='community'&&a[0]==='set'?'community working set (review provenance)':r?'stored record':'active / incomplete');}).join(',')).join('\r\n'),'text/csv;charset=utf-8')}
function snapshot(){let {counts}=weekly(), all=records().filter(l=>!l.warmup), names=[...new Set(all.map(l=>l.name))];let text=`ASCEND ATHLETE STATE SNAPSHOT\nUpdated: ${iso()}\nSeason start: ${state.seasonStart}\nWeek ${weekNumber()} / ${phase(weekNumber())}\nSeason week mode: ${state.settings.calendarSeasonWeeks?'Monday–Sunday':'Start-date intervals'}\nCalendar week: ${JSON.stringify(counts)}\n\nLATEST PERFORMANCE\n${names.map(n=>n+': '+compareSets(n).map(logText).join(' | ')).join('\n')}\n\nRECENT SESSIONS\n${state.sessions.slice(-12).map(s=>`${s.date} ${s.title} ${s.durationMinutes} min, RPE ${fmt(s.rpe)} — ${s.notes||''}`).join('\n')}\n\nRUNS\n${state.runs.slice(-10).map(r=>`${r.date} ${r.type} ${r.km} km / ${r.minutes} min`).join('\n')}\n\nCHECKINS\n${JSON.stringify(state.checkins.slice(-7),null,2)}\n\nSKILLS\n${JSON.stringify(state.skills,null,2)}`;download(`ascend-beta-coach-${today()}.txt`,text,'text/plain')}
function validBackup(o){return o&&validAchievementState36(o.achievements36)&&seasonReflectionValid36(o.seasonReflections36)&&validCustomWorkouts41(o.settings?.customWorkouts41,o.settings?.customExercises33)&&validCoachHistory35(o.coachHistory35,o.settings?.customWorkouts41||[])&&validEquipmentData31(o.settings?.equipment31)&&validCustomExercises33(o.settings?.customExercises33)&&validStoredPlan35(o)&&o.schemaVersion===1&&typeof o.deviceId==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(o.seasonStart)&&['sessions','runs','checkins','deleted'].every(k=>Array.isArray(o[k]))&&o.sessions.every(s=>s&&validFeedback34(s.exerciseFeedback34)&&typeof s.id==='string'&&typeof s.date==='string'&&typeof s.title==='string'&&typeof s.updatedAt==='string'&&Array.isArray(s.logs)&&s.logs.every(l=>l&&typeof l.name==='string'))&&o.runs.every(r=>r&&typeof r.date==='string'&&typeof r.updatedAt==='string')&&o.skills&&o.targets&&Object.keys(defaults().targets).every(k=>Number.isFinite(o.targets[k]))&&(!o.active||(validFeedback34(o.active.exerciseFeedback34)&&basePlanForBackup41(o,o.active.planId)&&Array.isArray(o.active.queue)&&Array.isArray(o.active.logs)&&Number.isInteger(o.active.index)&&o.active.index>=0&&o.active.index<=o.active.queue.length))}
document.addEventListener('submit',ev=>{let f=ev.target;if(!f.dataset.form)return;ev.preventDefault();let fd=new FormData(f),action=f.dataset.form;if(action==='community22')saveCommunity22(fd);if(action==='planner22'){for(let d of dates22()){let v=String(fd.get(d));if(plannerChoices41().some(x=>x[0]===v))state.planner[d]=v}save();render();toast('Week saved')}if(action==='baseline22'){let n=String(fd.get('name')).trim(),v=String(fd.get('value')).trim();if(n&&v&&!['__proto__','constructor','prototype'].includes(n)){state.baselines[canonical221(n)]=v;save();render()}}if(action==='skill22'){if(saveManualSkill34(fd))render()}if(action==='edit22'){let kind=fd.get('kind'),s=(kind==='run'?state.runs:state.sessions).find(x=>x.id===fd.get('id'));if(s){s.date=String(fd.get('date'));s.rpe=number(fd.get('rpe'));s.notes=String(fd.get('notes'));if(fd.has('complaints'))s.complaints=String(fd.get('complaints')||'');if(kind==='run'){s.minutes=number(fd.get('duration'));s.km=number(fd.get('km'))}else{s.durationMinutes=number(fd.get('duration'));s.logs.forEach((l,i)=>{['weight','assistance','reps','right','seconds','distance','rir'].forEach(k=>{if(fd.has(`log-${i}-${k}`))l[k]=number(fd.get(`log-${i}-${k}`))});if(fd.has(`log-${i}-bands`))l.bandNames=String(fd.get(`log-${i}-bands`)||'').trim()})}s.updatedAt=iso();save();navigate('history')}}if(action==='start')startSession(fd);if(action==='set')logSet(fd);if(action==='finish')finish(fd);if(action==='settings'){state.seasonStart=String(fd.get('seasonStart'));state.settings.calendarSeasonWeeks=fd.has('calendarSeasonWeeks');Object.keys(state.targets).forEach(k=>state.targets[k]=Number(fd.get(k)));state.settings.impact=fd.has('impact');save();render();toast('Settings saved')}if(action==='run'){state.runs.push({id:uid(),date:String(fd.get('date')),type:String(fd.get('type')),km:number(fd.get('km')),minutes:number(fd.get('minutes')),rpe:number(fd.get('rpe')),hr:number(fd.get('hr')),notes:String(fd.get('notes')),updatedAt:iso()});save();navigate('history');toast('Run saved')}if(action==='checkin'){let c={id:uid(),date:String(fd.get('date')),complaints:String(fd.get('complaints')||''),bodySymptoms:readBodyRC2(fd),fuel:String(fd.get('fuel')),notes:String(fd.get('notes')),updatedAt:iso()};['sleep','energy','recovery','weight','soreness','backTension'].forEach(k=>c[k]=number(fd.get(k)));let prior=state.checkins.find(x=>x.date===c.date);if(prior){if(!confirm('Replace check-in for this date?'))return;c.id=prior.id;if(c.weight==null)c.weight=prior.weight??null;state.checkins=state.checkins.filter(x=>x.date!==c.date)}state.checkins.push(c);save();navigate('today');toast('Check-in saved')}});
document.addEventListener('click',ev=>{let b=ev.target.closest('button');if(!b)return;if(b.dataset.tab){navigate(b.dataset.tab);return}let a=b.dataset.action;if(!a)return;let id=b.dataset.id,s=state.active,e=current();if(['library','restore','more','history','skills','run','checkin','community'].includes(a))navigate(a);else if(a==='week-prev'||a==='week-next'||a==='week-current'){weekOffset=a==='week-current'?0:weekOffset+(a==='week-prev'?-1:1);render()}else if(a==='progress-section'){progressSection=id;render()}else if(a==='baseline-delete'){if(confirm('Delete this starting reference?')){delete state.baselines[id];save();render()}}else if(a==='baseline-edit'){let v=prompt('Starting reference',state.baselines[id]);if(v?.trim()){state.baselines[id]=v.trim();save();render()}}else if(a==='edit22'){let kind=b.dataset.kind,x=(kind==='run'?state.runs:state.sessions).find(s=>s.id===id);if(x)subRouteBeta({type:'edit',tab,kind,id})}else if(a==='preview')preview(id);else if(a==='resume')navigate('train');else if(a==='finish-view'&&s)subRouteBeta({type:'finish',tab:'train'});else if(a==='extend'&&state.timer){adjustTimer2(15)}else if(a==='stop-timer'){state.timer=null;save();updateTimer()}else if(a==='work-timer'||a==='manual-rest')startTimer(a==='work-timer'?Number($('form[data-form="set"] input[name="seconds"]')?.value||b.dataset.sec):Number(b.dataset.sec),a==='work-timer'?'WORK TIMER':'REST TIMER');else if((a==='skip'||a==='skip-exercise')&&e){skip4(a==='skip-exercise')}else if(a==='swap'&&e){openSwap33();}else if(a==='undo-log'&&s){let l=s.logs.find(x=>x.id===id);if(!l)return;if(l!==s.logs.at(-1)){toast('Only the latest logged set can be undone.');return}if(!l.warmup)s.index=l.queueIndex;s.logs.pop();state.timer=null;save();render()}else if(a==='delete'){if(confirm('Delete this activity from local history?')){let key=b.dataset.kind==='run'?'runs':'sessions';state[key]=state[key].filter(x=>x.id!==id);state.deleted.push({id,collection:key,deletedAt:iso()});save();render()}}else if(a==='json')exportJSON();else if(a==='csv')exportCSV();else if(a==='snapshot')download(`ascend-beta-coach-${today()}.txt`,snapshot22(),'text/plain');else if(a==='persist'){if(navigator.storage?.persist)navigator.storage.persist().then(ok=>toast(ok?'Persistent storage granted':'Persistence not granted; keep backups')).catch(()=>toast('Storage request unavailable'));else toast('Storage persistence unavailable')}});
document.addEventListener('change',async ev=>{let e=ev.target;if(e.closest?.('form[data-form="start"]')&&['mode32','minutes','impact'].includes(e.name)){refreshPreview221();return}if(e.id==='exercise-select'){selectedExercise=e.value;render()}if(e.dataset.skill){state.skills[e.dataset.skill]=e.value;save();toast('Skill updated')}if(e.id==='import'&&e.files[0]){try{let o=JSON.parse(await e.files[0].text());if(restoreBackup41(o)){navigate(state.active?'train':'today');toast('Backup restored')}}catch(err){alert('Import failed: '+err.message)}e.value=''}});
'use strict';
// Additive extensions: keep schema v1 and the original storage key.
function ensure22(){state.planner??={};state.skillLogs??=[];state.settings??={};state.baselines??={};state.sessions.sort((a,b)=>a.date.localeCompare(b.date)||a.updatedAt.localeCompare(b.updatedAt));state.runs.sort((a,b)=>a.date.localeCompare(b.date));state.checkins.sort((a,b)=>a.date.localeCompare(b.date));}
const select22=(label,name,options,value)=>`<label>${label}<select name="${name}">${options.map(([k,v])=>`<option value="${esc(k)}" ${k===value?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
const categories22=['Athletic','Strength','Combat','Mobility'];
const dates22=(offset=weekOffset)=>Array.from({length:7},(_,i)=>{let d=parseDate(weekStart());d.setDate(d.getDate()+i+7*offset);return localDate(d)});
const choices22=[['unplanned','Not planned'],['rest','Rest'],['run','NRC run'],['community','Community workout'],...PLAN.map(w=>[w.id,w.title]),...RECOVERY_PLANS45.map(w=>[w.id,w.title+' · Recovery'])];
const default22=['foundation','ascent','rest','run','sculpt','elevate','strike'];
function planned22(d){return state.planner[d]??(d<today()?'unplanned':default22[(parseDate(d).getDay()+6)%7])}
function old_planner22(){return panel(`<h2>Weekly planner</h2><p>Change or replace sessions, not add missed workouts. Plans are not completed activities.</p>${form('planner22',dates22().map(d=>select22(new Date(d+'T12:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),d,plannerChoices41(),planned22(d))+`<small>${esc(state.sessions.filter(s=>s.date===d).map(s=>s.title).concat(state.runs.filter(r=>r.date===d).map(r=>r.type+' run')).join(' · ')||'No activity logged')}</small>`).join('')+'<button class="primary full">SAVE WEEK</button>')}<small>Default preserves the previous app schedule ideas, not a coach-prescribed schedule. Keep a full rest day.</small>`)}
function old_baseline22(){return panel(`<h2>Athlete baseline</h2><p>Starting references, not verified workout PRs.</p>${form('baseline22',Object.entries(state.baselines).map(([k,v])=>`<div class="row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')+field('Exercise / skill name','name','text','','required')+field('Reference (load, reps, hold)','value','text','','required')+'<button class="full">ADD / UPDATE REFERENCE</button>')}`)}
function replacementFields32(s){
 return select22('Counts as','replacesPlan32',[['','Additional activity'],...allWorkouts41().map(w=>[w.id,'Replace '+w.title]),['run','Replace planned run']],s?.replacement32?.planId||'')+
 field('Date of replaced session (optional)','replacesDate32','date',s?.replacement32?.date||'','')+
 '<small>Leave the date empty to use the activity date. This links the replacement; it does not delete or rewrite the masterplan.</small>';
}
function replacementFor32(date){
 const base=planned22(date);
 return state.sessions.find(s=>s.planId==='community'&&!isTestSession31(s)&&s.replacement32?.date===date&&(s.replacement32.planId===base||base==='unplanned'));
}
function replacementLabel32(r){return (getPlan(r?.planId)?.title||(r?.planId==='run'?'ENDURANCE':r?.planId)||'planned session');}
function oldCommunity22(s=null){return `<h1>${s?'Edit activity':'Community workout'}</h1><p>Save before going back. Unsaved form changes are not retained.</p>${panel(form('community22',`<input type="hidden" name="id" value="${esc(s?.id||'')}">${field('Session name','title','text',s?.title||'','required maxlength="100"')}${field('Date','date','date',s?.date||today(),`required max="${today()}"`)}${replacementFields32(s)}${select22('Primary category','category',categories22.map(x=>[x,x]),s?.category||'Athletic')}${field('Duration (min)','duration','number',s?.durationMinutes??'','required min="1" max="1440"')}${field('Session RPE (1–10)','rpe','number',s?.rpe??'','min="1" max="10"')}${select22('Lower back (legacy, optional)','back',[['','Not recorded'],['symptom-free','Symptom-free'],['tension','Tension'],['pain','Pain']],s?.back||'')}<label>Physical complaints (optional)<textarea name="complaints">${esc(s?.complaints||'')}</textarea></label><h2>Stations (optional)</h2><p>Keep circuits separate from comparable strength sets. Leave unknown fields blank.</p><div id="station-list">${(Array.isArray(s?.stations)?s.stations:[]).map(stationBeta).join('')}</div>${btn('+ Add station','station-add','full')}<label>Workout details / legacy notes<textarea name="details" rows="6">${esc(s?.details||'')}</textarea></label><label>Notes<textarea name="notes">${esc(s?.notes||'')}</textarea></label><button class="primary full">SAVE ACTIVITY</button>`))}<p>Station entries and free text are included in backup and coach export, not counted as comparable strength sets.</p>`}
function oldStationBeta(x={}){return `<section class="station-beta"><div class="row"><b>Station</b>${btn('Remove','station-remove','quiet danger')}</div>${field('Exercise / station','station-name','text',x.name||'','maxlength="120"')}<div class="grid">${field('Load (kg)','station-weight','number',x.weight??'','min="0" step="any"')}${field('Reps (total)','station-reps','number',x.reps??'','min="0" step="1"')}${field('Distance (m)','station-distance','number',x.distance??'','min="0" step="any"')}${field('Time (seconds)','station-seconds','number',x.seconds??'','min="0" step="any"')}</div>${select22('Load convention','station-convention',[['','Not specified'],['total','Total'],['per dumbbell','Per dumbbell'],['added load','Added load'] ],x.convention||'')}${field('Notes / rounds / lanes','station-notes','text',x.notes||'','maxlength="250"')}</section>`}
function readStationsBeta(fd){if(typeof fd.getAll!=='function')return null;let names=fd.getAll('station-name');return names.map((n,i)=>({name:String(n).trim(),weight:number(fd.getAll('station-weight')[i]),reps:number(fd.getAll('station-reps')[i]),distance:number(fd.getAll('station-distance')[i]),seconds:number(fd.getAll('station-seconds')[i]),convention:String(fd.getAll('station-convention')[i]||''),notes:String(fd.getAll('station-notes')[i]||'')}))}
function stationTextBeta(s){return [s.weight!=null?fmt(s.weight)+' kg'+(s.convention?' ('+s.convention+')':''):'',s.reps!=null?fmt(s.reps)+' reps':'',s.distance!=null?fmt(s.distance)+' m':'',s.seconds!=null?fmt(s.seconds)+' s':'',s.notes||''].filter(Boolean).join(' · ')}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.action==='station-add'){let list=$('#station-list');list.querySelectorAll('details').forEach(x=>x.open=false);list.insertAdjacentHTML('beforeend',stationBeta());let row=list.lastElementChild;row.open=true;draft2();row.scrollIntoView({block:'start',behavior:'smooth'})}if(b.dataset.action==='station-remove'){let row=b.closest('.station-beta');if(row&&confirm('Remove this station from the form?')){row.remove();draft2()}}});
function edit22(s,kind){return `<h1>Edit ${esc(s.title||s.type)}</h1>${panel(form('edit22',`<input type="hidden" name="id" value="${esc(s.id)}"><input type="hidden" name="kind" value="${kind}">${field('Date','date','date',s.date,`required max="${today()}"`)}${field('Duration (min)','duration','number',kind==='run'?s.minutes:s.durationMinutes,'required min="1" max="1440"')}${kind==='run'?field('Distance (km)','km','number',s.km,'required min="0.01" step="0.01"'):''}${field('RPE','rpe','number',s.rpe??'','min="1" max="10"')}<label>Notes<textarea name="notes">${esc(s.notes||'')}</textarea></label><label>Physical complaints (optional)<textarea name="complaints">${esc(s.complaints||'')}</textarea></label>${kind==='session'?s.logs.map((l,i)=>`<details><summary>${esc(l.name)} · Set ${esc(l.set)}</summary>${['weight','assistance','reps','right','seconds','distance','rir'].filter(k=>l[k]!=null).map(k=>field(k,`log-${i}-${k}`,'number',l[k],`min="0" step="any" ${k==='rir'?'max="10"':''}`)).join('')}${l.bandNames?field('Resistance bands',`log-${i}-bands`,'text',l.bandNames,'required'):''}</details>`).join(''):''}<button class="primary full">SAVE CHANGES</button>`))}`}
function weekLoadBeta(offset=0){let a=parseDate(weekStart());a.setDate(a.getDate()+offset*7);let b=new Date(a);b.setDate(b.getDate()+6);let start=localDate(a),end=localDate(b),limit=end>today()?today():end;let all=state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)&&s.date>=start&&s.date<=limit).map(s=>({m:s.durationMinutes,r:s.rpe,category:s.category,community:s.planId==='community'})).concat(state.runs.filter(r=>actualRecord36(r)&&r.date>=start&&r.date<=limit).map(r=>({m:r.minutes,r:r.rpe,category:'Running',community:false})));let rated=all.filter(x=>Number.isFinite(x.m)&&x.m>0&&Number.isFinite(x.r)&&x.r>=1&&x.r<=10),categories={Strength:0,Athletic:0,Running:0,Combat:0,Mobility:0,Core:0};all.forEach(x=>{if(Object.hasOwn(categories,x.category))categories[x.category]++});return {start,end,minutes:all.reduce((a,x)=>a+(Number(x.m)||0),0),load:rated.reduce((a,x)=>a+x.m*x.r,0),rated:rated.length,total:all.length,categories,community:all.filter(x=>x.community).length}}
function oldWorkloadBeta(){let weeks=[-3,-2,-1,0].map(weekLoadBeta),now=weeks[3];return panel(`<h2>Weekly workload</h2><div class="grid"><div class="metric"><small>Minutes this week</small><b>${fmt(now.minutes)}</b></div><div class="metric"><small>Session RPE load</small><b>${now.rated?fmt(now.load)+' AU':'—'}</b></div></div><p><small>${now.rated}/${now.total} activities rated · ${now.community} community · duration × RPE, arbitrary units. Missing RPE is not zero.</small></p><h3>Last four calendar weeks</h3><div class="scroll"><table><thead><tr><th>Week from</th><th>Activities</th><th>Minutes</th><th>Load (AU)</th><th>Rated</th></tr></thead><tbody>${weeks.map((w,i)=>`<tr><td>${esc(w.start)}${i===3?' *':''}</td><td>${w.total}</td><td>${fmt(w.minutes)}</td><td>${w.rated?fmt(w.load):'—'}</td><td>${w.rated}/${w.total}</td></tr>`).join('')}</tbody></table></div><p><small>* Current week is incomplete; totals represent logged activity only. Community sessions are included once by category. Not a readiness score or instruction to add volume.</small></p><div class="grid">${Object.entries(now.categories).map(([k,v])=>`<div class="metric"><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`)}
function load22(){const {ss}=weekly(), runs=state.runs.filter(r=>actualRecord36(r)&&r.date>=weekStart()&&r.date<=today()), activities=ss.map(s=>({m:s.durationMinutes,r:s.rpe})).concat(runs.map(r=>({m:r.minutes,r:r.rpe})));return {minutes:activities.reduce((a,x)=>a+(Number(x.m)||0),0),load:activities.filter(x=>Number.isFinite(x.r)&&Number.isFinite(x.m)).reduce((a,x)=>a+x.m*x.r,0),rated:activities.filter(x=>Number.isFinite(x.r)&&Number.isFinite(x.m)).length,total:activities.length}}
function analytics22(){let rows=records().filter(l=>!l.warmup&&l.name===selectedExercise),last=rows.at(-1),comp=rows.filter(l=>l.convention===last?.convention&&l.mode===last?.mode&&l.equipmentId===last?.equipmentId),groups=[...new Set(comp.map(l=>l.sessionId))].map(id=>comp.filter(l=>l.sessionId===id)),sum=a=>a.reduce((n,l)=>n+(l.weight||0)*((l.reps||0)+(l.right||0)),0),weighted=groups.filter(a=>a.some(l=>l.weight!=null&&l.reps!=null)),rir=groups.map(a=>{let v=a.filter(l=>l.rir!=null);return {date:a[0].date,value:v.length?v.reduce((n,l)=>n+l.rir,0)/v.length:null}}).filter(x=>x.value!=null),e=PLAN.flatMap(w=>w.exercises).find(e=>e.name===selectedExercise),load=load22();return workloadBeta()+panel(`<h2>Comparable exercise trends</h2>${last?`<p>${esc(selectedExercise)} · ${esc(last.convention||'unspecified convention')}</p>${pr22(groups)}<h3>Recorded load × reps</h3>${chart(weighted.map(a=>({date:a[0].date,value:sum(a)})).slice(-20),'Logged volume')}<small>Uses entered load, not inferred total dumbbell load; side reps summed. Compare identical conventions.</small><h3>Mean set RIR</h3>${chart(rir.slice(-20),'RIR')}<p>${e?esc(suggestion(e).message):'No programmed progression for this exercise.'}</p>`:'<p>No comparable working sets yet.</p>'}`)}
function pr22(groups){if(groups.length<2)return '<p>Record at least two comparable sessions to detect a new best.</p>';let a=groups.at(-1),prev=groups.slice(0,-1).flat(),metric=a[0].weight!=null?'weight':a[0].assistance!=null?'assistance':a[0].seconds!=null?'seconds':a[0].distance!=null?'distance':'reps',v=x=>x.filter(l=>l[metric]!=null).map(l=>l[metric]),p=v(prev),n=v(a);if(!p.length||!n.length)return '';if(['weight','assistance'].includes(metric)&&!a[0].equipmentId)return '<p>Legacy or unassigned load history — device not confirmed; no verified personal best.</p>';let f=metric==='assistance'?Math.min:Math.max,b=f(...p),c=f(...n),is=metric==='assistance'?c<b:c>b;return `<p>${is?'<span class="chip">NEW RECORDED BEST</span> ':''}${esc(metric)}: ${fmt(c)} · previous best ${fmt(b)}. Not a like-for-like strength PR unless reps and technique match.</p>`}
function old_recovery22(){let c=state.checkins.slice(-14),last=c.at(-1);return panel(`<h2>Recovery trends</h2>${['energy','recovery','sleep','soreness','backTension'].map(k=>`<h3>${esc(k==='backTension'?'Lower back tension':k)}</h3>${chart(c.filter(x=>x[k]!=null).map(x=>({date:x.date,value:x[k]})),k)}`).join('')}<p>${last?`Latest: ${esc(last.date)} · soreness ${fmt(last.soreness)} · back tension ${fmt(last.backTension)}`:'No check-ins yet.'}</p><small>Subjective scores, not medical clearance. Reduce or replace training if recovery is poor; do not make up missed volume.</small>`)}
function skill22(){let keys=Object.entries(SKILLS).flatMap(([cat,a])=>a.map(n=>[cat+':'+n,cat+' / '+n])),ach=keys.filter(([k])=>state.skills[k]==='achieved').length,focus=keys.filter(([k])=>state.skills[k]==='focus').length;return panel(`<h2>Skill performance</h2><div class="grid"><div class="metric"><small>Achieved</small><b>${ach}/${keys.length}</b></div><div class="metric"><small>Focus</small><b>${focus}</b></div></div><div class="bar"><span style="width:${100*ach/keys.length}%"></span></div>${form('skill22',select22('Skill','key',keys,keys[0][0])+field('Date','date','date',today(),`required max="${today()}"`)+select22('Metric','metric',[['seconds','Hold (seconds)'],['reps','Clean reps']],'seconds')+field('Value','value','number','','required min="0" step="0.1"')+'<label>Next goal / technique notes<textarea name="notes"></textarea></label><button class="primary full">LOG SKILL ATTEMPT</button>')}${keys.filter(([k])=>state.skillLogs.some(l=>l.key===k)).map(([k,v])=>`<div class="line"><b>${esc(v)}</b>${['seconds','reps'].map(m=>{let a=state.skillLogs.filter(l=>l.key===k&&l.metric===m);return a.length?`<p>Best ${fmt(Math.max(...a.map(l=>l.value)))} ${m} · latest ${fmt(a.at(-1).value)} · ${esc(a.at(-1).notes)}</p>`:''}).join('')}</div>`).join('')}<small>Category lists are learning roadmaps, not mandatory prerequisites or automatic unlocks.</small>`)}
function saveCommunity22(fd){let id=String(fd.get('id')||''),old=state.sessions.find(s=>s.id===id),title=String(fd.get('title')).trim(),date=String(fd.get('date')),duration=number(fd.get('duration')),category=String(fd.get('category'));if(!title||!categories22.includes(category)||!duration||date>today())return;if(state.sessions.some(s=>s.id!==id&&s.date===date&&s.title.trim().toLowerCase()===title.toLowerCase()&&s.durationMinutes===duration)){toast('Possible duplicate: edit the existing activity instead.');return}let replacement32=null,replaceId=String(fd.get('replacesPlan32')||''),replaceDate=String(fd.get('replacesDate32')||date);if(replaceId){if(!getPlan(replaceId)&&replaceId!=='run'||!/^\d{4}-\d{2}-\d{2}$/.test(replaceDate)||!Number.isFinite(Date.parse(replaceDate))){toast('Choose a valid planned session and date.');return;}if(state.sessions.some(x=>x.id!==id&&x.replacement32?.planId===replaceId&&x.replacement32?.date===replaceDate)){toast('This planned session already has a linked replacement. Edit it instead.');return;}replacement32={planId:replaceId,date:replaceDate};}let stations=readStationsBeta(fd);if(stations?.some(x=>!x.name)){toast('Name every station or remove the empty row.');return}if(stations&&old?.logs.some(l=>l.communitySet39?.confirmed&&(!stations[l.communitySet39.stationIndex]||communityFingerprint41(stations[l.communitySet39.stationIndex])!==l.communitySet39.fingerprint))){toast('Remove the confirmed performance link before changing its station.');return}let s={...old,stations:stations??old?.stations??[],id:old?.id||uid(),planId:'community',replacement32,title,date,category,durationMinutes:duration,rpe:number(fd.get('rpe')),back:String(fd.get('back')||''),complaints:String(fd.get('complaints')||''),details:String(fd.get('details')||''),notes:String(fd.get('notes')||''),logs:old?.logs||[],updatedAt:iso()};if(old)state.sessions[state.sessions.indexOf(old)]=s;else state.sessions.push(s);ensure22();delete state.communityDraft2;save();navigate('history')}
function snapshot22(){ensure22();let {counts}=weekly(),all=records().filter(l=>!l.warmup);return `ASCEND ATHLETE STATE SNAPSHOT\nApp: 3.1-beta.5-preview (Field System 006)\nUpdated: ${iso()}\nSeason start: ${state.seasonStart}\nWeek ${weekNumber()} / ${phase(weekNumber())}\nSeason week mode: ${state.settings.calendarSeasonWeeks?'Monday–Sunday':'Start-date intervals'}\nCalendar week: ${JSON.stringify(counts)}\nWeekly workload: ${JSON.stringify(load22())}\nWorkload by calendar week: ${JSON.stringify([-3,-2,-1,0].map(weekLoadBeta))}\nData context: LOCAL BETA — actual and explicitly marked test records may coexist; test records are not training evidence.\nOptional bodyweight reference: ${bodyGoalRC2()??'not set'}\n\nBASELINES (not PRs)\n${JSON.stringify(state.baselines,null,2)}\n\nLATEST PERFORMANCE\n${[...new Set(all.map(l=>l.name))].map(n=>n+': '+compareSets(n).map(logText).join(' | ')).join('\n')}\n\nRECENT SESSIONS (stable IDs)\n${JSON.stringify(state.sessions.slice(-30).map(s=>({...s,performanceEligible:actualRecord36(s)&&!isTestSession31(s)})),null,2)}\n\nRUNS\n${JSON.stringify(state.runs.slice(-20).map(r=>({...r,performanceEligible:actualRecord36(r)})),null,2)}\n\nCHECKINS\n${JSON.stringify(state.checkins.slice(-14),null,2)}\n\nSKILLS\n${JSON.stringify(state.skills,null,2)}\n\nSKILL ATTEMPTS\n${JSON.stringify(skillAttempts34().slice(-50),null,2)}\n\nWEEKLY PLAN\n${JSON.stringify(Object.fromEntries([...new Set([...dates22(0),...Object.keys(state.planner)])].sort().map(d=>[d,planned22(d)])),null,2)}\n\nDELETED RECORDS\n${JSON.stringify(state.deleted.slice(-100),null,2)}`+coachSnapshot35()+'\n\nACHIEVEMENTS\n'+JSON.stringify(achievementRecords36(),null,2)+'\n\nSEASON REFLECTIONS\n'+JSON.stringify(state.seasonReflections36||[],null,2)}


function seasonWeek221(d){let start=state.settings.calendarSeasonWeeks?weekStart(parseDate(state.seasonStart)):state.seasonStart;return Math.max(1,Math.floor((Date.UTC(...dateParts(d))-Date.UTC(...dateParts(start)))/604800000)+1)}
function canonical221(n){return /^l[- ]sit(?: hold)?$/i.test(n)?'L-Sit':/^v[- ]sit(?: hold)?$/i.test(n)?'V-Sit':n}
function migrate221(){if(state.settings.baseline221)return;let b=state.baselines;state.settings.calendarSeasonWeeks??=true;if(Object.hasOwn(b,'L-Sit Hold')){if(!Object.hasOwn(b,'L-Sit'))b['L-Sit']=b['L-Sit Hold'];if(b['L-Sit']!==b['L-Sit Hold']){b['L-Sit (older reference)']=b['L-Sit Hold']}delete b['L-Sit Hold']}let push=String(b['Uneven Push-Up']||'').match(/^regular push-ups (.+); uneven baseline unknown$/i);if(push){b['Push-Ups']??=push[1]+' reps';b['Uneven Push-Up']='Not tested'}state.settings.baseline221=true;save()}
function baseline22(){let b=state.baselines,skill=n=>/pull.?up|push.?up|[lv]-sit|handstand|planche|pistol|hold|chin.?up/i.test(n);return panel(`<h2>Athlete baseline</h2><p>Starting references, not verified workout PRs.</p>${['Strength','Calisthenics'].map((cat,i)=>`<h3 class="section-label">${cat}</h3>${Object.entries(b).filter(([n])=>skill(n)===Boolean(i)).map(([n,v])=>`<div class="baseline-item"><div><small>${esc(n)}</small><b>${esc(v)}</b></div><div class="baseline-actions">${btn('Edit','baseline-edit','quiet',`data-id="${esc(n)}"`)}${btn('Delete','baseline-delete','quiet danger',`data-id="${esc(n)}"`)}</div></div>`).join('')||'<p>No references yet.</p>'}`).join('')}${state.skills['CORE:V-Sit']&&!Object.hasOwn(b,'V-Sit')?'<p class="muted">V-Sit: no starting reference recorded. Add your own hold time below.</p>':''}<details><summary>Add / update reference</summary>${form('baseline22',field('Exercise / skill name','name','text','','required')+field('Reference (load, reps, hold)','value','text','','required')+'<button class="full">ADD / UPDATE REFERENCE</button>')}</details>`)}
function planner22(){let ds=dates22(),range=ds.map(d=>parseDate(d).toLocaleDateString('en-GB',{day:'numeric',month:'short'}));return panel(`<h2>Weekly planner</h2><div class="row">${btn('‹','week-prev','quiet','aria-label="Previous week"')}<div class="center"><b>${esc(range[0])} – ${esc(range[6])}</b><small class="block">${weekOffset===0?'Current calendar week':weekOffset>0?'Upcoming week':'Past week'}</small></div>${btn('›','week-next','quiet','aria-label="Next week"')}</div>${weekOffset?btn('Back to current week','week-current','quiet full'):''}${form('planner22',ds.map(d=>{let done=state.sessions.filter(s=>!isTestSession31(s)&&s.date===d).map(s=>s.title).concat(state.runs.filter(r=>actualRecord36(r)&&r.date===d).map(r=>r.type+' run'));let replacement=state.sessions.find(s=>s.replacement32?.date===d&&!isTestSession31(s));return `<div class="planner-day ${done.length?'completed':''}"><div><b>${parseDate(d).toLocaleDateString('en-GB',{weekday:'short'})}</b><small>${parseDate(d).getDate()}</small></div><div>${select22('Plan',d,plannerChoices41(),planned22(d))}${done.length?`<small class="completed-text">✓ ${esc(done.join(' · '))}</small>`:''}${replacement?`<small class="completed-text">↔ ${esc(replacementLabel32(replacement.replacement32)+' replaced by '+replacement.title)}</small>`:''}</div></div>`}).join('')+'<button class="primary full">SAVE WEEK</button>')}<small>Plans are suggestions, not completed sessions. Replace rather than add missed sessions; keep a full rest day.</small>`)}
function dashboardOld3(){let html='<section class="panel beta-warning"><b>TEST BUILD · isolated data</b><p>Use synthetic data or a copy of your backup. Production ASCEND is not changed.</p></section>'+old_dashboard();let last=state.checkins.filter(c=>c.date<=today()).at(-1);let quick=panel(`<h2>Quick actions</h2><div class="grid">${btn('Start workout','library')}${btn('Community log','community')}${btn('Log NRC run','run')}${btn('Daily check-in','checkin')}</div>${last?`<div class="grid readiness-mini"><div class="metric"><small>Energy</small><b>${last.energy==null?'—':fmt(last.energy)+'/10'}</b></div><div class="metric"><small>Recovery</small><b>${last.recovery==null?'—':fmt(last.recovery)+'/10'}</b></div></div><small>Latest check-in: ${esc(last.date)}</small>`:''}`);return html.replace('<section class="panel hero">',quick+'<section class="panel hero">').replace("TODAY'S SCHEDULE IDEA",Object.hasOwn(state.planner,today())?'YOUR SAVED PLAN':"TODAY'S SCHEDULE IDEA")}
function progressOld3(){let html=old_progress(), idx=html.indexOf('<section class="panel">'), head=html.slice(0,idx), body=html.slice(idx), sections=body.split(/(?=<section class="panel">)/).filter(Boolean);let map={strength:['Exercise performance','Comparable exercise trends','Pull-up rebuild'],skills:[],running:['Running'],workload:['This week','Weekly workload']};let chosen=sections.filter(x=>map[progressSection]?.some(n=>x.startsWith('<section class="panel"><h2>'+n+'</h2>'))).join('');return head+`<div class="grid progress-menu">${[['strength','Strength'],['skills','Calisthenics'],['running','Running'],['workload','Workload']].map(([id,n])=>btn(n,'progress-section',progressSection===id?'primary':'',`data-id="${id}"`)).join('')}</div>`+(progressSection==='strength'?baseline22()+chosen:progressSection==='skills'?panel('<h2>Calisthenics</h2>'+btn('Open skill tree','skills','primary full'))+skill22():progressSection==='workload'?chosen.replace(/<div class="metric"><small>Logged minutes<\/small><b>[^<]*<\/b><\/div>/,''):chosen)+panel(`<h2>Skills & history</h2>${btn('Calisthenics skill tree','skills','full')}${btn('Training history','history','full')}${btn('Log community / past activity','community','full')}${btn('Export coach snapshot','snapshot','full')}`)}
function recovery22(){let c=state.checkins.filter(x=>[x.sleep,x.energy,x.recovery,x.soreness,x.backTension].some(Number.isFinite)||x.complaints||x.notes).slice(-14),last=c.at(-1),metrics=[['energy','Energy','/10'],['recovery','Recovery','/10'],['sleep','Sleep',' h'],['soreness','Soreness','/10'],['backTension','Lower back tension','/10']];return panel(`<h2>Recovery trends</h2>${last?`<small>Latest check-in: ${esc(last.date)}</small><div class="grid readiness-mini">${metrics.map(([k,n,u])=>`<div class="metric"><small>${n}</small><b>${last[k]==null?'—':fmt(last[k])+u}</b></div>`).join('')}</div><details><summary>View trends</summary>${metrics.map(([k,n])=>`<h3>${n}</h3>${chart(c.filter(x=>Number.isFinite(x[k])).map(x=>({date:x.date,value:x[k]})),n)}`).join('')}</details>`:'<p>No check-ins yet. Log your first check-in to see trends.</p>'}<small>Subjective scores, not medical clearance. Reduce or replace training if recovery is poor; do not make up missed volume.</small>`)}
function previewRows221(w,reduced,impact){let q=buildQueue(w,reduced,impact);return w.exercises.map(e=>{let items=q.filter(x=>x.exerciseId===e.id);return `<div class="line ${items.length?'':'excluded'}"><small>${esc(e.block)}</small><div class="row"><b>${esc(items[0]?.alternative||e.name)}</b><span>${items.length?items.length+' × '+esc(items[0]?.target||e.target):'Not included'}</span></div><small>${items.length?(e.rest?e.rest+' sec rest':'No programmed rest'):'Optional / excluded with current settings'}</small></div>`}).join('')}
function refreshPreview221(){const f=document.querySelector('form[data-form="start"]'),box=$('#preview-queue');if(!f||!box)return;const fd=new FormData(f),w=effectivePlan35(fd.get('id')),minutes=Number(fd.get('minutes'));if(w&&Number.isFinite(minutes)&&minutes>=5&&minutes<=180){const mode=fd.get('mode32')||'adaptive',impact=fd.has('impact');box.innerHTML=previewPlanRows32(w,{mode,minutes,impact});}}


// Beta 2: user preferences, absolute-deadline timer, and compact training UI.
const prefDefaults2={sound:true,voice:true,half:true,countdown:true,prep:true,vibration:true,dismiss:true,awake:true,scroll:true,restVoice:false,volume:70};
function prefs2(){const p={...prefDefaults2,...state.settings.workout2};return {...p,voiceVolume:p.voiceVolume??p.volume,soundVolume:p.soundVolume??p.volume,tenSeconds:p.tenSeconds!==false,finishVoice:p.finishVoice!==false,transitionSeconds:Number.isFinite(p.transitionSeconds)?p.transitionSeconds:30};}
function unlockAudio2(){try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{})}catch{}}
function tone2(freq=820,duration=.22,p=prefs2()){if(!p.sound)return;try{if(audio?.state!=='running')return;let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq;g.gain.value=.18*(p.soundVolume??p.volume)/100;o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration)}catch{}}
function speak2(text,p=prefs2()){if(!p.voice)return;try{let u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=1.05;u.volume=(p.voiceVolume??p.volume)/100;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)}catch{}}
function startTimer(sec,label,side='seconds'){if(!Number.isFinite(sec)||sec<=0)return;if(state.timer?.label==='WORK TIMER'&&!state.timer.alerted){toast('Finish or stop the active work timer first.');return;}unlockAudio2();let work=label==='WORK TIMER',prep=work&&prefs2().prep?3:0;state.timer={deadline:Date.now()+(sec+prep)*1000,startsAt:Date.now()+prep*1000,duration:sec,label,alerted:false,last:sec+1,prepLast:prep+1,started:!prep,...(work&&state.active?{workContext:{id:state.active.id,index:state.active.index,side}}:{})};if(!prep){tone2(520,.12);if(work)speak2('Go');}save();updateTimer()}
function adjustTimer2(delta){let t=state.timer;if(!t||t.alerted)return;t.deadline=Math.max(Date.now(),t.startsAt||0,t.deadline+delta*1000);t.last=Math.ceil((t.deadline-Date.now())/1000);save();updateTimer()}
function timerCue2(t,rem,p){
 const previous=t.last??rem+1;t.last=rem;if(rem<=0||rem>=previous)return '';
 const work=t.label==='WORK TIMER',fired=t.cues32??=[];
 const emit=(key,text)=>{if(fired.includes(key))return '';fired.push(key);return text;};
 if(work&&p.countdown&&rem<=5&&rem>=1)return emit('count-'+rem,String(rem));
 if(work&&p.tenSeconds!==false&&t.duration>15&&previous>10&&rem<=10&&rem>=7)return emit('ten','Ten seconds left');
 const half=Math.ceil(t.duration/2);
 if(work&&p.half&&t.duration>=24&&previous>half&&rem<=half&&rem>=half-2&&rem>10)return emit('half','Halfway done');
 if(!work&&p.restVoice&&previous>10&&rem<=10&&rem>=7)return emit('ten','Ten seconds left');
 return '';
}
function updateTimer(){let t=state.timer,el=$('#timer');if(!el)return;el.hidden=!t;if(!t)return;let p=prefs2(),now=Date.now(),rem=Math.max(0,Math.ceil((t.deadline-now)/1000)),prep=Math.max(0,Math.ceil(((t.startsAt||0)-now)/1000));if(prep){$('#clock').textContent=String(prep);$('#timerLabel').textContent='GET READY';if(prep<t.prepLast){t.prepLast=prep;speak2(String(prep));tone2(440,.08)}return}if(t.started===false){t.started=true;if(rem>0){speak2('Go');tone2(600,.14)}}$('#clock').textContent=`${String(Math.floor(rem/60)).padStart(2,'0')}:${String(rem%60).padStart(2,'0')}`;$('#timerLabel').textContent=rem?t.label:'COMPLETE';let cue=timerCue2(t,rem,p);if(cue){speak2(cue);save();}if(!rem){if(t.alerted&&!p.dismiss)return;if(!t.alerted){t.alerted=true;tone2(880,.35);if(p.vibration)try{navigator.vibrate?.([180,80,180])}catch{}if(t.label==='WORK TIMER'&&p.finishVoice)speak2('Well done');else if(t.label!=='WORK TIMER'&&p.restVoice)speak2(t.label==='TRANSITION TIMER'?'Ready for the next exercise':'Ready for your next set');toast('Timer complete')}if(p.dismiss){state.timer=null;el.hidden=true}save()}}
let wake2=null,wakePending2=false;
async function syncWake2(){if(!state.active||!prefs2().awake||document.visibilityState==='hidden'){if(wake2){try{await wake2.release()}catch{}wake2=null}return}if(wake2&&!wake2.released||wakePending2||!navigator.wakeLock)return;wakePending2=true;try{wake2=await navigator.wakeLock.request('screen')}catch{}finally{wakePending2=false}}
function centerExercise32(smooth=true){
 const strip=document.querySelector('.dots4'),active=strip?.querySelector?.('.selected4');
 if(!active||!strip.scrollTo||!strip.getBoundingClientRect)return;
 const a=active.getBoundingClientRect(),b=strip.getBoundingClientRect();
 const left=Math.max(0,strip.scrollLeft+a.left-b.left-(b.width-a.width)/2);
 strip.scrollTo({left,behavior:smooth&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'smooth':'auto'});
}
function focusExercise2(){if(prefs2().scroll)window.scrollTo(0,0);centerExercise32();}
function sessionClock32(start,now=Date.now()){
 const sec=Math.max(0,Math.floor((now-Date.parse(start))/1000)||0);
 return [Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(n=>String(n).padStart(2,'0')).join(':');
}
function clockStatus32(s,now=Date.now()){
 const minutes=(now-Date.parse(s.startedAt))/60000,buffer=s.bufferMinutes32??(s.minutes>=60?15:0);
 return minutes>s.minutes+buffer?'Beyond planned time and buffer · finish at your own pace':minutes>s.minutes&&buffer?'Using flexible time buffer':'Planned '+s.minutes+' min'+(buffer?' · +'+buffer+' min buffer':'');
}
function updateSessionClock32(){
 if(!state.active)return;
 const clock=document.querySelector('#session-clock32'),status=document.querySelector('#session-clock-status32');
 if(clock)clock.textContent=sessionClock32(state.active.startedAt);
 if(status)status.textContent=clockStatus32(state.active);
}
function liveClockMarkup32(s){return '<div class="session-clock32"><div><small>SESSION TIME</small><strong id="session-clock32">'+sessionClock32(s.startedAt)+'</strong></div><small id="session-clock-status32">'+esc(clockStatus32(s))+'</small></div>';}

function trainOld3(){let html=oldTrain(),e=current(),s=state.active;if(!s||!e)return html;let next=s.queue.find((x,i)=>i>s.index&&x.exerciseId!==e.id&&!done4(initFlow4(),i))||s.queue.find((x,i)=>x.exerciseId!==e.id&&!done4(initFlow4(),i)),total=s.queue.length;let done=Math.round(s.index/Math.max(1,total)*100);html=html.replace('<div class="bar">',`<small class="work-progress">${done}% of planned steps advanced · includes skipped steps</small><div class="bar">`).replace('<h1>','<h1 id="current-exercise">').replace('<label>Notes / technique / pain','<details><summary>Notes & technique</summary><label>Notes / technique / pain').replace('</textarea></label>','</textarea></label></details>').replace(sessionLog(s),`<details class="completed-log"><summary>Completed sets (${s.logs.length})</summary>${sessionLog(s)}</details>`);if(next)html+=panel(`<small>UP NEXT</small><h3>${esc(next.alternative||next.name||getPlan(s.planId)?.exercises.find(x=>x.id===next.exerciseId)?.name||'Next exercise')}</h3><small>${esc(next.target||'')}</small>`);return `<div class="live-beta2">${html}</div>`}
function moreOld3(){let p=prefs2();return oldMore()+panel(`<h2>Workout preferences</h2>${form('prefs2',Object.entries({sound:'Timer completion sound',voice:'English voice guidance',half:'Halfway announcement',countdown:'Final countdown',prep:'3-second preparation',vibration:'Vibration',dismiss:'Automatically hide finished timer',awake:'Keep screen awake during workouts',scroll:'Auto-scroll to current exercise',restVoice:'Voice guidance during rest'}).map(([k,n])=>`<label class="pref2"><input type="checkbox" name="${k}" ${p[k]?'checked':''}>${n}</label>`).join('')+field('Audio volume (%)','volume','number',p.volume,'min="0" max="100" required')+'<button class="primary full">SAVE PREFERENCES</button>')}${btn('Test sound & voice','test-audio2','full')}<small>Sound needs a user interaction; Android may suspend audio or speech in the background. Screen wake lock requires browser support.</small>`)}
function stationOld3(x={}){let html=oldStationBeta(x), names=[...new Set(state.sessions.flatMap(s=>(s.stations||[]).map(z=>z.name)).filter(Boolean))].slice(-50);return html.replace('<section class="station-beta">','<details class="station-beta" open>').replace('<div class="row"><b>Station</b>',`<summary>${esc(x.name||'New station')}${x.name?' · '+esc(stationTextBeta(x)):''}</summary><div class="row"><b>Station</b>`).replace('name="station-name"','name="station-name" list="station-suggestions2"').replace('</section>','</details>')}
function draft2(){let f=$('form[data-form="community22"]');if(!f)return;let fd=new FormData(f),data={};for(let k of ['id','title','date','category','duration','rpe','back','details','notes','complaints','replacesPlan32','replacesDate32'])data[k]=String(fd.get(k)||'');data.stations=readStationsBeta(fd)||[];state.communityDraft2=data;save();}
function community22(s=null){let d=state.communityDraft2;if(d&&String(s?.id||'')===d.id)s={...s,id:d.id,title:d.title,date:d.date,category:d.category,durationMinutes:d.duration,rpe:d.rpe,back:d.back,complaints:d.complaints,details:d.details,notes:d.notes,stations:d.stations,replacement32:d.replacesPlan32?{planId:d.replacesPlan32,date:d.replacesDate32}:null};let names=[...new Set(state.sessions.flatMap(x=>(x.stations||[]).map(z=>z.name)).filter(Boolean))].slice(-50);return oldCommunity22(s).replace(/(<input type="hidden" name="id"[^>]*>)([\s\S]*?)(<h2>Stations \(optional\)<\/h2>)/, '$1<details class="session-details3" '+(s?.title?'':'open')+'><summary>Session details</summary>$2</details>$3').replace('<label>Workout details / legacy notes','<details><summary>Workout details & notes</summary><label>Workout details / legacy notes').replace('<button class="primary full">SAVE ACTIVITY</button>','</details><button class="primary full">SAVE ACTIVITY</button>').replaceAll('<details class="station-beta" open>','<details class="station-beta">').replace('<h1>Edit activity</h1>',s?.id?'<h1>Edit activity</h1>':'<h1>Community workout</h1>').replace('Save before going back. Unsaved form changes are not retained.','Draft saved locally as you type. Save activity to add it to history.').replace('<h2>Stations (optional)</h2>',`<h2>Stations (optional)</h2><datalist id="station-suggestions2">${names.map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist>${btn('Discard draft','discard-draft2','quiet')}${btn('Save as template','template-save2','quiet')}${!s?.id&&Object.keys(state.communityTemplates2||{}).length?btn('Load template','template-load2','quiet'):''}`)}
let weeksShown2=4;
function workloadBeta(){let weeks=Array.from({length:weeksShown2},(_,i)=>weekLoadBeta(i-weeksShown2+1)),max=Math.max(1,...weeks.map(w=>w.minutes));return oldWorkloadBeta().replace('<h3>Last four calendar weeks</h3>',`<h3>Training duration trend</h3><div class="pillrow">${[4,8,12].map(n=>btn(n+' weeks','range2',weeksShown2===n?'active':'',`data-id="${n}"`)).join('')}</div><div class="week-bars2">${weeks.map(w=>`<div><div class="row"><small>${esc(w.start)}</small><b>${fmt(w.minutes)} min</b></div><div class="bar"><span style="width:${100*w.minutes/max}%"></span></div></div>`).join('')}</div><h3>Last four calendar weeks (table)</h3>`)}
document.addEventListener('input',e=>{if(e.target.closest?.('form[data-form="community22"]')){let row=e.target.closest('.station-beta');if(row&&e.target.name==='station-name')row.querySelector('summary').textContent=e.target.value||'New station';draft2()}});
document.addEventListener('change',e=>{if(e.target.closest?.('form[data-form="community22"]'))draft2()});
document.addEventListener('submit',e=>{if(e.target.dataset.form!=='prefs2')return;e.preventDefault();let fd=new FormData(e.target),p=prefs2(),scope=e.target.dataset.scope,keys=scope==='audio'?Object.keys(audioKeys3):scope==='workout'?Object.keys(workoutKeys3):Object.keys(prefDefaults2).filter(k=>k!=='volume');keys.forEach(k=>p[k]=fd.has(k));if(fd.has('volume'))p.volume=Math.max(0,Math.min(100,Number(fd.get('volume'))||0));for(const k of ['voiceVolume','soundVolume'])if(fd.has(k))p[k]=Math.max(0,Math.min(100,Number(fd.get(k))||0));if(fd.has('transitionSeconds'))p.transitionSeconds=Math.max(5,Math.min(600,Number(fd.get('transitionSeconds'))||30));state.settings.workout2=p;save();syncWake2();render();toast('Preferences saved')});
document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(!b)return;let a=b.dataset.action;if(a==='range2'){weeksShown2=Number(b.dataset.id);render()}if(a==='shorten2')adjustTimer2(-15);if(a==='test-audio2'){let p=prefs2(),f=$('form[data-form=prefs2]');if(f){let fd=new FormData(f);p.voiceVolume=Number(fd.get('voiceVolume')??p.voiceVolume);p.soundVolume=Number(fd.get('soundVolume')??p.soundVolume);p.sound=fd.has('sound');p.voice=fd.has('voice')}unlockAudio2();setTimeout(()=>{tone2(820,.22,p);speak2('ASCEND audio ready',p)},150)}if(a==='discard-draft2'&&confirm('Discard unsaved draft?')){delete state.communityDraft2;save();drawRouteBeta(routeBeta)}if(a==='template-save2'){draft2();let d=state.communityDraft2,n=prompt('Template name',d?.title||'');if(n?.trim()&&!['__proto__','constructor','prototype'].includes(n.trim())){state.communityTemplates2??={};state.communityTemplates2[n.trim()]={title:d.title,category:d.category,stations:d.stations.map(x=>({name:x.name,convention:x.convention})),details:''};save();toast('Template saved (station names only)')}}if(a==='template-load2'&&routeBeta.type!=='edit'){let templates=state.communityTemplates2||{},n=prompt('Enter template name: '+Object.keys(templates).join(', '));if(n&&Object.hasOwn(templates,n)&&confirm('Replace current draft with template?')){state.communityDraft2={...templates[n],id:'',date:today(),duration:'',rpe:'',back:'',notes:''};save();drawRouteBeta(routeBeta)}}if(a==='stop-timer')try{window.speechSynthesis.cancel()}catch{}syncWake2()});
document.addEventListener('visibilitychange',syncWake2);
// Beta 3: view-only routing; retain schema, queue and timer engine.
const parent3={planner:'today',weeksummary:'today',libstrength:'library',libathletic:'library',libcombat:'library',librestore:'library',strength3:'progress',skills3:'progress',running3:'progress',workload3:'progress',breakdown3:'progress',bodyweight3:'progress',recovery3:'restore',settings3:'more',audio3:'more',season3:'more',backup3:'more',guide3:'more',about3:'more',install3:'more',legal3:'more',privacy3:'more',baseline3:'more',credits3:'more',profile3:'more',workoutprefs3:'more',reviews3:'progress',restorelib3:'restore'};
const go3=(label,id,sub='')=>btn(`${esc(label)}${sub?`<small>${esc(sub)}</small>`:''}<span class="chev3" aria-hidden="true">›</span>`,'route3','tile3',`data-id="${id}"`);
const title3=(n,sub='')=>`<h1>${esc(n)}</h1>${sub?`<p class="eyebrow">${esc(sub)}</p>`:''}`;
const metric3=(n,v)=>`<div class="metric" data-metric="${esc(n.toLowerCase().replace(/\s+/g,'-'))}" data-empty="${v==null||v==='—'}"><small>${esc(n)}</small><b>${esc(v??'—')}</b></div>`;
const grid3=(items)=>`<div class="grid compact3">${items.join('')}</div>`;
function dashboard(){let c=[...state.checkins].filter(x=>x.date<=today()&&[x.energy,x.recovery,x.sleep,x.soreness].some(Number.isFinite)).sort((a,b)=>a.date.localeCompare(b.date)).at(-1),d=planned22(today()),w=getPlan(d),replacement=replacementFor32(today()),done=!!replacement||state.sessions.some(x=>!isTestSession31(x)&&x.date===today())||state.runs.some(x=>actualRecord36(x)&&x.date===today());return title3('Ready to ascend?',`WEEK ${weekNumber()} · ${phase(weekNumber())} · BETA`)+`<div class="grid three">${metric3('Energy',c?.energy==null?'—':c.energy+'/10')}${metric3('Recovery',c?.recovery==null?'—':c.recovery+'/10')}${metric3('Sleep',c?.sleep==null?'—':c.sleep+' h')}</div><section class="panel hero session-card40${done?' is-logged40':''}"><small>TODAY · ${esc(today())}</small><h2>${done?(replacement?'SESSION REPLACED':'SESSION LOGGED'):esc(w?.title||({run:'ENDURANCE',rest:'REST',community:'COMMUNITY'}[d]||'NO PLAN'))}</h2><p>${done?(replacement?esc(replacementLabel32(replacement.replacement32)+' replaced by '+replacement.title+'. No additional session required.'):'Rest is a valid choice.'):w?esc(w.category+' · '+w.minutes+' min'):'Choose according to recovery.'}</p>${state.active?btn('Resume workout','resume','primary full'):w&&!done?btn('View & start','preview','primary full',`data-id="${w.id}"`):btn('Open library','library','primary full')}</section><div class="row"><b>This week</b>${go3('Planner','planner')}</div><div class="week3">${dates22(0).map(d=>`<span class="${d===today()?'current3':''}">${parseDate(d).toLocaleDateString('en-GB',{weekday:'narrow'})}<b>${parseDate(d).getDate()}</b><small>${replacementFor32(d)||state.sessions.some(s=>!isTestSession31(s)&&s.date===d)||state.runs.some(s=>actualRecord36(s)&&s.date===d)?'✓':'·'}</small></span>`).join('')}</div>${grid3([btn('Community log','community'),btn('Log run','run'),btn('Daily check-in','checkin'),btn('History','history')])}${go3('Weekly summary','weeksummary')}<small>Local records · Replace rather than add optional sessions. ${c?'Check-in: '+esc(c.date):''}</small>`}
function library(){return title3('Choose your session','WORKOUT LIBRARY')+grid3([go3('Strength','libstrength','Strength modules'),go3('Athletic','libathletic','Athletic modules'),go3('Combat','libcombat','Combat module'),go3('Mobility & Core','librestore','Recovery routines')])+`<p>Choose according to recovery. Replace rather than add optional sessions.</p>`}
function restore(){let c=[...state.checkins].filter(x=>[x.energy,x.recovery,x.sleep,x.soreness].some(Number.isFinite)).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);return title3('Restore & Recover')+grid3([metric3('Recovery',c?.recovery==null?'—':c.recovery+'/10'),metric3('Energy',c?.energy==null?'—':c.energy+'/10'),metric3('Soreness',c?.soreness==null?'—':c.soreness+'/10'),metric3('Back tension',c?.backTension==null?'—':c.backTension+'/10')])+btn('Daily check-in','checkin','primary full')+go3('Recovery trends','recovery3')+go3('Mobility & Core','restorelib3')}
function sections3(){return old_progress().split(/(?=<section class="panel">)/).slice(1)}
function section3(n){return sections3().filter(x=>x.startsWith('<section class="panel"><h2>'+n+'</h2>')).join('')}
function progress(){let w=weekLoadBeta(0);return title3('Progress','PERFORMANCE ANALYTICS')+`<div class="grid three">${metric3('Activities',w.total)}${metric3('Minutes',fmt(w.minutes))}${metric3('Load AU',w.rated?fmt(w.load):'—')}</div>`+panel(`<div class="row"><b>Training trend</b>${go3('Details','workload3')}</div>${bars3(4,'minutes')}`)+grid3([go3('Strength','strength3'),go3('Calisthenics','skills3'),go3('Running','running3'),go3('Workload','workload3'),go3('Bodyweight','bodyweight3'),go3('Reviews','reviews3'),btn('Training history','history')])}
let metricMode3='minutes';
function bars3(n,k){let ws=Array.from({length:n},(_,i)=>weekLoadBeta(i-n+1)),values=ws.map(w=>k==='load'&&!w.rated?null:w[k]),max=Math.max(1,...values.filter(v=>v!=null));if(!values.some(v=>v>0))return `<div class="empty-chart" role="img" aria-label="${esc(ws.map((w,i)=>w.start+': '+(values[i]??'not rated')).join('; '))}"><strong>${values.every(v=>v==null)?'No rated data yet':'No activity recorded for this period'}</strong><small>${k==='load'?'Record session duration and effort to see load.':'Logged activity will appear here.'}</small></div>`;return `<div class="bars3" role="img" aria-label="${esc(ws.map((w,i)=>w.start+': '+(values[i]??'not rated')).join('; '))}">${ws.map((w,i)=>`<div class="barcol3"><small>${values[i]==null?'—':fmt(values[i])}</small><div class="bartrack3"><span style="height:${values[i]==null?0:100*values[i]/max}%"></span></div><small>${esc(w.start.slice(5))}</small></div>`).join('')}</div>`}
function workload3(){let ws=Array.from({length:weeksShown2},(_,i)=>weekLoadBeta(i-weeksShown2+1)),total=k=>ws.reduce((a,w)=>a+w[k],0),rated=total('rated');return title3('Workload')+`<div class="pillrow">${[4,8,12].map(n=>btn(n+' weeks','range2',n===weeksShown2?'active':'',`data-id="${n}"`)).join('')}</div><div class="grid three">${metric3('Activities',total('total'))}${metric3('Minutes',fmt(total('minutes')))}${metric3('Load AU',rated?fmt(total('load')):'—')}</div>`+panel(`<div class="pillrow">${[['minutes','Duration'],['load','Load'],['total','Sessions']].map(([k,n])=>btn(n,'metric3',k===metricMode3?'active':'',`data-id="${k}"`)).join('')}</div>${bars3(weeksShown2,metricMode3)}<small>${rated}/${total('total')} rated · current week incomplete</small>`)+go3('Detailed statistics','breakdown3')+`<details><summary>Training distribution & definitions</summary>${Object.keys(ws[0].categories).map(k=>`<div class="row"><span>${esc(k)}</span><b>${ws.reduce((a,w)=>a+w.categories[k],0)}</b></div>`).join('')}<p>Load = minutes × RPE. Missing RPE is not zero. Logged activity only; not a readiness score.</p></details>`}
function reviewPage3(){let start=state.seasonStart,end=today(),ss=state.sessions.filter(x=>actualRecord36(x)&&!isTestSession31(x)&&x.date>=start&&x.date<=end),rr=state.runs.filter(x=>actualRecord36(x)&&x.date>=start&&x.date<=end),acts=ss.map(x=>({m:x.durationMinutes,r:x.rpe})).concat(rr.map(x=>({m:x.minutes,r:x.rpe}))),rated=acts.filter(x=>Number.isFinite(x.m)&&Number.isFinite(x.r)&&x.r>=1&&x.r<=10),w=weekLoadBeta(0);return title3('Performance reviews')+panel(`<h2>Current week</h2><div class="grid three">${metric3('Activities',w.total)}${metric3('Minutes',fmt(w.minutes))}${metric3('Load AU',w.rated?fmt(w.load):'—')}</div>${go3('Weekly summary','weeksummary')}`)+panel(`<h2>Season to date</h2><small>${esc(start)} – ${esc(end)}</small><div class="grid three">${metric3('Activities',acts.length)}${metric3('Minutes',fmt(acts.reduce((a,x)=>a+(Number(x.m)||0),0)))}${metric3('Load AU',rated.length?fmt(rated.reduce((a,x)=>a+x.m*x.r,0)):'—')}</div><small>${rated.length}/${acts.length} rated · logged records only</small>`)+go3('Workload trends','workload3')+go3('Coach snapshot','backup3')+'<p>Share the snapshot with your coach for individual weekly and season reviews. No automatic AI connection.</p>'}
function breakdown3(){let ws=Array.from({length:weeksShown2},(_,i)=>weekLoadBeta(i-weeksShown2+1));return panel(`<div class="scroll"><table><thead><tr><th>Week</th><th>Activities</th><th>Min</th><th>AU</th><th>Rated</th></tr></thead><tbody>${ws.map((w,i)=>`<tr><td>${esc(w.start)}${i===ws.length-1?' *':''}</td><td>${w.total}</td><td>${fmt(w.minutes)}</td><td>${w.rated?fmt(w.load):'—'}</td><td>${w.rated}/${w.total}</td></tr>`).join('')}</tbody></table></div><small>* Current week incomplete. Missing RPE is not zero.</small>`)}
function more(){return title3('Your ASCEND','3.1 BETA 5 PREVIEW · LOCAL DATA')+go3('Athlete profile','profile3','Reference performance & goals')+go3('Settings','settings3','Workout, audio & season')+go3('Data & Backup','backup3','Export, import & snapshot')+go3('Training Guide','guide3','Training principles')+go3('About ASCEND','about3','Installation, privacy & legal')}
function moreSection3(n){return oldMore().split(/(?=<section class="panel">)/).filter(x=>x.startsWith('<section class="panel"><h2>'+n+'</h2>')).join('')}
const audioKeys3={sound:'Timer completion sound',voice:'English voice guidance',half:'Halfway announcement',countdown:'Final countdown',tenSeconds:'Ten seconds left',finishVoice:'Completion announcement',prep:'3-second preparation',restVoice:'Voice guidance during rest'};
const workoutKeys3={vibration:'Vibration',dismiss:'Automatically hide finished timer',awake:'Keep screen awake during workouts',scroll:'Auto-scroll to current exercise'};
function prefsPage3(audioMode){
 const p=prefs2(),keys=audioMode?audioKeys3:workoutKeys3;
 const volume=(key,label,value)=>'<label>'+label+' <output data-volume32="'+key+'">'+value+'%</output><input name="'+key+'" type="range" min="0" max="100" step="1" value="'+value+'"></label>';
 return title3(audioMode?'Audio & Voice Coach':'Workout preferences')+panel('<form data-form="prefs2" data-scope="'+(audioMode?'audio':'workout')+'">'+
 (audioMode?volume('voiceVolume','Voice Coach',p.voiceVolume)+volume('soundVolume','Signal tones',p.soundVolume):field('Transition timer default (sec)','transitionSeconds','number',p.transitionSeconds,'min="5" max="600" required'))+
 Object.entries(keys).map(([k,n])=>'<label class="pref2"><input type="checkbox" name="'+k+'" '+(p[k]?'checked':'')+'>'+n+'</label>').join('')+
 '<button class="primary full" type="submit">SAVE PREFERENCES</button></form>'+(audioMode?btn('Test sound & voice','test-audio2','full'):'')+'<small>'+(audioMode?'Audio needs a user interaction; Android may suspend background speech. Music ducking is not guaranteed by the browser.':'Screen wake lock requires browser support.')+'</small>');
}
function audioPage3(){return prefsPage3(true)}

function stationBeta(x={}){let recent=state.sessions.slice().reverse().flatMap(s=>(s.stations||[]).map(z=>z.name)),names=[...new Set([...recent,...PLAN.flatMap(w=>w.exercises.map(e=>e.name)),'SkiErg','Rowing','Assault Bike','Sled Push','Sled Pull','Wall Balls','Ball Slams','Burpees','Box Jumps','Deadlift','DB Shoulder Press','Kettlebell Swing','Farmer’s Carry','Running'].filter(Boolean))];return stationOld3(x).replace(' list="station-suggestions2"',' autocomplete="off"').replace(/(<input name="station-name"[^>]*>)/,`<div class="picker3">$1${btn('▾','open-picker3','quiet','aria-label="Show exercise list" aria-expanded="false"')}</div><div class="choices3" hidden>${names.map(n=>`<button type="button" data-action="pick3" data-name="${esc(n)}">${esc(n)}</button>`).join('')}<small class="empty-picker3" hidden>No match. Type your own exercise name above.</small></div>`)}

function train(){let e=current(),s=state.active;if(!e||!s)return trainOld3();let timed=e.mode.startsWith('time'),side=e.mode==='timeSide',target=Number(e.target.match(/^\d+/)?.[0])||1, elapsed=Math.floor((Date.now()-Date.parse(s.startedAt))/60000),pct=Math.round(s.index/Math.max(1,s.queue.length)*100),next=s.queue.find((x,i)=>i>s.index&&x.exerciseId!==e.id&&!done4(initFlow4(),i))||s.queue.find((x,i)=>x.exerciseId!==e.id&&!done4(initFlow4(),i)),nextName=next&&(next.alternative||activePlan().exercises.find(x=>x.id===next.exerciseId)?.name),old=oldTrain(),fields=old.match(/<form data-form="set">([\s\S]*?)<\/form>/)?.[1]||'';fields=fields.replace(/<label>Notes \/ technique \/ pain([\s\S]*?)<\/label>/,'<details><summary>Notes & technique</summary><label>Notes$1</label></details>').replace(/<label>Load convention(<select.*?<\/select>)<\/label>/,'<details><summary>Load convention</summary><label>Convention$1</label></details>').replace(/(<input name="(?:weight|assistance|reps|right|seconds|distance|rir)" type="number"[^>]*>)/g,`<div class="stepper3">$1<div><button type="button" data-action="step3" data-id="-1" aria-label="Decrease">−</button><button type="button" data-action="step3" data-id="1" aria-label="Increase">+</button></div></div>`);if(timed){let results=s.timerResults3?.[s.index]||{};for(let key of ['seconds','right'])if(Number.isFinite(results[key]))fields=fields.replace(new RegExp('(<input name="'+key+'"[^>]*value=")[^"]*(")'),(_,a,b)=>a+results[key]+b)}let timer=timed?`<div class="workring3"><div class="workdial3"><strong id="workclock3">${target}s</strong><small id="worklabel3">Target time${side?' / side':''}</small></div><div class="workactions3">${btn(side?'Start left timer':'Start timer','work-timer','primary full',`data-sec="${target}"`)}${side?btn('Start right timer','right-timer3','full',`data-sec="${target}"`):''}<div id="workadjust3" class="row" hidden>${btn('−15s','shorten2','quiet')}${btn('+15s','extend','quiet')}${btn('Stop','stop-timer','quiet')}</div></div></div>`:'';return `<div class="live-beta2 live3 ${timed?'timed3':''}"><div class="row"><small class="eyebrow">${esc(s.title)} · ${esc(e.block)}</small>${btn('Finish','finish-view','quiet')}</div>${liveClockMarkup32(s)}<div class="row"><small>Step ${s.index+1}/${s.queue.length}</small><small>${pct}%</small></div><div class="bar"><span style="width:${pct}%"></span></div><h1 id="current-exercise">${esc(e.name)}</h1><div class="row"><small>Set ${e.set} · ${esc(e.target)}${e.group?' · Flow '+esc(e.group):''}</small><small>${timed?'':'RIR '+rirFor35(e)+' · '}Rest ${e.rest}s</small></div>${timer}${timed?'<small id="timerhint3">Confirm measured time before logging.</small>':''}${timed?`<details class="timed-previous3"><summary>Previous performance</summary><p>${esc(suggestion(e).message)}</p></details>`:`<div class="previous3"><small>${equipmentMode31(e)?"PERFORMANCE & RECOMMENDATION":"PREVIOUS PERFORMANCE"}</small><p>${esc(suggestion(e).message)}</p></div>`}<section class="panel">${form('set',fields)}</section><div class="workcontrols3">${btn(timed?'Skip interval':'Skip set','skip','quiet')}${btn('Skip exercise','skip-exercise','quiet')}<details><summary>Options</summary>${btn('Swap exercise','swap','full')}${!timed?btn('Manual rest','manual-rest','full',`data-sec="${e.rest||60}"`):''}</details></div><details class="completed-log"><summary>Completed sets (${s.logs.length})</summary>${sessionLog(s)}</details>${nextName?`<div class="next3"><small>UP NEXT</small><b>${esc(nextName)}</b></div>`:''}</div>`}

const pages3={planner:()=>title3('Weekly planner')+planner22(),weeksummary:()=>title3('Weekly summary')+section3('This week'),libstrength:()=>libraryOld3(['Strength']),libathletic:()=>libraryOld3(['Athletic']),libcombat:()=>libraryOld3(['Combat']),librestore:()=>libraryOld3(['Mobility','Core']),restorelib3:()=>libraryOld3(['Mobility','Core']),strength3:()=>title3('Strength')+section3('Exercise performance')+section3('Comparable exercise trends')+section3('Pull-up rebuild')+go3('Athlete baseline','baseline3'),skills3:()=>title3('Calisthenics')+btn('Skill tree','skills','primary full')+skill22(),running3:()=>title3('Running')+section3('Running'),workload3,breakdown3:()=>title3('Weekly breakdown')+breakdown3(),bodyweight3:()=>title3('Bodyweight')+chart(state.checkins.filter(c=>Number.isFinite(c.weight)).map(c=>({date:c.date,value:c.weight})),'Weight kg'),recovery3:()=>title3('Recovery trends')+recovery22(),settings3:()=>title3('Settings')+go3('Workout preferences','workoutprefs3')+go3('Audio & Voice Coach','audio3')+go3('Season & targets','season3'),workoutprefs3:()=>prefsPage3(false),audio3:audioPage3,season3:()=>title3('Season & targets')+moreSection3('Season & targets'),backup3:()=>title3('Data & Backup')+moreSection3('Data & backup'),guide3:()=>title3('Training Guide')+moreSection3('Training principles'),about3:()=>title3('About ASCEND','3.0 RC1 · TEST BUILD')+go3('Installation & Offline','install3')+go3('Privacy & Data','privacy3')+go3('Impressum / Legal Notice','legal3')+go3('Changelog & licences','credits3'),credits3:()=>title3('Changelog & licences')+'<p>3.0 RC1: Botanical themes, flexible workouts, journal, skill tree, equipment and staged community log. Beta 3: mobile navigation and screen redesign. Beta 2: voice timers and community templates. Beta 1: isolated test storage and navigation.</p><p>Licence and attribution review pending before public release.</p>',install3:()=>title3('Installation & Offline')+moreSection3('Install / offline'),legal3:()=>title3('Impressum / Legal Notice')+'<p>Draft placeholder. Publisher details and legal review required before public release.</p>',privacy3:()=>title3('Privacy & Data')+'<p>Training records are stored in this browser locally. Exporting creates a file that you choose whether to share. Hosting requests and device/browser services may process technical data. This is a draft technical description, not a final privacy notice.</p>',baseline3:()=>title3('Athlete baseline')+baseline22(),profile3:()=>title3('Athlete profile')+go3('Athlete baseline','baseline3')+go3('Season & targets','season3')+go3('Bodyweight trend','bodyweight3'),reviews3:reviewPage3};
document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(!b)return;if(b.dataset.action==='route3'&&pages3[b.dataset.id])navigate(b.dataset.id);if(b.dataset.action==='right-timer3')startTimer(Number($('#app input[name=right]')?.value||b.dataset.sec),'WORK TIMER','right');if(b.dataset.action==='step3'){let input=b.closest('.stepper3').querySelector('input');let step=['weight','assistance'].includes(input.name)?Number(input.dataset.equipmentStep31||input.closest('form')?.querySelector('[name=equipmentStep31]:not(:disabled)')?.value):1;if(!Number.isFinite(step)||step<=0){toast('Set an equipment weight step or type the load.');return;}let v=Math.max(Number(input.min)||0,(Number(input.value)||0)+Number(b.dataset.id)*step);if(input.max)v=Math.min(v,Number(input.max));input.value=String(v);input.dispatchEvent(new Event('input',{bubbles:true}))}if(b.dataset.action==='metric3'){metricMode3=b.dataset.id;render()}if(b.dataset.action==='open-picker3'){let row=b.closest('.station-beta'),input=row.querySelector('[name=station-name]'),box=row.querySelector('.choices3');if(box.hidden){filter3({target:input},true);b.setAttribute('aria-expanded','true')}else closePicker3(row)}if(b.dataset.action==='pick3'){let row=b.closest('.station-beta'),input=row.querySelector('[name=station-name]');input.value=b.dataset.name;input.dispatchEvent(new Event('input',{bubbles:true}));closePicker3(row)}});
function closePicker3(row){if(!row)return;row.querySelector('.choices3').hidden=true;row.querySelector('[data-action=open-picker3]')?.setAttribute('aria-expanded','false')}
function filter3(e,showAll=false){let input=e.target;if(input.name!=='station-name')return;let row=input.closest('.station-beta'),box=row?.querySelector('.choices3');if(!box)return;box.hidden=false;row.querySelector('[data-action=open-picker3]')?.setAttribute('aria-expanded','true');let count=0;for(let b of box.querySelectorAll('button')){b.hidden=!showAll&&!b.dataset.name.toLowerCase().includes(input.value.toLowerCase());if(!b.hidden)count++}box.querySelector('.empty-picker3').hidden=count>0}
document.addEventListener('pointerdown',e=>{if(e.target.closest?.('[data-action=pick3],[data-action=open-picker3]'))e.preventDefault();document.querySelectorAll('.station-beta').forEach(row=>{if(!row.contains(e.target))closePicker3(row)})});document.addEventListener('focusin',filter3);document.addEventListener('input',e=>{filter3(e);if(e.target.name==='volume'&&$('#volume3'))$('#volume3').textContent=e.target.value+'%';if(['voiceVolume','soundVolume'].includes(e.target.name)){const o=document.querySelector('[data-volume32='+e.target.name+']');if(o)o.textContent=e.target.value+'%'}});document.addEventListener('invalid',e=>{let d=e.target.closest?.('details');while(d){d.open=true;d=d.parentElement?.closest('details')}},true);document.addEventListener('keydown',e=>{if(e.key==='Escape')closePicker3(e.target.closest?.('.station-beta'))});document.addEventListener('focusout',e=>{if(e.target.name==='station-name'&&!e.relatedTarget?.closest('.choices3,.picker3'))closePicker3(e.target.closest('.station-beta'))});

const updateTimerBase3=updateTimer;updateTimer=function(){let before=state.timer,finished=before?.label==='WORK TIMER'&&!before.alerted&&before.deadline<=Date.now(),ctx=before?.workContext;updateTimerBase3();if(finished&&ctx&&['seconds','right'].includes(ctx.side)&&state.active?.id===ctx.id&&state.active.index===ctx.index){let v=Math.max(0,Math.round((before.deadline-before.startsAt)/1000));state.active.timerResults3??={};state.active.timerResults3[ctx.index]??={};state.active.timerResults3[ctx.index][ctx.side]=v;let input=['seconds','right'].includes(ctx.side)?$('#app input[name='+ctx.side+']'):null;if(tab==='train'&&input)input.value=String(v);let hint=$('#timerhint3');if(hint)hint.textContent='Timer complete · review duration before logging';save()}let c=$('#workclock3'),t=state.timer,el=$('#timer');if(c?.classList){let isWork=t?.label==='WORK TIMER'&&!t.alerted;if(isWork){c.textContent=$('#clock').textContent;$('#worklabel3').textContent=(t.workContext?.side==='right'?'RIGHT · ':current()?.mode==='timeSide'?'LEFT · ':'')+$('#timerLabel').textContent;el.hidden=true}else{c.textContent=($('#app input[name=seconds]')?.value||Number(current()?.target.match(/^\d+/)?.[0])||1)+'s';$('#worklabel3').textContent='Target time'+(current()?.mode==='timeSide'?' / side':'')}$('#workadjust3').hidden=!isWork;document.querySelectorAll('.workactions3 [data-action=work-timer],.workactions3 [data-action=right-timer3]').forEach(b=>b.disabled=!!isWork)}};


// Beta 4: additive presentation and data changes; storage key unchanged.
let checkinBase4=checkin;checkin=function(){return checkinBase4().replace(/(<button class="primary full">SAVE CHECK-IN)/,'<label>Other symptoms / complaints (optional)<textarea name="complaints" placeholder="Body area, intensity, symptoms"></textarea></label>$1')};
function applyTheme4(){if(!document.documentElement?.dataset)return;let mode=state.settings.appearance4||'dark';document.documentElement.dataset.appearance=mode==='system'?(window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light'):mode;const meta=document.querySelector('meta[name=theme-color]');if(meta)meta.content=document.documentElement.dataset.appearance==='dark'?'#141618':'#F3F2EF';}
let renderBase4=render;render=function(){applyTheme4();renderBase4();};
window.matchMedia?.('(prefers-color-scheme: dark)')?.addEventListener?.('change',applyTheme4);
parent3.appearance4='more';pages3.appearance4=()=>title3('Appearance','LIQUID TITANIUM')+panel(form('appearance4',`<label>Theme<select name="theme">${['system','dark','light'].map(k=>`<option value="${k}" ${k===(state.settings.appearance4||'dark')?'selected':''}>${k[0].toUpperCase()+k.slice(1)}</option>`).join('')}</select></label><div class="palette4">${['#ACC048','#9EAC54','#796E54','#340007','#AE2A41','#E5B2C5','#DDC8B3'].map(c=>`<span style="background:${c}"></span>`).join('')}</div><button class="primary full">Save appearance</button>`));
let settingsBase4=pages3.settings3;pages3.settings3=()=>settingsBase4()+go3('Appearance','appearance4','Light, dark & system');
let dashboardBase4=dashboard;dashboard=function(){let h=dashboardBase4();if(state.active)h=h.replace(/(<section class="panel hero">[\s\S]*?<h2>)[\s\S]*?(<\/h2><p>)[\s\S]*?(<\/p>)/,(_,a,b,c)=>a+esc(state.active.title)+b+'Active workout · '+esc(state.active.category)+c);return h;};
// One weight per date, reuse check-ins. A weight-only entry does not erase recovery.
pages3.bodyweight3=()=>{let pts=state.checkins.filter(c=>Number.isFinite(c.weight)).sort((a,b)=>a.date.localeCompare(b.date));return title3('Bodyweight')+panel(`<div class="grid three">${metric3('Latest',pts.length?fmt(pts.at(-1).weight)+' kg':'—')}${metric3('Change',pts.length>1?fmt(pts.at(-1).weight-pts[0].weight)+' kg':'—')}${metric3('Measurements',pts.length)}</div><small>${pts.length?'Last measurement: '+esc(pts.at(-1).date):'No measurement logged yet.'}</small>${chart(pts.map(c=>({date:c.date,value:c.weight})),'Weight kg',bodyGoalRC2())}`)+panel(form('weight4',field('Date','date','date',today(),`required max="${today()}"`)+field('Bodyweight (kg)','weight','number','','required min="1" step="0.1"')+'<button class="primary full">Log bodyweight</button>'))+panel(form('bodygoalRC2',field('Optional personal reference (kg)','goal','number',bodyGoalRC2()??'', 'min="1" step="0.1"')+'<small>Reference only, not a recommended weight or progress score. Leave empty to remove.</small><button class="full">Save reference</button>'));};
// Skill branches are actual navigation targets, roadmap separate.
parent3.skillattempt4='progress';pages3.skillattempt4=()=>title3('Skill attempts')+skill22();let roadmap4=skills;pages3.roadmap4=roadmap4;parent3.roadmap4='progress';Object.keys(SKILLS).forEach(cat=>{let key='branch4_'+cat;parent3[key]='progress';pages3[key]=()=>title3(cat,'SKILL TREE')+panel(SKILLS[cat].map(n=>{let k=cat+':'+n;return `<label class="row line"><span>${esc(n)}</span><select style="max-width:130px" data-skill="${esc(k)}">${['later','focus','achieved'].map(v=>`<option value="${v}" ${(state.skills[k]||'later')===v?'selected':''}>${v}</option>`).join('')}</select></label>`}).join(''))+go3('Master roadmap','roadmap4');});
skills=function(){let cats=Object.entries(SKILLS),total=cats.reduce((a,[k,v])=>a+v.length,0),ach=cats.reduce((a,[k,v])=>a+v.filter(n=>state.skills[k+':'+n]==='achieved').length,0);return title3('Skill tree','ATHLETE JOURNEY')+`<div class="metric"><small>Skill mastery</small><b>${ach}/${total}</b><div class="bar"><span style="width:${100*ach/total}%"></span></div></div><div class="tree4">${cats.map(([k,v])=>(()=>{let count=v.filter(n=>state.skills[k+':'+n]==='achieved').length,focus=v.some(n=>state.skills[k+':'+n]==='focus');return go3(k,'branch4_'+k,count+'/'+v.length+' achieved').replace('class="tile3"',`class="tile3 skill-node" data-skill-state="${count===v.length?'mastered':focus?'focus':count?'progress':'unstarted'}" style="--mastery:${100*count/v.length}%"`)})()).join('')}</div><div class="tree-root"><span aria-hidden="true">↑</span><small>FOUNDATIONS</small></div>`+go3('Log skill attempt','skillattempt4','Record practice')+go3('Master roadmap','roadmap4','Foundations & training guidance');};pages3.skills3=skills;
// Journal list and separate record page, preserve edit/delete actions from original.
let historyBase4=historyView, journalId4='';parent3.journal4='progress';pages3.journal4=()=>!journalId4?historyView():title3('Session details')+historyBase4().split(/(?=<section class="panel">)/).filter(x=>x.startsWith('<section')&&x.includes('data-id="'+esc(journalId4)+'"')).join('');
historyView=function(){let rows=[...state.sessions.map(s=>({...s,kind:'session'})),...state.runs.map(r=>({...r,kind:'run',title:r.type+' run'}))].sort((a,b)=>b.date.localeCompare(a.date));return title3('Training journal')+`<label>Search<input id="journal-search4" type="search" placeholder="Workout or date"></label><div id="journal-list4">${rows.map(s=>`<button class="listbutton journal4" data-action="journal4" data-id="${esc(s.id)}"><b>${esc(s.title)}</b><small>${esc(s.date)} · ${esc(s.category||'Running')+(isTestSession31(s)?' · TEST / excluded':'')}</small><span class="journal-metrics"><span><small>Duration</small>${fmt(s.durationMinutes??s.minutes)} min</span><span><small>RPE</small>${fmt(s.rpe)}</span><span><small>Load</small>${!isTestSession31(s)&&Number.isFinite(s.rpe)&&s.rpe>=1&&s.rpe<=10&&Number.isFinite(s.durationMinutes??s.minutes)?fmt(s.rpe*(s.durationMinutes??s.minutes))+' AU':'—'}</span></span></button>`).join('')}</div>`+(!rows.length?'<p>No completed sessions yet.</p>':'')+btn('Log community / past activity','community','full');};
// Persistent options sheet replaces the overflowing inline details.
let trainBase4=train;train=function(){let h=trainBase4(),e=current();if(!e)return h;return h.replace(/<details><summary>Options<\/summary>[\s\S]*?<\/details>/,btn('Options ···','options4','quiet')).replace(/<small id="timerhint3">Confirm measured time before logging.<\/small>/,'<small id="timerhint3">Confirm time before logging.</small>');};
document.addEventListener('click',ev=>{let b=ev.target.closest?.('button');if(!b)return;let a=b.dataset.action;if(a==='journal4'){journalId4=b.dataset.id;navigate('journal4')}if(a==='options4'){let e=current();if(!e)return;let d=document.createElement('dialog');d.className='sheet4';d.innerHTML='<h2>Workout options</h2>'+btn('Swap exercise','swap','full')+btn('Manual rest','manual-rest','full',`data-sec="${e.rest||60}"`)+btn('Close','close4','full');document.body.append(d);d.showModal();d.addEventListener('click',x=>{if(x.target.closest('button'))d.close()});d.addEventListener('close',()=>d.remove(),{once:true})}});
document.addEventListener('input',ev=>{if(ev.target.id==='journal-search4'){let q=ev.target.value.toLowerCase();document.querySelectorAll('.journal4').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q))}});
document.addEventListener('submit',ev=>{let f=ev.target;if(!['appearance4','weight4'].includes(f.dataset.form))return;ev.preventDefault();let fd=new FormData(f);if(f.dataset.form==='appearance4'){let v=fd.get('theme');if(['system','light','dark'].includes(v))state.settings.appearance4=v;}else{let date=String(fd.get('date')),weight=number(fd.get('weight'));if(!date||date>today()||!Number.isFinite(weight)||weight<=0)return;let c=state.checkins.find(x=>x.date===date);if(c&&Number.isFinite(c.weight)&&!confirm('Replace the weight measurement for this date?'))return;if(c){c.weight=weight;c.updatedAt=iso()}else state.checkins.push({id:uid(),date,weight,updatedAt:iso()});}save();render();toast('Saved');});


function initFlow4(){let s=state.active;if(!s)return null;if(!s.flow4){let done=new Set(s.logs.filter(l=>!l.warmup).map(l=>l.queueIndex));s.flow4={skipped:Array.from({length:Math.min(s.index,s.queue.length)},(_,i)=>i).filter(i=>!done.has(i))};}return s;}
function done4(s,i){return s.logs.some(l=>!l.warmup&&l.queueIndex===i)||s.flow4.skipped.includes(i)}
function next4(s){let i=s.queue.findIndex((q,i)=>i>s.index&&!done4(s,i));if(i<0)i=s.queue.findIndex((q,i)=>!done4(s,i));return i<0?s.queue.length:i;}
function goExercise4(i){let s=initFlow4();if(!s||i<0||i>=s.queue.length)return;if(state.timer?.label==='WORK TIMER'&&!state.timer.alerted){toast('Stop or finish the work timer before switching exercises.');return;}if(state.timer?.label==='WORK TIMER'&&state.timer.alerted)state.timer=null;s.index=i;save();render();focusExercise2();}
function groups4(s){return [...new Set(s.queue.map(q=>q.exerciseId))].map(id=>({id,indices:s.queue.map((q,i)=>q.exerciseId===id?i:-1).filter(i=>i>=0),name:(s.queue.find((q,i)=>q.exerciseId===id&&!done4(s,i))||s.queue.find(q=>q.exerciseId===id))?.alternative||activePlan().exercises.find(e=>e.id===id)?.name||id}));}
function selectGroup4(i){let s=initFlow4(),g=groups4(s)[i];if(g)goExercise4(g.indices.find(j=>!done4(s,j))??g.indices[0]);}
function skip4(all){let s=initFlow4(),e=current();if(!s||!e)return;if(state.timer?.label==='WORK TIMER'){state.timer=null;try{window.speechSynthesis.cancel()}catch{}}let ids=all?s.queue.map((q,i)=>q.exerciseId===e.id?i:-1).filter(i=>i>=0):[s.index];for(let i of ids)if(!done4(s,i)){s.flow4.skipped.push(i);s.skipped.push(s.queue[i]);if(s.timerResults3)delete s.timerResults3[i];}s.index=next4(s);save();render();focusExercise2();}
let trainFlowBase4=train;train=function(){let s=initFlow4(),e=current(),html=trainFlowBase4();if(!s)return html;let groups=groups4(s),gidx=groups.findIndex(g=>g.id===e?.id),completed=s.queue.filter((q,i)=>done4(s,i)).length,pct=Math.round(100*completed/Math.max(1,s.queue.length));let dots=`<div class="exercise-nav4"><div class="row"><small>EXERCISES · ${Math.max(0,gidx+1)}/${groups.length}</small>${btn('Overview','overview4','quiet')}</div><div class="dots4">${groups.map((g,i)=>{let n=g.indices.filter(j=>done4(s,j)).length;return btn(`${i+1}<small>${n}/${g.indices.length}</small>`,'exercise4',i===gidx?'selected4':n===g.indices.length?'done4':s.flow4.deferred?.includes(g.id)?'deferred4':'',`data-id="${i}" aria-label="${esc(g.name)}"`)}).join('')}</div></div>`;if(!e)return dots+html;html=html.replace(/(<div class="bar"><span style="width:)[^%]+(%"><\/span><\/div>)/,(_,a,b)=>a+pct+b).replace(/(<small>)\d+%(<\/small>)/,(_,a,b)=>a+pct+'%'+b).replace('<h1 id="current-exercise">',dots+'<h1 id="current-exercise">');if(e.mode==='assist')html=html.replace(/(<input name="assistance"[^>]*?) required/,'$1').replace('<section class="panel"><form data-form="set">','<section class="panel"><form data-form="set">'+field('Resistance band(s), optional','bandNames','text',(s.logs.filter(l=>l.exerciseId===e.id&&l.mode==='assist').at(-1)||compareSets(e.name).filter(l=>l.mode==='assist').at(-1))?.bandNames||'', 'placeholder="e.g. Green medium + black light"')+'<small>Enter bands OR machine assistance in kg, not both.</small>');if(done4(s,s.index))html=html.replace(/<section class="panel"><form data-form="set">[\s\S]*?<\/form><\/section>/,'<section class="panel"><p>This set is already recorded or skipped. Open Overview to select another exercise.</p></section>');return html;};
document.addEventListener('click',ev=>{let b=ev.target.closest?.('button');if(!b)return;let a=b.dataset.action;if(a==='exercise4')selectGroup4(Number(b.dataset.id));if(a==='overview4'){let s=initFlow4(),d=document.createElement('dialog');d.className='sheet4';d.innerHTML='<h2>Workout overview</h2>'+groups4(s).map((g,i)=>btn(`${i+1}. ${esc(g.name)} · ${g.indices.filter(j=>done4(s,j)).length}/${g.indices.length}`,'exercise4','full',`data-id="${i}"`)).join('')+btn('Close','close4','full');document.body.append(d);d.showModal();d.addEventListener('click',x=>{if(x.target.closest('button'))d.close()});d.addEventListener('close',()=>d.remove(),{once:true})}});
let touch4=null;document.addEventListener('touchstart',ev=>{let t=ev.touches[0];if(tab!=='train'||!state.active||ev.target.closest('input,button,select,textarea,dialog,.dots4,details')||!t||t.clientX<28||t.clientX>window.innerWidth-28)return;touch4={x:t.clientX,y:t.clientY};},{passive:true});document.addEventListener('touchend',ev=>{if(!touch4)return;let t=ev.changedTouches[0],dx=t.clientX-touch4.x,dy=t.clientY-touch4.y;touch4=null;if(Math.abs(dx)>65&&Math.abs(dx)>1.5*Math.abs(dy)){let s=initFlow4(),g=groups4(s),i=g.findIndex(x=>x.id===current()?.id);selectGroup4(i+(dx<0?1:-1));}},{passive:true});document.addEventListener('touchcancel',()=>touch4=null,{passive:true});


let communityBase4=community22, communityStep4=0;
community22=function(s=null){let h=communityBase4(s);return h.replace(/(<details class="session-details3"[^>]*>)([\s\S]*?)(<\/details>)(<h2>Stations \(optional\)<\/h2>)([\s\S]*?)(<button class="primary full">SAVE ACTIVITY<\/button>)/,(_,a,b,c,d,e,f)=>`<div class="row"><small id="community-stage4">1 / 3 · Details</small>${btn('Back','community-prev4','quiet')}</div><div data-community-stage="0">${a.replace(/ open/g,'').replace('>',' open>')}${b}${c}</div><div data-community-stage="1" hidden>${d}${e}</div><div data-community-stage="2" hidden><h2>Review session</h2><div id="community-review4"></div>${f}</div>${btn('Continue','community-next4','primary full')}`);};
function showCommunityStep4(){let f=document.querySelector('form[data-form="community22"]');if(!f?.querySelectorAll)return;let stages=f.querySelectorAll('[data-community-stage]');if(!stages.length)return;stages.forEach(x=>x.hidden=Number(x.dataset.communityStage)!==communityStep4);f.querySelector('#community-stage4').innerHTML=['Details','Stations','Review'].map((name,i)=>`<span class="stage-node ${i===communityStep4?'stage-current':i<communityStep4?'stage-done':''}" ${i===communityStep4?'aria-current="step"':''}><b>${i<communityStep4?'✓':i+1}</b><small>${name}</small></span>`).join('');f.querySelector('[data-action=community-prev4]').hidden=communityStep4===0;f.querySelector('[data-action=community-next4]').hidden=communityStep4===2;f.querySelector('[data-action=community-next4]').textContent=communityStep4===0?'Continue to stations':'Review session';if(communityStep4===2){let fd=new FormData(f);f.querySelector('#community-review4').innerHTML=`<h3>${esc(fd.get('title'))}</h3><p>${esc(fd.get('date'))} · ${esc(fd.get('duration'))} min · RPE ${esc(fd.get('rpe')||'—')}</p>${fd.get('replacesPlan32')?`<p>Replaces ${esc(replacementLabel32({planId:fd.get('replacesPlan32')}))} · ${esc(fd.get('replacesDate32')||fd.get('date'))}</p>`:''}${readStationsBeta(fd).map(x=>`<div class="line"><b>${esc(x.name)}</b><p>${esc(stationTextBeta(x))}</p></div>`).join('')}`;}}
let renderCommunity4=render;render=function(){renderCommunity4();showCommunityStep4();};
document.addEventListener('click',ev=>{let b=ev.target.closest?.('button'),a=b?.dataset.action;if(a==='community-next4'||a==='community-prev4'){let f=b.closest('form');if(a==='community-next4'){let stage=f.querySelector('[data-community-stage="'+communityStep4+'"]');for(let input of stage.querySelectorAll('input,select,textarea'))if(!input.checkValidity()){input.reportValidity();return;}if(communityStep4===1&&readStationsBeta(new FormData(f)).some(x=>!x.name)){toast('Name every station or remove the empty row.');return;}}draft2();communityStep4=Math.max(0,Math.min(2,communityStep4+(a==='community-next4'?1:-1)));showCommunityStep4();window.scrollTo(0,0);}if(a==='community'){communityStep4=0;showCommunityStep4();}});
// Personal band catalogue; band names remain exportable text for compatibility.
parent3.equipment4='more';pages3.equipment4=()=>title3('My resistance bands')+panel(form('equipment4',field('Band name','band','text','','required maxlength="80"')+field('Colour / brand / resistance range (optional)','description','text','', 'maxlength="120"')+select22('Band indicator','bandColor',Object.entries(bandColorsRC2).map(([k,v])=>[k,v[0]]),'neutral')+'<button class="primary full">Add band</button>'))+panel((state.settings.bands4||[]).map((b,i)=>`<div class="row band-library-row"><span><i class="band-swatch" style="--band-color:${bandColorsRC2[bandColorRC2(b.color)][1]}" aria-hidden="true"></i><b>${esc(b.name)}</b><br><small>${esc(b.description)}</small></span>${btn('Remove','band-remove4','quiet',`data-id="${i}"`)}</div>`).join('')||'<p>No personal bands added.</p>');
let settingsEquipment4=pages3.settings3;pages3.settings3=()=>settingsEquipment4()+go3('Equipment','equipment4','Personal resistance bands');
let bandTrain4=train;train=function(){let h=bandTrain4();if(current()?.mode==='assist'&&state.settings.bands4?.length)h=h.replace('<small>Enter bands OR machine assistance in kg, not both.</small>',`<div class="pillrow">${state.settings.bands4.map((b,i)=>btn(`<i class="band-swatch" style="--band-color:${bandColorsRC2[bandColorRC2(b.color)][1]}" aria-hidden="true"></i>${esc(b.name)}`,'band-pick4','quiet',`data-id="${i}"`)).join('')}</div><small>Tap bands to add or remove. Enter bands OR machine assistance in kg, not both.</small>`);return h;};
document.addEventListener('submit',ev=>{let f=ev.target;if(f.dataset.form!=='equipment4')return;ev.preventDefault();let fd=new FormData(f),name=String(fd.get('band')).trim();if(!name||name.includes(' + '))return;state.settings.bands4??=[];if(state.settings.bands4.some(b=>b.name===name)){toast('Band already exists');return;}state.settings.bands4.push({name,description:String(fd.get('description')||''),color:bandColorRC2(fd.get('bandColor'))});save();render();});
document.addEventListener('click',ev=>{let b=ev.target.closest?.('button'),a=b?.dataset.action;if(a==='band-remove4'){state.settings.bands4.splice(Number(b.dataset.id),1);save();render();}if(a==='band-pick4'){let input=document.querySelector('[name=bandNames]'),name=state.settings.bands4[Number(b.dataset.id)]?.name;if(!input||!name)return;let list=input.value.split(' + ').filter(Boolean);input.value=(list.includes(name)?list.filter(n=>n!==name):[...list,name]).join(' + ');if(input.value)document.querySelector('[name=assistance]').value='';input.dispatchEvent(new Event('input',{bubbles:true}));}});


// RC1: final usability layer. All milestones are derived from recorded data, never from volume targets.
parent3.milestones4='progress';
function milestoneData4(){let logs=state.sessions.filter(s=>s.logs?.some(l=>!l.warmup)),skills=Object.entries(SKILLS).flatMap(([cat,names])=>names.map(n=>cat+':'+n)),ach=skills.filter(k=>state.skills[k]==='achieved').length;return [{name:'First session logged',earned:state.sessions.length+state.runs.length>0,detail:'Record a completed activity.'},{name:'Strength foundation',earned:logs.some(s=>s.category==='Strength'),detail:'Record a strength session.'},{name:'Skill discovery',earned:ach>0,detail:'Mark a demonstrated skill achieved.'},{name:'Skill practice',earned:state.skillLogs.length>0||linkedSkillAttempts34().length>0,detail:'Record a skill attempt.'},{name:'Recovery awareness',earned:state.checkins.some(c=>[c.energy,c.recovery,c.sleep,c.soreness].some(Number.isFinite)),detail:'Record a recovery check-in.'},{name:'Mobility practice',earned:state.sessions.some(s=>['Mobility','Core'].includes(s.category)),detail:'Record a mobility or core session.'}];}
pages3.milestones4=()=>{let m=milestoneData4();return title3('Milestones','ATHLETE JOURNEY')+panel(`<div class="metric journey4"><small>Personal milestones</small><b>${m.filter(x=>x.earned).length}/${m.length}</b><div class="bar"><span style="width:${100*m.filter(x=>x.earned).length/m.length}%"></span></div></div><p>Celebrate skills, learning and recovery. No streaks or pressure to add sessions.</p>`)+m.map(x=>`<section class="panel${x.earned?' milestone-earned':''}"><div class="row"><b class="achievement-name"><span class="achievement-emblem" aria-hidden="true">${x.earned?'✓':['↗','◇','✧','◎','♡','∿'][m.indexOf(x)]}</span>${esc(x.name)}</b><small class="achievement-label">${x.earned?'Achieved':'Not yet logged'}</small></div><small>${esc(x.detail)}</small></section>`).join('');};
let progressRC=progress;progress=function(){return progressRC().replace("<b>Training trend</b>","<b>Training trend · min</b>").replace("<button type=\"button\" class=\"\" data-action=\"history\" >Training history</button>","<button type=\"button\" class=\"\" data-action=\"history\" >Training history</button>")+go3('Milestones','milestones4','Athlete journey');};
let restoreRC=restore;restore=function(){let c=[...state.checkins].filter(x=>[x.energy,x.recovery,x.sleep,x.soreness,x.backTension].some(Number.isFinite)||x.complaints).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);return restoreRC()+`<small>Latest recovery check-in: ${esc(c?.date||'—')}</small>${c?.complaints?panel(`<b>Reported complaints</b><p>${esc(c.complaints)}</p>`):''}`;};
// Add date and category filters without destroying the journal route or the source records.
let journalRC=historyView;historyView=function(){return journalRC().replace('<div id="journal-list4">','<div class="grid"><label>Category<select id="journal-category4"><option value="">All</option>'+['Strength','Athletic','Running','Combat','Mobility','Core'].map(c=>`<option>${c}</option>`).join('')+'</select></label><label>Month<input type="month" id="journal-month4"></label></div><div id="journal-list4">');};
function filterJournalRC(){let q=document.querySelector('#journal-search4')?.value.toLowerCase()||'',cat=document.querySelector('#journal-category4')?.value||'',month=document.querySelector('#journal-month4')?.value||'';document.querySelectorAll('.journal4').forEach(b=>{let s=state.sessions.find(x=>x.id===b.dataset.id)||state.runs.find(x=>x.id===b.dataset.id),c=s?.category||'Running';b.hidden=!b.textContent.toLowerCase().includes(q)||!!cat&&c!==cat||!!month&&!s?.date.startsWith(month);});}
document.addEventListener('input',e=>{if(['journal-search4','journal-category4','journal-month4'].includes(e.target.id))filterJournalRC()});document.addEventListener('change',e=>{if(['journal-category4','journal-month4'].includes(e.target.id))filterJournalRC()});
// Exercise navigation: temporary deferral is not a skipped/completed set. Reopening skipped steps is explicit.
let trainRC=train;train=function(){let h=trainRC(),s=state.active,e=current();if(!s||!e)return h;let gs=groups4(s),gidx=gs.findIndex(g=>g.id===e.id);h=h.replace('<div class="dots4">','<div class="dots4" aria-label="Exercise navigation">');h=h.replace('<div class="workcontrols3">',btn('Transition · '+prefs2().transitionSeconds+'s','transition32','quiet full')+`<div class="row nav-arrows4">${btn('‹ Previous','prev-exercise4','quiet',gidx===0?'disabled':'')}${btn('Do later','defer4','quiet')}${btn('Next ›','next-exercise4','quiet',gidx===gs.length-1?'disabled':'')}</div><div class="workcontrols3">`);if(s.flow4.skipped.includes(s.index))h=h.replace('This set is already recorded or skipped. Open Overview to select another exercise.','This set was skipped. '+btn('Reopen skipped set','reopen4','full'));if(e.mode.startsWith('time')&&/prep|mobility|cooldown|restore|stretch/i.test(e.block+' '+e.name)){h=h.replace(/<label>RIR \(optional\)<div class="stepper3">[\s\S]*?<\/div><\/div><\/label>/,'').replace(/<label><input type="checkbox" name="warmup">Warm-up set \(does not advance\)<\/label>/,'');}return h;};
document.addEventListener('click',ev=>{let b=ev.target.closest?.('button'),a=b?.dataset.action;if(!['prev-exercise4','next-exercise4','defer4','reopen4'].includes(a))return;let s=initFlow4();if(!s||!current())return;let g=groups4(s),i=g.findIndex(x=>x.id===current().id);if(a==='reopen4'){let q=s.queue[s.index];s.flow4.skipped=s.flow4.skipped.filter(j=>j!==s.index);let j=s.skipped.findIndex(x=>x.exerciseId===q.exerciseId&&x.set===q.set);if(j>=0)s.skipped.splice(j,1);save();render();return;}if(a==='defer4'){if(state.timer?.label==='WORK TIMER'){toast('Finish or stop the work timer first.');return;}s.flow4.deferred??=[];if(!s.flow4.deferred.includes(current().id))s.flow4.deferred.push(current().id);let next=g.slice(i+1).concat(g.slice(0,i)).find(x=>x.indices.some(j=>!done4(s,j)));if(next)selectGroup4(g.indexOf(next));else{save();toast('No other open exercise.');}return;}selectGroup4(i+(a==='prev-exercise4'?-1:1));});
// Theme and compact live header; do not hide the navigation's Back action.
let renderRC=render;render=function(){renderRC();if(document.body?.classList)document.body.classList.toggle('live-active4',tab==='train'&&!!current());};
// Keep current community wizard page and draft across rerenders; native Back closes a step first.
// A new entry starts with Details; a restored draft can be continued after opening Stations.


function assistanceUIRC(){let f=document.querySelector('form[data-form=set]');if(!f?.querySelector)return;let kg=f.querySelector('[name=assistance]'),band=f.querySelector('[name=bandNames]');if(!kg||!band)return;let mode=document.createElement('label');mode.innerHTML='<span>Assistance type</span><select id="assist-mode4"><option value="bands">Resistance bands</option><option value="machine">Assisted machine (kg)</option></select>';let bandLabel=band.closest('label'),kgLabel=kg.closest('label'),pills=f.querySelector('.pillrow'),help=[...f.querySelectorAll('small')].find(x=>x.textContent.includes('Enter bands OR machine assistance'));if(!bandLabel||!kgLabel)return;bandLabel.before(mode);let select=mode.querySelector('select');select.value=band.value||!kg.value&&state.settings.bands4?.length?'bands':'machine';function sync(){let isBand=select.value==='bands';bandLabel.hidden=!isBand;band.disabled=!isBand;kgLabel.hidden=isBand;kg.disabled=isBand;if(pills)pills.hidden=!isBand;if(help){help.textContent=isBand?'Select one or more personal bands, or enter your own.':'Record the machine assistance setting.';}if(pills){let selected=band.value.split(' + ');pills.querySelectorAll('button').forEach(b=>{let yes=selected.includes(state.settings.bands4[Number(b.dataset.id)]?.name);b.classList.toggle('band-selected4',yes);b.setAttribute('aria-pressed',String(yes));});}}select.addEventListener('change',()=>{if(select.value==='bands')kg.value='';else band.value='';sync()});band.addEventListener('input',sync);sync();}
let renderAssistanceRC=render;render=function(){renderAssistanceRC();if(tab==='train'&&typeof document.createElement==='function')assistanceUIRC();if(document.body?.dataset)document.body.dataset.page=tab;};


/* RC2 Signature — presentation, existing records remain source of truth */
const signaturePathsRC2=[
'M7 20V4h12l-3 5 3 5H7',
'M3 9v6m4-9v12m10-12v12m4-9v6M7 12h10',
'M12 21V4m0 9L5 6m7 7 7-7',
'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18m0 5a4 4 0 1 0 0 8 4 4 0 1 0 0-8',
'M2 12h5l3-7 4 14 3-7h5',
'M3 17c4-13 6-13 9-5s5 8 9-5'
];
function signatureBadgeRC2(i,earned){return `<span class="signature-badge ${earned?'earned':''}" aria-hidden="true"><svg viewBox="0 0 48 52" focusable="false"><path class="badge-shell" d="M24 2 45 14v24L24 50 3 38V14Z"/><path class="badge-core" d="M24 7 40 17v18L24 45 8 35V17Z"/><g transform="translate(12 14)"><path class="badge-symbol" d="${signaturePathsRC2[i]}"/></g></svg></span>`;}
let signatureKnownRC2=null,signaturePendingRC2=new Set();
function observeSignatureRC2(){let currentMilestones=milestoneData4().map(x=>!!x.earned);if(signatureKnownRC2){currentMilestones.forEach((v,i)=>{if(v&&!signatureKnownRC2[i])signaturePendingRC2.add(i);if(!v)signaturePendingRC2.delete(i);});}signatureKnownRC2=currentMilestones;}
// Legacy in-memory unlock observer retired; durable achievement records are saved atomically below.
pages3.milestones4=()=>{let m=milestoneData4(),count=m.filter(x=>x.earned).length;return title3('Milestones','TITANIUM COLLECTION')+panel(`<div class="journey-heading"><div><small>PERSONAL MILESTONES</small><div class="big">${count}<small> / ${m.length}</small></div></div>${signatureBadgeRC2(0,count===m.length)}</div><div class="bar"><span style="width:${100*count/m.length}%"></span></div><p>Celebrate skills, learning and recovery. No streaks or pressure to add sessions.</p>`)+`<div class="signature-collection">${m.map((x,i)=>`<section class="panel signature-achievement ${x.earned?'milestone-earned':''} ${signaturePendingRC2.has(i)&&x.earned?'signature-reveal':''}" data-signature-index="${i}">${signatureBadgeRC2(i,x.earned)}<div><h3>${esc(x.name)}</h3><small>${esc(x.detail)}</small><span class="achievement-label">${x.earned?'✓ Achieved':'Not yet logged'}</span></div></section>`).join('')}</div>`;};
parent3.journeyRC2='progress';
pages3.journeyRC2=()=>{const m=milestoneData4(),cats=Object.entries(SKILLS),total=cats.reduce((a,[k,v])=>a+v.length,0),ach=cats.reduce((a,[k,v])=>a+v.filter(n=>state.skills[k+':'+n]==='achieved').length,0),week=weekNumber(),activities=state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)&&s.date>=state.seasonStart&&s.date<=today()).length+state.runs.filter(s=>actualRecord36(s)&&s.date>=state.seasonStart&&s.date<=today()).length;return title3('Athlete journey','ENGINEERED FOR PROGRESSION')+panel(`<div class="journey-heading"><div><small>SEASON PROGRESS</small><div class="big">Week ${week}</div><p>${esc(phase(week))} · Started ${esc(state.seasonStart)}</p></div><span class="journey-mark" aria-hidden="true">//</span></div><div class="season-track" aria-label="Week ${week} of the original twelve-week season">${Array.from({length:12},(_,i)=>`<span class="${i+1===week?'current':i+1<week?'elapsed':''}">${String(i+1).padStart(2,'0')}</span>`).join('')}</div><small>Calendar progress, not a training completion score.</small>`)+`<div class="grid three">${metric3('Activities',activities)}${metric3('Skills',ach+'/'+total)}${metric3('Milestones',m.filter(x=>x.earned).length+'/'+m.length)}</div>`+panel(`<h2>Achievement collection</h2><div class="journey-emblems">${m.map((x,i)=>`<div>${signatureBadgeRC2(i,x.earned)}<small>${esc(x.name)}</small><span class="sr-only">${x.earned?'Achieved':'Not yet logged'}</span></div>`).join('')}</div>`+go3('View milestones','milestones4'))+go3('Visual skill tree','skills3','Practice and mastery')+go3('Performance reviews','reviews3','Week and season')+btn('Training journal','history','full');};
let signatureProgressRC2=progress;progress=function(){return signatureProgressRC2()+go3('Athlete journey','journeyRC2','Season · skills · milestones')};
// Viewing the collection must not consume unacknowledged unlocks.


/* RC2 optional personal context; additive fields, no schema migration */
const bandColorsRC2={neutral:['Unspecified','#899592'],black:['Black','#252729'],gray:['Gray','#a3acb0'],white:['White','#f0f0ed'],yellow:['Yellow','#d7b844'],red:['Red','#b63c47'],green:['Green','#62966b'],blue:['Blue','#547ca9'],purple:['Purple','#8968a1'],pink:['Pink','#d28ba9'],orange:['Orange','#cc7849']};
function bandColorRC2(v){return Object.hasOwn(bandColorsRC2,String(v))?String(v):'neutral'}
function bodyGoalRC2(){let v=state.settings?.bodyGoalRC2;return Number.isFinite(v)&&v>0?v:null}
const bodyRegionsRC2=['Neck','Shoulder','Upper back','Lower back','Elbow / wrist','Hip','Knee','Ankle / foot','Other'];
const bodySymptomsRC2=['Pain','Tension','Stiffness','Soreness','Other'];
function readBodyRC2(fd){let rows=[];for(let i=0;i<3;i++){let region=String(fd.get('bodyRegion'+i)||''),symptom=String(fd.get('bodySymptom'+i)||''),side=String(fd.get('bodySide'+i)||''),raw=fd.get('bodyIntensity'+i),intensity=raw==null||raw===''?null:Number(raw);if(bodyRegionsRC2.includes(region)&&bodySymptomsRC2.includes(symptom))rows.push({region,symptom,side:['Left','Right','Both','Not applicable'].includes(side)?side:'Not applicable',intensity:Number.isInteger(intensity)&&intensity>=0&&intensity<=10?intensity:null});}return rows;}
let bodyCheckRC2=checkin;checkin=function(){return bodyCheckRC2().replace('<label>Other symptoms / complaints (optional)',`<details class="body-check-rc2"><summary>Body check · optional</summary><p>Record up to three areas. Leave unused entries blank. This is a symptom log, not a diagnosis.</p>${Array.from({length:3},(_,i)=>`<div class="body-region-rc2"><small>AREA ${i+1}</small>${select22('Body area','bodyRegion'+i,[['','Not recorded'],...bodyRegionsRC2.map(v=>[v,v])],'')}${select22('Symptom','bodySymptom'+i,[['','Not recorded'],...bodySymptomsRC2.map(v=>[v,v])],'')}${select22('Side','bodySide'+i,['Not applicable','Left','Right','Both'].map(v=>[v,v]),'Not applicable')}${field('Intensity (0–10, optional)','bodyIntensity'+i,'number','','min="0" max="10" step="1"')}</div>`).join('')}</details><label>Other symptoms / complaints (optional)`);};
document.addEventListener('submit',ev=>{let f=ev.target;if(f.dataset.form!=='bodygoalRC2')return;ev.preventDefault();let raw=new FormData(f).get('goal');if(raw==='')delete state.settings.bodyGoalRC2;else{let v=Number(raw);if(!Number.isFinite(v)||v<1)return;state.settings.bodyGoalRC2=v;}if(save()){render();toast('Personal reference saved')}});
let bodyRestoreRC2=restore;restore=function(){let c=[...state.checkins].filter(x=>Array.isArray(x.bodySymptoms)&&x.bodySymptoms.length&&x.date<=today()).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);return bodyRestoreRC2()+(c?panel(`<h2>Recorded body symptoms</h2><small>${esc(c.date)}</small>${c.bodySymptoms.map(x=>`<div class="line"><b>${esc(x.region)} · ${esc(x.symptom)}</b><p>${esc(x.side)} · Intensity ${x.intensity==null?'—':esc(x.intensity)+'/10'}</p></div>`).join('')}`):'');};

function signaturePRsRC2(session,history){
 const best=new Map(), candidates=new Map();
 function collect(l,map){
 if(!l||l.warmup!==false||l.mode!=='weight'||!l.equipmentId||!l.convention||typeof l.name!=='string'||!Number.isFinite(l.weight)||l.weight<=0||!Number.isInteger(l.reps)||l.reps<=0||l.right!=null||l.assistance!=null||l.bandNames)return;
 for(const [metric,fixed,value] of [['load',l.reps,l.weight],['reps',l.weight,l.reps]]){
 const key=JSON.stringify([l.exerciseKey||l.name,l.equipmentId||null,l.convention,metric,fixed]),old=map.get(key);
 if(!old||value>old.value)map.set(key,{name:l.name,metric,fixed,value,convention:l.convention});
 }}
 for(const h of history)if(h.id!==session.id&&h.date<=session.date&&actualRecord36(h)&&!isTestSession31(h))for(const l of h.logs||[])if(h.planId!=='community'||l.communitySet39?.confirmed===true)collect(l,best);
 if(!isTestSession31(session)&&actualRecord36(session))for(const l of session.logs||[])if(session.planId!=='community'||l.communitySet39?.confirmed===true)collect(l,candidates);
 return [...candidates].filter(([k,v])=>best.has(k)&&v.value>best.get(k).value).map(([k,v])=>({...v,previous:best.get(k).value}));
}
let pendingPRRC2=[];
function showPRRC2(){if(!pendingPRRC2.length)return '';const rows=pendingPRRC2;return '<section class="panel pr-signature-rc2" role="status"><small>ASCEND // PERSONAL RECORD</small><h2>New personal best</h2>'+rows.map(v=>'<div class="line"><b>'+esc(v.name)+'</b><p>'+esc(v.metric==='load'?fmt(v.previous)+' → '+fmt(v.value)+' kg · '+v.fixed+' reps':v.previous+' → '+v.value+' reps · '+fmt(v.fixed)+' kg')+'</p><small>'+esc(v.convention)+'</small></div>').join('')+'<p>Compared with your recorded matching sets. No extra volume required.</p>'+btn('Dismiss','dismiss-pr-rc2','full')+'</section>';}
let prHistoryRC2=historyView;historyView=function(){return showPRRC2()+prHistoryRC2();};
document.addEventListener('click',ev=>{if(ev.target.closest?.('[data-action="dismiss-pr-rc2"]')){pendingPRRC2=[];render();}});


/* Signature entry and mobile overview refinement */
// ASCEND home is the permanent history root, not an onboarding screen.
pages3.welcomeRC2=()=>`<section class="entry-hero" aria-labelledby="ascend-home-title"><div class="entry-chrome" aria-hidden="true"></div><div class="entry-copy"><small>HYBRID ATHLETE SYSTEM</small><h1 id="ascend-home-title">Built to<br>ascend<span>.</span></h1><p>Train with structure. Recover with intent. Ascend with proof.</p><span class="entry-caption">ATHLETE DASHBOARD <span aria-hidden="true">↗</span></span></div><button class="entry-hero-hit37" type="button" data-action="entry-route-rc2" data-id="today" aria-label="Built to ascend — open Today dashboard"></button></section>${state.active?btn('Resume '+esc(state.active.title),'entry-route-rc2','primary full entry-resume37','data-id="train"'):''}<div class="entry-pillars">${[['train','Train','Workouts & live tracking'],['progress','Progress','Strength, skills & records'],['restore','Recover','Check in, move & restore']].map(([id,n,d])=>`<button data-action="entry-route-rc2" data-id="${id}" class="entry-pillar"><span aria-hidden="true">${NAV.find(x=>x[0]===id)[1]}</span><b>${n}</b><small>${d}</small></button>`).join('')}</div>`;
let entryRenderRC2=render;render=function(){entryRenderRC2();let welcome=tab==='welcomeRC2';document.body.classList.toggle('entry-open',welcome);$('#nav').hidden=welcome;if(welcome)$('#back').hidden=depthBeta===0;};
let entryRouteRC2=drawRouteBeta;drawRouteBeta=function(r){entryRouteRC2(r);if(r.tab==='welcomeRC2')$('#back').hidden=depthBeta===0;};
function enterSignatureRC2(dest){navigate(dest==='train'&&!state.active?'library':dest);}
document.addEventListener('click',ev=>{let b=ev.target.closest?.('[data-action="entry-route-rc2"],[data-action="entry-open-rc2"]');if(!b)return;if(b.dataset.action==='entry-open-rc2')navigate('welcomeRC2');else if(['today','train','progress','restore'].includes(b.dataset.id))enterSignatureRC2(b.dataset.id);});

const ASCEND_BUILD32='ascendbeta-3.1-beta5-matcha-008';
let updateBusy32=false;
function workerBuild32(worker){
 return new Promise(resolve=>{
  if(!worker||typeof MessageChannel==='undefined'){resolve(null);return;}
  const ch=new MessageChannel(),timeout=setTimeout(()=>{ch.port1.close();resolve(null)},1500);
  ch.port1.onmessage=e=>{clearTimeout(timeout);ch.port1.close();resolve(e.data?.build||null)};
  try{worker.postMessage({type:'ASCEND_BUILD'},[ch.port2]);}catch{clearTimeout(timeout);ch.port1.close();resolve(null)}
 });
}
async function checkUpdate32(manual=false){
 if(updateBusy32||!navigator.onLine||!navigator.serviceWorker||startupFault)return;
 updateBusy32=true;
 try{
  const reg=await navigator.serviceWorker.getRegistration();
  if(!reg){if(manual)toast('Offline service is not available.');return;}
  await reg.update();
  const build=await workerBuild32(navigator.serviceWorker.controller);
  if(manual){
   if(build&&build!==ASCEND_BUILD32){
    if(state.active){toast('Update ready. Finish or safely leave your session before reloading.');}
    else if(confirm('Update ready. Reload ASCEND now?')){if(save())location.reload();}
   }else if(reg.installing||reg.waiting){toast('Update installing. Recheck after installation.');}
   else toast('No newer version detected.');
  }
 }catch{if(manual)toast('Update check unavailable. Check your internet connection.');}
 finally{updateBusy32=false;}
}
let entryMoreRC2=more;more=function(){return entryMoreRC2()+btn('Check for updates','check-update32','quiet full')+'<small>Design preview · Atlas</small>'+btn('ASCEND Home','entry-open-rc2','quiet full');};
document.addEventListener('click',ev=>{if(ev.target.closest?.('[data-action=check-update32]'))checkUpdate32(true);});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate32();});
window.addEventListener('online',()=>checkUpdate32());
let mobileDashboardRC2=dashboard;dashboard=function(){let h=mobileDashboardRC2();h=h.replace('<div class="row"><b>This week</b>','<div class="row overview-heading"><b>This week</b>');return h.replace('Beta · copied or test data only.','Beta · copied or test data only.');};
let mobileLibraryRC2=library;library=function(){return mobileLibraryRC2().replace('Strength modules','Lower & upper body · hypertrophy').replace('Athletic modules','Power, speed & conditioning').replace('Combat module','Boxing, kickboxing & Muay Thai');};
let mobileTrainRC2=train;train=function(){let h=mobileTrainRC2();return state.active?h:h.replace('<h1>No active workout</h1>','<div class="train-empty-mark" aria-hidden="true">//</div><h1>Ready when you are.</h1>').replace('Choose your next session from the library.','No active workout. Choose a session or log a completed activity.');};
let motionToastRC2=toast;toast=function(msg){motionToastRC2(msg);let el=$('#toast');el.classList.remove('toast-arrive-rc2');void el.offsetWidth;el.classList.add('toast-arrive-rc2');};
let prSeenRC2=false;let prRenderRC2=showPRRC2;showPRRC2=function(){let h=prRenderRC2();if(!h){prSeenRC2=false;return h;}if(prSeenRC2)return h.replace('pr-signature-rc2','pr-signature-rc2 pr-static-rc2');prSeenRC2=true;return h;};


/* Mobile interaction refinement */
let mobileProgressFinal=progress;progress=function(){let h=mobileProgressFinal();return h.replace(/(<div class="grid compact3">)(?=<button[^>]*data-id="strength3")/,'<h2 class="overview-section-rc2">Explore performance</h2>$1').replace(/(<button[^>]*data-id="journeyRC2")/,'<h2 class="overview-section-rc2">Your development</h2>$1');};
let mobileRestoreFinal=restore;restore=function(){return mobileRestoreFinal().replace('Restore &amp; Recover</h1>','Restore &amp; Recover</h1><p class="overview-intro-rc2">Check in with your body. Choose recovery according to how you feel.</p>');};
let mobileRenderFinal=render;render=function(){mobileRenderFinal();const main=$('#app');if(!main)return;main.querySelectorAll('form[data-form="start"], form[data-form="community22"], form[data-form="checkin"]').forEach(f=>f.classList.add('mobile-flow-rc2'));};
function syncKeyboardRC2(){const v=window.visualViewport;document.body.classList.toggle('keyboard-open-rc2',!!v&&window.innerHeight-v.height>120&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''));}

/* Equipment settings: profile identity and convention are immutable; edit label or step. */
let equipmentPage31=pages3.equipment4;
pages3.equipment4=()=>equipmentPage31()+panel('<h2>Equipment profiles</h2>'+ (equipmentList31().map(p=>form('equipmentEdit31','<input type="hidden" name="profile" value="'+esc(p.id)+'"><b>'+esc(p.exerciseName||p.exerciseKey)+'</b><small>'+esc(p.convention)+'</small>'+field('Device / setup name','name','text',p.name,'required maxlength="80"')+field('Weight step (kg)','step','number',p.step,'required min="0.001" step="any"')+'<button class="full">Save profile</button>')).join('')||'<p>Profiles are created when you first log a weighted exercise.</p>')+'<small>For a different weight convention or device, create a new profile during training.</small>');
document.addEventListener('submit',ev=>{if(ev.target.dataset.form!=='equipmentEdit31')return;ev.preventDefault();const fd=new FormData(ev.target),p=equipmentList31().find(x=>x.id===fd.get('profile')),name=String(fd.get('name')||'').trim(),step=Number(fd.get('step'));if(!p||!name||name.length>80||!Number.isFinite(step)||step<=0||equipmentList31().some(x=>x.id!==p.id&&x.exerciseKey===p.exerciseKey&&x.name.toLowerCase()===name.toLowerCase())){toast('Invalid or duplicate equipment profile.');return;}p.name=name;p.step=step;save();render();toast('Equipment profile saved');});
document.addEventListener('change',ev=>{const f=ev.target.closest?.('form[data-form=set]');if(f&&(ev.target.name==='equipment31'||ev.target.id==='assist-mode4'))syncEquipment31(f,true);});
let equipmentRender31=render;render=function(){equipmentRender31();if(tab==='train'){syncEquipment31(document.querySelector('form[data-form=set]'));centerExercise32(false);updateSessionClock32();}};

document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action=transition32]');if(!b||!state.active)return;
 if(state.timer?.label==='WORK TIMER'&&!state.timer.alerted){toast('Finish or stop the work timer first.');return;}
 if(state.timer&&!state.timer.alerted&&!confirm('Replace the current timer with a transition timer?'))return;
 startTimer(prefs2().transitionSeconds,'TRANSITION TIMER');
});
// Exercise Library: local catalogue and user-defined profiles. No media requests or personal data upload.
const exerciseModes33=['weight','weightSide','assist','reps','side','time','timeSide','distance','carry'];
const normalizeExercise33=v=>String(v||'').trim().normalize('NFKC').toLowerCase();
function validCustomExercises33(items){
 if(items==null)return true;
 if(!Array.isArray(items)||items.length>2000)return false;
 const ids=new Set(),names=new Set(EXERCISE_CATALOG33.map(e=>normalizeExercise33(e.name)));
 for(const e of items){
  if(!e||typeof e.id!=='string'||!/^custom-ex-[a-zA-Z0-9-]+$/.test(e.id)||ids.has(e.id)||typeof e.name!=='string'||!e.name.trim()||e.name.length>100||names.has(normalizeExercise33(e.name)))return false;
  if(!['pattern','muscles','equipment','difficulty','description'].every(k=>typeof e[k]==='string'&&e[k].length<2001)||!e.pattern.trim()||!e.muscles.trim()||!e.equipment.trim()||!['Beginner','Intermediate','Advanced','Not classified'].includes(e.difficulty)||!exerciseModes33.includes(e.mode)||!Array.isArray(e.disciplines)||e.disciplines.length!==1||!['Strength','Athletic','Combat','Mobility','Core','Calisthenics','Endurance','Other'].includes(e.disciplines[0]))return false;
  ids.add(e.id);names.add(normalizeExercise33(e.name));
 }
 return true;
}
function exerciseCatalog33(){
 const local=state.settings?.customExercises33;
 return EXERCISE_CATALOG33.concat(validCustomExercises33(local)&&Array.isArray(local)?local.map(e=>({...e,slots:[],custom:true})):[]);
}
function exerciseProfile33(id){return exerciseCatalog33().find(e=>e.id===id);}
function exerciseByName33(name){return exerciseCatalog33().find(e=>normalizeExercise33(e.name)===normalizeExercise33(name));}
function exerciseFilter33(filters={}){
 const q=normalizeExercise33(filters.q);
 return exerciseCatalog33().filter(e=>
 (!q||normalizeExercise33([e.name,e.pattern,e.muscles,e.equipment,...e.disciplines].join(' ')).includes(q))&&
 (!filters.muscle||e.muscles.split(' / ').includes(filters.muscle))&&
 (!filters.equipment||e.equipment.split(' / ').includes(filters.equipment))&&
 (!filters.discipline||e.disciplines.includes(filters.discipline))&&
 (!filters.difficulty||e.difficulty===filters.difficulty)&&
 (!filters.pattern||e.pattern===filters.pattern)
 ).sort((a,b)=>a.name.localeCompare(b.name,'en'));
}
let filters33={q:'',muscle:'',equipment:'',discipline:'',difficulty:'',pattern:''};
function exerciseRows33(items){
 return '<p class="catalog-count33">'+items.length+' exercises</p>'+ (items.map(e=>btn(thumb44(e)+'<span class="exercise-row-copy44"><b>'+esc(e.name)+'</b><small>'+esc(e.muscles+' · '+e.equipment)+'</small></span><span class="row-arrow44" aria-hidden="true">›</span>','exercise-guide33','listbutton exercise-result33 atlas-exercise44','data-id="'+esc(e.id)+'"')).join('')||'<p>No matching exercise. Change filters or add your own exercise.</p>');
}
function exerciseLibrary33(){
 const all=exerciseCatalog33(),values=(field,split=false)=>[...new Set(all.flatMap(e=>Array.isArray(e[field])?e[field]:split?e[field].split(' / '):[e[field]]))].filter(Boolean).sort(),options=(field,split=false)=>[['','All'],...values(field,split).map(v=>[v,v])];
 return title3('Exercise Library','ASCEND / MOVEMENT INDEX')+
 '<div class="row"><small>'+all.length+' local exercise profiles</small>'+btn('Add exercise','route3','quiet','data-id="customExercise33"')+'</div>'+
 '<form id="exercise-filters33" role="search">'+field('Search exercises','q','search',filters33.q,'placeholder="e.g. hip thrust, pull-up" autocomplete="off"')+
 '<details '+(Object.keys(filters33).some(k=>k!=='q'&&filters33[k])?'open':'')+'><summary>Filter exercises</summary><div class="grid">'+
 select22('Muscle group','muscle',options('muscles',true),filters33.muscle)+select22('Equipment','equipment',options('equipment',true),filters33.equipment)+select22('Discipline','discipline',options('disciplines'),filters33.discipline)+select22('Difficulty','difficulty',options('difficulty'),filters33.difficulty)+select22('Movement pattern','pattern',options('pattern'),filters33.pattern)+'</div>'+btn('Reset filters','reset-exercises33','quiet full')+'</details></form>'+
 '<div id="exercise-results33">'+exerciseRows33(exerciseFilter33(filters33))+'</div>';
}
function updateExerciseFilters33(f){
 const fd=new FormData(f),next=Object.fromEntries(Object.keys(filters33).map(k=>[k,String(fd.get(k)||'')]));
 // A search field emits change on blur before the clicked result receives click.
 // Do not replace result nodes unless the actual filter values have changed.
 if(Object.keys(next).every(k=>next[k]===filters33[k]))return;
 filters33=next;
 const results=document.querySelector('#exercise-results33');if(results)results.innerHTML=exerciseRows33(exerciseFilter33(filters33));
}
function customExerciseForm33(){
 const options=a=>a.map(v=>[v,v]);
 return title3('Add your exercise','LOCAL EXERCISE PROFILE')+panel(form('customExercise33',
 field('Exercise name','name','text','','required maxlength="100"')+
 field('Primary muscles','muscles','text','','required maxlength="100" placeholder="e.g. Glutes / hamstrings"')+
 field('Equipment','equipment','text','','required maxlength="100"')+
 field('Movement pattern','pattern','text','','required maxlength="100"')+
 select22('Discipline','discipline',options(['Strength','Athletic','Combat','Mobility','Core','Calisthenics','Endurance','Other']),'Strength')+
 select22('Difficulty','difficulty',options(['Not classified','Beginner','Intermediate','Advanced']),'Not classified')+
 select22('Tracking','mode',[['weight','Weight + reps'],['weightSide','Weight + reps per side'],['assist','Assistance + reps'],['reps','Reps'],['side','Reps per side'],['time','Seconds'],['timeSide','Seconds per side'],['distance','Distance'],['carry','Load + distance']],'reps')+
 '<label>Personal instructions (optional)<textarea name="description" maxlength="2000"></textarea></label><button class="primary full" type="submit">SAVE EXERCISE</button>'));
}
function saveCustomExercise33(fd){
 const val=k=>String(fd.get(k)||'').trim();
 const e={id:'custom-ex-'+uid(),name:val('name'),muscles:val('muscles'),equipment:val('equipment'),pattern:val('pattern'),difficulty:val('difficulty'),disciplines:[val('discipline')],mode:val('mode'),description:val('description')};
 const list=[...(state.settings.customExercises33||[]),e];
 if(!validCustomExercises33(list)){toast('Invalid or duplicate exercise. Check the name and required fields.');return null;}
 state.settings.customExercises33=list;if(!save())return null;return e;
}
function exerciseHistory33(e){
 return state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)).flatMap(s=>s.logs.filter(l=>!l.warmup&&(l.exerciseKey?l.exerciseKey===e.id:l.name===e.name)).map(l=>({...l,date:s.date,sessionTitle:s.title}))).sort((a,b)=>b.date.localeCompare(a.date)||String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
}
// Original two-frame instructional schematics; no third-party media embedded.
function exerciseIllustration33(kind){
 const poses={
 'wall-slide':{title:'Wall slides: bent elbows to overhead reach',left:'<path d="M37 20V122" stroke="currentColor" opacity=".35"/><circle cx="69" cy="33" r="10"/><path d="M69 44V83M69 55L50 64L50 39M69 55L88 64L88 39M69 83L60 118M69 83L79 118"/>',right:'<path d="M37 20V122" stroke="currentColor" opacity=".35"/><circle cx="69" cy="33" r="10"/><path d="M69 44V83M69 55L49 39L46 15M69 55L89 39L92 15M69 83L60 118M69 83L79 118"/>',labels:['Start','Slide up']},
 'hinge':{title:'Hip hinge: upright to hips back',left:'<circle cx="70" cy="20" r="10"/><path d="M70 31L70 79L71 103L69 122M70 43L85 72M69 122H86"/>',right:'<circle cx="103" cy="49" r="10"/><path d="M94 58L48 84L70 103L69 122M84 64L82 107M69 122H86"/><path d="M48 75H20M20 75l9-5M20 75l9 5" stroke="var(--lime,currentColor)"/>',labels:['Stand tall','Hips back']},
 'bird-dog':{title:'Bird dog: quadruped to opposite arm and leg extension',left:'<circle cx="108" cy="51" r="9"/><path d="M98 61L53 64M98 61L101 105M53 64L43 102L16 102M101 105H112"/>',right:'<circle cx="108" cy="51" r="9"/><path d="M98 61L53 64M98 61L101 105M98 61L133 61M53 64L43 102L16 102M53 64L16 64M101 105H112"/>',labels:['Hands and knees','Opposite reach']},
 'dead-bug':{title:'Dead bug: tabletop to opposite arm and leg reach',left:'<circle cx="22" cy="96" r="9"/><path d="M32 100L79 100M39 100L39 49M79 100L79 61L119 61"/>',right:'<circle cx="22" cy="96" r="9"/><path d="M32 100L79 100M39 100L39 49M39 100L8 76M79 100L79 61L119 61M79 100L136 92"/>',labels:['Tabletop','Opposite reach']}
 };
 Object.assign(poses,{"pull38":{"title":"Pull-up: controlled hang to chin above bar","left":"<path d=\"M25 25H120\" stroke-width=\"6\"/><circle cx=\"72\" cy=\"58\" r=\"9\"/><path d=\"M72 68V99M72 74L49 48L39 25M72 74L95 48L105 25M72 99L64 122M72 99L80 122\"/>","right":"<path d=\"M25 25H120\" stroke-width=\"6\"/><circle cx=\"72\" cy=\"13\" r=\"9\"/><path d=\"M72 23V65M72 31L44 45L39 25M72 31L100 45L105 25M72 65L64 97M72 65L80 97\"/>","labels":["Controlled hang","Pull toward bar"]},"scap38":{"title":"Scapular pull: arms stay straight","left":"<path d=\"M25 12H120\" stroke-width=\"6\"/><circle cx=\"72\" cy=\"50\" r=\"9\"/><path d=\"M72 60V93M72 66L39 12M72 66L105 12M72 93L65 120M72 93L79 120\"/>","right":"<path d=\"M25 12H120\" stroke-width=\"6\"/><circle cx=\"72\" cy=\"41\" r=\"9\"/><path d=\"M72 51V84M72 57L39 12M72 57L105 12M72 84L65 111M72 84L79 111M126 65V50l-5 5m5-5 5 5\" />","labels":["Relaxed controlled hang","Shoulders draw down"]},"side38":{"title":"Side plank: support on forearm then lift hips","left":"<circle cx=\"39\" cy=\"62\" r=\"9\"/><path d=\"M46 72L70 111L126 121M47 75L45 121H20M54 85L76 93\"/>","right":"<circle cx=\"39\" cy=\"47\" r=\"9\"/><path d=\"M46 57L83 88L126 121M46 57L45 121H20M55 65L77 74\"/>","labels":["Forearm support","Hips aligned"]},"cat38":{"title":"Cat cow: gentle rounding and extension","left":"<circle cx=\"111\" cy=\"72\" r=\"9\"/><path d=\"M101 69Q75 29 45 63M101 69L104 119M45 63L39 114H17\"/>","right":"<circle cx=\"111\" cy=\"54\" r=\"9\"/><path d=\"M101 64Q74 91 45 64M101 64L104 119M45 64L39 114H17\"/>","labels":["Round gently","Extend gently"]},"ankle38":{"title":"Knee to wall: move knee forward with heel down","left":"<path d=\"M122 19V124\" opacity=\".45\"/><circle cx=\"56\" cy=\"32\" r=\"9\"/><path d=\"M56 42L61 75L91 92L88 122H115M61 75L25 122H42M56 52L112 55\"/>","right":"<path d=\"M122 19V124\" opacity=\".45\"/><circle cx=\"69\" cy=\"32\" r=\"9\"/><path d=\"M69 42L74 75L120 92L88 122H115M74 75L38 122H52M69 52L114 55\"/>","labels":["Heel supported","Knee toward wall"]},"lsit38":{"title":"L-sit: tuck to extended-leg variation","left":"<circle cx=\"57\" cy=\"22\" r=\"9\"/><path d=\"M57 32V75M57 43L46 108H36M57 75L91 64L91 102M24 111H53M26 111V125M50 111V125\"/>","right":"<circle cx=\"57\" cy=\"22\" r=\"9\"/><path d=\"M57 32V75M57 43L46 108H36M57 75H130M24 111H53M26 111V125M50 111V125\"/>","labels":["Tuck hold","Extended-leg hold"]}});
 const p=poses[kind];if(!p)return '';
 const frame=(shape,label)=>'<figure><svg viewBox="0 0 145 135" role="img" aria-label="'+esc(label)+'" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 125H139" opacity=".25" stroke-width="1"/>'+shape+'</g></svg><figcaption>'+esc(label)+'</figcaption></figure>';
 return '<div class="exercise-illustration33" role="group" aria-label="'+esc(p.title)+'">'+frame(p.left,p.labels[0])+frame(p.right,p.labels[1])+'</div><small>Original movement schematic · not to scale</small>';
}

const GUIDE_VARIANTS38=Object.freeze({"Wall Slides":"Seated wall slides; reduced range","Hip Hinge Drill":"Dowel-assisted hinge; wall tap","Bird Dog":"Leg-only reach; arm-only reach","Dead Bug":"Heel taps; bent-knee reach","Planche Lean":"Smaller lean; parallettes","Uneven Push-Up":"Lower stable elevation; incline push-up","Machine Hip Thrust":"Bodyweight glute bridge; supported hip thrust","Barbell Back Squat":"Goblet squat; box squat","Romanian Deadlift":"Dumbbell RDL; reduced range","Assisted Pull-Ups":"Higher assistance; band-assisted pull-up","Strict Pull-Ups":"Assisted pull-up; neutral grip","Dead Hang":"Feet-assisted hang; active hang","L-Sit Hold":"Tuck; one-leg extension; full hold","L-Sit":"Tuck; one-leg extension; full hold","Bulgarian Split Squat":"Supported split squat; bodyweight","45° Leg Press":"Reduced load; controlled range","Chest-to-Wall Handstand":"Wall-supported plank; partial wall walk","Ab Wheel Rollout":"Shorter range; stability-ball rollout","Kneeling Cable Crunch":"Lighter cable; controlled range","Pallof Press":"Half-kneeling anti-rotation press","Standing Pallof Press":"Half-kneeling anti-rotation press"});
const GUIDE_DRAWINGS38=Object.freeze({"Side Plank":"side38","Cat-Cow":"cat38","Knee-to-Wall Ankle Mobilization":"ankle38","L-Sit":"lsit38","L-Sit Hold":"lsit38","Strict Pull-Ups":"pull38","Scapular Pull-Ups":"scap38"});
// External links only. Commons licence metadata checked 2026-12-20. No automatic third-party requests.
const GUIDE_MEDIA38=Object.freeze({"Strict Pull-Ups":{"url":"https://commons.wikimedia.org/wiki/File:Pull-ups_-_exercise_demonstration_video.webm","author":"FitnessScape","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","label":"Pull-up demonstration"},"Barbell Back Squat":{"url":"https://commons.wikimedia.org/wiki/File:Squat_-_exercise_demonstration_video.webm","author":"FitnessScape","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","label":"Weighted squat demonstration"},"KB Swing":{"url":"https://commons.wikimedia.org/wiki/File:Kettlebell_Swing_Hip_Hinge_Style.webm","author":"Taco Fleur","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","label":"Hip-hinge swing demonstration"},"Kettlebell Swing":{"url":"https://commons.wikimedia.org/wiki/File:Kettlebell_Swing_Hip_Hinge_Style.webm","author":"Taco Fleur","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","label":"Hip-hinge swing demonstration"}});
function exerciseMedia38(e){
 const m=GUIDE_MEDIA38[e.name];if(!m)return '';
 return '<h2>Optional video reference</h2><p><a class="guide-video38" href="'+esc(m.url)+'" target="_blank" rel="noopener noreferrer">'+esc(m.label)+' ↗</a></p><small>'+esc(m.author)+' · <a href="'+esc(m.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(m.license)+'</a> · Wikimedia Commons · Unmodified external video; internet required. Offline instructions remain available.</small>';
}

function exerciseGuidePage33(){
 const e=exerciseProfile33(routeBeta.id);if(!e)return title3('Exercise not found')+go3('Exercise Library','exerciseLibrary33');
 const history=exerciseHistory33(e),guide=EXERCISE_GUIDES38[e.id]||null;
 const meta='<div class="exercise-meta33"><small>Primary muscles</small><b>'+esc(e.muscles)+'</b><small>Equipment</small><b>'+esc(e.equipment)+'</b><small>Movement</small><b>'+esc(e.pattern)+'</b><small>Difficulty</small><b>'+esc(e.difficulty)+'</b></div>';
 const drawing=guide&&typeof GUIDE_VISUALS41!=='undefined'?GUIDE_VISUALS41.render(e.id,esc):'';
 const content=guide?guideAtlas44(e,guide,drawing):e.custom&&e.description?'<h2>Personal instructions</h2><p>'+esc(e.description)+'</p>':'<p>Detailed movement guide not yet available. No substitute instructions have been generated.</p>';
 return title3(e.name,'EXERCISE PROFILE')+meta+content+
 (e.slots.length?'<h2>Masterplan prescriptions</h2>'+e.slots.map(slot=>'<div class="line"><small>'+esc(getPlan(slot.planId)?.title+' · '+slot.block)+'</small><b>'+slot.sets+' × '+esc(slot.target)+'</b><small>Rest '+slot.rest+'s</small></div>').join(''):'')+
 '<h2>Training history</h2>'+(history.length?history.slice(0,12).map(l=>'<div class="line"><small>'+esc(l.date+' · '+l.sessionTitle)+'</small><b>'+esc(logText(l))+'</b><small>'+esc(l.equipmentSnapshot?.name||'Equipment not confirmed')+'</small></div>').join(''):'<p>No verified working sets recorded.</p>')+
 btn('Create personal workout with this exercise','personal-add41','full','data-id="'+esc(e.id)+'"')+(state.active?btn('Resume workout','resume','primary full'):'')+go3('Exercise Library','exerciseLibrary33');
}
function openExerciseGuide33(id){
 if(exerciseProfile33(id))subRouteBeta({type:'page',tab:'exerciseGuide33',id,parentTab:tab});
}
parent3.exerciseLibrary33='library';parent3.customExercise33='library';parent3.exerciseGuide33='library';
pages3.exerciseLibrary33=exerciseLibrary33;pages3.customExercise33=customExerciseForm33;pages3.exerciseGuide33=exerciseGuidePage33;
const workoutLibrary33=library;
library=function(){return workoutLibrary33()+go3('Exercise Library','exerciseLibrary33','Search movements, guides and personal exercises');};
const trainGuides33=train;
train=function(){
 const html=trainGuides33(),e=current(),profile=e&&exerciseByName33(e.name);
 return profile?html.replace('<div class="workcontrols3">',btn('Exercise guide','exercise-guide33','quiet full','data-id="'+esc(profile.id)+'"')+'<div class="workcontrols3">'):html;
};
document.addEventListener('input',ev=>{const f=ev.target.closest?.('#exercise-filters33');if(f)updateExerciseFilters33(f);});
document.addEventListener('change',ev=>{const f=ev.target.closest?.('#exercise-filters33');if(f)updateExerciseFilters33(f);});
document.addEventListener('submit',ev=>{
 if(ev.target.id==='exercise-filters33'){ev.preventDefault();updateExerciseFilters33(ev.target);}
 if(ev.target.dataset.form!=='customExercise33')return;ev.preventDefault();const e=saveCustomExercise33(new FormData(ev.target));if(e)openExerciseGuide33(e.id);
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action="exercise-guide33"],[data-action="reset-exercises33"]');if(!b)return;
 if(b.dataset.action==='exercise-guide33')openExerciseGuide33(b.dataset.id);
 else{filters33={q:'',muscle:'',equipment:'',discipline:'',difficulty:'',pattern:''};render();}
});

// Explicitly curated exercise alternatives. Not automatic equivalence or load transfer.
const EXERCISE_SWAPS33=Object.freeze({
 'Machine Hip Thrust':[['Cable Glute Kickback','Hip extension; isolated unilateral cable work','12–15/side']],
 'Cable Glute Kickback':[['Machine Hip Thrust','Hip extension; bilateral machine work','6–8']],
 'Barbell Back Squat':[['45° Leg Press','Knee-dominant strength; supported machine','8–10']],
 '45° Leg Press':[['Barbell Back Squat','Knee-dominant strength; requires rack and barbell technique','6–8']],
 'Romanian Deadlift':[['Landmine Single-Leg RDL','Hip hinge; unilateral balance demand','6/side']],
 'Landmine Single-Leg RDL':[['Romanian Deadlift','Hip hinge; bilateral barbell alternative','8–10']],
 'Bulgarian Split Squat':[['KB Reverse Lunge','Unilateral knee and hip extension; no rear-foot support','6/side'],['DB Lateral Step-Up','Unilateral leg strength; lateral stepping pattern','8–10/side']],
 'DB Lateral Step-Up':[['Bulgarian Split Squat','Unilateral leg strength; different support and movement direction','8–10/side'],['KB Reverse Lunge','Unilateral leg strength; different movement direction','6/side']],
 'KB Reverse Lunge':[['Bulgarian Split Squat','Unilateral leg strength; rear-foot support','8–10/side']],
 'Hip Abductor':[['Hip Abductor Machine','Hip abduction; confirm machine setup','12–20']],
 'Hip Abductor Machine':[['Hip Abductor','Hip abduction; confirm machine setup','12–20']],
 'Assisted Pull-Ups':[['Strict Pull-Ups','Vertical pulling; more difficult, only if controlled strict reps are feasible','1–2']],
 'Strict Pull-Ups':[['Assisted Pull-Ups','Vertical pulling; scalable assistance','5–6']],
 'Chest Supported T-Bar Row':[['Gorilla Row','Horizontal pulling; requires unsupported hinge and trunk control','8/side']],
 'Gorilla Row':[['Chest Supported T-Bar Row','Horizontal pulling; chest support reduces trunk demand','8–10']],
 'Seated DB Shoulder Press':[['Half-Kneeling Landmine Press','Overhead pressing; different angle and unilateral stability','8/side']],
 'Half-Kneeling Landmine Press':[['Seated DB Shoulder Press','Shoulder pressing; bilateral seated setup','8–10']],
 'Rope Triceps Pushdown':[['Overhead Cable Triceps Extension','Elbow extension; different shoulder position','10–15']],
 'Overhead Cable Triceps Extension':[['Rope Triceps Pushdown','Elbow extension; arms beside trunk','10–15']],
 'Pallof Press':[['Standing Pallof Press','Anti-rotation; confirm stance and setup','8–10/side']],
 'Standing Pallof Press':[['Pallof Press','Anti-rotation; confirm stance and setup','8–10/side']],
 'L-Sit':[['Seated Compression Lift','Compression work; dynamic regression, not equivalent skill mastery','8–10']],
 'L-Sit Hold':[['Seated Compression Lift','Compression work; dynamic regression, not equivalent hold','8–10']],
 'Seated Compression Lift':[['Seated Pike Compression Lift','Compression work; pike leg position','8–10'],['Seated Straddle Compression Lift','Compression work; straddle leg position','8–10']],
 'Ab Wheel Rollout':[['Dead Bug','Anti-extension; lower-load control exercise','8/side']],
 'Side Plank':[['Short-Lever Copenhagen Plank','Lateral trunk stability; greater adductor demand','15–20 sec/side']],
 'Short-Lever Copenhagen Plank':[['Side Plank','Lateral trunk stability; reduced adductor demand','20 sec/side']],
 'KB Swing':[['Kettlebell Swing','Same movement label variant; retain separate history until alias confirmed','8']],
 'Kettlebell Swing':[['KB Swing','Same movement label variant; retain separate history until alias confirmed','8']]
});
function swapOptions33(name){
 return (EXERCISE_SWAPS33[name]||[]).flatMap(([n,why,target])=>{const e=exerciseByName33(n);return e?[{id:e.id,why,target}]:[]});
}
function swapTargetValid33(mode,target){
 if(!exerciseModes33.includes(mode)||typeof target!=='string')return false;
 const m=target.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?\s*(sec|m)?\s*(\/(?:side|direction))?$/i);
 if(!m)return false;
 const lo=Number(m[1]),hi=Number(m[2]||m[1]),unit=(m[3]||'').toLowerCase(),side=!!m[4];
 return lo>=1&&hi>=lo&&hi<=(mode.startsWith('time')?3600:['distance','carry'].includes(mode)?10000:200)&&
 unit===(mode.startsWith('time')?'sec':['distance','carry'].includes(mode)?'m':'')&&side===/Side$|^side$/.test(mode);
}
function defaultSwapTarget33(e){
 const raw=e.slots?.find(s=>swapTargetValid33(e.mode,s.target))?.target;
 return raw||({weight:'8',weightSide:'8/side',assist:'6',reps:'8',side:'8/side',time:'20 sec',timeSide:'20 sec/side',distance:'20 m',carry:'20 m'}[e.mode]||'');
}
function openSwap33(){
 const s=state.active,e=current();if(!s||!e)return;
 if(state.timer?.label==='WORK TIMER'&&!state.timer.alerted){toast('Finish or stop the work timer before swapping.');return;}
 if(done4(initFlow4(),s.index)){toast('Choose an open set to swap.');return;}
 subRouteBeta({type:'page',tab:'swap33',id:s.id,slotId:e.id,queueIndex:s.index,parentTab:'train'});
}
function swapRouteCurrent33(){
 const s=state.active,e=current();
 return s&&e&&routeBeta.id===s.id&&routeBeta.slotId===e.id&&routeBeta.queueIndex===s.index&&!done4(initFlow4(),s.index)?e:null;
}
function swapPage33(){
 const e=swapRouteCurrent33();if(!e)return title3('Workout changed')+btn('Resume workout','resume','primary full');
 const options=swapOptions33(e.name),original=activePlan()?.exercises.find(x=>x.id===e.id),remaining=state.active.queue.filter((q,i)=>q.exerciseId===e.id&&!done4(state.active,i)).length;
 const cards=options.map(o=>{const p=exerciseProfile33(o.id);return '<div class="line"><b>'+esc(p.name)+'</b><p>'+esc(o.why)+'</p><small>'+esc(p.equipment+' · '+p.difficulty+' · '+o.target)+'</small></div>';}).join('');
 return title3('Swap exercise','THIS WORKOUT ONLY')+'<p>Replace '+esc(e.name)+' for '+remaining+' remaining set'+(remaining===1?'':'s')+'. Completed and skipped sets stay unchanged.</p>'+
 (cards?'<h2>Suggested alternatives</h2>'+cards:'<p>No curated alternative for this movement yet. You can explicitly select a different exercise below.</p>')+
 panel(form('swap33','<input type="hidden" name="session" value="'+esc(state.active.id)+'"><input type="hidden" name="slot" value="'+esc(e.id)+'">'+
 select22('Replacement','replacement',[['','Choose exercise'],...(e.alternative&&original?[['original','Restore '+original.name]]:[]),...options.map(o=>[o.id,exerciseProfile33(o.id).name+' · suggested']),...exerciseCatalog33().filter(p=>p.name!==e.name&&!options.some(o=>o.id===p.id)).sort((a,b)=>a.name.localeCompare(b.name)).map(p=>[p.id,p.name+' · '+p.equipment])],'')+
 '<p id="swap-detail33">Select a replacement to review the tracking mode and target.</p>'+field('Target (reps / seconds / distance)','target','text','','required maxlength="40"')+
 '<small>Confirm the new target and choose an appropriate load. Previous loads are never transferred between exercises. Permanent plan changes are separate.</small><button class="primary full" type="submit">CONFIRM SESSION SWAP</button>'))+btn('Cancel','resume','quiet full');
}
function swapSelection33(f){
 const e=swapRouteCurrent33();if(!e)return;const id=f.querySelector('[name=replacement]').value,original=activePlan()?.exercises.find(x=>x.id===e.id),p=id==='original'?exerciseByName33(original?.name):exerciseProfile33(id);
 const target=f.querySelector('[name=target]'),detail=f.querySelector('#swap-detail33');
 if(!p){target.value='';detail.textContent='Select a replacement to review its tracking mode.';return;}
 const suggested=swapOptions33(e.name).find(o=>o.id===id);
 target.value=id==='original'?original.target:suggested?.target||defaultSwapTarget33(p);
 detail.textContent=p.pattern+' · '+p.muscles+' · '+p.equipment+' · '+p.difficulty+' · '+p.mode+(id!=='original'&&!suggested?' · Manual choice, not a recommended equivalent.':'');
}
function applySwap33(fd){
 const s=state.active,e=swapRouteCurrent33();
 if(!s||!e||fd.get('session')!==s.id||fd.get('slot')!==e.id)return false;
 if(state.timer?.label==='WORK TIMER'&&!state.timer.alerted){toast('Finish or stop the work timer first.');return false;}
 const original=activePlan()?.exercises.find(x=>x.id===e.id),id=fd.get('replacement'),restore=id==='original',p=restore?exerciseByName33(original?.name):exerciseProfile33(id),target=String(fd.get('target')||'').trim();
 if(!p||!swapTargetValid33(p.mode,target)||!restore&&p.name===e.name){toast('Choose a different exercise and a valid target for its tracking mode.');return false;}
 const previous=s.queue.map(q=>({...q})),previousTimer=state.timer,previousResults=s.timerResults3?{...s.timerResults3}:null;
 const changed=[];
 s.queue.forEach((q,i)=>{
  if(q.exerciseId!==e.id||done4(s,i))return;
  changed.push(i);
  if(restore){delete q.alternative;delete q.alternativeKey33;delete q.mode;delete q.target;if(target!==original.target)q.target=target;}
  else Object.assign(q,{alternative:p.name,alternativeKey33:p.id,mode:p.mode,target});
  if(s.timerResults3)delete s.timerResults3[i];
 });
 if(!changed.length)return false;
 if(state.timer?.label==='WORK TIMER')state.timer=null;
 if(!save()){s.queue=previous;state.timer=previousTimer;if(previousResults)s.timerResults3=previousResults;return false;}
 return true;
}
parent3.swap33='train';pages3.swap33=swapPage33;
document.addEventListener('change',ev=>{const f=ev.target.closest?.('form[data-form=swap33]');if(f&&ev.target.name==='replacement')swapSelection33(f);});
document.addEventListener('submit',ev=>{if(ev.target.dataset.form!=='swap33')return;ev.preventDefault();if(applySwap33(new FormData(ev.target))){navigate('train');toast('Session exercise updated');}});

// ASCEND skill attempts are a projection of original sets, not duplicate stored records.
const SKILL_LINKS34=Object.freeze({
 'Dead Hang':{key:'PULL:Dead Hang',metric:'seconds',variants:['Passive hang','Active hang']},
 'Scapular Pull-Ups':{key:'PULL:Scapular Pull-Up',metric:'reps',variants:['Same grip and range']},
 'Strict Pull-Ups':{key:'PULL:Pull-Up',metric:'reps',variants:['Pronated grip','Neutral grip','Supinated grip']},
 'Assisted Pull-Ups':{key:'PULL:Pull-Up',metric:'reps',assist:true,variants:[]},
 'Uneven Push-Up':{key:'PUSH:Uneven Push-Up',metric:'reps',side:true,variants:['Same hand elevation and range']},
 'Planche Lean':{key:'PLANCHE:Planche Lean',metric:'seconds',variants:['Floor · same lean','Parallettes · same lean']},
 'Chest-to-Wall Handstand':{key:'HANDSTAND:Wall Handstand',metric:'seconds',variants:['Chest-to-wall · same hand distance']},
 'Wall Weight Shifts':{key:'HANDSTAND:Weight Shifts',metric:'reps',side:true,variants:['Wall supported · same setup']},
 'L-Sit':{key:'CORE:L-Sit',metric:'seconds',variants:['Tuck','One leg extended','Full L-sit']},
 'L-Sit Hold':{key:'CORE:L-Sit',metric:'seconds',variants:['Tuck','One leg extended','Full L-sit']},
 'Hanging Leg Raise':{key:'CORE:Hanging Leg Raise',metric:'reps',variants:['Straight legs · same range','Bent knees · same range']},
 'Assisted Pistol Squat':{key:'LOWER:Assisted Pistol Squat',metric:'reps',side:true,variants:['Hand support · same setup','Counterbalance · same setup']}
});
const skillKeyValid34=k=>Object.entries(SKILLS).some(([cat,names])=>names.some(n=>cat+':'+n===k));
const skillLink34=e=>e&&Object.hasOwn(SKILL_LINKS34,e.name)?SKILL_LINKS34[e.name]:null;
const feedbackIdentity34=e=>e.exerciseKey||exerciseKeyForName(e.name)||'legacy:'+e.name;
function feedbackFor34(s,e){
 return (s?.exerciseFeedback34||[]).find(f=>f.slotId===(e.exerciseId||e.id)&&f.exerciseKey===feedbackIdentity34(e))||null;
}
function reviewFeedback34(f){return !!f&&(['mixed','limited'].includes(f.technique)||f.targetMuscle==='low'||f.complaints==='yes'||!!String(f.notes||'').trim());}
function validFeedback34(list){
 if(list==null)return true;
 if(!Array.isArray(list)||list.length>1000)return false;
 const seen=new Set();
 return list.every(f=>{
  if(!f||typeof f.slotId!=='string'||!f.slotId||typeof f.exerciseKey!=='string'||!f.exerciseKey||typeof f.notes!=='string'||f.notes.length>1000||!['','controlled','mixed','limited'].includes(f.technique)||!['','clear','mixed','low'].includes(f.targetMuscle)||!['','no','yes'].includes(f.complaints))return false;
  const k=JSON.stringify([f.slotId,f.exerciseKey]);if(seen.has(k))return false;seen.add(k);return true;
 });
}
function exerciseFeedbackMarkup34(e){
 const f=feedbackFor34(state.active,e)||{};
 return '<details class="exercise-feedback34"><summary>Exercise feedback · optional</summary>'+
 form('exerciseFeedback34','<input type="hidden" name="session" value="'+esc(state.active.id)+'"><input type="hidden" name="slot" value="'+esc(e.id)+'"><input type="hidden" name="exercise" value="'+esc(feedbackIdentity34(e))+'">'+
 select22('Technique','technique',[['','Not rated'],['controlled','Controlled'],['mixed','Mixed'],['limited','Limited control']],f.technique||'')+
 select22('Target muscle feeling','targetMuscle',[['','Not rated'],['clear','Clear'],['mixed','Mixed'],['low','Low']],f.targetMuscle||'')+
 select22('Exercise-specific discomfort','complaints',[['','Not rated'],['no','None'],['yes','Affected movement']],f.complaints||'')+
 '<label>Exercise notes<textarea name="notes" maxlength="1000">'+esc(f.notes||'')+'</textarea></label><button class="full" type="submit">SAVE EXERCISE FEEDBACK</button><small role="status" data-feedback-status34>'+(f.exerciseKey?'Saved for this exercise':'Once per exercise, not required for logging sets.')+'</small>')+'</details>';
}
function saveExerciseFeedback34(fd){
 const s=state.active,e=current();
 if(!s||!e||fd.get('session')!==s.id||fd.get('slot')!==e.id||fd.get('exercise')!==feedbackIdentity34(e))return false;
 const previous=s.exerciseFeedback34,entry={slotId:e.id,exerciseKey:feedbackIdentity34(e),technique:String(fd.get('technique')||''),targetMuscle:String(fd.get('targetMuscle')||''),complaints:String(fd.get('complaints')||''),notes:String(fd.get('notes')||'').trim(),updatedAt:iso()};
 const list=(previous||[]).filter(f=>f.slotId!==entry.slotId||f.exerciseKey!==entry.exerciseKey);
 if(entry.technique||entry.targetMuscle||entry.complaints||entry.notes)list.push(entry);
 if(!validFeedback34(list))return false;
 s.exerciseFeedback34=list;if(!save()){if(previous===undefined)delete s.exerciseFeedback34;else s.exerciseFeedback34=previous;return false;}return true;
}
function liveSkillAdvice34(e,variant){
 if(!variant)return 'Confirm a variation to see comparable skill guidance.';
 const matches=linkedSkillAttempts34().filter(a=>a.exerciseKey===feedbackIdentity34(e)&&a.slotId===e.id&&a.variant===variant&&a.target===e.target);
 if(!matches.length)return 'No confirmed matching skill history. Start with the programmed target.';
 return skillRecommendation34(matches.sort((a,b)=>a.date.localeCompare(b.date)||String(a.updatedAt||'').localeCompare(String(b.updatedAt||'')))).message;
}
function skillFields34(e){
 const def=skillLink34(e);if(!def)return '';
 const last=[...(state.active?.logs||[])].reverse().find(l=>l.name===e.name&&!l.warmup&&l.skill34?.key===def.key);
 return '<div class="skill-fields34"><small>SKILL PRACTICE</small>'+
 (!def.assist?select22('Variation (optional)','skillVariant34',[['','Not confirmed'],...def.variants.map(v=>[v,v])],last?.skill34?.variant||''):'<small>Assistance is taken from your logged machine or band setup.</small>')+
 (def.metric==='seconds'?field('Seconds in reserve (optional)','secondsReserve34','number','','min="0" max="120" step="1" inputmode="numeric"'):'<small>Use RIR for clean repetitions in reserve.</small>')+(!def.assist?'<small data-skill-advice34>'+esc(liveSkillAdvice34(e,last?.skill34?.variant||''))+'</small>':'')+'</div>';
}
function captureSkill34(e,fd,equipment){
 const def=skillLink34(e);if(!def)return null;
 let variant=String(fd.get('skillVariant34')||'');
 if(def.assist){
  const bands=String(fd.get('bandNames')||'').trim();
  variant=bands?'Bands: '+bands:equipment.profile?'Machine assistance: '+equipment.profile.id:'';
 }else if(!def.variants.includes(variant))variant='';
 const reserve=number(fd.get(def.metric==='seconds'?'secondsReserve34':'rir'));
 return {key:def.key,metric:def.metric,variant,reserve:Number.isInteger(reserve)&&reserve>=0&&reserve<=(def.metric==='seconds'?120:10)?reserve:null};
}
function linkedSkillAttempts34(sessions=state.sessions){
 const seen=new Set(),out=[];
 for(const s of sessions){
  if(!s||typeof s.date!=='string'||isTestSession31(s)||s.date>today())continue;
  for(const l of s.logs||[]){
   const def=skillLink34(l);
   if(!def||l.warmup||typeof l.id!=='string'||typeof s.id!=='string')continue;
   if(def.assist?l.mode!=='assist':def.metric==='seconds'?!String(l.mode).startsWith('time'):!['reps','side'].includes(l.mode))continue;
   const raw=l[def.metric],value=def.side?Math.min(raw,l.right):raw;
   if(!Number.isFinite(raw)||raw<=0||def.side&&(!Number.isFinite(l.right)||l.right<=0)||!Number.isFinite(value)||value<=0)continue;
   const id='workout:'+s.id+':'+l.id;if(seen.has(id))continue;seen.add(id);
   const meta=l.skill34?.key===def.key&&l.skill34.metric===def.metric?l.skill34:null;
   let variant=meta?.variant||'',assistance=null;
   if(def.assist){
    if(l.bandNames&&variant==='Bands: '+l.bandNames)assistance=l.bandNames;
    else if(l.equipmentId&&l.convention==='machine assistance'&&variant==='Machine assistance: '+l.equipmentId&&Number.isFinite(l.assistance))assistance=l.assistance;
    else variant='';
   }else if(!def.variants.includes(variant))variant='';
   const feedback=feedbackFor34(s,l);
   const review=!!String(s.complaints||'').trim()||l.progressionConcern===true||!!String(l.notes||'').trim()||reviewFeedback34(feedback);
   const reserve=meta?.reserve;
   out.push({id,key:def.key,date:s.date,metric:def.metric,value,variant,reserve:Number.isInteger(reserve)&&reserve>=0&&reserve<=(def.metric==='seconds'?120:10)?reserve:null,assistance,source:'workout',sessionId:s.id,logId:l.id,exerciseName:l.name,exerciseKey:feedbackIdentity34(l),slotId:l.exerciseId,target:l.prescription31?.target||null,plannedSets:l.prescription31?.plannedSets||null,review,notes:l.notes||'',updatedAt:l.createdAt||s.updatedAt});
  }
 }
 return out;
}
function skillAttempts34(){
 const linked=linkedSkillAttempts34(),seen=new Set(linked.map(x=>x.id));
 const manual=(state.skillLogs||[]).filter(l=>l&&skillKeyValid34(l.key)&&['seconds','reps'].includes(l.metric)&&Number.isFinite(l.value)&&l.value>0&&typeof l.id==='string'&&!seen.has(l.id)&&!l.test&&!l.synthetic&&typeof l.date==='string'&&l.date<=today()).map(l=>({...l,source:'manual',variant:l.variant34||'',reserve:l.reserve34??null}));
 return linked.concat(manual).sort((a,b)=>a.date.localeCompare(b.date)||String(a.updatedAt||'').localeCompare(String(b.updatedAt||'')));
}
function skillComparableKey34(a){return JSON.stringify([a.key,a.metric,a.source,a.exerciseKey||null,a.slotId||null,a.variant||'',a.assistance??null]);}
function skillRecommendation34(attempts){
 const a=attempts.at(-1),hold=a?.metric==='seconds',unit=hold?'s':' reps';
 if(!a||!a.variant)return {decision:'manual',message:'Confirm the variation and reserve before comparing progress.'};
 if(a.review)return {decision:'review',message:'Review technique or discomfort before progressing.'};
 if(a.source!=='workout'||!a.target)return {decision:'manual',message:'Practice recorded. Use a confirmed workout target and reserve for a progression recommendation.'};
 const match=String(a.target).match(/^(\d+)(?:\s*[-–]\s*(\d+))?\s*(?:sec)?\s*(?:\/side)?$/i);
 if(!match)return {decision:'manual',message:'No comparable numeric skill target.'};
 const lo=Number(match[1]),hi=Number(match[2]||match[1]),minimumReserve=hold?3:2;
 const sessions=[...new Set(attempts.filter(x=>x.target===a.target&&x.source==='workout').map(x=>x.sessionId))].slice(-2);
 const ready=sessions.length===2&&sessions.every(id=>{
  const sets=attempts.filter(x=>x.sessionId===id&&x.target===a.target);
  return Number.isInteger(a.plannedSets)&&a.plannedSets>0&&sets.length===a.plannedSets&&sets.every(x=>x.plannedSets===a.plannedSets&&!x.review&&x.value>=hi&&x.reserve!=null&&x.reserve>=minimumReserve);
 });
 if(ready){
  let next='Review the next variation or a small target increase with your coach.';
  if(a.key==='CORE:L-Sit'&&a.variant==='Tuck')next='Consider a controlled one-leg-extended L-sit.';
  else if(a.key==='CORE:L-Sit'&&a.variant==='One leg extended')next='Consider a controlled full L-sit.';
  else if(a.key==='PULL:Pull-Up'&&a.variant.startsWith('Machine assistance:'))next='Review one smaller confirmed assistance step with the working-weight recommendation.';
  else if(a.key==='PULL:Pull-Up'&&a.variant.startsWith('Bands:'))next='Review a slightly less assisted band setup; band resistance is not a measured weight.';
  else if(a.key==='PLANCHE:Planche Lean')next='Consider a small, controlled increase in lean, keeping elbow and wrist control.';
  else if(a.key==='HANDSTAND:Wall Handstand')next='Review wall-line control and supported weight shifts before unsupported practice.';
  return {decision:'consider',message:'Upper target reached in two comparable sessions with reserve. '+next+' Keep this variation until confirmed.'};
 }
 if(a.reserve==null)return {decision:'hold',message:'Keep the current target; reserve was not recorded.'};
 if(a.value<lo||a.reserve<minimumReserve)return {decision:'hold',message:'Repeat the current variation at a controllable target; do not make it harder yet.'};
 return {decision:'practice',message:'Next practice: up to '+Math.min(hi,Math.floor(a.value)+(hold?2:1))+unit+' within the programmed range. Keep the same variation and confirm reserve.'};
}
function saveManualSkill34(fd){
 const key=String(fd.get('key')||''),date=String(fd.get('date')||''),metric=String(fd.get('metric')||''),value=number(fd.get('value')),variant34=String(fd.get('variant34')||'').trim(),reserve34=number(fd.get('reserve34')),notes=String(fd.get('notes')||'').trim();
 if(!skillKeyValid34(key)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>today()||!Number.isFinite(Date.parse(date))||!['seconds','reps'].includes(metric)||!Number.isFinite(value)||value<=0||value>(metric==='seconds'?3600:200)||metric==='reps'&&!Number.isInteger(value)||variant34.length>100||notes.length>1000||reserve34!=null&&(!Number.isInteger(reserve34)||reserve34<0||reserve34>(metric==='seconds'?120:10))){toast('Check skill, value, date and reserve.');return false;}
 const last=state.skillLogs.at(-1);
 if(last&&last.key===key&&last.date===date&&last.metric===metric&&last.value===value&&(last.variant34||'')===variant34&&(last.reserve34??null)===reserve34&&(last.notes||'')===notes&&Date.now()-Date.parse(last.updatedAt)<15000){toast('Identical attempt already saved.');return false;}
 const entry={id:uid(),key,date,metric,value,variant34,reserve34,notes,updatedAt:iso()};
 state.skillLogs.push(entry);if(!save()){state.skillLogs.pop();return false;}return true;
}
function skillSummary34(){
 const groups=new Map();
 for(const a of skillAttempts34()){const key=skillComparableKey34(a);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(a);}
 return [...groups.values()].sort((a,b)=>b.at(-1).date.localeCompare(a.at(-1).date)).map(attempts=>{
  const a=attempts.at(-1),best=Math.max(...attempts.map(x=>x.value)),unit=a.metric==='seconds'?'s':' reps',rec=skillRecommendation34(attempts);
  const assistance=typeof a.assistance==='number'?' · '+fmt(a.assistance)+' kg assistance':'';
  return '<div class="line"><b>'+esc(a.key.replace(':',' / '))+'</b><small>'+esc((a.variant.startsWith('Machine assistance:')?'Confirmed machine setup':a.variant||'Unconfirmed variation')+assistance+' · '+(a.source==='workout'?'Linked workout sets':'Separate skill practice')+(a.exerciseName?' · '+a.exerciseName:''))+'</small><p>'+ (a.variant?'Recorded best ':'Recorded maximum (not verified comparable) ')+fmt(best)+unit+' · Latest '+fmt(a.value)+unit+'</p><small>'+esc(rec.message)+'</small></div>';
 }).join('')||'<p>No recorded skill attempts yet.</p>';
}
function skillPage34(){
 const keys=Object.entries(SKILLS).flatMap(([cat,names])=>names.map(n=>[cat+':'+n,cat+' / '+n])),ach=keys.filter(([k])=>state.skills[k]==='achieved').length,focus=keys.filter(([k])=>state.skills[k]==='focus').length;
 return panel('<h2>Skill performance</h2><div class="grid"><div class="metric"><small>Achieved</small><b>'+ach+'/'+keys.length+'</b></div><div class="metric"><small>Focus</small><b>'+focus+'</b></div></div><p>Workout sets are linked automatically after the session is saved. Record only separate practice below.</p>'+
 form('skill22',select22('Skill','key',keys,keys[0][0])+field('Date','date','date',today(),'required max="'+today()+'"')+select22('Metric','metric',[['seconds','Hold (seconds)'],['reps','Clean reps']],'seconds')+field('Value','value','number','','required min="1" step="any"')+field('Variation / setup (optional)','variant34','text','','maxlength="100"')+field('Reserve (seconds or reps, optional)','reserve34','number','','min="0" max="120" step="1"')+'<label>Technique notes<textarea name="notes" maxlength="1000"></textarea></label><button class="primary full" type="submit">LOG SEPARATE PRACTICE</button>')+
 '<h2>Performance by variation</h2>'+skillSummary34()+'<small>Skill mastery remains a manual decision. Different variations, equipment and unconfirmed historical attempts are not treated as equivalent.</small>');
}
skill22=skillPage34;
document.addEventListener('change',ev=>{
 const input=ev.target,f=input.closest?.('form[data-form=set]'),e=current();
 if(!f||!e||input.name!=='skillVariant34')return;
 const advice=f.querySelector('[data-skill-advice34]');if(advice)advice.textContent=liveSkillAdvice34(e,input.value);
 // Selecting a different variation must not carry over a prior variation's working target.
 const target=Number(String(e.target).match(/^\d+/)?.[0])||1;
 for(const name of skillLink34(e)?.metric==='seconds'?['seconds','right']:['reps','right']){
  const field=f.querySelector('[name='+name+']');if(field)field.value=target;
 }
 const reserve=f.querySelector('[name=secondsReserve34],[name=rir]');if(reserve)reserve.value='';
});
const trainSkills34=train;
train=function(){
 const html=trainSkills34(),e=current();
 if(!e||!state.active)return html;
 return html.replace('<div class="workcontrols3">',exerciseFeedbackMarkup34(e)+'<div class="workcontrols3">');
};
document.addEventListener('submit',ev=>{
 if(ev.target.dataset.form!=='exerciseFeedback34')return;
 ev.preventDefault();const ok=saveExerciseFeedback34(new FormData(ev.target));
 if(ok){const status=ev.target.querySelector('[data-feedback-status34]');if(status)status.textContent='Saved for this exercise';toast('Exercise feedback saved');}
});

// Coach protocol v1. All recommendations are local, explicit and forward-only.
const COACH_PROTOCOL35='ascend.recommendation', COACH_MASTER35='HYBRID // ASCEND 2.1';
const clone35=x=>JSON.parse(JSON.stringify(x));
const dateValid35=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T12:00:00Z'))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
const plain35=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const exact35=(x,required,optional=[])=>plain35(x)&&required.every(k=>Object.hasOwn(x,k))&&Object.keys(x).every(k=>required.includes(k)||optional.includes(k));
const token35=x=>typeof x==='string'&&/^[A-Za-z0-9._:-]{1,120}$/.test(x);
const validRir35=x=>Number.isInteger(x)&&x>=0&&x<=5;
function validCoachChange35(c,custom=personalWorkouts41()){
 if(c?.type==='schedule')return exact35(c,['type','date','planId'])&&dateValid35(c.date)&&plannerChoices41(custom).some(x=>x[0]===c.planId);
 if(!exact35(c,['type','planId','slotId','exerciseKey','effectiveFrom','effectiveUntil','patch'])||c.type!=='exercise'||!dateValid35(c.effectiveFrom)||c.effectiveUntil!==null&&(!dateValid35(c.effectiveUntil)||c.effectiveUntil<c.effectiveFrom))return false;
 const e=PLAN.find(w=>w.id===c.planId)?.exercises.find(e=>e.id===c.slotId);
 if(!e||c.exerciseKey!==e.exerciseKey)return false;
 const p=c.patch;
 if(!exact35(p,[],['replacementKey','sets','target','rir','workingLoad'])||!Object.keys(p).length)return false;
 return (!Object.hasOwn(p,'replacementKey')||token35(p.replacementKey))&&
 (!Object.hasOwn(p,'sets')||Number.isInteger(p.sets)&&p.sets>=1&&p.sets<=12)&&
 (!Object.hasOwn(p,'target')||typeof p.target==='string'&&p.target.trim()===p.target&&p.target.length>0&&p.target.length<=40)&&
 (!Object.hasOwn(p,'rir')||p.rir===null||validRir35(p.rir))&&
 (!Object.hasOwn(p,'workingLoad')||p.workingLoad===null||exact35(p.workingLoad,['equipmentId','value'])&&token35(p.workingLoad.equipmentId)&&Number.isFinite(p.workingLoad.value)&&p.workingLoad.value>=0&&p.workingLoad.value<=1000);
}
function validCoachHistory35(h,custom=personalWorkouts41()){
 if(h===undefined)return true;
 if(!Array.isArray(h)||h.length>1000)return false;
 const ids=new Set();
 return h.every(r=>{
  if(!exact35(r,['id','createdAt','appliedAt','source','reason','changes','scheduleBefore','undoneAt','undoFrom'])||!token35(r.id)||ids.has(r.id)||!Number.isFinite(Date.parse(r.createdAt))||!Number.isFinite(Date.parse(r.appliedAt))||!['coach','manual'].includes(r.source)||typeof r.reason!=='string'||r.reason.length>2000||!Array.isArray(r.changes)||r.changes.length<1||r.changes.length>100||!r.changes.every(c=>validCoachChange35(c,custom))||!Array.isArray(r.scheduleBefore)||r.scheduleBefore.some(x=>!exact35(x,['date','before','after'])||!dateValid35(x.date)||x.before!==null&&!plannerChoices41(custom).some(c=>c[0]===x.before)||!plannerChoices41(custom).some(c=>c[0]===x.after))||!(r.undoneAt===null&&r.undoFrom===null||Number.isFinite(Date.parse(r.undoneAt))&&dateValid35(r.undoFrom)))return false;
  ids.add(r.id);return true;
 });
}
function coachHistory35(){return Array.isArray(state.coachHistory35)?state.coachHistory35:[];}
function context35(){
 const payload=JSON.stringify([state.seasonStart,state.sessions,state.runs,state.checkins,state.skills,state.skillLogs,state.targets,state.planner,state.baselines,state.deleted,state.settings.equipment31||[],state.settings.customExercises33||[],state.settings.calendarSeasonWeeks||false,coachHistory35(),...(personalWorkouts41().length?[personalWorkouts41()]:[])]);
 // Change detector, not authentication. No network or secret is involved.
 let a=2166136261,b=0x9e3779b9;for(let i=0;i<payload.length;i++){a=Math.imul(a^payload.charCodeAt(i),16777619);b=Math.imul(b^payload.charCodeAt(i),2246822519);}
 return {deviceId:state.deviceId,revision:coachHistory35().length,context:(a>>>0).toString(16)+'-'+(b>>>0).toString(16)+'-'+payload.length};
}
function applyExercisePatch35(e,p,c,profiles=exerciseCatalog33()){
 const oldKey=e.exerciseKey;
 if(Object.hasOwn(p,'replacementKey')){
  const next=profiles.find(x=>x.id===p.replacementKey);
  if(!next)throw Error('Unknown replacement exercise: '+p.replacementKey);
  e.name=next.name;e.exerciseKey=next.id;e.mode=next.mode;
  if(oldKey!==next.id){delete e.workingLoad35;delete e.rir35;}
  e.originalExerciseKey35=c.exerciseKey;
 }
 if(Object.hasOwn(p,'sets'))e.sets=p.sets;
 if(Object.hasOwn(p,'target'))e.target=p.target;
 if(Object.hasOwn(p,'rir')){if(p.rir===null)delete e.rir35;else e.rir35=p.rir;}
 if(Object.hasOwn(p,'workingLoad')){if(p.workingLoad===null)delete e.workingLoad35;else e.workingLoad35=clone35(p.workingLoad);}
}
function effectivePlan35(id,date=today(),history=coachHistory35(),profiles=exerciseCatalog33()){
 const base=getPlan(id);if(!base)return null;
 const w={...base,exercises:base.exercises.map(e=>({...e}))};
 for(const r of history){
  if(r.undoFrom&&date>=r.undoFrom)continue;
  for(const c of r.changes){
   if(c.type!=='exercise'||c.planId!==id||date<c.effectiveFrom||c.effectiveUntil&&date>c.effectiveUntil)continue;
   const e=w.exercises.find(x=>x.id===c.slotId);if(e)applyExercisePatch35(e,c.patch,c,profiles);
  }
 }
 return w;
}
function validateEffective35(w){
 for(const e of w.exercises){
  if(!Number.isInteger(e.sets)||e.sets<1||e.sets>12)throw Error('Invalid set count for '+e.name);
  if(e.originalExerciseKey35||e.target!==getPlan(w.id).exercises.find(x=>x.id===e.id)?.target){
   if(!swapTargetValid33(e.mode,e.target))throw Error('Invalid target for '+e.name+' ('+e.mode+').');
  }
  if(e.group&&w.exercises.some(x=>x.group===e.group&&x.block===e.block&&x.sets!==e.sets))throw Error('Change all sets in a flow / superset together: '+e.block);
  if(e.rir35!=null&&(!validRir35(e.rir35)||!['weight','weightSide','assist','reps','side'].includes(e.mode)))throw Error('RIR is not applicable to '+e.name);
  if(e.workingLoad35){
   const profile=equipmentFor31(e).find(p=>p.id===e.workingLoad35.equipmentId);
   if(!equipmentMode31(e)||!profile)throw Error('Working load requires a confirmed matching equipment profile: '+e.name);
  }
 }
}
function coachEnvelope35(changes,reason,source='coach'){
 return {protocol:COACH_PROTOCOL35,version:1,masterplan:COACH_MASTER35,id:uid(),createdAt:iso(),base:context35(),reason,changes};
}
function validateRecommendation35(o){
 if(!exact35(o,['protocol','version','masterplan','id','createdAt','base','reason','changes'])||o.protocol!==COACH_PROTOCOL35||o.version!==1||o.masterplan!==COACH_MASTER35||!token35(o.id)||!Number.isFinite(Date.parse(o.createdAt))||typeof o.reason!=='string'||!o.reason.trim()||o.reason.length>2000||!exact35(o.base,['deviceId','revision','context'])||!Array.isArray(o.changes)||o.changes.length<1||o.changes.length>100||!o.changes.every(c=>validCoachChange35(c)))throw Error('Unsupported or invalid recommendation JSON. This is not a backup import.');
 if(coachHistory35().some(r=>r.id===o.id))throw Error('Recommendation already imported.');
 if(Date.parse(o.createdAt)>Date.now()+300000||Date.now()-Date.parse(o.createdAt)>14*86400000)throw Error('Recommendation date is stale or invalid. Export a fresh snapshot.');
 const base=context35();
 if(o.base.deviceId!==base.deviceId||o.base.revision!==base.revision||o.base.context!==base.context)throw Error('Snapshot no longer matches this device or training data. Export a fresh snapshot.');
 if(state.active)throw Error('Finish the active workout before changing your plan.');
 const seen=new Set(),dates=new Set(),plans=new Set();
 for(const c of o.changes){
  const k=c.type==='schedule'?'schedule:'+c.date:'exercise:'+c.planId+':'+c.slotId;
  if(seen.has(k))throw Error('Duplicate change for '+k);seen.add(k);
  if(c.type==='schedule'){
   if(c.date<today()||state.sessions.some(s=>s.date===c.date&&!isTestSession31(s))||state.runs.some(s=>s.date===c.date&&actualRecord36(s)))throw Error('Cannot change a past or completed training date: '+c.date);
  }else{
   if(c.effectiveFrom<today())throw Error('Plan changes must start today or later.');
   if(c.patch.replacementKey&&!exerciseProfile33(c.patch.replacementKey))throw Error('Unknown replacement exercise.');
   plans.add(c.planId);dates.add(c.effectiveFrom);
  }
 }
 // Validate every effective boundary, including the end of temporary overrides.
 const history=coachHistory35().concat([{changes:o.changes,undoFrom:null}]);
 for(const r of history)for(const c of r.changes)if(c.type==='exercise'&&plans.has(c.planId)){
  if(c.effectiveFrom>=today())dates.add(c.effectiveFrom);
  if(c.effectiveUntil){const d=parseDate(c.effectiveUntil);d.setDate(d.getDate()+1);if(localDate(d)>=today())dates.add(localDate(d));}
 }
 for(const id of plans)for(const date of dates)validateEffective35(effectivePlan35(id,date,history));
 return clone35(o);
}
function coachPreview35(o){
 return o.changes.map(c=>{
  if(c.type==='schedule')return {title:c.date,detail:(plannerChoices41().find(x=>x[0]===planned22(c.date))?.[1]||planned22(c.date))+' → '+plannerChoices41().find(x=>x[0]===c.planId)[1]};
  const before=effectivePlan35(c.planId,c.effectiveFrom).exercises.find(e=>e.id===c.slotId),after=effectivePlan35(c.planId,c.effectiveFrom,coachHistory35().concat([{changes:o.changes,undoFrom:null}])).exercises.find(e=>e.id===c.slotId);
  const describe=e=>e.name+' · '+e.sets+' × '+e.target+(e.rir35!=null?' · RIR '+e.rir35:'')+(e.workingLoad35?' · '+fmt(e.workingLoad35.value)+' kg '+(e.mode==='assist'?'assistance':'load')+' ('+(equipmentFor31(e).find(p=>p.id===e.workingLoad35.equipmentId)?.name||'device')+')':'');
  return {title:getPlan(c.planId).title+' · '+c.effectiveFrom+(c.effectiveUntil?' – '+c.effectiveUntil:' onward'),detail:describe(before)+' → '+describe(after)};
 });
}
function applyRecommendation35(o,source='coach'){
 const r=validateRecommendation35(o),oldHistory=state.coachHistory35,oldPlanner=state.planner;
 const scheduleBefore=r.changes.filter(c=>c.type==='schedule').map(c=>({date:c.date,before:state.planner[c.date]??null,after:c.planId}));
 state.planner={...state.planner};for(const c of scheduleBefore)state.planner[c.date]=c.after;
 state.coachHistory35=coachHistory35().concat([{id:r.id,createdAt:r.createdAt,appliedAt:iso(),source,reason:r.reason,changes:r.changes,scheduleBefore,undoneAt:null,undoFrom:null}]);
 if(!save()){state.planner=oldPlanner;if(oldHistory===undefined)delete state.coachHistory35;else state.coachHistory35=oldHistory;return false;}
 return true;
}
function latestCoachRevision35(){return [...coachHistory35()].reverse().find(r=>!r.undoneAt);}
function undoCoach35(id){
 if(state.active)throw Error('Finish the active workout first.');
 const latest=latestCoachRevision35();if(!latest||latest.id!==id)throw Error('Only the latest active plan revision can be undone.');
 const oldHistory=state.coachHistory35,oldPlanner=state.planner;
 const nextPlanner={...state.planner};let skipped=0;
 for(const c of latest.scheduleBefore){
  if(c.date<today()||state.sessions.some(s=>s.date===c.date&&!isTestSession31(s))||state.runs.some(s=>s.date===c.date&&actualRecord36(s))||nextPlanner[c.date]!==c.after){skipped++;continue;}
  if(c.before===null)delete nextPlanner[c.date];else nextPlanner[c.date]=c.before;
 }
 state.planner=nextPlanner;state.coachHistory35=coachHistory35().map(r=>r.id===id?{...r,undoneAt:iso(),undoFrom:today()}:r);
 if(!save()){state.planner=oldPlanner;state.coachHistory35=oldHistory;return false;}
 return {skipped};
}
function validStoredPlan35(o){
 try{
  const catalog=EXERCISE_CATALOG33.concat((o.settings?.customExercises33||[]).map(e=>({...e,custom:true})));
  const history=o.coachHistory35||[],profiles=o.settings?.equipment31||[];
  const byId=id=>catalog.find(e=>e.id===id);
  for(const r of history)for(const c of r.changes)if(c.type==='exercise'){
   if(c.patch.replacementKey&&!byId(c.patch.replacementKey))return false;
   if(c.patch.workingLoad&&!profiles.some(p=>p.id===c.patch.workingLoad.equipmentId))return false;
  }
  const active=o.active;
  if(!active?.planSnapshot35)return true;
  const w=active.planSnapshot35,base=basePlanForBackup41(o,active.planId);
  if(!base||!plain35(w)||w.id!==base.id||!Array.isArray(w.exercises)||w.exercises.length!==base.exercises.length||!Number.isInteger(active.planRevision35)||active.planRevision35<0||active.planRevision35>history.length)return false;
  return w.exercises.every((e,i)=>{
   const b=base.exercises[i],p=byId(e.exerciseKey);
   return p&&e.id===b.id&&e.name===p.name&&e.mode===p.mode&&e.block===b.block&&e.group===b.group&&e.rest===b.rest&&Number.isInteger(e.sets)&&e.sets>=1&&e.sets<=12&&typeof e.target==='string'&&(e.exerciseKey===b.exerciseKey&&e.target===b.target||swapTargetValid33(e.mode,e.target))&&(!e.workingLoad35||Number.isFinite(e.workingLoad35.value)&&e.workingLoad35.value>=0&&e.workingLoad35.value<=1000&&profiles.some(p=>p.id===e.workingLoad35.equipmentId&&p.exerciseKey===e.exerciseKey))&&(e.rir35==null||validRir35(e.rir35));
  });
 }catch{return false;}
}
function coachSnapshot35(){
 return '\n\nCOACH PROTOCOL V1\n'+JSON.stringify({protocol:COACH_PROTOCOL35,version:1,masterplan:COACH_MASTER35,base:context35(),exportedAt:iso(),today:today(),workouts:PLAN.map(w=>({id:w.id,title:w.title,exercises:effectivePlan35(w.id).exercises.map(e=>({slotId:e.id,masterExerciseKey:getPlan(w.id).exercises.find(x=>x.id===e.id).exerciseKey,exerciseKey:e.exerciseKey,name:e.name,mode:e.mode,sets:e.sets,target:e.target,rir:e.rir35??null,group:e.group||null,workingLoad:e.workingLoad35||null}))})),personalWorkouts:personalWorkouts41(),catalogue:exerciseCatalog33().map(e=>({id:e.id,name:e.name,mode:e.mode})),equipment:equipmentList31(),planHistory:coachHistory35(),recommendationSchema:{protocol:COACH_PROTOCOL35,version:1,masterplan:COACH_MASTER35,id:'unique-id',createdAt:'ISO-8601 UTC timestamp',base:'copy exact base object from this snapshot',reason:'human-readable coaching rationale',changes:[{type:'exercise',planId:'master workout ID',slotId:'master slot ID',exerciseKey:'masterExerciseKey',effectiveFrom:'YYYY-MM-DD',effectiveUntil:null,patch:{replacementKey:'catalogue ID (optional)',sets:'integer (optional)',target:'mode-specific target (optional)',rir:'0–5 or null (optional)',workingLoad:'{equipmentId,value} or null (optional)'}},{type:'schedule',date:'YYYY-MM-DD',planId:'workout ID, rest, run, community or unplanned'}]}} ,null,2);
}
let pendingCoach35=null,coachError35='';
function coachPage35(){
 const latest=latestCoachRevision35();
 return title3('ASCEND AI Coach','LOCAL RECOMMENDATION PROTOCOL V1')+
 '<p>Export a fresh snapshot, share it with your coach, then import the separate recommendation JSON. Nothing is sent automatically.</p>'+
 btn('Export coach snapshot','snapshot','primary full')+
 '<label>Import recommendation JSON<input id="coach-import35" type="file" accept=".json,application/json"></label><p role="status" id="coach-status35">'+esc(coachError35)+'</p>'+
 (pendingCoach35?'<h2>Review proposed changes</h2><p>'+esc(pendingCoach35.data.reason)+'</p>'+pendingCoach35.rows.map(x=>'<div class="line"><b>'+esc(x.title)+'</b><p>'+esc(x.detail)+'</p></div>').join('')+btn('Apply confirmed changes','coach-apply35','primary full')+btn('Discard preview','coach-discard35','quiet full'):'')+
 go3('Edit individual workout','manual-plan35','Temporary or lasting changes')+
 '<h2>Plan version history</h2><p>Masterplan: '+esc(COACH_MASTER35)+'</p>'+
 (coachHistory35().slice().reverse().map(r=>'<div class="line"><b>'+esc(r.source==='coach'?'Coach recommendation':'Manual revision')+'</b><small>'+esc(r.appliedAt.slice(0,10)+' · '+r.changes.length+' changes'+(r.undoneAt?' · undone':' · active'))+'</small><p>'+esc(r.reason)+'</p></div>').join('')||'<p>No revisions yet.</p>')+
 (latest?btn('Undo latest active revision','coach-undo35','quiet full','data-id="'+esc(latest.id)+'"'):'')+
 '<small>Undo affects future workouts only. Existing logs and completed workouts remain unchanged.</small>';
}
function setCoachPreview35(data,source){
 try{const r=validateRecommendation35(data);pendingCoach35={data:r,source,rows:coachPreview35(r)};coachError35='';return true;}
 catch(e){pendingCoach35=null;coachError35=e.message;return false;}
}
function manualPlanPage35(){
 const w=getPlan(routeBeta.id)||PLAN[0];
 return title3('Individual workout','MASTERPLAN OVERLAY')+
 '<label>Workout<select id="manual-workout35">'+PLAN.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===w.id?'selected':'')+'>'+esc(p.title)+'</option>').join('')+'</select></label>'+
 form('manualPlan35','<input type="hidden" name="planId" value="'+esc(w.id)+'">'+
 select22('Exercise slot','slotId',effectivePlan35(w.id).exercises.map(e=>[e.id,e.name]),'')+
 select22('Replacement (optional)','replacementKey',[['','Keep current exercise'],...exerciseCatalog33().map(e=>[e.id,e.name])],'')+
 field('Sets (blank = unchanged)','sets','number','','min="1" max="12" step="1"')+
 field('Target (blank = unchanged)','target','text','','maxlength="40"')+
 field('RIR (blank = unchanged)','rir','number','','min="0" max="5" step="1"')+
 field('Effective from','effectiveFrom','date',today(),'required min="'+today()+'"')+
 field('Until (blank = lasting change)','effectiveUntil','date','','min="'+today()+'"')+
 '<label>Reason<textarea name="reason" required maxlength="2000"></textarea></label><p role="status" id="manual-plan-status35"></p><button class="primary full" type="submit">REVIEW CHANGE</button>')+
 '<small>Replacement requires a target appropriate for the new exercise. For group set counts or multiple days, use the coach JSON or weekly planner.</small>';
}
function manualRecommendation35(fd){
 const planId=String(fd.get('planId')||''),slotId=String(fd.get('slotId')||''),e=getPlan(planId)?.exercises.find(x=>x.id===slotId),patch={};
 if(!e)throw Error('Choose a masterplan exercise slot.');
 for(const k of ['replacementKey','target']){const v=String(fd.get(k)||'').trim();if(v)patch[k]=v;}
 for(const k of ['sets','rir']){const v=fd.get(k);if(v!==''&&v!=null)patch[k]=Number(v);}
 return coachEnvelope35([{type:'exercise',planId,slotId,exerciseKey:e.exerciseKey,effectiveFrom:String(fd.get('effectiveFrom')||''),effectiveUntil:String(fd.get('effectiveUntil')||'')||null,patch}],String(fd.get('reason')||'').trim(),'manual');
}
function rirFor35(e){return e?.rir35!=null?String(e.rir35):rirGoal();}
const baseSuggestion35=suggestion;
suggestion=function(e,selectedProfile=undefined){
 const base=baseSuggestion35(e,selectedProfile),load=e?.workingLoad35;
 if(!load||e.alternative||!equipmentMode31(e))return base;
 const profile=selectedProfile===undefined?lastEquipment31(e):selectedProfile;
 if(!profile||profile.id!==load.equipmentId)return {...base,message:base.message+' · Coach load available for its confirmed equipment only.'};
 if(base.decision==='review'||reviewFeedback34(feedbackFor34(state.active,e)))return {...base,decision:'review',load:null,reps:null,weight:'',assist:'',message:'Review technique or discomfort before using the confirmed coach load.'};
 const value=load.value,reps=Number(String(e.target).match(/^\d+/)?.[0])||null;
 return {...base,decision:'coach',reason:'Confirmed individual plan load; review and override if needed.',load:value,reps,weight:e.mode==='assist'?'':value,assist:e.mode==='assist'?value:'',message:'Confirmed plan: '+fmt(value)+' kg'+(e.mode==='assist'?' assistance':'')+' · '+e.target+' · Manual override available.'};
};
parent3.coach35='more';pages3.coach35=coachPage35;parent3['manual-plan35']='more';pages3['manual-plan35']=manualPlanPage35;
const moreCoach35=more;more=function(){return moreCoach35()+go3('ASCEND AI Coach','coach35','Snapshot, recommendations and plan versions');};
document.addEventListener('change',async ev=>{
 const input=ev.target;
 if(input.id==='manual-workout35'){subRouteBeta({type:'page',tab:'manual-plan35',id:input.value,parentTab:'coach35'});return;}
 if(input.id!=='coach-import35'||!input.files?.[0])return;
 try{const file=input.files[0];if(file.size>262144)throw Error('Recommendation file exceeds 256 KB.');setCoachPreview35(JSON.parse(await file.text()),'coach');}
 catch(e){pendingCoach35=null;coachError35=e.message;}input.value='';if(tab==='coach35')render();
});
document.addEventListener('submit',ev=>{
 if(ev.target.dataset.form!=='manualPlan35')return;ev.preventDefault();
 try{if(!setCoachPreview35(manualRecommendation35(new FormData(ev.target)),'manual'))throw Error(coachError35);navigate('coach35');}
 catch(e){const status=ev.target.querySelector('#manual-plan-status35');if(status)status.textContent=e.message;}
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action="coach-apply35"],[data-action="coach-discard35"],[data-action="coach-undo35"]');if(!b)return;
 try{
  if(b.dataset.action==='coach-discard35'){pendingCoach35=null;coachError35='';}
  else if(b.dataset.action==='coach-apply35'&&pendingCoach35){if(applyRecommendation35(pendingCoach35.data,pendingCoach35.source)){pendingCoach35=null;coachError35='Plan updated. Future workouts use the confirmed changes.';}}
  else if(b.dataset.action==='coach-undo35'&&confirm('Undo the latest active revision for future workouts?')){const r=undoCoach35(b.dataset.id);if(r){pendingCoach35=null;coachError35='Revision undone.'+(r.skipped?' '+r.skipped+' past or independently changed dates retained.':'');}}
 }catch(e){coachError35=e.message;pendingCoach35=null;}render();
});

// Persistent, local achievement catalogue. IDs are independent of titles and display order.
const ACHIEVEMENTS36=Object.freeze([
 {id:'first-session',category:'Consistency',name:'First session logged',detail:'Record a completed activity.',icon:0},
 {id:'strength-foundation',category:'Strength',name:'Strength foundation',detail:'Record a strength session with a working set.',icon:1},
 {id:'skill-discovery',category:'Calisthenics',name:'Skill discovery',detail:'Manually confirm a demonstrated skill.',icon:2},
 {id:'skill-practice',category:'Calisthenics',name:'Skill practice',detail:'Record a separate practice or linked working set.',icon:3},
 {id:'recovery-awareness',category:'Recovery',name:'Recovery awareness',detail:'Record a recovery check-in.',icon:4},
 {id:'mobility-practice',category:'Recovery',name:'Mobility practice',detail:'Record a mobility or core session.',icon:5},
 {id:'return-to-practice',category:'Consistency',name:'Return to practice',detail:'Record activities in three distinct calendar weeks; breaks are welcome.',icon:0},
 {id:'comparable-best',category:'Strength',name:'Measured progress',detail:'Improve a comparable working set on confirmed equipment.',icon:1},
 {id:'skill-control',category:'Calisthenics',name:'Controlled progression',detail:'Meet the upper target with reserve in two comparable, complete skill sessions.',icon:2},
 {id:'endurance-start',category:'Endurance',name:'Endurance foundation',detail:'Log a run with distance and elapsed time.',icon:3},
 {id:'recovery-reflection',category:'Recovery',name:'Recovery reflection',detail:'Record three check-ins on different dates, without a streak requirement.',icon:4},
 {id:'season-review',category:'Training Seasons',name:'Season reflection',detail:'Save a personal reflection in or after the final week of the twelve-week season.',icon:0},
 {id:'hybrid-foundation',category:'Hybrid Performance',name:'Hybrid foundation',detail:'Record strength, endurance, and mobility practice. No deadline or extra sessions required.',icon:5}
]);
const achievementIds36=new Set(ACHIEVEMENTS36.map(a=>a.id));
function validAchievementState36(a){
 if(a===undefined)return true;
 return exact35(a,['version','unlocked'])&&a.version===1&&Array.isArray(a.unlocked)&&a.unlocked.length<=ACHIEVEMENTS36.length&&new Set(a.unlocked.map(x=>x?.id)).size===a.unlocked.length&&a.unlocked.every(x=>exact35(x,['id','earnedAt','seenAt','origin'])&&achievementIds36.has(x.id)&&typeof x.earnedAt==='string'&&Number.isFinite(Date.parse(x.earnedAt))&&(x.seenAt===null||typeof x.seenAt==='string'&&Number.isFinite(Date.parse(x.seenAt)))&&['existing','recorded'].includes(x.origin));
}
function actualRecord36(r){return r&&dateValid35(r.date)&&r.date<=today()&&r.classification38!=='test'&&!r.test&&!r.synthetic&&!r.isTest&&!['test','synthetic','simulation'].includes(r.source);}
function sessionEvidence36(s){return actualRecord36(s)&&Array.isArray(s.logs)&&!isTestSession31(s)&&(s.planId==='community'?Number.isFinite(s.durationMinutes)&&s.durationMinutes>0:s.logs.some(l=>!l.warmup&&['weight','assistance','reps','seconds','distance'].some(k=>Number.isFinite(l[k])&&l[k]>0)));}
function seasonReflectionValid36(r){return r===undefined||Array.isArray(r)&&r.length<=100&&r.every(x=>exact35(x,['seasonStart','date','notes'])&&dateValid35(x.seasonStart)&&dateValid35(x.date)&&typeof x.notes==='string'&&x.notes.trim().length>0&&x.notes.length<=2000);}
function achievementEvidence36(){
 const sessions=state.sessions.filter(sessionEvidence36),runs=state.runs.filter(r=>actualRecord36(r)&&Number.isFinite(r.km)&&r.km>0&&Number.isFinite(r.minutes)&&r.minutes>0),checks=state.checkins.filter(c=>actualRecord36(c)&&[c.energy,c.recovery,c.sleep,c.soreness].some(Number.isFinite));
 const strength=sessions.filter(s=>s.category==='Strength'&&s.logs.some(l=>!l.warmup&&['weight','assistance','reps','seconds'].some(k=>Number.isFinite(l[k])&&l[k]>0)));
 const skills=Object.entries(SKILLS).flatMap(([cat,names])=>names.map(n=>cat+':'+n));
 const attempts=skillAttempts34(),grouped=new Map();
 for(const a of attempts){const k=skillComparableKey34(a);if(!grouped.has(k))grouped.set(k,[]);grouped.get(k).push(a);}
 const sorted=[...strength].sort((a,b)=>a.date.localeCompare(b.date)||String(a.endedAt||a.updatedAt||'').localeCompare(String(b.endedAt||b.updatedAt||'')));
 // Only recorded, same-device, same-rep or same-load comparisons. Do not treat an initial baseline as a PR.
 const pr=sorted.some((s,i)=>signaturePRsRC2(s,sorted.slice(0,i)).length>0);
 const mobility=sessions.some(s=>['Mobility','Core'].includes(s.category));
 const weeks=new Set(sessions.concat(runs).map(x=>weekStart(parseDate(x.date))));
 return {'first-session':sessions.length+runs.length>0,'strength-foundation':strength.length>0,'skill-discovery':skills.some(k=>state.skills[k]==='achieved'),'skill-practice':attempts.length>0,'recovery-awareness':checks.length>0,'mobility-practice':mobility,'return-to-practice':weeks.size>=3,'comparable-best':pr,'skill-control':[...grouped.values()].some(a=>skillRecommendation34(a).decision==='consider'),'endurance-start':runs.length>0,'recovery-reflection':new Set(checks.map(c=>c.date)).size>=3,'season-review':(state.seasonReflections36||[]).some(r=>r.notes.trim()&&dateValid35(r.date)&&r.date<=today()&&Date.parse(r.date)-Date.parse(r.seasonStart)>=77*86400000),'hybrid-foundation':strength.length>0&&runs.length>0&&mobility};
}
function achievementRecords36(){return state.achievements36?.unlocked||[];}
function achievementPending36(){return achievementRecords36().filter(r=>r.seenAt===null);}
let achievementContext36=null;
function collectAchievements36(){
 const old=state.achievements36,previous=achievementRecords36(),known=new Set(previous.map(r=>r.id));
 const context=JSON.stringify([state.sessions,state.runs,state.checkins,state.skills,state.skillLogs,state.seasonReflections36||[],today(),old===undefined]);
 if(context===achievementContext36)return [];
 achievementContext36=context;
 const evidence=achievementEvidence36();
 const next=ACHIEVEMENTS36.filter(a=>evidence[a.id]&&!known.has(a.id)).map(a=>({id:a.id,earnedAt:iso(),seenAt:null,origin:old===undefined?'existing':'recorded'}));
 if(old===undefined||next.length)state.achievements36={version:1,unlocked:previous.concat(next)};
 return next;
}
function markAchievementSeen36(id){
 const record=achievementRecords36().find(r=>r.id===id);
 if(!record||record.seenAt!==null)return false;
 const old=state.achievements36;
 state.achievements36={version:1,unlocked:old.unlocked.map(r=>r.id===id?{...r,seenAt:iso()}:r)};
 if(!save()){state.achievements36=old;return false;}return true;
}
function achievementPrefs36(){return {sound:state.settings.achievementSound36===true,vibration:state.settings.achievementVibration36===true};}
function achievementNotice36(){
 const n=achievementPending36().length;
 if(!n||state.active||['welcomeRC2','milestones4','achievementReveal36'].includes(tab))return '';
 return '<div class="achievement-notice36" role="status">'+btn(n+' unseen achievement'+(n===1?'':'s')+' · View collection','route3','full','data-id="achievementReveal36"')+'</div>';
}
milestoneData4=function(){
 const records=achievementRecords36();
 return ACHIEVEMENTS36.map(a=>({...a,earned:records.some(r=>r.id===a.id)}));
};
const oldBadge36=signatureBadgeRC2;
signatureBadgeRC2=function(i,earned){return oldBadge36(ACHIEVEMENTS36[i]?.icon??0,earned);};
function achievementReveal36(){
 const pending=achievementPending36(),r=pending[0],a=ACHIEVEMENTS36.find(x=>x.id===r?.id);
 if(!a)return title3('Achievement collection')+'<p>All achievements viewed.</p>'+go3('View collection','milestones4');
 return title3('Achievement unlocked',pending.length+' TO VIEW')+
 '<section class="achievement-hero36 signature-reveal"><div class="achievement-metal36">'+signatureBadgeRC2(ACHIEVEMENTS36.indexOf(a),true)+'</div><small>'+esc(a.category.toUpperCase())+'</small><h2>'+esc(a.name)+'</h2><p>'+esc(a.detail)+'</p><small>'+ (r.origin==='existing'?'Recognised from your existing records.':'Recorded '+esc(r.earnedAt.slice(0,10)))+'</small></section>'+
 btn(pending.length>1?'View next achievement':'Finish viewing','achievement-seen36','primary full','data-id="'+esc(a.id)+'"')+
 btn('View later','route3','quiet full','data-id="milestones4"');
}
function achievementCollection36(){
 const m=milestoneData4(),count=m.filter(x=>x.earned).length,pending=achievementPending36().length;
 return title3('Achievements','TITANIUM COLLECTION')+'<div class="journey-heading"><div><small>PERSONAL MILESTONES</small><div class="big">'+count+'<small> / '+m.length+'</small></div></div>'+signatureBadgeRC2(0,count===m.length)+'</div><div class="bar"><span style="width:'+100*count/m.length+'%"></span></div>'+
 (pending?btn('Reveal '+pending+' unseen achievement'+(pending===1?'':'s'),'route3','primary full','data-id="achievementReveal36"'):'')+
 '<p>Recognition, not training targets. Rest days and breaks never reset your collection.</p>'+
 [...new Set(m.map(x=>x.category))].map(cat=>'<h2>'+esc(cat)+'</h2><div class="signature-collection">'+m.filter(x=>x.category===cat).map(x=>'<section class="signature-achievement '+(x.earned?'milestone-earned':'')+'">'+signatureBadgeRC2(m.indexOf(x),x.earned)+'<div><h3>'+esc(x.name)+'</h3><small>'+esc(x.detail)+'</small><span class="achievement-label">'+(x.earned?'✓ Achieved':'Not yet logged')+'</span></div></section>').join('')+'</div>').join('')+
 go3('Achievement preferences','achievementPrefs36')+go3('Season reflection','seasonReflection36');
}
parent3.achievementReveal36='progress';pages3.achievementReveal36=achievementReveal36;
pages3.milestones4=achievementCollection36;
parent3.achievementPrefs36='progress';pages3.achievementPrefs36=()=>title3('Achievement preferences')+form('achievementPrefs36','<label><input type="checkbox" name="sound" '+(achievementPrefs36().sound?'checked':'')+'>Play a sound when I open a reveal</label><label><input type="checkbox" name="vibration" '+(achievementPrefs36().vibration?'checked':'')+'>Vibrate when I open a reveal</label><button class="primary full" type="submit">SAVE PREFERENCES</button>')+'<small>Sound and vibration are optional and depend on device support. No interruption during a live workout.</small>';
parent3.seasonReflection36='progress';pages3.seasonReflection36=()=>title3('Season reflection')+'<p>Review your learning, recovery and training choices, without a minimum activity count.</p>'+((weekNumber()>=12&&Date.parse(today())-Date.parse(state.seasonStart)>=77*86400000)?form('seasonReflection36','<label>Reflection<textarea name="notes" required maxlength="2000"></textarea></label><button class="primary full" type="submit">SAVE REFLECTION</button>'):'<p>Available in the final week of the twelve-week season.</p>')+(state.seasonReflections36||[]).map(r=>'<div class="line"><small>'+esc(r.date)+'</small><p>'+esc(r.notes)+'</p></div>').join('');
const renderAchievements36=render;render=function(){renderAchievements36();const notice=achievementNotice36();if(notice){const app=$('#app');if(app.insertAdjacentHTML)app.insertAdjacentHTML('afterbegin',notice);}};
const durableSave36=save;save=function(){
 const previous=state.achievements36;
 if(startupFault)return false;
 collectAchievements36();
 const ok=durableSave36();
 if(!ok){achievementContext36=null;if(previous===undefined)delete state.achievements36;else state.achievements36=previous;}
 return ok;
};
function playAchievement36(){
 const p=achievementPrefs36();
 if(p.sound){unlockAudio2();tone2(660,.18,{...prefs2(),sound:true});}
 if(p.vibration)try{navigator.vibrate?.([65,45,95]);}catch{}
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action="achievement-seen36"],[data-id="achievementReveal36"][data-action="route3"]');if(!b)return;
 if(b.dataset.action==='achievement-seen36'){if(markAchievementSeen36(b.dataset.id)){render();if(achievementPending36().length)playAchievement36();}}
 else if(!state.active)playAchievement36();
});
document.addEventListener('submit',ev=>{
 const action=ev.target.dataset.form;
 if(!['achievementPrefs36','seasonReflection36'].includes(action))return;
 ev.preventDefault();const fd=new FormData(ev.target);
 if(action==='achievementPrefs36'){state.settings.achievementSound36=fd.has('sound');state.settings.achievementVibration36=fd.has('vibration');if(save())toast('Preferences saved');return;}
 const notes=String(fd.get('notes')||'').trim();
 if(!notes||notes.length>2000||weekNumber()<12||Date.parse(today())-Date.parse(state.seasonStart)<77*86400000)return;
 const old=state.seasonReflections36;state.seasonReflections36=[...(old||[]).filter(r=>r.seasonStart!==state.seasonStart),{seasonStart:state.seasonStart,date:today(),notes}];if(save()){render();toast('Reflection saved');}else if(old===undefined)delete state.seasonReflections36;else state.seasonReflections36=old;
});


function classifyActivity38(id,kind,exclude){
 const list=kind==='run'?state.runs:kind==='session'?state.sessions:null;
 if(!list)return false;const r=list.find(x=>x.id===id);if(!r)return false;
 const old=r.classification38;
 if(exclude){if(isTestSession31(r))return false;r.classification38='test';}
 else{if(old!=='test')return false;delete r.classification38;}
 // Changing eligibility does not rewrite sets, dates, duration or past achievements.
 if(!save()){if(old===undefined)delete r.classification38;else r.classification38=old;return false;}
 pendingPRRC2=[];return true;
}
const oldJournalDetails38=pages3.journal4;
pages3.journal4=()=>{
 const r=state.sessions.find(x=>x.id===journalId4)||state.runs.find(x=>x.id===journalId4);
 const html=oldJournalDetails38();if(!r)return html;
 const kind=state.sessions.includes(r)?'session':'run',test=isTestSession31(r);
 return html+'<section class="panel"><h2>Data classification</h2><p>'+ (test?'Test activity · excluded from performance and workload.':'Included in training history and eligible analytics.')+'</p>'+
 (r.classification38==='test'?btn('Include as actual activity','classify-activity38','quiet full','data-kind="'+kind+'" data-id="'+esc(r.id)+'" data-exclude="no"'):test?'<small>Explicitly identified test record; original log retained.</small>':btn('Mark as test activity','classify-activity38','quiet full','data-kind="'+kind+'" data-id="'+esc(r.id)+'" data-exclude="yes"'))+
 '<small>Only change this if you know whether the activity really took place. Logs remain available in the journal and backup.</small></section>';
};
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action="classify-activity38"]');if(!b)return;
 const exclude=b.dataset.exclude==='yes';
 if(!confirm(exclude?'Exclude this test activity from performance and workload? The log will remain saved.':'Confirm that this was an actual training activity?'))return;
 if(classifyActivity38(b.dataset.id,b.dataset.kind,exclude)){render();toast('Activity classification saved');}
});

// Community station totals are never silently converted into working sets.
// Link one actually performed, confirmed working set to its own equipment profile.
function communityFingerprint41(x){return JSON.stringify([x.name,x.weight,x.reps,x.convention,x.distance??null,x.seconds??null,x.notes||'']);}
function communityCandidates39(s){
 if(!s||s.planId!=='community'||!actualRecord36(s)||isTestSession31(s))return [];
 return (s.stations||[]).flatMap((x,i)=>{
  const e=exerciseByName33(x.name);
  if(!e||e.mode!=='weight'||!Number.isFinite(x.weight)||x.weight<=0||!Number.isInteger(x.reps)||x.reps<=0||x.reps>200||!x.convention)return [];
  const fingerprint=communityFingerprint41(x);
  if(s.logs.some(l=>l.communitySet39?.fingerprint===fingerprint))return [];
  const profiles=equipmentFor31({name:e.name,exerciseKey:e.id,mode:e.mode}).filter(p=>p.convention===x.convention);
  return profiles.length?[{index:i,e,station:x,fingerprint,profiles}]:[];
 });
}
function linkCommunitySet39(fd){
 const s=state.sessions.find(s=>s.id===fd.get('sessionId'));
 const c=communityCandidates39(s).find(c=>c.index===Number(fd.get('stationIndex'))&&c.fingerprint===fd.get('fingerprint'));
 if(!c||!fd.has('confirmed'))return false;
 const p=c.profiles.find(p=>p.id===fd.get('equipmentId')),rir=number(fd.get('rir'));
 if(!p||rir!==null&&(!Number.isInteger(rir)||rir<0||rir>10))return false;
 const l={id:uid(),exerciseId:'community:'+c.e.id,exerciseKey:c.e.id,name:c.e.name,mode:'weight',set:s.logs.filter(l=>l.exerciseKey===c.e.id).length+1,weight:c.station.weight,reps:c.station.reps,right:null,seconds:null,distance:null,assistance:null,bandNames:'',rir,notes:String(c.station.notes||''),convention:p.convention,equipmentId:p.id,equipmentSnapshot:{name:p.name,convention:p.convention,step:p.step},warmup:false,createdAt:iso(),communitySet39:{confirmed:true,fingerprint:c.fingerprint,stationIndex:c.index}};
 const before=s.logs;s.logs=before.concat(l);
 if(!save()){s.logs=before;return false;}return true;
}
function unlinkCommunitySet39(sessionId,logId){
 const s=state.sessions.find(s=>s.id===sessionId&&s.planId==='community'),l=s?.logs.find(l=>l.id===logId&&l.communitySet39?.confirmed===true);
 if(!l)return false;const before=s.logs;s.logs=before.filter(x=>x.id!==logId);
 if(!save()){s.logs=before;return false;}pendingPRRC2=[];return true;
}
function communityLinkMarkup39(s){
 if(s?.planId!=='community'||isTestSession31(s))return '';
 const candidates=communityCandidates39(s),linked=s.logs.filter(l=>l.communitySet39?.confirmed===true);
 return '<section class="panel"><h2>Comparable working sets</h2><p>Station totals remain separate. Only link a single actual working set with a matching saved equipment profile and weight convention. The session duration and workload are not counted again.</p>'+
 linked.map(l=>'<div class="line"><b>'+esc(l.name)+'</b><p>'+esc(logText(l))+'</p><small>'+esc(l.equipmentSnapshot?.name||'')+' · Confirmed from community station</small>'+btn('Remove performance link','unlink-community39','quiet full','data-session="'+esc(s.id)+'" data-id="'+esc(l.id)+'"')+'</div>').join('')+
 (candidates.length?candidates.map(c=>'<details><summary>'+esc(c.e.name+' · '+fmt(c.station.weight)+' kg × '+c.station.reps)+'</summary>'+form('communityLink39','<input type="hidden" name="sessionId" value="'+esc(s.id)+'"><input type="hidden" name="stationIndex" value="'+c.index+'"><input type="hidden" name="fingerprint" value="'+esc(c.fingerprint)+'">'+select22('Confirmed equipment','equipmentId',[['','Choose the matching setup'],...c.profiles.map(p=>[p.id,p.name])],'')+field('RIR (optional)','rir','number','','min="0" max="10" step="1"')+'<label><input type="checkbox" name="confirmed" required>These are the weight and repetitions of one actual working set, not combined rounds or total reps. The equipment and convention match.</label><button class="full" type="submit">LINK WORKING SET</button><small role="status" data-community-link-status39></small>')+'</details>').join(''):'<small>No unlinked station has an exact catalogue movement, positive load and reps, and a matching saved equipment profile.</small>')+'</section>';
}
const journalCommunity39=pages3.journal4;
pages3.journal4=()=>journalCommunity39()+communityLinkMarkup39(state.sessions.find(s=>s.id===journalId4));
document.addEventListener('submit',ev=>{
 if(ev.target.dataset.form!=='communityLink39')return;ev.preventDefault();
 if(linkCommunitySet39(new FormData(ev.target))){render();toast('Comparable set linked');}
 else{const status=ev.target.querySelector('[data-community-link-status39]');if(status)status.textContent='Confirm one actual set and select its exact equipment profile.';}
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action="unlink-community39"]');if(!b)return;
 if(confirm('Remove the performance link? The original community station stays saved.')&&unlinkCommunitySet39(b.dataset.session,b.dataset.id)){render();toast('Performance link removed');}
});

const personalBlocks41=['Movement prep','Main strength','Skill','Accessory','Cooldown'];
const personalCategories41=['Strength','Athletic','Combat','Mobility','Core'];
function personalWorkouts41(){return state.settings?.customWorkouts41||[];}
function allWorkouts41(){return PLAN.concat(personalWorkouts41());}
function basePlanForBackup41(o,id){return PLAN.find(w=>w.id===id)||RECOVERY_PLANS45.find(w=>w.id===id)||(o.settings?.customWorkouts41||[]).find(w=>w.id===id);}
function plannerChoices41(custom=personalWorkouts41()){return choices22.concat(custom.map(w=>[w.id,w.title+' · Personal']));}
function validCustomWorkouts41(list,custom){
 if(list===undefined)return true;
 if(!Array.isArray(list)||list.length>100||!validCustomExercises33(custom))return false;
 const profiles=EXERCISE_CATALOG33.concat(custom||[]),ids=new Set();
 return list.every(w=>{
  if(!exact35(w,['id','title','category','minutes','description','exercises'])||typeof w.id!=='string'||!/^custom-w-[A-Za-z0-9-]+$/.test(w.id)||ids.has(w.id)||typeof w.title!=='string'||!w.title.trim()||w.title.length>70||!personalCategories41.includes(w.category)||!Number.isInteger(w.minutes)||w.minutes<5||w.minutes>180||w.description!=='Personal workout · local template'||!Array.isArray(w.exercises)||!w.exercises.length||w.exercises.length>30)return false;
  ids.add(w.id);
  return w.exercises.every((e,i)=>{
   const p=profiles.find(p=>p.id===e?.exerciseKey);
   return p&&exact35(e,['id','exerciseKey','name','mode','sets','target','rest','block','group'])&&e.id===w.id+'-'+(i+1)&&e.name===p.name&&e.mode===p.mode&&Number.isInteger(e.sets)&&e.sets>=1&&e.sets<=12&&swapTargetValid33(e.mode,e.target)&&Number.isInteger(e.rest)&&e.rest>=0&&e.rest<=600&&personalBlocks41.includes(e.block)&&e.group==='';
  });
 });
}
function newPersonalRow41(key){
 const e=exerciseProfile33(key)||exerciseFilter33()[0];
 return {key:e.id,sets:3,target:defaultSwapTarget33(e),rest:60,block:'Main strength'};
}
function makePersonalWorkout41(d){
 const id='custom-w-'+uid(),w={id,title:String(d.title||'').trim(),category:d.category,minutes:Number(d.minutes),description:'Personal workout · local template',exercises:d.rows.map((r,i)=>{
  const e=exerciseProfile33(r.key);if(!e)throw Error('Choose a valid exercise.');
  return {id:id+'-'+(i+1),exerciseKey:e.id,name:e.name,mode:e.mode,sets:Number(r.sets),target:String(r.target).trim(),rest:Number(r.rest),block:r.block,group:''};
 })};
 const list=personalWorkouts41().concat(w);
 if(!validCustomWorkouts41(list,state.settings.customExercises33))throw Error('Check name, duration, sets, rest and target units for each exercise.');
 const old=state.settings.customWorkouts41;
 state.settings.customWorkouts41=list;
 try{if(save())return w;}catch(e){if(old===undefined)delete state.settings.customWorkouts41;else state.settings.customWorkouts41=old;throw e;}
 if(old===undefined)delete state.settings.customWorkouts41;else state.settings.customWorkouts41=old;
 return null;
}
let personalDraft41=null;
function personalListPage41(){
 return title3('Personal workouts')+'<p>Build sessions from the exercise library. Saved templates stay unchanged so that previous logs retain their context.</p>'+btn('Create workout','personal-new41','primary full')+personalWorkouts41().map(w=>panel('<h2>'+esc(w.title)+'</h2><p>'+esc(w.category)+' · '+w.exercises.length+' exercises · '+w.minutes+' min</p>'+btn('Preview workout','preview','full','data-id="'+esc(w.id)+'"')+btn('Copy & customize','personal-copy41','quiet full','data-id="'+esc(w.id)+'"'))).join('');
}
function personalBuilderPage41(){
 if(!personalDraft41)personalDraft41={title:'',category:'Strength',minutes:45,rows:[newPersonalRow41()]};
 const d=personalDraft41,options=exerciseFilter33().map(e=>[e.id,e.name]);
 return title3('Build workout')+form('personalWorkout41',field('Workout name','title','text',d.title,'required maxlength="70"')+select22('Training category','category',personalCategories41.map(x=>[x,x]),d.category)+field('Available minutes','minutes','number',d.minutes,'min="5" max="180" required')+
 d.rows.map((r,i)=>panel('<h2>Exercise '+(i+1)+'</h2>'+select22('Movement','key-'+i,options,r.key)+select22('Block','block-'+i,personalBlocks41.map(x=>[x,x]),r.block)+field('Sets','sets-'+i,'number',r.sets,'min="1" max="12" required')+field('Target · e.g. '+esc(defaultSwapTarget33(exerciseProfile33(r.key)||exerciseFilter33()[0])),'target-'+i,'text',r.target,'required maxlength="40"')+field('Rest (seconds)','rest-'+i,'number',r.rest,'min="0" max="600" required')+(d.rows.length>1?btn('Remove exercise','personal-remove41','quiet full','data-index="'+i+'"'):'')+(i>0?btn('Move up','personal-up41','quiet full','data-index="'+i+'"'):'') )).join('')+
 (d.rows.length<30?btn('+ Add exercise','personal-row-add41','full'):'')+'<button type="submit" class="primary full">SAVE WORKOUT</button><small role="status" id="personal-status41"></small>');
}
function readPersonalDraft41(f){
 const fd=new FormData(f);
 return {title:String(fd.get('title')||''),category:String(fd.get('category')),minutes:fd.get('minutes'),rows:personalDraft41.rows.map((r,i)=>({key:String(fd.get('key-'+i)),block:String(fd.get('block-'+i)),sets:fd.get('sets-'+i),target:String(fd.get('target-'+i)||''),rest:fd.get('rest-'+i)}))};
}
pages3.personalWorkouts41=personalListPage41;pages3.workoutBuilder41=personalBuilderPage41;
parent3.personalWorkouts41='library';parent3.workoutBuilder41='library';
const library41=library;
library=()=>library41()+go3('Personal workouts','personalWorkouts41','Build and save your own sessions');
document.addEventListener('change',ev=>{
 const e=ev.target,f=e.closest?.('form[data-form="personalWorkout41"]');
 if(!f||!/^key-\d+$/.test(e.name))return;
 const i=Number(e.name.slice(4)),p=exerciseProfile33(e.value);if(!p)return;
 personalDraft41=readPersonalDraft41(f);personalDraft41.rows[i].target=defaultSwapTarget33(p);render();
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action]');if(!b)return;
 const a=b.dataset.action;
 if(a==='personal-new41'||a==='personal-copy41'||a==='personal-add41'){
  if(a==='personal-copy41'){const w=getPlan(b.dataset.id);if(!w)return;personalDraft41={title:(w.title+' copy').slice(0,70),category:w.category,minutes:w.minutes,rows:w.exercises.map(e=>({key:e.exerciseKey,sets:e.sets,target:e.target,rest:e.rest,block:e.block}))};}
  else personalDraft41={title:'',category:'Strength',minutes:45,rows:[newPersonalRow41(a==='personal-add41'?b.dataset.id:undefined)]};
  navigate('workoutBuilder41');return;
 }
 if(!['personal-row-add41','personal-remove41','personal-up41'].includes(a))return;
 const f=b.closest('form');if(!f||!personalDraft41)return;
 personalDraft41=readPersonalDraft41(f);const rows=personalDraft41.rows,i=Number(b.dataset.index);
 if(a==='personal-row-add41'&&rows.length<30)rows.push(newPersonalRow41());
 if(a==='personal-remove41'&&rows.length>1&&i>=0&&i<rows.length)rows.splice(i,1);
 if(a==='personal-up41'&&i>0&&i<rows.length)[rows[i-1],rows[i]]=[rows[i],rows[i-1]];
 render();
});
document.addEventListener('submit',ev=>{
 if(ev.target.dataset.form!=='personalWorkout41')return;ev.preventDefault();
 personalDraft41=readPersonalDraft41(ev.target);
 try{const w=makePersonalWorkout41(personalDraft41);if(w){personalDraft41=null;navigate('personalWorkouts41');toast('Personal workout saved');}}
 catch(e){const status=ev.target.querySelector('#personal-status41');if(status)status.textContent=e.message;}
});
function backupIntegrity41(o){
 if(!validBackup(o))throw Error('Unsupported or invalid backup.');
 for(const k of ['sessions','runs','checkins']){
  const seen=new Set();for(const r of o[k]){
   if(!dateValid35(r?.date))throw Error('Invalid date in '+k+'.');
   if(r.id){if(typeof r.id!=='string'||seen.has(r.id))throw Error('Duplicate or invalid ID in '+k+'.');seen.add(r.id);}
  }
 }
 const sets=new Set();
 for(const r of [...o.sessions,...(o.active?[o.active]:[])])for(const l of r.logs){
  if(l.id){if(typeof l.id!=='string'||sets.has(l.id))throw Error('Duplicate or invalid set ID.');sets.add(l.id);}
 }
 if(o.active){
  const active=o.active,w=active.planSnapshot35||basePlanForBackup41(o,active.planId),seen=new Set();
  for(const q of active.queue){
   const e=w.exercises.find(e=>e.id===q?.exerciseId),k=q?.exerciseId+':'+q?.set;
   if(!e||!Number.isInteger(q.set)||q.set<1||q.set>e.sets||seen.has(k))throw Error('Invalid or duplicate active workout step.');
   seen.add(k);
  }
  if(active.logs.some(l=>!l||typeof l.name!=='string'||!l.warmup&&l.queueIndex!=null&&(!Number.isInteger(l.queueIndex)||l.queueIndex<0||l.queueIndex>=active.queue.length)))throw Error('Invalid active workout log.');
 }
 return true;
}
function restoreBackup41(o){
 backupIntegrity41(o);
 if(state.active)throw Error('Finish your active workout and export a backup before replacing data.');
 if(!confirm('Replace ALL local ASCEND data? This backup contains '+o.sessions.length+' sessions, '+o.runs.length+' runs and '+o.checkins.length+' check-ins'+(o.active?', including an unfinished workout':'')+'. Export your current data first if needed.'))return false;
 const old=state;
 state={...defaults(),...o,settings:{...defaults().settings,...o.settings}};
 achievementContext36=null;signatureKnownRC2=null;signaturePendingRC2.clear();pendingPRRC2=[];
 try{if(save())return true;}catch(e){state=old;achievementContext36=null;throw e;}
 state=old;achievementContext36=null;return false;
}

/* ASCEND Field System 006 — presentation only. Stable masterplan and training engine retained. */
const FIELD42=true;
// Presentation only: canonical workout categories are the semantic color source. Community/personal inherit their actual category.
const categoryTones43=Object.freeze({strength:'strength',athletic:'athletic',combat:'combat',running:'running',mobility:'mobility',core:'core'});
const toneMap42=Object.freeze({foundation:'strength',ascent:'strength',sculpt:'strength',elevate:'strength',ignition:'athletic',momentum:'athletic',strike:'combat',run:'running','restore-a':'mobility','restore-b':'mobility','restore-c':'mobility','home-core':'core',rest:'mobility'});
function categoryTone43(category){const key=String(category||'').trim().toLowerCase();return Object.hasOwn(categoryTones43,key)?categoryTones43[key]:'neutral';}
function tone42(id,category){return Object.hasOwn(toneMap42,id)?toneMap42[id]:categoryTone43(category||getPlan(id)?.category);}
function recordTone42(s){return tone42(s?.planId||(s?.km!=null?'run':null),s?.category);}
function dayTone43(d){
 if(d.replacement)return recordTone42(d.replacement);
 if(d.id==='community'||d.id==='unplanned'&&d.logged){
  const sessions=d.id==='community'?d.sessions.filter(s=>s.planId==='community'):d.sessions;
  const list=[...sessions.map(recordTone42),...(d.id==='unplanned'?d.runs.map(()=> 'running'):[])];
  const tones=new Set(list);return tones.size===1?[...tones][0]:'neutral';
 }
 return tone42(d.id,getPlan(d.id)?.category);
}
function toneAttr42(id,category){return 'data-tone42="'+tone42(id,category)+'"';}
function actualDay42(date){
 const sessions=state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)&&s.date===date);
 const runs=state.runs.filter(r=>actualRecord36(r)&&!isTestSession31(r)&&r.date===date);
 const id=planned22(date),candidate=replacementFor32(date),replacement=candidate&&actualRecord36(candidate)?candidate:null;
 const plannedMatch=id==='run'?runs.length>0:id==='community'?sessions.some(s=>s.planId==='community'):sessions.some(s=>s.planId===id);
 return {id,sessions,runs,replacement,matched:!!replacement||plannedMatch,logged:sessions.length+runs.length};
}
function dayTitle42(id){return getPlan(id)?.title||({run:'Run',rest:'Rest',community:'Community',unplanned:'Unplanned'}[id]||'Unplanned');}
function weekCalendar42(){
 return '<div class="week3 field-week42" role="list" aria-label="Current week">'+dates22(0).map(date=>{
  let d=actualDay42(date),tone=dayTone43(d),stateText=d.replacement?'Replaced':d.matched?'Completed':d.logged?'Other activity logged':d.id==='rest'?'Rest':d.id==='unplanned'?'Unplanned':'Planned';
  return '<span role="listitem" class="'+(date===today()?'current3':'')+'" data-tone42="'+tone+'" aria-label="'+esc(parseDate(date).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+', '+dayTitle42(d.id)+', '+stateText)+'"><span class="field-day-label42">'+esc(parseDate(date).toLocaleDateString('en-GB',{weekday:'short'}))+'</span><b>'+parseDate(date).getDate()+'</b><i class="field-day-state42" aria-hidden="true">'+(d.matched?'✓':d.logged?'•':d.id==='rest'?'–':d.id==='unplanned'?'·':'●')+'</i></span>';
 }).join('')+'</div>';
}
function readiness42(){
 const c=[...state.checkins].filter(x=>x.date<=today()&&[x.energy,x.recovery,x.sleep,x.soreness].some(Number.isFinite)).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
 return '<section class="panel field-readiness42"><div class="row"><small>'+ (c?'Self-reported · '+esc(c.date===today()?'Today':c.date):'No check-in yet')+'</small>'+btn(c?.date===today()?'Edit':'Check in','checkin','quiet')+'</div><div class="grid three">'+metric3('Energy',c?.energy==null?'—':c.energy+'/10')+metric3('Recovery',c?.recovery==null?'—':c.recovery+'/10')+metric3('Sleep',c?.sleep==null?'—':c.sleep+' h')+'</div></section>';
}
function fieldHeading42(n,sub){return '<div class="field-heading42"><h1>'+esc(n)+'</h1>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>'}
function fieldSection42(n,action=''){return '<div class="field-section42"><h2>'+esc(n)+'</h2>'+action+'</div>';}
dashboard=function(){
 const date=today(),d=actualDay42(date),w=getPlan(d.id),a=state.active;
 let title=w?.title||({run:'Running',rest:'Rest day',community:'Community workout',unplanned:'Choose a session'}[d.id]||'Choose a session'),meta=w?w.category+' · '+w.minutes+' min · '+w.exercises.length+' movements':d.id==='run'?'Manual running log':d.id==='rest'?'Rest is part of the plan.':d.id==='community'?'Log a completed activity or link a replacement.':'Choose based on your plan and recovery.';
 let id=d.id,tone=dayTone43(d),status=d.replacement?'Replaced':d.matched?'Completed':d.id==='rest'?'Recovery':d.id==='unplanned'?'Unplanned':'Planned',primary;
 if(a){title=a.title;meta=a.category+' · Workout in progress';tone=recordTone42(a);status='In progress';primary=btn('Resume workout','resume','primary full');}
 else if(d.matched){title=d.replacement?.title||(w?.title|| (d.id==='run'?'Running':'Community workout'));meta=d.replacement?dayTitle42(d.id)+' replaced · no additional session required':'Session logged · rest is a valid choice.';tone=d.replacement?recordTone42(d.replacement):tone;primary=btn('View training history','history','primary full');}
 else if(w){primary=btn('View & start','preview','primary full','data-id="'+esc(w.id)+'"');}
 else if(d.id==='run'){primary=btn('Log run','run','primary full');}
 else if(d.id==='rest'){primary=btn('Open recovery','restore','primary full');}
 else if(d.id==='community'){primary=btn('Log community workout','community','primary full');}
 else primary=btn('Open workout library','library','primary full');
 const other=d.logged&&!d.matched&&!a?'<div class="field-note42" role="status">'+d.logged+' other '+(d.logged===1?'activity':'activities')+' logged today. Review your plan before adding training. '+btn('History','history','quiet')+'</div>':'';
 let wload=weekLoadBeta(0);
 return fieldHeading42('Today',parseDate(date).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+' · Week '+weekNumber()+' · '+phase(weekNumber()))+
 '<section class="panel hero session-card40 field-session42" data-tone42="'+tone+'"><div class="field-session-top42"><span class="field-category42">'+esc(a?.category||d.replacement?.category||w?.category||dayTitle42(d.id))+'</span><span class="field-status42">'+esc(status)+'</span></div><h2>'+esc(title)+'</h2><p>'+esc(meta)+'</p>'+primary+
 (a?'': '<div class="field-actions42">'+btn('Change plan','field-planner42','quiet full')+btn('Log activity','field-activity42','quiet full')+'</div>')+'</section>'+other+
 fieldSection42('This week',btn('Planner ›','field-planner42','quiet'))+'<section class="panel field-week-panel42">'+weekCalendar42()+'</section>'+
 fieldSection42('Your readiness')+readiness42()+fieldSection42('Training overview',btn('History ›','history','quiet'))+
 '<section class="panel field-overview42"><div class="grid three">'+metric3('Activities',wload.total)+metric3('Minutes',fmt(wload.minutes))+metric3('Load AU',wload.rated?fmt(wload.load):'—')+'</div>'+go3('Weekly summary','weeksummary')+'</section>'+
 '<div class="grid field-secondary42">'+btn('Community log','community')+btn('Log run','run')+'</div>';
};
function workoutCard42(w){
 return '<button class="listbutton field-workout42" data-action="preview" data-id="'+esc(w.id)+'" '+toneAttr42(w.id,w.category)+'><span class="field-category42">'+esc(w.category)+'</span><b>'+esc(w.title)+'</b><span class="field-card-meta42">'+w.minutes+' min · '+w.exercises.length+' movements</span><span class="field-card-arrow42" aria-hidden="true">›</span></button>';
}
let libraryFilter42='All',libraryQuery42='';
function filterWorkouts42(){
 const q=libraryQuery42.toLowerCase().trim(),items=PLAN.filter(w=>(libraryFilter42==='All'||w.category===libraryFilter42)&&(!q||[w.title,w.category,w.description,...w.exercises.map(x=>x.name)].join(' ').toLowerCase().includes(q)));
 return '<small class="field-result-count42">'+items.length+' '+(items.length===1?'workout':'workouts')+'</small>'+(items.length?'<div class="field-workouts42">'+items.map(workoutCard42).join('')+'</div>':'<div class="panel"><h3>No matching workouts</h3><p>Change your search or category.</p></div>');
}
library=function(){
 return fieldHeading42('Plan','HYBRID / ASCEND 2.1')+
 '<section class="panel field-week-panel42"><div class="row"><h2>This week</h2>'+btn('Planner ›','field-planner42','quiet')+'</div>'+weekCalendar42()+'</section>'+
 '<div class="grid field-plan-shortcuts42">'+go3('Personal workouts','personalWorkouts41')+go3('Exercise library','exerciseLibrary33')+'</div>'+
 fieldSection42('Workout library')+field('Search workouts','workout-search42','search',libraryQuery42,'id="workout-search42" placeholder="Workout or exercise" autocomplete="off"')+
 '<div class="pillrow field-chips42" aria-label="Workout category">'+['All','Strength','Athletic','Combat','Mobility','Core'].map(f=>btn(f,'field-workout-filter42','field-filter42'+(libraryFilter42===f?' active':''),'data-filter="'+f+'" aria-pressed="'+(libraryFilter42===f)+'"')).join('')+'</div>'+
 '<div id="field-workouts42" aria-live="polite">'+filterWorkouts42()+'</div>'+
 fieldSection42('Other activities')+'<div class="grid field-secondary42">'+btn('Log run','run')+btn('Community log','community')+'</div>';
};
libraryOld3=function(categories){const items=categories?PLAN.filter(w=>categories.includes(w.category)):PLAN;return fieldHeading42(categories?categories.join(' & '):'Workout library','Choose according to recovery.')+'<div class="field-workouts42">'+items.map(workoutCard42).join('')+'</div>';};
parent3.planner='library';parent3.history='progress';parent3.run='library';parent3.community='library';parent3.checkin='restore';
pages3.planner=()=>fieldHeading42('Weekly planner','Schedule or replace workouts without changing the masterplan.')+planner22();
// Home remains a separate functional page.
const oldRecover42=restore;
restore=function(){
 const c=[...state.checkins].filter(x=>x.date<=today()&&[x.energy,x.recovery,x.sleep,x.soreness,x.backTension].some(Number.isFinite)).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
 return fieldHeading42('Recover','Readiness and recovery')+readiness42()+fieldSection42('Recovery details')+panel(grid3([metric3('Soreness',c?.soreness==null?'—':c.soreness+'/10'),metric3('Back tension',c?.backTension==null?'—':c.backTension+'/10')])+go3('Recovery trends','recovery3'))+fieldSection42('Mobility & Core')+ '<div class="field-workouts42">'+PLAN.filter(w=>['Mobility','Core'].includes(w.category)).map(workoutCard42).join('')+'</div>';
};
const oldMore42=more;
more=function(){return oldMore42().replace('Your ASCEND</h1>','Settings</h1>').replace('3.1 BETA 5 PREVIEW · LOCAL DATA','MATCHA & PINK · LOCAL BETA');};
const oldAppearance42=pages3.appearance4;
pages3.appearance4=()=>oldAppearance42().replace('LIQUID TITANIUM','MATCHA & PINK').replace(/<div class="palette4">[\s\S]*?<\/div>/,'<div class="material-palette43" aria-label="Training category colors">'+[['Strength','strength'],['Athletic','athletic'],['Combat','combat'],['Running','running'],['Mobility','mobility'],['Core','core']].map(([label,tone])=>'<span data-tone42="'+tone+'"><i aria-hidden="true"></i>'+esc(label)+'</span>').join('')+'</div><small>Community & personal workouts inherit their training category.</small>');
const oldTrain42=train;
train=function(){
 let h=oldTrain42(),a=state.active,e=current();
 if(!a)return fieldHeading42('Train','Your workout, without distractions.')+'<section class="panel field-empty42"><h2>No session in progress</h2><p>Choose your next workout or log a completed activity.</p>'+btn('Open plan','library','primary full')+btn('Log community / past activity','community','full')+btn('Training history','history','full')+'</section>';
 if(e){
  const focus=btn(state.settings.focus42?'Focus on':'Focus off','toggle-focus42','quiet','aria-pressed="'+!!state.settings.focus42+'" aria-label="Toggle focus display"');
  h=h.replace(/(<button[^>]*data-action="finish-view"[^>]*>[^<]*<\/button>)/,'<div class="field-live-top42">'+focus+'$1</div>');
  const completed=a.queue.filter((q,i)=>a.logs.some(l=>!l.warmup&&l.queueIndex===i)||a.flow4?.skipped?.includes(i)).length,pct=Math.round(completed/Math.max(1,a.queue.length)*100);
  h=h.replace(/(<small>Step \d+\/\d+<\/small><small>)\d+%(<\/small>)/,(_,prefix,suffix)=>prefix+pct+'% through'+suffix).replace(/(<div class="bar"><span style="width:)\d+%/,(_,prefix)=>prefix+pct+'%');
  h=h.replace(/(<button class="primary full" type="submit">)(LOG SET &amp; START REST|LOG SET & START REST|LOG SET & CONTINUE)/i,'<p class="field-confirm42">Confirm actual values before saving.</p>$1$2');
 }
 return h;
};
const fieldPreviewBase42=drawPreviewBeta;
drawPreviewBeta=function(id){fieldPreviewBase42(id);const w=getPlan(id),main=$('#app');if(w&&main?.dataset){main.dataset.tone42=tone42(w.id,w.category);main.dataset.view42='preview';}};
function decorateField42(){
 const main=$('#app'),body=document.body;
 if(!main||!body)return;
 if(main.dataset){
  main.dataset.view42=routeBeta.type||'page';
  const w=routeBeta.type==='preview'?getPlan(routeBeta.id):tab==='train'&&state.active?state.active:null;
  main.dataset.tone42=w?recordTone42(w):tab==='restore'||parent3[tab]==='restore'?'mobility':tab==='run'||tab==='running3'?'running':'neutral';
  if(routeBeta.type==='preview'&&w?.id)main.dataset.tone42=tone42(w.id,w.category);
 }
 body.classList.toggle('field-focus42',tab==='train'&&!!state.active&&!!state.settings.focus42);
 const resume=$('#resume42'),a=state.active,show=!!a&&(!['today','train','welcomeRC2'].includes(tab)||routeBeta.type!=='page');
 if(resume){
  resume.hidden=!show;body.classList.toggle('field-resume-open42',show);
  if(show){const n=a.queue.filter((q,i)=>a.logs.some(l=>!l.warmup&&l.queueIndex===i)||a.flow4?.skipped?.includes(i)).length;resume.innerHTML='<span><small>Active workout</small><b>'+esc(a.title)+'</b></span><span>'+n+'/'+a.queue.length+' ›</span>';}
 }
 if(typeof document.createElement!=='function')return;
 $('#settings42')?.setAttribute('aria-current',tab==='more'||parent3[tab]==='more'?'page':'false');
 // An Edit link opens the saved same-day check-in, not empty fields.
 const checkForm=main.querySelector('form[data-form=checkin]');
 if(checkForm&&!checkForm.dataset.prefilled42){
  checkForm.dataset.prefilled42='true';
  const c=state.checkins.find(x=>x.date===today());
  if(c){
   const setField=(name,value)=>{const input=checkForm.elements.namedItem(name);if(input&&value!=null){input.value=value;if(value!==''&&input.closest('details'))input.closest('details').open=true;}};
   ['sleep','energy','recovery','weight','soreness','backTension','fuel','notes','complaints'].forEach(k=>setField(k,c[k]));
   (c.bodySymptoms||[]).slice(0,3).forEach((x,i)=>{setField('bodyRegion'+i,x.region);setField('bodySymptom'+i,x.symptom);setField('bodySide'+i,x.side);setField('bodyIntensity'+i,x.intensity);});
  }
 }

 // Color history by the real plan ID, not array order. Preserve existing journal logic.
 main.querySelectorAll('.journal4').forEach(el=>{const r=state.sessions.find(s=>s.id===el.dataset.id)||state.runs.find(s=>s.id===el.dataset.id);if(r)el.dataset.tone42=recordTone42(r);});
 main.querySelectorAll('[data-action=preview][data-id]').forEach(el=>{const w=getPlan(el.dataset.id);if(w){el.dataset.tone42=tone42(w.id,w.category);if(tab==='personalWorkouts41'){const card=el.closest('.panel');if(card){card.dataset.tone42=el.dataset.tone42;card.classList.add('category-card43');}}}});
 main.querySelectorAll('form[data-form=community22] select[name=category]').forEach(el=>{el.dataset.tone42=categoryTone43(el.value);});
 main.querySelectorAll('form[data-form=planner22] select').forEach(el=>{el.dataset.tone42=tone42(el.value,getPlan(el.value)?.category);});
 main.querySelectorAll('.dots4 button').forEach(el=>{if(el.classList.contains('selected4'))el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
}
const oldRender42=render;
render=function(){oldRender42();decorateField42();};
const oldRoute42=drawRouteBeta;
drawRouteBeta=function(r){oldRoute42(r);decorateField42();};
const timerBase42=updateTimer;
updateTimer=function(){
 timerBase42();let t=state.timer,el=$('#timer'),next=$('#timer-next42');
 if(document.body?.classList)document.body.classList.toggle('field-timer-open42',!!t);
 if(!t||!el)return;
 if(el.style?.setProperty){const total=Math.max(1,(t.deadline-(t.startsAt||t.createdAt||Date.now()))/1000),remain=Math.max(0,(t.deadline-Date.now())/1000);el.style.setProperty('--remaining42',Math.max(0,Math.min(1,remain/total))*100+'%');}
 if(next){const e=current();next.textContent=t.label==='WORK TIMER'?'Review actual duration before logging':e?'Up next · '+e.name:'';}
};
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('button');if(!b)return;const a=b.dataset.action;
 if(a==='field-planner42'){weekOffset=0;navigate('planner');}
 if(a==='resume-field42'){navigate('train');}
 if(a==='toggle-focus42'){
  state.settings.focus42=!state.settings.focus42;if(!save()){state.settings.focus42=!state.settings.focus42;return;}
  document.body.classList.toggle('field-focus42',state.settings.focus42);b.textContent=state.settings.focus42?'Focus on':'Focus off';b.setAttribute('aria-pressed',String(state.settings.focus42));
 }
 if(a==='field-workout-filter42'){
  libraryFilter42=b.dataset.filter;
  const list=$('#field-workouts42');if(list)list.innerHTML=filterWorkouts42();
  document.querySelectorAll('[data-action=field-workout-filter42]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});
 }
 if(a==='field-activity42'){
  const d=document.createElement('dialog');d.className='sheet4 field-action-sheet42';d.innerHTML='<h2>Log activity</h2>'+btn('Community / past workout','community','full')+btn('Running','run','full')+btn('Daily check-in','checkin','full')+btn('Close','close4','full');
  document.body.append(d);d.showModal();d.addEventListener('click',x=>{if(x.target.closest('button'))d.close()});d.addEventListener('close',()=>d.remove(),{once:true});
 }
});
document.addEventListener('input',ev=>{if(ev.target.id==='workout-search42'){libraryQuery42=ev.target.value;const list=$('#field-workouts42');if(list)list.innerHTML=filterWorkouts42();}});
document.addEventListener('change',ev=>{if(ev.target.closest?.('form[data-form=planner22]')&&ev.target.tagName==='SELECT')ev.target.dataset.tone42=tone42(ev.target.value,getPlan(ev.target.value)?.category);if(ev.target.matches?.('form[data-form=community22] select[name=category]'))ev.target.dataset.tone42=categoryTone43(ev.target.value);});

/* ASCEND Atlas design candidate. Presentation only. */
function thumb44(e){let v=e&&GUIDE_VISUALS41.thumbnail(e.id,esc);return '<span class="exercise-thumb44" aria-hidden="true">'+(v||'<span>—</span>')+'</span>';}
const atlasRefs44=Object.freeze({
'ex-bird-dog':{name:'ACE · Bird-dog',url:'https://www.acefitness.org/resources/everyone/exercise-library/14/bird-dog/',steps:['Hands under shoulders, knees under hips; find a comfortable neutral spine.','Extend opposite arm and leg simultaneously; keep shoulders and pelvis square.','Return slowly without swaying; alternate sides.'],check:'The leg does not need to rise higher than the torso; range ends before your lower back arches.'},
'ex-side-plank':{name:'ACE · Side plank with straight leg',url:'https://www.acefitness.org/resources/everyone/exercise-library/101/side-plank-with-straight-leg/',steps:['Lie on your side with legs extended and elbow directly beneath the shoulder.','Lift hips so head, trunk and legs align; support through forearm and side of foot.','Keep breathing, then lower hips under control and switch sides.'],check:'Avoid sinking the shoulder, twisting the pelvis or holding the breath.'},
'ex-glute-bridge':{name:'ACE · Glute bridge',url:'https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/',steps:['Lie supine with knees bent and feet flat, about hip-width apart.','Press through feet, engage glutes and extend hips without excessive lumbar extension.','Lower with control while keeping feet grounded.'],check:'End the lift at hip extension, not at an exaggerated back arch.'},
'ex-romanian-deadlift':{name:'ACE · Romanian deadlift',url:'https://www.acefitness.org/continuing-education/certified/may-2025/8865/the-ace-do-it-better-series-the-romanian-deadlift/'},
'ex-kb-swing':{name:'StrongFirst · Hip-hinge swing technique',url:'https://www.strongfirst.com/solid-simple-sinister/',steps:['Set a stable stance and hinge to the bell; keep the implement close during the hike.','Extend hips powerfully to propel the bell; let arms guide rather than lift it.','Wait for the bell to descend, hinge as arms reconnect with the torso, then repeat.'],check:'Avoid squatting the swing, early hinging, lifting with arms or leaning back at the top.'},
'ex-kettlebell-swing':{name:'StrongFirst · Hip-hinge swing technique',url:'https://www.strongfirst.com/solid-simple-sinister/'}
});
function guideAtlas44(e,g,drawing){
 const ref=atlasRefs44[e.id],media=exerciseMedia38(e);
 const steps=ref?.steps?'<ol class="guide-steps44">'+ref.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<p>'+esc(g.description)+'</p>';
 return '<section class="atlas-guide-art44"><div class="row"><h2>Movement reference</h2><span class="atlas-status44">Schematic</span></div>'+ (drawing||'<p>No exercise-specific illustration available.</p>')+'<small>Illustrative phases, not validated joint-angle or equipment-position footage.</small></section>'+
 (media?'<section class="panel atlas-video44"><span class="video-symbol44" aria-hidden="true">▶</span><div>'+media+'<small>External demonstration; not a certified form assessment for your exact setup.</small></div></section>':'<section class="panel atlas-video44"><span class="video-symbol44" aria-hidden="true">▷</span><div><h3>Video reference</h3><small>Not yet reviewed for this exact movement. No approximate clip is substituted.</small></div></section>')+
 '<section class="panel"><h2>How to perform</h2>'+steps+'</section><section class="panel atlas-cue44"><h2>Form checkpoints</h2><p>'+esc(ref?.check||g.cue)+'</p><h3>Avoid</h3><p>'+esc(g.error)+'</p></section>'+
 '<details><summary>Variations & secondary muscles</summary><p>'+esc(g.variants||GUIDE_VARIANTS38[e.name]||'Choose a controlled range and record the exact setup.')+'</p><small>'+esc(g.secondary)+'</small></details>'+
 (ref?'<section class="panel"><h3>Technique reading</h3><a href="'+esc(ref.url)+'" target="_blank" rel="noopener noreferrer">'+esc(ref.name)+' ↗</a><small>Reference for written cues; the original schematic is not independently certified.</small></section>':'');
}
function atlasIcon44(name){
 const paths={home:'M3 11 12 3l9 8v10h-6v-7H9v7H3z',strength:'M4 8v8m4-12v16m8-16v16m4-12v8M8 12h8',skill:'M12 3v18m-6-12 6-6 6 6M6 17l6 4 6-4',run:'m5 17 4-4 4 3 6-9m-3 0h3v3',load:'M4 20v-6m5 6V7m5 13V11m5 9V3',body:'M5 4h14l2 17H3zM12 8l3 3',review:'M5 3h14v18H5zM8 8h8m-8 4h8m-8 4h5',recover:'M2 12h5l3-6 4 12 3-6h5',journey:'M3 20 9 10l4 4 5-10 3 16',milestone:'m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',plan:'M5 5h14v16H5zM5 10h14M9 3v4m6-4v4'};
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.review)+'"/></svg>';
}
function atlasTile44(name,id,sub,tone,icon){return '<button class="atlas-tile44" data-action="route3" data-id="'+esc(id)+'" data-tone42="'+tone+'"><span class="atlas-tile-icon44">'+atlasIcon44(icon)+'</span><b>'+esc(name)+'</b><small>'+esc(sub)+'</small><span class="atlas-chevron44" aria-hidden="true">›</span></button>';}
pages3.welcomeRC2=()=>{
 const d=actualDay42(today()),w=getPlan(d.id);
 return '<section class="atlas-home44"><div class="atlas-home-glow44" aria-hidden="true"></div><div class="atlas-home-copy44"><small>HYBRID / ASCEND 2.1</small><h1>Built to<br>ascend<span>.</span></h1><p>Your training. Your rhythm.</p></div><div class="atlas-home-action44" data-tone42="'+dayTone43(d)+'"><div><small>'+ (state.active?'In progress':'Today · '+esc(phase(weekNumber())))+'</small><b>'+esc(state.active?.title||w?.title||dayTitle42(d.id))+'</b></div>'+btn(state.active?'Resume':'Open Today','entry-route-rc2','primary','data-id="'+(state.active?'train':'today')+'"')+'</div></section>'+
 '<div class="atlas-home-pills44">'+[['train','Train','Workouts','strength','strength'],['progress','Progress','Performance','athletic','load'],['restore','Recover','Readiness','mobility','recover']].map(([id,n,d,t,i])=>'<button class="atlas-home-tile44" data-action="entry-route-rc2" data-id="'+id+'" data-tone42="'+t+'">'+atlasIcon44(i)+'<b>'+n+'</b><small>'+d+'</small></button>').join('')+'</div><p class="atlas-local44">Local-first · Offline capable</p>';
};
const atlasProgBase44=progress;
progress=function(){
 let w=weekLoadBeta(0);
 return fieldHeading42('Progress','Performance analytics')+
 '<section class="panel atlas-progress-hero44"><div class="row"><h2>This week</h2>'+go3('Details','workload3')+'</div><div class="grid three">'+metric3('Activities',w.total)+metric3('Minutes',fmt(w.minutes))+metric3('Load AU',w.rated?fmt(w.load):'—')+'</div><h3>Training trend · min</h3>'+bars3(4,'minutes')+'</section>'+
 fieldSection42('Explore performance')+'<div class="atlas-performance44">'+[
 ['Strength','strength3','Working sets & PRs','strength','strength'],['Calisthenics','skills3','Skill practice','athletic','skill'],['Running','running3','Distance & pace','running','run'],['Workload','workload3','Volume & effort','neutral','load'],['Bodyweight','bodyweight3','Trend, if logged','neutral','body'],['Reviews','reviews3','Week & season','neutral','review']].map(x=>atlasTile44(...x)).join('')+'</div>'+
 fieldSection42('Your development')+atlasTile44('Athlete journey','journeyRC2','Season, skills & milestones','neutral','journey')+atlasTile44('Milestones','milestones4','Achievement collection','athletic','milestone')+
 btn('Training journal','history','full');
};
function achievementTone44(cat){return ({Strength:'strength',Calisthenics:'athletic',Recovery:'mobility',Endurance:'running'})[cat]||'neutral'}
const medalPaths44=Object.freeze({
'first-session':'M18 45V16m2 2c10-8 16 6 26-2v20c-10 8-16-6-26 2M14 48h36',
'strength-foundation':'M12 24v16m7-21v26m26-26v26m7-21v16M19 32h26',
'skill-discovery':'M32 12 49 32 32 52 15 32zM32 24l7 8-7 8-7-8z',
'skill-practice':'M16 43c0-16 32-16 32 0M18 22l8-6 7 11 8-6 5 5M24 46h16',
'recovery-awareness':'M11 33h11l5-12 8 22 5-10h13M19 14a24 24 0 0 1 26 0M19 50a24 24 0 0 0 26 0',
'mobility-practice':'M18 44c8-17 20-23 32-23M15 27c6-11 13-15 17-15m-4 36c12 2 22-4 26-14M22 39l-6 6 4 7',
'return-to-practice':'M17 25a17 17 0 1 1-1 16M17 14v12h12M31 22v11l9 5',
'comparable-best':'M14 48h37M18 41l12-12 8 5 13-17m-11 0h11v11',
'skill-control':'M32 13a19 19 0 1 1 0 38 19 19 0 0 1 0-38zm0 9a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 10 13-13',
'endurance-start':'M19 42c8 2 20 2 31-4 1 7-5 12-13 12H14m4-8 6-10 10 3 6-10 5 11 5 2M12 26h8M9 33h10',
'recovery-reflection':'M18 18h23l6 7v24H18zM41 18v8h6M23 32h17m-17 7h12M12 24v20',
'season-review':'M16 18h32v31H16zM16 26h32M24 14v8m16-8v8M24 35l5 5 11-11',
'hybrid-foundation':'M32 13 49 42 15 42zM32 23a12 12 0 1 1 0 24 12 12 0 0 1 0-24zm-17 8h34'
});
function medal44(x,large=false){
 const path=medalPaths44[x.id]||medalPaths44['first-session'];
 return '<div class="atlas-medal44 '+(x.earned?'is-earned44':'is-locked44')+(large?' is-large44':'')+'" aria-hidden="true"><div class="atlas-medal-core44"><svg class="atlas-medal-glyph44" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg></div></div>';
}
function achievementDate44(x){let r=achievementRecords36().find(r=>r.id===x.id);return r?(r.origin==='existing'?'From existing records':'Recorded '+r.earnedAt.slice(0,10)):'Not yet logged'}
pages3.milestones4=()=>{
 const m=milestoneData4(),earned=m.filter(x=>x.earned),pending=achievementPending36().length,latest=[...earned].sort((a,b)=>String(achievementRecords36().find(r=>r.id===b.id)?.earnedAt).localeCompare(String(achievementRecords36().find(r=>r.id===a.id)?.earnedAt)))[0];
 return fieldHeading42('Milestones','Your achievement collection')+'<section class="atlas-collection-hero44" data-tone42="'+(latest?achievementTone44(latest.category):'neutral')+'"><div><small>ACHIEVED</small><strong>'+earned.length+'<span> / '+m.length+'</span></strong><div class="bar"><span style="width:'+100*earned.length/m.length+'%"></span></div><p>'+(latest?'Last recognised · '+esc(latest.name):'Your collection begins with real activity.')+'</p></div>'+(latest?medal44(latest,true):'<div class="atlas-medal44 is-locked44">'+atlasIcon44('milestone')+'</div>')+'</section>'+
 (pending?btn('Reveal '+pending+' new achievement'+(pending===1?'':'s'),'route3','primary full','data-id="achievementReveal36"'):'')+
 '<p class="atlas-reassurance44">Recognition, not targets. Rest days never reset your collection.</p>'+
 [...new Set(m.map(x=>x.category))].map(c=>fieldSection42(c)+'<div class="atlas-collection44">'+m.filter(x=>x.category===c).map(x=>'<article class="atlas-award44 '+(x.earned?'is-earned44':'is-locked44')+'" data-tone42="'+achievementTone44(x.category)+'">'+medal44(x)+'<div><span class="atlas-award-label44">'+(x.earned?'Achieved':'Not yet logged')+'</span><h3>'+esc(x.name)+'</h3><p>'+esc(x.detail)+'</p>'+(x.earned?'<small>'+esc(achievementDate44(x))+'</small>':'')+'</div></article>').join('')+'</div>').join('')+go3('Achievement preferences','achievementPrefs36')+go3('Season reflection','seasonReflection36');
};
const atlasRevealBase44=pages3.achievementReveal36;
pages3.achievementReveal36=()=>{const r=achievementPending36()[0],a=ACHIEVEMENTS36.find(x=>x.id===r?.id);if(!a)return atlasRevealBase44();return fieldHeading42('Achievement unlocked',achievementPending36().length+' to view')+'<section class="atlas-reveal44" data-tone42="'+achievementTone44(a.category)+'">'+medal44({...a,earned:true},true)+'<small>'+esc(a.category)+'</small><h2>'+esc(a.name)+'</h2><p>'+esc(a.detail)+'</p><small>'+esc(achievementDate44(a))+'</small></section>'+btn(achievementPending36().length>1?'View next achievement':'Finish viewing','achievement-seen36','primary full','data-id="'+esc(a.id)+'"')+btn('View later','route3','quiet full','data-id="milestones4"');};
pages3.journeyRC2=()=>{
 const m=milestoneData4(),earned=m.filter(x=>x.earned),cats=Object.entries(SKILLS),total=cats.reduce((a,[k,v])=>a+v.length,0),ach=cats.reduce((a,[k,v])=>a+v.filter(n=>state.skills[k+':'+n]==='achieved').length,0),week=weekNumber();
 const all=[...state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)&&s.date>=state.seasonStart&&s.date<=today()),...state.runs.filter(s=>actualRecord36(s)&&s.date>=state.seasonStart&&s.date<=today())],activities=all.length;
 const count=Object.fromEntries(['strength','athletic','combat','running','mobility','core','neutral'].map(t=>[t,all.filter(x=>recordTone42(x)===t).length]));
 const mix='<section class="panel atlas-mix44"><h2>Season mix</h2>'+(activities?'<div class="atlas-mix-bar44" aria-label="Actual recorded activity by category">'+Object.entries(count).filter(([,n])=>n).map(([t,n])=>'<span data-tone42="'+t+'" style="flex:'+n+'"></span>').join('')+'</div><div class="atlas-mix-labels44">'+Object.entries(count).filter(([,n])=>n).map(([t,n])=>'<span data-tone42="'+t+'"><i aria-hidden="true"></i>'+esc(t==='neutral'?'Unassigned':t[0].toUpperCase()+t.slice(1))+' '+n+'</span>').join('')+'</div>':'<p class="muted">No actual activities recorded in this season.</p>')+'</section>';
 return fieldHeading42('Athlete journey','Your season · '+esc(state.seasonStart))+'<section class="atlas-season44" data-tone42="running"><small>CURRENT PHASE</small><h2>'+esc(phase(week))+'</h2><div class="atlas-week44">Week <strong>'+week+'</strong><span> / 12</span></div><div class="atlas-season-track44" aria-label="Calendar week '+week+' of 12">'+Array.from({length:12},(_,i)=>'<span class="'+(i+1===week?'now44':i+1<week?'past44':'')+'">'+(i+1)+'</span>').join('')+'</div><small>Calendar progress, not workout completion.</small></section>'+
 '<div class="grid three atlas-journey-stats44">'+metric3('Activities',activities)+metric3('Skills',ach+'/'+total)+metric3('Milestones',earned.length+'/'+m.length)+'</div>'+
 fieldSection42('Your collection',go3('All','milestones4'))+'<div class="atlas-medal-tray44">'+(earned.length?earned.slice(-3).map(x=>'<div data-tone42="'+achievementTone44(x.category)+'">'+medal44(x)+'<small>'+esc(x.name)+'</small></div>').join(''):'<p>No recognised achievement yet.</p>')+'</div>'+
 mix+fieldSection42('Skill pathways')+'<div class="atlas-skill-paths44">'+cats.map(([c,n])=>{let count=n.filter(x=>state.skills[c+':'+x]==='achieved').length;return '<button data-action="route3" data-id="branch4_'+esc(c)+'" data-tone42="athletic"><span><b>'+esc(c)+'</b><small>'+count+'/'+n.length+' achieved</small></span><div class="bar"><span style="width:'+100*count/n.length+'%"></span></div><span>›</span></button>'}).join('')+'</div>'+atlasTile44('Performance reviews','reviews3','Week & season','neutral','review')+btn('Training journal','history','full');
};
const journalAtlasBase44=historyView;
historyView=function(){return journalAtlasBase44().replace('Training journal</h1>','Training journal</h1><p class="atlas-journal-sub44">Recorded training · search and filter</p>')};
const atlasDecorateBase44=decorateField42;
decorateField42=function(){
 atlasDecorateBase44();
 const main=$('#app');if(!main||typeof document.createElement!=='function')return;
 if(tab==='welcomeRC2'){document.body.classList.add('entry-open');$('#nav').hidden=true;}
 if(tab==='journal4'){const r=state.sessions.find(s=>s.id===journalId4)||state.runs.find(s=>s.id===journalId4);if(r){main.dataset.tone42=recordTone42(r);main.querySelector('.panel')?.classList.add('atlas-journal-detail44');}}
 main.querySelectorAll('.journal4').forEach(el=>{const r=state.sessions.find(s=>s.id===el.dataset.id)||state.runs.find(s=>s.id===el.dataset.id);if(!r)return;el.dataset.tone42=recordTone42(r);if(!el.querySelector('.atlas-journal-badge44')){const label=document.createElement('span');label.className='atlas-journal-badge44';label.textContent=r.category||((state.runs.includes(r))?'Running':'Unassigned');el.prepend(label)}});
 if(tab==='exerciseGuide33'){const e=exerciseProfile33(routeBeta.id);if(e)main.dataset.tone42=e.disciplines.length===1?categoryTone43(e.disciplines[0]):'neutral';}
};

/* ATLAS R2 — review feedback, keeps all historical IDs and existing logs. */
const catCopy45={'Strength':'Build strength, control and progressive overload.','Athletic':'Develop speed, power and coordination.','Combat':'Practice striking, footwork and conditioning.','Mobility & Core':'Move through range and build trunk control.'};
libraryOld3=function(categories){
 const title=categories?categories.join(' & '):'Workout library',items=PLAN.filter(w=>!RECOVERY_ONLY45.has(w.id)&&(!categories||categories.includes(w.category)));
 return fieldHeading42(title,catCopy45[title]||'Choose your next workout.')+'<div class="field-workouts42">'+items.map(workoutCard42).join('')+'</div>';
};
pages3.restorelib3=()=>fieldHeading42('Recovery library','Gentle movement and breathing; stop before fatigue.')+
 '<div class="field-workouts42">'+RECOVERY_PLANS45.map(w=>'<article class="r2-recovery-card" data-tone42="mobility">'+workoutCard42(w)+'<small>'+esc(w.description)+'</small></article>').join('')+'</div>'+
 '<small>Optional low-effort routines · a rest day is still a valid choice.</small>';
const recoverBase45=restore;
restore=function(){return recoverBase45()+go3('Recovery library','restorelib3','Gentle reset routines');};
const filterWorkoutsBase45=filterWorkouts42;
filterWorkouts42=function(){
 const q=libraryQuery42.toLowerCase().trim(),items=PLAN.filter(w=>!RECOVERY_ONLY45.has(w.id)&&(libraryFilter42==='All'||w.category===libraryFilter42)&&(!q||[w.title,w.category,w.description,...w.exercises.map(x=>x.name)].join(' ').toLowerCase().includes(q)));
 return '<small class="field-result-count42">'+items.length+' '+(items.length===1?'workout':'workouts')+'</small>'+(items.length?'<div class="field-workouts42">'+items.map(workoutCard42).join('')+'</div>':'<div class="panel"><h3>No matching workouts</h3></div>');
};
const personalListBase45=personalListPage41;
pages3.personalWorkouts41=()=>title3('Personal workouts')+btn('Create workout','personal-new41','primary full')+
 (personalWorkouts41().length?personalWorkouts41().map(w=>'<section class="panel r2-personal" data-tone42="'+categoryTone43(w.category)+'"><small class="r2-chip">'+esc(w.category)+'</small><h2>'+esc(w.title)+'</h2><p>'+w.exercises.length+' exercises · '+w.minutes+' min</p>'+btn('Preview workout','preview','full','data-id="'+esc(w.id)+'"')+btn('Schedule in planner','r2-personal-plan','quiet full','data-id="'+esc(w.id)+'"')+btn('Copy & customize','personal-copy41','quiet full','data-id="'+esc(w.id)+'"')+'</section>').join(''):'<p>No personal workouts yet.</p>')+
 '<small>Category determines your journal and analytics colors.</small>';
const builderBase45=personalBuilderPage41;
pages3.workoutBuilder41=()=>builderBase45().replace(/(<label>Movement<select name="key-(\d+)"[\s\S]*?<\/select><\/label>)/g,(_,label,index)=>{
 const e=exerciseProfile33(personalDraft41.rows[Number(index)].key);
 return '<div class="r2-movement-select">'+btn(thumb44(e)+'<span><small>Movement</small><b>'+esc(e?.name||'Choose movement')+'</b></span><span>›</span>','r2-picker','r2-movement-button','data-index="'+index+'"')+'<details><summary>Choose from text list</summary>'+label+'</details></div>';
});
function r2Dialog(title,content){
 const d=document.createElement('dialog');d.className='sheet4 r2-dialog';d.innerHTML='<div class="row"><h2>'+esc(title)+'</h2><button type="button" class="quiet" data-r2-close aria-label="Close">×</button></div>'+content;document.body.append(d);
 d.addEventListener('click',e=>{if(e.target.closest('[data-r2-close]'))d.close()});d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();return d;
}
function r2MovementPicker(i,f){
 const d=r2Dialog('Choose movement','<label>Search exercises<input type="search" data-r2-search placeholder="Name, equipment or muscle" autocomplete="off"></label><div class="r2-picker-list" data-r2-results></div>');
 function refresh(){let list=exerciseFilter33({q:d.querySelector('[data-r2-search]').value});d.querySelector('[data-r2-results]').innerHTML=list.map(e=>'<button type="button" class="r2-movement-button" data-r2-pick="'+esc(e.id)+'">'+thumb44(e)+'<span><b>'+esc(e.name)+'</b><small>'+esc(e.muscles+' · '+e.equipment)+'</small></span><span>›</span></button>').join('')||'<p>No results</p>'}
 refresh();d.addEventListener('input',refresh);d.addEventListener('click',ev=>{let b=ev.target.closest('[data-r2-pick]');if(!b)return;personalDraft41=readPersonalDraft41(f);const e=exerciseProfile33(b.dataset.r2Pick);personalDraft41.rows[i].key=e.id;personalDraft41.rows[i].target=defaultSwapTarget33(e);d.close();render();});
}
// Canonical muscle taxonomy, matching case-insensitively and avoiding free-text errors.
const muscleNames45=['Chest','Shoulders','Rear deltoids','Biceps','Triceps','Forearms','Back','Core','Trunk','Serratus','Hips','Hip flexors','Glutes','Adductors','Quadriceps','Hamstrings','Calves','Ankles','Wrists','Grip','Breathing','Lower body','Whole body'];
const canonMuscle45=s=>String(s||'').trim().toLowerCase();
let muscleFilters45=new Set();
const muscleFilterBase45=exerciseFilter33;
exerciseFilter33=function(filters={}){
 const chosen=filters.muscle===undefined?[]:String(filters.muscle||'').split('|').filter(Boolean).map(canonMuscle45);
 const items=muscleFilterBase45({...filters,muscle:''});
 return items.filter(e=>!chosen.length||e.muscles.split(' / ').some(v=>chosen.includes(canonMuscle45(v))));
};
function muscleMap45(back){
 const paths=back?[
 ['Back','M42 43 Q60 51 60 81 L48 96 36 79 32 53Z'],['Back','M78 43 Q60 51 60 81 L72 96 84 79 88 53Z'],
 ['Rear deltoids','M34 42Q20 44 20 57L29 69 37 56Z'],['Rear deltoids','M86 42Q100 44 100 57L91 69 83 56Z'],
 ['Triceps','M23 67L30 65 34 85 25 99 18 89Z'],['Triceps','M97 67L90 65 86 85 95 99 102 89Z'],
 ['Glutes','M42 100Q60 92 59 122L39 132 34 116Z'],['Glutes','M78 100Q60 92 61 122L81 132 86 116Z'],
 ['Hamstrings','M40 135L57 125 54 170 43 180 36 160Z'],['Hamstrings','M80 135L63 125 66 170 77 180 84 160Z'],
 ['Calves','M42 187L55 187 53 215 47 225 40 210Z'],['Calves','M78 187L65 187 67 215 73 225 80 210Z']
 ]:[
 ['Chest','M40 45L57 48 57 70Q44 77 32 63Z'],['Chest','M80 45L63 48 63 70Q76 77 88 63Z'],
 ['Shoulders','M35 42Q19 43 20 59L29 69 38 55Z'],['Shoulders','M85 42Q101 43 100 59L91 69 82 55Z'],
 ['Biceps','M24 70L32 65 34 87 26 98 18 88Z'],['Biceps','M96 70L88 65 86 87 94 98 102 88Z'],
 ['Forearms','M18 96L28 101 23 125 14 133 11 122Z'],['Forearms','M102 96L92 101 97 125 106 133 109 122Z'],
 ['Core','M48 75L72 75 78 96 72 115 60 123 48 115 42 96Z'],
 ['Hip flexors','M40 110L48 116 58 128 47 136 36 125Z'],['Hip flexors','M80 110L72 116 62 128 73 136 84 125Z'],
 ['Adductors','M55 139L60 128 59 174 51 180Z'],['Adductors','M65 139L60 128 61 174 69 180Z'],
 ['Quadriceps','M38 135L51 140 51 177 43 183 34 165Z'],['Quadriceps','M82 135L69 140 69 177 77 183 86 165Z'],
 ['Calves','M43 190L54 190 51 221 43 225 39 206Z'],['Calves','M77 190L66 190 69 221 77 225 81 206Z']
 ];
 return '<div class="r2-muscle-body"><small>'+(back?'BACK':'FRONT')+'</small><svg viewBox="0 0 120 246" role="group" aria-label="'+(back?'Back':'Front')+' muscle regions"><path class="r2-body-outline" d="M47 29Q42 18 48 9Q60 0 72 9Q78 18 73 29L68 38Q98 35 103 58L112 122 115 140 107 144 95 131 83 100 89 128 83 175 82 221 87 238 67 238 61 218 60 173 59 218 53 238 33 238 38 221 37 175 31 128 37 100 25 131 13 144 5 140 8 122 17 58Q22 35 52 38Z"/>'+paths.map(([name,d])=>'<path tabindex="0" role="button" aria-label="'+esc(name)+'" aria-pressed="false" class="r2-muscle-zone" data-muscle="'+esc(name)+'" d="'+d+'"/>').join('')+'</svg></div>';
}
function chooseMuscles45(initial,done){
 let selected=new Set(initial.map(canonMuscle45));const d=r2Dialog('Primary muscle groups','<div class="r2-muscle-maps">'+muscleMap45(false)+muscleMap45(true)+'</div><small>Tap regions or choose groups below · multiple selections</small><div class="r2-muscle-chips">'+muscleNames45.map(n=>'<button type="button" data-muscle="'+esc(n)+'" class="r2-muscle-chip" aria-pressed="false">'+esc(n)+'</button>').join('')+'</div><div class="row r2-muscle-actions"><button type="button" class="quiet" data-r2-clear>Clear</button><button type="button" class="primary" data-r2-apply>Apply</button></div>');
 function refresh(){d.querySelectorAll('[data-muscle]').forEach(x=>x.setAttribute('aria-pressed',String(selected.has(canonMuscle45(x.dataset.muscle)))));d.querySelector('[data-r2-apply]').textContent='Apply · '+selected.size;}
 function toggle(el){let name=canonMuscle45(el.dataset.muscle);selected.has(name)?selected.delete(name):selected.add(name);refresh();}
 d.addEventListener('click',e=>{const el=e.target.closest('[data-muscle]');if(el)toggle(el);if(e.target.closest('[data-r2-clear]')){selected.clear();refresh();}if(e.target.closest('[data-r2-apply]')){done(muscleNames45.filter(m=>selected.has(canonMuscle45(m))));d.close();}});
 d.addEventListener('keydown',e=>{if(e.target.matches('path[data-muscle]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toggle(e.target);}});refresh();
}
const libraryExerciseBase45=exerciseLibrary33;
pages3.exerciseLibrary33=()=>libraryExerciseBase45().replace(/<label>Muscle group<select name="muscle"[\s\S]*?<\/select><\/label>/,'<input type="hidden" name="muscle" value="'+esc(filters33.muscle)+'">').replace(/(<details[^>]*><summary>Filter exercises<\/summary>)/,'<div class="r2-muscle-field">'+btn(filters33.muscle?esc(filters33.muscle.split('|').join(', ')):'Primary muscles · select groups','r2-muscle-filter','full')+'</div>$1').replace('<summary>Filter exercises</summary>','<summary>Equipment, discipline & more</summary>');
// Keep the familiar Add exercise form, with optional standardized selection instead of typing.
const customExerciseBase45=customExerciseForm33;
pages3.customExercise33=()=>customExerciseBase45().replace(/<label>Primary muscles<input name="muscles"[^>]*><\/label>/,'<label>Primary muscles<input name="muscles" type="text" readonly required placeholder="Select one or more muscle groups"></label>'+btn('Select muscle groups','r2-muscle-custom','full'));
// Video first, explicit opt-in via external player. No substitute footage for unknown exercises.
const videos45={
 'ex-bird-dog':{name:'Hospital for Special Surgery · Bird Dog',url:'https://www.youtube.com/watch?v=xo7Qpb_NTKE',embed:'xo7Qpb_NTKE'},
 'ex-kb-swing':{name:'StrongFirst · Kettlebell Swing Basics',url:'https://www.youtube.com/watch?v=yHxcTn1UeAc',embed:'yHxcTn1UeAc'},
 'ex-kettlebell-swing':{name:'StrongFirst · Kettlebell Swing Basics',url:'https://www.youtube.com/watch?v=yHxcTn1UeAc',embed:'yHxcTn1UeAc'}
};
function r2Video(e,compact=false){
 const v=videos45[e?.id],m=GUIDE_MEDIA38[e?.name];
 if(!v&&!m)return compact?btn('Technique guide','exercise-guide33','quiet full','data-id="'+esc(e?.id||'')+'"'):'<div class="r2-video r2-video-empty"><span class="r2-play">▷</span><strong>Video not yet available</strong><small>Written instructions below.</small></div>';
 const link=v?.url||m.url,name=v?.name||m.label;
 return '<section class="r2-video '+(compact?'r2-video-compact':'')+'"><div class="r2-video-top">'+(v?btn('<span class="r2-play">▶</span><span><b>Watch technique</b><small>'+esc(name)+'</small></span>','r2-play-video','r2-video-play','data-video="'+esc(v.embed)+'"'):'<a class="r2-video-play" href="'+esc(link)+'" target="_blank" rel="noopener noreferrer"><span class="r2-play">▶</span><span><b>Watch technique</b><small>'+esc(name)+'</small></span></a>')+'</div><div class="r2-video-foot"><a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">Open original ↗</a><small>Online · source reference'+(m&&!v?' · '+esc(m.author)+' · <a href="'+esc(m.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(m.license)+'</a>':'')+'</small></div></section>';
}
guideAtlas44=function(e,g,drawing){
 const ref=atlasRefs44[e.id],steps=ref?.steps?'<ol class="guide-steps44">'+ref.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<p>'+esc(g.description)+'</p>';
 return r2Video(e)+'<section class="panel"><h2>How to perform</h2>'+steps+'</section><section class="panel atlas-cue44"><h2>Form checkpoints</h2><p>'+esc(ref?.check||g.cue)+'</p><h3>Avoid</h3><p>'+esc(g.error)+'</p></section>'+
 '<details><summary>Variations & secondary muscles</summary><p>'+esc(g.variants||GUIDE_VARIANTS38[e.name]||'Choose a controlled range and record the exact setup.')+'</p><small>'+esc(g.secondary)+'</small></details>'+
 (ref?'<small><a href="'+esc(ref.url)+'" target="_blank" rel="noopener noreferrer">Written source · '+esc(ref.name)+' ↗</a></small>':'');
};
pages3.exerciseGuide33=()=>{
 const e=exerciseProfile33(routeBeta.id);if(!e)return title3('Exercise not found')+go3('Exercise Library','exerciseLibrary33');
 const g=EXERCISE_GUIDES38[e.id];
 return title3(e.name,'Exercise profile')+(g?guideAtlas44(e,g,''):'<p>'+esc(e.description||'No detailed guide available.')+'</p>')+
 '<div class="exercise-meta33"><small>Primary muscles</small><b>'+esc(e.muscles)+'</b><small>Equipment</small><b>'+esc(e.equipment)+'</b><small>Movement</small><b>'+esc(e.pattern)+'</b></div>'+
 btn('Create personal workout with this exercise','personal-add41','full','data-id="'+esc(e.id)+'"')+(state.active?btn('Resume workout','resume','primary full'):'')+go3('Exercise Library','exerciseLibrary33');
};
const trainR2Base45=train;
train=function(){
 let h=trainR2Base45().replace('<p class="field-confirm42">Confirm actual values before saving.</p>',''),e=current(),profile=e&&exerciseProfile33(e.exerciseKey||e.exerciseId)||e&&exerciseByName33(e.name);
 if(profile&&state.active&&!state.settings.focus42){
 const has=!!(videos45[profile.id]||GUIDE_MEDIA38[profile.name]);
 const quick=btn('<span class="r2-mini-play">'+(has?'▶':'▷')+'</span><span>'+(has?'Video & technique':'Technique guide')+'</span>'+(has?'':'<small>Video pending</small>'),'r2-live-video','r2-live-quick','data-id="'+esc(profile.id)+'"');
 h=h.replace(/(<h1[^>]*>[^<]+<\/h1>)/,'$1'+quick);
 }
 return h;
};
// Live calculated pace from actual distance and duration; stored values remain canonical.
function paceCard45(km,minutes){return '<div class="r2-pace-card" data-tone42="running"><small>Average pace</small><strong data-r2-pace>'+esc(pace(minutes,km))+'</strong><span>min / km</span></div>'}
function runConnections45(){return '<section class="panel r2-connections"><h2>Connected running</h2><div class="row"><b>Strava</b><span class="r2-chip">Not connected</span></div><small>Account authorization required for automatic import.</small>'+btn('Connection setup','r2-connect','full')+'<div class="row"><b>Nike Run Club</b><span class="r2-chip">Via Strava</span></div><a href="https://www.nike.com/help/a/connect-nrc-partner-apps-devices/app" target="_blank" rel="noopener noreferrer">Connect NRC to Strava ↗</a></section>'}
const runBase45=run;
run=function(){return runBase45().replace('<p>Follow your NRC plan; no automatic sync. Running is part of total workload.</p>','').replace('<label>Intervals / notes',paceCard45(null,null)+'<label>Intervals / notes')+runConnections45()};
const editBase45=edit22;
edit22=function(s,kind){let h=editBase45(s,kind);return kind==='run'?h.replace('required min="1" max="1440"','required min="0.1" max="1440" step="0.1"').replace('<label>Notes',paceCard45(s.km,s.minutes)+'<label>Notes')+runConnections45():h};
function updatePace45(f){const box=f.querySelector('[data-r2-pace]');if(!box)return;const km=Number(f.elements.namedItem('km')?.value),m=Number((f.elements.namedItem('minutes')||f.elements.namedItem('duration'))?.value);box.textContent=km>0&&m>0?pace(m,km):'—';}
document.addEventListener('input',e=>{const f=e.target.closest?.('form[data-form=run],form[data-form=edit22]');if(f)updatePace45(f)});
document.addEventListener('click',ev=>{
 const b=ev.target.closest?.('[data-action]');if(!b)return;
 if(b.dataset.action==='r2-personal-plan'){
  const w=getPlan(b.dataset.id);if(!w)return;const d=r2Dialog('Schedule '+w.title,'<label>Date<input type="date" data-r2-plan-date value="'+today()+'"></label><small>Replaces the planned entry for this date. Does not log a completed workout.</small><button type="button" class="primary full" data-r2-schedule>Schedule workout</button>');
  d.addEventListener('click',e=>{if(!e.target.closest('[data-r2-schedule]'))return;const date=d.querySelector('[data-r2-plan-date]').value;if(!dateValid35(date))return;const existing=planned22(date);if(existing!=='unplanned'&&existing!==w.id&&!confirm('Replace the existing plan for '+date+'?'))return;state.planner[date]=w.id;save();d.close();weekOffset=Math.round((parseDate(weekStart(parseDate(date)))-parseDate(weekStart()))/604800000);navigate('planner');toast('Workout scheduled')});
 }
 if(b.dataset.action==='r2-picker'){const f=b.closest('form');r2MovementPicker(Number(b.dataset.index),f)}
 if(b.dataset.action==='r2-muscle-filter'){const f=b.closest('form');chooseMuscles45(filters33.muscle.split('|').filter(Boolean),names=>{f.elements.namedItem('muscle').value=names.join('|');updateExerciseFilters33(f);b.textContent=names.join(', ')||'Select muscle groups';})}
 if(b.dataset.action==='r2-muscle-custom'){const f=b.closest('form'),el=f.elements.namedItem('muscles');chooseMuscles45(el.value.split(' / ').filter(Boolean),names=>{el.value=names.join(' / ');el.setCustomValidity(names.length?'':'Choose at least one muscle group.');})}
 if(b.dataset.action==='r2-live-video'){
  const e=exerciseProfile33(b.dataset.id);if(!e)return;const d=r2Dialog(e.name,r2Video(e,true)+btn('Full exercise guide','exercise-guide33','full','data-id="'+esc(e.id)+'"'));
  d.addEventListener('click',ev=>{if(ev.target.closest('[data-action=exercise-guide33]'))d.close();});
 }
 if(b.dataset.action==='r2-play-video'){
  const id=b.dataset.video;if(!Object.values(videos45).some(x=>x.embed===id))return;
  b.closest('dialog')?.close();const d=r2Dialog('Technique video','<p>Loading this video contacts YouTube. Internet required.</p><button type="button" class="primary full" data-r2-load>Load video</button><a href="https://www.youtube.com/watch?v='+esc(id)+'" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>');
  d.addEventListener('click',e=>{const load=e.target.closest('[data-r2-load]');if(load){const frame=document.createElement('iframe');frame.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0';frame.title='Exercise technique reference';frame.allow='fullscreen; encrypted-media; picture-in-picture';frame.allowFullscreen=true;frame.className='r2-video-frame';load.replaceWith(frame);}});
 }
 if(b.dataset.action==='r2-connect')r2Dialog('Connect Strava','<p>This review does not connect to your account. The production integration requires a registered Strava application, OAuth consent and a secure token service.</p><p>NRC can share runs with Strava through Nike’s partner settings.</p><a href="https://www.nike.com/help/a/connect-nrc-partner-apps-devices/app" target="_blank" rel="noopener noreferrer">NRC partner setup ↗</a><a href="https://developers.strava.com/docs/authentication/" target="_blank" rel="noopener noreferrer">Strava authorization documentation ↗</a><button type="button" data-r2-close class="full">Back</button>');
});
// Data-driven visual reviews. No invented measurements or automatic performance grades.
const actualActivities45=(start,end)=>state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)&&s.date>=start&&s.date<=end).map(s=>({date:s.date,tone:recordTone42(s),m:Number(s.durationMinutes)||0,r:s.rpe,name:s.title})).concat(state.runs.filter(r=>actualRecord36(r)&&r.date>=start&&r.date<=end).map(r=>({date:r.date,tone:'running',m:Number(r.minutes)||0,r:r.rpe,name:r.type+' run'})));
const tones45=['strength','athletic','combat','running','mobility','core','neutral'];
const toneLabel45=t=>t==='neutral'?'Other':t[0].toUpperCase()+t.slice(1);
function mix45(acts){
 const rows=tones45.map(t=>[t,acts.filter(a=>a.tone===t)]).filter(([,xs])=>xs.length);
 return rows.length?'<div class="atlas-mix-bar44" role="img" aria-label="'+esc(rows.map(([t,x])=>toneLabel45(t)+' '+x.length+' activities').join(', '))+'">'+rows.map(([t,x])=>'<span data-tone42="'+t+'" style="flex:'+x.length+'"></span>').join('')+'</div><div class="atlas-mix-labels44">'+rows.map(([t,x])=>'<span data-tone42="'+t+'"><i></i>'+toneLabel45(t)+' · '+x.length+'</span>').join('')+'</div>':'<p>No recorded activity</p>';
}
function weekGraph45(acts,ds=dates22(0)){
 const max=Math.max(1,...ds.map(d=>acts.filter(a=>a.date===d).reduce((n,a)=>n+a.m,0)));
 return '<div class="r2-week-chart" role="img" aria-label="Training minutes per day">'+ds.map(d=>{const a=acts.filter(x=>x.date===d),minutes=a.reduce((n,x)=>n+x.m,0);return '<div class="r2-day-col"><small>'+fmt(minutes)+'</small><div class="r2-day-track"><div class="r2-day-fill" style="height:'+minutes/max*100+'%">'+a.map(x=>'<span data-tone42="'+x.tone+'" style="flex:'+Math.max(.1,x.m)+'" title="'+esc(x.name)+'"></span>').join('')+'</div></div><small>'+parseDate(d).toLocaleDateString('en-GB',{weekday:'short'})+'</small></div>'}).join('')+'</div>';
}
pages3.weeksummary=()=>{
 const w=weekLoadBeta(0),acts=actualActivities45(w.start,today());
 return fieldHeading42('Weekly summary',w.start+' – '+w.end)+'<section class="panel r2-week-overview"><div class="grid three">'+metric3('Activities',w.total)+metric3('Minutes',fmt(w.minutes))+metric3('Load AU',w.rated?fmt(w.load):'—')+'</div><h2>Training rhythm</h2>'+weekGraph45(acts)+'<h2>Session mix</h2>'+mix45(acts)+'</section>'+go3('Weekly planner','planner')+go3('Training journal','history')+go3('Workload','workload3');
};
const checkinBase45=checkin;
checkin=function(){const html=checkinBase45(),i=html.indexOf('</form>');return (i>=0?html.slice(0,i+7)+'</section>':html)+go3('Recovery tracker','recovery3','Daily check-ins & trends');};
let habitOffset45=0;
function habitTracker45(){
 const end=parseDate(today());end.setDate(end.getDate()+habitOffset45*14);const ds=Array.from({length:14},(_,i)=>{let d=new Date(end);d.setDate(d.getDate()-13+i);return localDate(d)});
 const seen=ds.filter(d=>state.checkins.some(c=>c.date===d)).length;
 const rows=[['sleep','Sleep'],['energy','Energy'],['recovery','Recovery'],['soreness','Soreness'],['weight','Weight']];
 return '<section class="panel r2-habit"><div class="row"><h2>Check-in calendar</h2><span class="r2-chip">'+seen+' / 14 days</span></div><div class="row">'+btn('‹','r2-habit-prev','quiet','aria-label="Previous two weeks"')+'<small>'+ds[0].slice(5)+' – '+ds.at(-1).slice(5)+'</small>'+btn('›','r2-habit-next','quiet',habitOffset45===0?'disabled aria-label="Next two weeks"':'aria-label="Next two weeks"')+'</div><div class="r2-habit-grid"><div></div>'+ds.map(d=>'<small>'+parseDate(d).getDate()+'</small>').join('')+rows.map(([k,label])=>'<b>'+label+'</b>'+ds.map(d=>{const c=state.checkins.find(c=>c.date===d);let logged=Number.isFinite(c?.[k]);return '<span class="'+(logged?'r2-habit-filled':'')+'" title="'+esc(d+' · '+label+': '+(logged?c[k]:'not logged'))+'" aria-label="'+esc(d+' '+label+' '+(logged?c[k]:'not logged'))+'"></span>'}).join('')).join('')+'</div><small>Filled = value recorded; empty = no value. No streak penalty.</small></section>';
}
pages3.recovery3=()=>fieldHeading42('Recovery tracker','Daily check-ins & trends')+habitTracker45()+recovery22()+'<section class="panel"><h2>Recorded check-ins</h2>'+[...state.checkins].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,20).map(c=>'<div class="line"><b>'+esc(c.date)+'</b><small>Sleep '+fmt(c.sleep)+' h · Energy '+fmt(c.energy)+' · Recovery '+fmt(c.recovery)+'</small></div>').join('')+'</section>'+btn('Daily check-in','checkin','primary full');
document.addEventListener('click',e=>{const a=e.target.closest?.('[data-action]')?.dataset.action;if(a==='r2-habit-prev'){habitOffset45--;render()}if(a==='r2-habit-next'&&habitOffset45<0){habitOffset45++;render()}});
const strengthBase45=pages3.strength3;
pages3.strength3=()=>{
 const names=[...new Set(state.sessions.filter(s=>actualRecord36(s)&&!isTestSession31(s)&&s.category==='Strength').flatMap(s=>s.logs.filter(l=>!l.warmup).map(l=>l.name)))].sort();
 if(names.length&&!names.includes(selectedExercise))selectedExercise=names.includes('Machine Hip Thrust')?'Machine Hip Thrust':names[0];
 let html=strengthBase45().replace(/<small>([^<]*(?:Uses entered load|Peak values|Not a|No estimated|Comparable only|not inferred|ASCENT: clean singles)[^<]*)<\/small>/gi,'<details><summary>Method</summary><small>$1</small></details>');
 return html;
};
let runningRange45=4;
pages3.running3=()=>{
 const start=parseDate(weekStart());start.setDate(start.getDate()-(runningRange45-1)*7);const rs=state.runs.filter(r=>actualRecord36(r)&&r.date>=localDate(start)&&r.date<=today()).sort((a,b)=>a.date.localeCompare(b.date));
 const km=rs.reduce((n,r)=>n+(Number(r.km)||0),0),minutes=rs.reduce((n,r)=>n+(Number(r.minutes)||0),0),valid=rs.filter(r=>r.km>0&&r.minutes>0),p=pace(valid.reduce((n,r)=>n+r.minutes,0),valid.reduce((n,r)=>n+r.km,0));
 const weeks=Array.from({length:runningRange45},(_,i)=>{const a=new Date(start);a.setDate(a.getDate()+i*7);const b=new Date(a);b.setDate(b.getDate()+6);return {start:localDate(a),km:rs.filter(r=>r.date>=localDate(a)&&r.date<=localDate(b)).reduce((n,r)=>n+(Number(r.km)||0),0)}}),max=Math.max(1,...weeks.map(w=>w.km));
 return fieldHeading42('Running','Performance & distance')+'<div class="pillrow">'+[4,8,12].map(n=>btn(n+' weeks','r2-run-range',n===runningRange45?'active':'','data-n="'+n+'"')).join('')+'</div><section class="r2-running-hero" data-tone42="running"><small>Total distance</small><h2>'+fmt(km)+' <span>km</span></h2><div class="grid three">'+metric3('Runs',rs.length)+metric3('Avg pace',p+' /km')+metric3('Time',fmt(minutes)+' min')+'</div></section><section class="panel"><h2>Distance by week</h2><div class="r2-run-bars">'+weeks.map(w=>'<div><small>'+fmt(w.km)+'</small><i style="height:'+Math.max(3,100*w.km/max)+'px"></i><small>'+w.start.slice(5)+'</small></div>').join('')+'</div></section><section class="panel"><h2>Pace trend</h2>'+chart(valid.map(r=>({date:r.date,value:r.minutes/r.km})),'Average pace · min/km')+'<small>Lower time per km means faster pace.</small></section><section class="panel"><h2>Recent runs</h2>'+rs.slice().reverse().slice(0,10).map(r=>'<button class="r2-run-row" data-action="journal4" data-id="'+esc(r.id)+'"><span><b>'+esc(r.type)+'</b><small>'+esc(r.date)+'</small></span><span><b>'+fmt(r.km)+' km</b><small>'+pace(r.minutes,r.km)+' /km</small></span></button>').join('')+'</section>'+btn('Log run','run','primary full')+runConnections45();
};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-action=r2-run-range]');if(b){runningRange45=Number(b.dataset.n);render()}});
pages3.reviews3=()=>{
 const w=weekLoadBeta(0),weekly=actualActivities45(w.start,today()),season=actualActivities45(state.seasonStart,today()),total=season.reduce((n,r)=>n+r.m,0);
 return fieldHeading42('Performance reviews','Your week and season at a glance')+
 '<section class="panel r2-review-card"><small>THIS WEEK</small><h2>'+w.total+' activities</h2><div class="grid">'+metric3('Time',fmt(w.minutes)+' min')+metric3('Load AU',w.rated?fmt(w.load):'—')+'</div>'+weekGraph45(weekly)+mix45(weekly)+go3('Weekly summary','weeksummary')+'</section>'+
 '<section class="panel r2-review-card"><small>SEASON TO DATE</small><h2>'+season.length+' activities</h2><div class="grid">'+metric3('Training time',fmt(total)+' min')+metric3('Weeks',weekNumber())+'</div>'+mix45(season)+'<h3>Recent weekly minutes</h3>'+bars3(4,'minutes')+go3('Athlete journey','journeyRC2')+'</section>'+go3('Workload','workload3');
};
// Visual skill garden: only explicitly achieved skills grow its branches.
const branchArt45={PULL:'M12 12H84M48 28L48 54 48 68M48 35L30 12M48 35L66 12M48 68L38 89M48 68L58 89',PUSH:'M12 75H88M24 61L53 49 80 65M53 49L52 76M24 61L12 75',HANDSTAND:'M12 91H84M48 66L48 38 48 12M48 66L30 91M48 66L66 91M48 12L40 5M48 12L56 5',CORE:'M10 80H86M23 60L48 72 72 48M48 72L84 72M23 60L15 73', 'FRONT LEVER':'M14 13H82M28 34L56 41 83 41M28 34L28 13M28 34L42 13', 'BACK LEVER':'M14 13H82M69 34L41 41 14 41M69 34L69 13M69 34L54 13',PLANCHE:'M8 80H90M24 48L52 49 85 51M52 49L43 80M52 49L62 80',LOWER:'M9 85H89M41 25L47 52 42 77 27 85M47 52L71 53 86 68M41 35L19 49', 'HUMAN FLAG':'M18 5V93M18 19L42 36 64 36 88 36M18 64L43 36'};
function artSkill45(cat){return '<svg class="r2-branch-art" viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+branchArt45[cat]+'"/></svg>'}
function skillStats45(){let cats=Object.entries(SKILLS),total=cats.reduce((n,[k,v])=>n+v.length,0),ach=cats.reduce((n,[k,v])=>n+v.filter(s=>state.skills[k+':'+s]==='achieved').length,0);return {cats,total,ach}}
function garden45(){
 const {cats,total,ach}=skillStats45(),ratio=ach/total,stage=ach===0?'Seedling':ratio<.25?'Sprout':ratio<.6?'Sapling':ratio<.9?'Canopy':'Mature tree';
 const active=cats.map(([k,v])=>v.filter(s=>state.skills[k+':'+s]==='achieved').length),branches=active.map((n,i)=>{const direction=i%2===0?-1:1,level=Math.floor(i/2),x=120+direction*(40+level*14),y=147-level*26;if(!n)return '';return '<path d="M120 '+(188-level*23)+' Q'+(120+direction*15)+' '+(y+18)+' '+x+' '+y+'" stroke="#8fae73" stroke-width="'+(2+Math.min(5,n))+'" fill="none" stroke-linecap="round"/>'+Array.from({length:Math.min(8,n)},(_,j)=>'<ellipse cx="'+(x+direction*(j%3)*8)+'" cy="'+(y-Math.floor(j/3)*8)+'" rx="8" ry="15" transform="rotate('+(direction*32)+' '+(x+direction*(j%3)*8)+' '+(y-Math.floor(j/3)*8)+')" fill="'+['#b9d7a0','#99ba7d','#e3c2d0'][j%3]+'"/>').join('')}).join('');
 return '<section class="r2-garden" data-tone42="athletic"><div><small>SKILL GARDEN</small><h2>'+stage+'</h2><b>'+ach+' / '+total+' achieved</b><div class="bar"><span style="width:'+100*ratio+'%"></span></div></div><svg viewBox="0 0 240 235" role="img" aria-label="'+stage+', '+ach+' of '+total+' skills achieved"><ellipse cx="120" cy="213" rx="72" ry="12" fill="#6c8c62" opacity=".18"/><path d="M120 210 Q114 180 120 '+(ach?Math.max(45,180-ratio*125):185)+'" stroke="#90ad76" stroke-width="'+(ach?4+ratio*10:4)+'" fill="none" stroke-linecap="round"/><ellipse cx="109" cy="185" rx="8" ry="15" fill="#b5cf9e" transform="rotate(-40 109 185)"/><ellipse cx="132" cy="181" rx="8" ry="15" fill="#d2e0b0" transform="rotate(40 132 181)"/>'+branches+'</svg><small>Grows with manually confirmed skills, not training streaks.</small></section>';
}
function skillPaths45(){
 return '<div class="r2-skill-paths">'+Object.entries(SKILLS).map(([k,arr])=>{const n=arr.filter(s=>state.skills[k+':'+s]==='achieved').length;return '<button class="r2-skill-path" data-action="route3" data-id="branch4_'+esc(k)+'"><span class="r2-branch-icon">'+artSkill45(k)+'</span><span><b>'+esc(k)+'</b><small>'+n+' / '+arr.length+' achieved</small><div class="bar"><span style="width:'+100*n/arr.length+'%"></span></div></span><span>›</span></button>'}).join('')+'</div>';
}
skills=function(){return fieldHeading42('Skill tree','Your skill garden')+garden45()+fieldSection42('Pathways')+skillPaths45()+go3('Log skill attempt','skillattempt4')+go3('Skill roadmap','roadmap4')};
pages3.skills3=()=>fieldHeading42('Calisthenics','Skill practice & development')+garden45()+btn('Explore skill tree','skills','primary full')+go3('Log skill attempt','skillattempt4')+'<section class="panel"><h2>Recent skill performance</h2>'+skillSummary34()+'</section>';
pages3.roadmap4=()=>fieldHeading42('Skill roadmap','Pick a pathway')+skillPaths45()+go3('Log skill attempt','skillattempt4');
pages3.skillattempt4=()=>title3('Skill attempts')+skillPage34().replace('<p>Workout sets are linked automatically after the session is saved. Record only separate practice below.</p>','').replace('<small>Skill mastery remains a manual decision. Different variations, equipment and unconfirmed historical attempts are not treated as equivalent.</small>','<small>Linked workout sets are recorded automatically; log separate practice here.</small>').replace('<h2>Performance by variation</h2>','<h2>Recent attempts</h2>');
Object.entries(SKILLS).forEach(([cat,arr])=>{pages3['branch4_'+cat]=()=>fieldHeading42(cat,'Skill pathway')+'<section class="r2-path-hero" data-tone42="athletic">'+artSkill45(cat)+'<div><h2>'+arr.filter(s=>state.skills[cat+':'+s]==='achieved').length+' / '+arr.length+'</h2><small>Skills achieved</small></div></section><div class="r2-branch-list">'+arr.map(n=>{const key=cat+':'+n,e=exerciseByName33(n);return '<label class="r2-branch-row">'+(e?thumb44(e):'<span class="r2-path-icon" aria-label="Pathway symbol">'+artSkill45(cat)+'</span>')+'<span><b>'+esc(n)+'</b><select data-skill="'+esc(key)+'" aria-label="Status: '+esc(n)+'">'+['later','focus','achieved'].map(v=>'<option value="'+v+'" '+((state.skills[key]||'later')===v?'selected':'')+'>'+v+'</option>').join('')+'</select></span></label>'}).join('')+'</div>'+go3('Skill tree','skills')+go3('Skill roadmap','roadmap4');});
const moreBase45=more;
more=()=>moreBase45().replace(/<button[^>]+data-id="guide3"[\s\S]*?<\/button>/,'');
const aboutBase45=pages3.about3;
pages3.about3=()=>aboutBase45().replace('3.0 RC1 · TEST BUILD','ATLAS R2 · DESIGN REVIEW').replace(/(<button[^>]+data-id="install3"[\s\S]*?<\/button>)/,'<details><summary>Help & installation</summary>$1'+go3('Training guide','guide3')+'</details>').replace(/(<button[^>]+data-id="credits3"[\s\S]*?<\/button>)/,'<details><summary>Version history & licences</summary>$1</details>');

window.visualViewport?.addEventListener('resize',syncKeyboardRC2);document.addEventListener('focusin',syncKeyboardRC2);document.addEventListener('focusout',()=>document.body.classList.remove('keyboard-open-rc2'));

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;$('#install').hidden=false});$('#install').addEventListener('click',async()=>{if(installEvent){await installEvent.prompt();installEvent=null;$('#install').hidden=true}});window.addEventListener('appinstalled',()=>{$('#install').hidden=true;toast('ASCEND installed')});function network(){ $('#network').textContent=navigator.onLine?'LOCAL':'OFFLINE'}window.addEventListener('online',network);window.addEventListener('offline',network);network();const wrongBetaPath=location.hostname==='koral-stack.github.io'&&/^\/ascend-tracker(?:\/|$)/.test(location.pathname);if(!wrongBetaPath&&'serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>checkUpdate32()).catch(e=>console.warn('Offline cache unavailable',e));if(wrongBetaPath){$('#app').textContent='This is the BETA build. Install in a separate test repository, not your live ASCEND path. No data was saved.'}else if(startupFault||!validBackup(state)){$('#app').textContent='Local test data could not be read. No changes were saved. Keep your backup and do not clear storage.'}else{save();initBeta();$('#brand-home-rc2').disabled=false;}
