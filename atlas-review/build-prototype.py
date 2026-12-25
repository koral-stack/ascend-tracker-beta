from pathlib import Path
import base64,re,json
p=Path(__file__).resolve().parent
def file(n):
 q=p/n
 return q if q.exists() else p.parent/n
html=(p/'index.html').read_text()
css='\n'.join(file(n).read_text() for n in ('style.css','field.css','material.css','atlas.css'))
css=re.sub(r'url\(["\']?(?:chrome-reflection-39\.svg|chrome-studio-40\.webp)["\']?\)', 'none', css)
css+='\n#install,[data-action=check-update32]{display:none!important}.achievement-notice36{display:none!important} #review-banner44{font-size:10px;color:var(--muted);background:var(--panel);text-align:center;padding:5px 8px;letter-spacing:.04em;border-bottom:1px solid var(--line)}'
html=re.sub(r'<link[^>]+(?:rel="manifest"|rel="apple-touch-icon"|rel="stylesheet")[^>]*>', '', html)
def asset(n):return 'data:image/png;base64,'+base64.b64encode(file(n).read_bytes()).decode()
html=html.replace('href="favicon-signature-48.png"','href="'+asset('favicon-signature-48.png')+'"').replace('src="icon-signature-512.png"','src="'+asset('icon-signature-512.png')+'"')
html=html.replace('</head>','<style>'+css+'</style></head>').replace('<body>','<body><div id="review-banner44">DESIGN REVIEW · FICTIONAL DATA</div>').replace('ASCEND BETA // Hybrid Athlete','ASCEND // Atlas — interactive prototype')
a=(p/'app.js').read_text().replace("const KEY='ascend.beta.v1'","const KEY='ascend.atlas.review.v1'").replace('localStorage.','reviewStorage.')
a=a.replace("'use strict';","'use strict';\nconst reviewMemory44=new Map(),reviewStorage={getItem:k=>reviewMemory44.get(k)??null,setItem:(k,v)=>reviewMemory44.set(k,v),removeItem:k=>reviewMemory44.delete(k)};",1)
a=a.replace("if(!wrongBetaPath&&'serviceWorker'in navigator&&location.protocol!=='file:')","if(false)").replace("if(updateBusy32||!navigator.onLine||!navigator.serviceWorker||startupFault)return;","return; // design preview cannot update the real app")
seed='''
const dateAgo44=n=>{const d=new Date();d.setDate(d.getDate()-n);return localDate(d)};
state.seasonStart=dateAgo44(31);state.settings.appearance4='dark';state.planner[today()]='foundation';
['foundation','ignition','strike','restore-a','home-core','ascent','sculpt'].forEach((id,i)=>{
 const w=getPlan(id),e=w.exercises[0];
 state.sessions.push({id:'atlas-session-'+i,title:w.title,date:dateAgo44(i+1),updatedAt:iso(),planId:w.id,category:w.category,durationMinutes:w.minutes,rpe:5+i%3,logs:[{id:'sample-set-'+i,name:e.name,mode:e.mode,exerciseKey:e.exerciseKey,exerciseId:e.id,seconds:20,reps:5,warmup:false}],notes:'Fictional review data'});
});
state.sessions.push({id:'atlas-strength-demo',title:'FOUNDATION',date:dateAgo44(10),updatedAt:iso(),planId:'foundation',category:'Strength',durationMinutes:52,rpe:6,logs:[{id:'sample-hip-1',name:'Machine Hip Thrust',mode:'weight',exerciseKey:'ex-machine-hip-thrust',exerciseId:'foundation-7',weight:50,reps:8,rir:3,convention:'total',equipmentId:'atlas-fixture-machine',warmup:false}],notes:'Fictional review data'});
state.sessions.push({id:'atlas-strength-demo-2',title:'FOUNDATION',date:dateAgo44(3),updatedAt:iso(),planId:'foundation',category:'Strength',durationMinutes:53,rpe:6,logs:[{id:'sample-hip-2',name:'Machine Hip Thrust',mode:'weight',exerciseKey:'ex-machine-hip-thrust',exerciseId:'foundation-7',weight:55,reps:8,rir:3,convention:'total',equipmentId:'atlas-fixture-machine',warmup:false}],notes:'Fictional review data'});
state.sessions.push({id:'atlas-community',title:'HYBRID DUO',date:dateAgo44(3),updatedAt:iso(),planId:'community',category:'Athletic',durationMinutes:65,rpe:7,logs:[],stations:[],notes:'Fictional review data'});
state.runs.push({id:'atlas-run',type:'Easy',date:dateAgo44(2),km:5.2,minutes:32,rpe:5,updatedAt:iso(),notes:'Fictional review data'});
[0,3,7,12,15].forEach((n,i)=>state.checkins.push({id:'atlas-check-'+i,date:dateAgo44(n),sleep:7.5-i*.1,energy:8-i%2,recovery:7+i%2,soreness:2,weight:62+i*.15,fuel:'Adequate',notes:'Fictional review data',updatedAt:iso()}));
state.skills['PULL:Dead Hang']='achieved';state.skills['PULL:Active Hang']='focus';
state.skills['PUSH:Incline Push-Up']='achieved';state.skills['PUSH:Planche Lean']='focus';
makePersonalWorkout41({title:'Hybrid technique',category:'Athletic',minutes:20,rows:[newPersonalRow41('ex-kb-swing'),newPersonalRow41('ex-bird-dog')]});
collectAchievements36();let atlasFixture44=JSON.stringify(state);
function atlasShow44(key,light=false){
 document.querySelectorAll('dialog[open]').forEach(x=>x.close());state=JSON.parse(atlasFixture44); state.settings.appearance4=light?'light':'dark';
 state.active=null;state.timer=null;filters33={q:'',muscle:'',equipment:'',discipline:'',difficulty:'',pattern:''};personalDraft41=null;habitOffset45=0;runningRange45=4;depthBeta=0;pendingBeta=null;communityStep4=0;stampBeta({type:'page',tab:'welcomeRC2'},0,true);
 const r={type:'page',tab:key};
 if(key.startsWith('preview:')){r.type='preview';r.tab='library';r.id=key.split(':')[1];}
 if(key==='exerciseLibrary33:muscles')r.tab='exerciseLibrary33';
 if(key.endsWith(':technique')&&key.startsWith('branch4_'))r.tab=key.split(':')[0];
 if(key==='strength3')selectedExercise='Machine Hip Thrust';
 if(key==='workoutBuilder41:picker')r.tab='workoutBuilder41';
 if(['skills:seed','skills:canopy'].includes(key)){r.tab='skills';state.skills={};if(key==='skills:canopy')Object.entries(SKILLS).forEach(([cat,arr])=>arr.forEach((name,i)=>{if(i<Math.ceil(arr.length*.74))state.skills[cat+':'+name]='achieved'}));}
 if(key==='live:video')r.tab='train';
 if(key==='exerciseGuide33'){r.id='ex-bird-dog'}
 if(key==='exerciseGuide33:swing'){r.tab='exerciseGuide33';r.id='ex-kb-swing';}
 if(key==='journal4'){journalId4='atlas-session-0'}
 if(key==='journal4:run'){r.tab='journal4';journalId4='atlas-run'}
 if(key==='journal4:community'){r.tab='journal4';journalId4='atlas-community'}
 if(key==='edit-session'){r.type='edit';r.tab='history';r.kind='session';r.id='atlas-session-0'}
 if(key==='edit-run'){r.type='edit';r.tab='history';r.kind='run';r.id='atlas-run'}
 if(key==='edit-community'){r.type='edit';r.tab='history';r.kind='session';r.id='atlas-community'}
 if(key==='community:stations'){r.tab='community';communityStep4=1}
 if(key==='community:review'){r.tab='community';communityStep4=2}
 if(['live','live:timer','live:focus','live:video','finish','swap33'].includes(key)){
  startSession({get:k=>({id:key==='live:video'?'ignition':'foundation',minutes:'60',mode32:'full'})[k],has:()=>false});
  goExercise4(state.active.queue.findIndex(q=>key==='live:video'?q.exerciseId==='ignition-9':q.exerciseId==='foundation-7'));
  r.tab=key==='swap33'?'swap33':'train';if(key==='finish')r.type='finish';if(key==='swap33'){r.id=state.active.id;r.slotId=current().id;r.queueIndex=state.active.index;r.parentTab='train';}
  if(key==='live:focus')state.settings.focus42=true;if(key==='live:timer')startTimer(60,'REST TIMER');
 }
 if(key==='achievementReveal36'&&!achievementPending36().length){collectAchievements36();}
 if(!routeOK(r))throw Error('Unknown screen '+key);
 if(key==='welcomeRC2')stampBeta(r,0,true);else stampBeta(r,1,depthBeta===1);
 if(key.startsWith('community:'))showCommunityStep4();
 if(key==='exerciseLibrary33:muscles'){document.querySelector('[data-action=r2-muscle-filter]')?.click();document.querySelector('dialog[open] [data-muscle=Core]')?.dispatchEvent(new MouseEvent('click',{bubbles:true}));document.querySelector('dialog[open] [data-muscle=Glutes]')?.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
 if(key==='workoutBuilder41:picker')document.querySelector('[data-action=r2-picker]')?.click();
 if(key==='live:video')document.querySelector('[data-action=r2-live-video]')?.click();
 if(key==='branch4_PULL:technique')skillTechnique46('Archer Pull-Up');
 if(key==='branch4_FRONT LEVER:technique')skillTechnique46('Full Front Lever');
}
window.addEventListener('message',e=>{if(e.source===parent&&e.data?.type==='atlas-screen'&&typeof e.data.key==='string')atlasShow44(e.data.key,!!e.data.light)});
document.addEventListener('click',ev=>{const b=ev.target.closest?.('button');if(b&&(['snapshot','check-update32','export','import'].includes(b.dataset.action)||['coach35','backup3','install3'].includes(b.dataset.id))&&window.parent===window){/* sample-only forms remain local */}},true);
'''
# Save sample data memory only. Snapshot deliberately contains no private information.
marker="window.visualViewport?.addEventListener('resize',syncKeyboardRC2);"
a=a.replace(marker,seed+'\n'+marker)
for n,text in [('plan.js',file('plan.js').read_text()),('guide-visuals.js',(p/'guide-visuals.js').read_text()),('app.js',a)]:
 html=re.sub(r'<script src="'+re.escape(n)+r'[^"]*"></script>',lambda _: '<script>'+re.sub(r'</script',r'<\\/script',text,flags=re.I)+'</script>', html)
assert len(re.findall(r'<script>',html))==3
(p/'prototype.html').write_text(html)
