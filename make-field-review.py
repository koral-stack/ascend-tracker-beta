from pathlib import Path
import base64, re
import sys
source=Path(__file__).resolve().parent
html=(source/'index.html').read_text()
css=(source/'style.css').read_text()+'\n'+(source/'field.css').read_text()+'\n'+(source/'material.css').read_text()
# Remove obsolete material references in the self-contained review.
css=re.sub(r'url\(["\']?(?:chrome-reflection-39\.svg|chrome-studio-40\.webp)["\']?\)', 'none', css)
css+='''\n/* Review wrapper, not part of installable app. */
#app .achievement-notice36{display:none!important}
#review-banner42{border-bottom:1px solid var(--line);padding:7px 16px;text-align:center;color:var(--muted);font:650 11px/1.3 system-ui;background:var(--panel);letter-spacing:.025em}
#install,[data-action=check-update32],[data-id=backup3],[data-action=snapshot],[data-id=coach35],[data-id=install3]{display:none!important}
'''
html=re.sub(r'<link rel="manifest"[^>]+>', '', html)
html=re.sub(r'<link rel="apple-touch-icon"[^>]+>', '', html)
def asset(name):return 'data:image/png;base64,'+base64.b64encode((source/name).read_bytes()).decode()
html=html.replace('href="favicon-signature-48.png"',f'href="{asset("favicon-signature-48.png")}"').replace('src="icon-signature-512.png"',f'src="{asset("icon-signature-512.png")}"')
html=re.sub(r'<link rel="stylesheet"[^>]+>', '', html)
html=html.replace('</head>','<style>'+css+'</style></head>')
html=html.replace('<body>','<body><div id="review-banner42">MATERIAL SYSTEM / DESIGN REVIEW · SAMPLE DATA ONLY</div>')
html=html.replace('<title>ASCEND BETA // Hybrid Athlete</title>','<title>ASCEND // Material System — Design review</title>')
app=(source/'app.js').read_text().replace("const KEY='ascend.beta.v1'","const KEY='ascend.material-final-review.v1'").replace('localStorage.','reviewStorage.')
app=app.replace("if(!wrongBetaPath&&'serviceWorker'in navigator&&location.protocol!=='file:')", "if(false)")
app=app.replace("if(updateBusy32||!navigator.onLine||!navigator.serviceWorker||startupFault)return;", "return; // Updates deliberately disabled for standalone review.")
# In-memory fallback keeps review interactive in a restricted file viewer.
wrapper='''const reviewMemory42=new Map(), reviewStorage={getItem(k){try{return localStorage.getItem(k)??reviewMemory42.get(k)??null}catch(e){return reviewMemory42.get(k)??null}},setItem(k,v){reviewMemory42.set(k,v);try{localStorage.setItem(k,v)}catch(e){}}};
'''
app=app.replace("'use strict';", "'use strict';\n"+wrapper,1)
seed='''if(!reviewStorage.getItem(KEY)){
 const now=today(), prior=[...dates22(0)].filter(d=>d<now);
 state.settings.appearance4='dark';
 state.seasonStart=weekStart();
 state.planner[now]='foundation';
 const examples=['ascent','restore-a','sculpt','elevate','momentum'];
 prior.slice(0,5).forEach((date,i)=>{const w=getPlan(examples[i]);if(!w)return;state.planner[date]=w.id;state.sessions.push({id:'review-session-'+i,title:w.title,date,updatedAt:iso(),planId:w.id,category:w.category,durationMinutes:w.minutes,rpe:5+i%3,logs:[],notes:'Fictional review data'});});
 state.checkins.push({id:'review-checkin',date:now,sleep:7.5,energy:8,recovery:7,soreness:2,backTension:null,weight:null,fuel:'Adequate',notes:'Fictional review data',updatedAt:iso()});
}
document.addEventListener('click',ev=>{const b=ev.target.closest?.('button');if(b&&(['snapshot','check-update32','export','import'].includes(b.dataset.action)||['backup3','coach35','install3'].includes(b.dataset.id))){ev.preventDefault();ev.stopImmediatePropagation();toast('Disabled in design review. Use the installed beta for real athlete data.');}},true);
'''
app=app.replace('window.visualViewport?.addEventListener(\'resize\',syncKeyboardRC2);',seed+"\nwindow.visualViewport?.addEventListener('resize',syncKeyboardRC2);")
for name, content in [('plan.js',(source/'plan.js').read_text()),('guide-visuals.js',(source/'guide-visuals.js').read_text()),('app.js',app)]:
 html=re.sub(r'<script src="'+re.escape(name)+r'[^"]*"></script>',lambda _: '<script>'+re.sub(r'</script',r'<\\/script',content,flags=re.I)+'</script>', html)
out=Path(sys.argv[1]) if len(sys.argv)>1 else Path('ASCEND-Material-System-Design-Review.html')
out.write_text(html)
# Verify full JS blocks, size and external references.
scripts=re.findall(r'<script>(.*?)</script>',html,flags=re.S|re.I)
assert len(scripts)==3 and 'ascend.material-final-review.v1' in scripts[2] and 'ascend.beta.v1' not in scripts[2]
assert '<link rel="manifest"' not in html and '<script src=' not in html and 'SAMPLE DATA ONLY' in html
print(out.resolve(), out.stat().st_size)
