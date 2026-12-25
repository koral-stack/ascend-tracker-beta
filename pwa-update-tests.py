"""Isolated RC2 -> 3.1 service-worker upgrade and offline persistence test."""
from pathlib import Path
from tempfile import TemporaryDirectory
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import subprocess, tarfile, shutil, time, os
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent
BASELINE=os.environ.get('ASCEND_BASELINE','a8a3091b4c674e68a99c26253072c57e5b3f7926')
OLD_CACHE=os.environ.get('ASCEND_OLD_CACHE','ascendbeta-3.0-rc2-signature-final-02-001')
NEW_CACHE='ascendbeta-3.1-beta5-fluid-010-r1'
ASSETS=['index.html','app.js','plan.js','guide-visuals.js','style.css','field.css','material.css','atlas.css','sw.js','manifest.webmanifest','chrome-reflection-39.svg','chrome-studio-40.webp','icon-fluid-192.png','icon-fluid-512.png','icon-fluid-maskable-512.png','apple-touch-icon-fluid-180.png','favicon-fluid-48.png']
with TemporaryDirectory() as tmp:
    directory=Path(tmp)/'www'
    directory.mkdir()
    archive=Path(tmp)/'baseline.tar'
    subprocess.run(['git','archive','--format=tar','--output='+str(archive),BASELINE],cwd=ROOT,check=True)
    with tarfile.open(archive) as tar:
        tar.extractall(directory,filter='data')
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(directory)))
    Thread(target=server.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(server.server_port)+'/'
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(args=['--no-sandbox'])
            context=browser.new_context(viewport={'width':393,'height':852},is_mobile=True,has_touch=True)
            page=context.new_page()
            errors=[]
            page.on('pageerror',lambda error: errors.append(str(error)))
            page.goto(url)
            page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=20000)
            assert page.evaluate('caches.keys().then(keys=>keys.includes("'+OLD_CACHE+'"))')
            page.evaluate("""() => {
              localStorage.setItem('ascend.v1','production-sentinel');
              state.sessions.push({id:'upgrade-history',title:'Synthetic previous session',date:today(),
                updatedAt:iso(),planId:'foundation',category:'Strength',durationMinutes:20,
                logs:[{id:'history-set',name:'Machine Hip Thrust',exerciseId:'foundation-7',
                  mode:'weight',weight:30,reps:6,rir:3,convention:'total',warmup:false}]});
              state.settings.appearance4='light';
              if(typeof exerciseCatalog33==='function')state.settings.customExercises33=[{id:'custom-ex-upgrade-fixture',name:'Synthetic upgrade exercise',muscles:'Back',equipment:'Band',pattern:'Horizontal pull',difficulty:'Beginner',disciplines:['Strength'],mode:'reps',description:'Synthetic fixture'}];
              startSession({get:k=>({id:'foundation',minutes:'60'})[k],has:()=>false});
              goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-7'));
              logSet({get:k=>({weight:'35',reps:'7',rir:'3',convention:'total'})[k]??null,has:()=>false});
              save();
            }""")
            old_link_support=page.evaluate('typeof linkCommunitySet39')
            before=page.evaluate('JSON.stringify({id:state.active.id,queue:state.active.queue,index:state.active.index,logs:state.active.logs,sessions:state.sessions})')
            for name in ASSETS:
                shutil.copyfile(ROOT/name,directory/name)
            # Simulate Android keeping an old tab alive. Activation must NOT wait for closure.
            old=page.evaluate('navigator.serviceWorker.controller.scriptURL')
            page.evaluate("""() => {window.controllerChanges=0;navigator.serviceWorker.addEventListener('controllerchange',()=>window.controllerChanges++);}""")
            page.evaluate('navigator.serviceWorker.getRegistration().then(r=>r.update())')
            page.wait_for_function('window.controllerChanges>=1',timeout=20000)
            page.wait_for_function('navigator.serviceWorker.getRegistration().then(r=>!r.waiting && !!r.active && r.active.state==="activated")',timeout=20000)
            assert page.evaluate('typeof linkCommunitySet39')==old_link_support
            assert page.evaluate('JSON.stringify({id:state.active.id,queue:state.active.queue,index:state.active.index,logs:state.active.logs,sessions:state.sessions})')==before
            assert page.evaluate('caches.keys().then(keys=>keys.includes("'+NEW_CACHE+'")&&keys.includes("'+OLD_CACHE+'"))')
            # Reload explicitly, while a second old client remains open.
            oldtab=context.new_page()
            # New navigation is now served by the new shell even while the old document stays alive.
            oldtab.goto(url)
            oldtab.wait_for_function(f'typeof ASCEND_BUILD32!=="undefined" && ASCEND_BUILD32==="{NEW_CACHE}"')
            assert page.evaluate('typeof linkCommunitySet39')==old_link_support
            oldtab.close()
            page.reload()
            page.wait_for_function(f'typeof ASCEND_BUILD32!=="undefined" && ASCEND_BUILD32==="{NEW_CACHE}"')
            assert page.evaluate('ASCEND_BUILD32')==NEW_CACHE
            assert page.evaluate('JSON.stringify({id:state.active.id,queue:state.active.queue,index:state.active.index,logs:state.active.logs,sessions:state.sessions})')==before
            assert page.evaluate('state.settings.appearance4')=='light'
            expect(page.locator('#brand-home-rc2 .fluid-signet')).to_be_visible()
            assert page.evaluate("getComputedStyle(document.querySelector('.fluid-signet')).color")=='rgb(64, 83, 51)'
            assert page.evaluate('localStorage.getItem("ascend.v1")')=='production-sentinel'
            context.set_offline(True)
            page.reload()
            assert page.evaluate("Promise.all(['icon-fluid-192.png','icon-fluid-512.png','icon-fluid-maskable-512.png','apple-touch-icon-fluid-180.png','favicon-fluid-48.png'].map(x=>fetch('./'+x).then(r=>r.ok))).then(xs=>xs.every(Boolean))")
            if OLD_CACHE=='ascendbeta-3.1-beta5-atlas-009':
                assert page.evaluate("fetch('./icon-signature-512.png').then(r=>r.ok)")
                assert page.evaluate("fetch('./atlas.css?v=3.1-beta5-atlas-009').then(r=>r.text()).then(s=>s.includes('atlas-home44')&&!s.includes('fluid-lockup'))")
            page.wait_for_function(f'typeof ASCEND_BUILD32!=="undefined" && ASCEND_BUILD32==="{NEW_CACHE}"')
            assert page.evaluate('JSON.stringify({id:state.active.id,queue:state.active.queue,index:state.active.index,logs:state.active.logs,sessions:state.sessions})')==before
            # A fresh document opens Today; resume using the real user-facing action.
            if page.locator('[data-action=resume]').count():
                page.locator('[data-action=resume]').first.click()
            expect(page.locator('#current-exercise')).to_have_text('Machine Hip Thrust')
            form=page.locator('form[data-form=set]')
            form.locator('[name=equipment31]').select_option('new')
            form.locator('[name=equipmentName31]').fill('Synthetic offline device')
            form.locator('[name=equipmentConvention31]').select_option('machine setting')
            form.locator('[name=equipmentStep31]').fill('2.5')
            form.locator('[name=weight]').fill('35')
            form.locator('[name=reps]').fill('7')
            form.locator('[name=rir]').fill('3')
            form.locator('button[type=submit]').click()
            assert page.evaluate('state.active.logs.length')==2
            assert page.evaluate('state.active.logs[1].equipmentId')
            page.reload()
            assert page.evaluate('state.active.logs.length')==2
            assert page.evaluate('state.active.logs[0].weight')==35
            assert page.evaluate('state.sessions[0].id')=='upgrade-history'
            page.evaluate("navigate('exerciseLibrary33')")
            expected_count=120 if OLD_CACHE.startswith(('ascendbeta-3.1-beta3-preview-','ascendbeta-3.1-beta4-preview-','ascendbeta-3.1-beta5-preview-','ascendbeta-3.1-beta5-field-','ascendbeta-3.1-beta5-material-','ascendbeta-3.1-beta5-matcha-','ascendbeta-3.1-beta5-atlas-','ascendbeta-3.1-beta5-fluid-')) else 119
            expect(page.locator('.catalog-count33')).to_have_text(str(expected_count)+' exercises')
            if expected_count==120:
                assert page.evaluate('exerciseByName33("Synthetic upgrade exercise").id')=='custom-ex-upgrade-fixture'
            page.locator('#exercise-filters33 [name=q]').fill('Bird Dog')
            page.locator('.exercise-result33').click()
            expect(page.locator('.exercise-illustration33 svg')).to_have_count(2)
            expect(page.locator('h1')).to_have_text('Bird Dog')
            page.locator('[data-action=resume]').click()
            expect(page.locator('#current-exercise')).to_have_text('Machine Hip Thrust')
            page.locator('.workcontrols3 [data-action=options4]').click()
            page.locator('dialog.sheet4 [data-action=swap]').click()
            swapform=page.locator('form[data-form=swap33]')
            swapform.locator('[name=replacement]').select_option('ex-cable-glute-kickback')
            expect(swapform.locator('[name=target]')).to_have_value('12–15/side')
            swapform.locator('button[type=submit]').click()
            expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
            expect(page.locator('form[data-form=set] [name=weight]')).to_have_value('')
            assert page.evaluate('state.active.logs.length')==2
            page.reload()
            if not page.locator('#current-exercise').count():
                page.evaluate("navigate('train')")
            expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
            assert page.evaluate('current().exerciseKey')=='ex-cable-glute-kickback'
            # Exercise feedback remains editable without losing the live workout while offline.
            page.locator('.exercise-feedback34 summary').click()
            feedback=page.locator('form[data-form=exerciseFeedback34]')
            feedback.locator('[name=technique]').select_option('controlled')
            feedback.locator('[name=targetMuscle]').select_option('clear')
            feedback.locator('button[type=submit]').click()
            assert page.evaluate('state.active.exerciseFeedback34[0].exerciseKey')=='ex-cable-glute-kickback'
            page.reload()
            if not page.locator('#current-exercise').count():
                page.evaluate("navigate('train')")
            expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
            assert page.evaluate('state.active.exerciseFeedback34[0].technique')=='controlled'
            # Coach import must reject any active workout change and preserve stored logs.
            page.evaluate("navigate('coach35')")
            expect(page.locator('h1')).to_have_text('ASCEND AI Coach')
            import json
            rec=page.evaluate("""() => coachEnvelope35([{type:'exercise',planId:'foundation',slotId:'foundation-7',exerciseKey:exerciseKeyForName('Machine Hip Thrust'),effectiveFrom:today(),effectiveUntil:null,patch:{sets:2}}],'Synthetic offline coach test')""")
            page.locator('#coach-import35').set_input_files({'name':'recommendation.json','mimeType':'application/json','buffer':json.dumps(rec).encode()})
            expect(page.locator('#coach-status35')).to_contain_text('Finish the active workout')
            assert page.evaluate('state.active.logs.length')==2
            # Existing records seed durable achievements once; no live workout interruption.
            assert page.evaluate('achievementRecords36().some(r=>r.id==="first-session")')
            assert page.evaluate('achievementRecords36().some(r=>r.id==="strength-foundation")')
            assert page.evaluate('achievementRecords36().every(r=>["existing","recorded"].includes(r.origin))')
            assert page.evaluate('document.querySelector(".achievement-notice36")===null')
            saved_achievements=page.evaluate('JSON.stringify(state.achievements36)')
            page.reload()
            assert page.evaluate('JSON.stringify(state.achievements36)')==saved_achievements
            # The new permanent Home root must work offline after upgrading an active session.
            current_workout=page.evaluate('JSON.stringify(state.active)')
            page.locator('#brand-home-rc2').click()
            expect(page.locator('h1')).to_contain_text('Built to')
            assert page.evaluate('history.state.depth')==0
            page.locator('.atlas-home-action44 [data-id=train]').click()
            expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
            assert page.evaluate('JSON.stringify(state.active)')==current_workout
            page.go_back()
            expect(page.locator('h1')).to_contain_text('Built to')
            assert page.evaluate('JSON.stringify(state.active)')==current_workout
            # Every masterplan guide must be available offline, including newly added guidance.
            page.evaluate("openExerciseGuide33(exerciseKeyForName('Cat-Cow'))")
            expect(page.locator('h1')).to_have_text('Cat-Cow')
            expect(page.locator('.exercise-illustration33 svg')).to_have_count(2)
            expect(page.locator('#app')).to_contain_text('Variations')
            assert page.evaluate('Object.keys(EXERCISE_GUIDES38).length')==119
            assert page.evaluate('GUIDE_VISUALS41.ids.length')==119
            assert page.evaluate('EXERCISE_CATALOG33.every(e=>GUIDE_VISUALS41.render(e.id,esc).includes("guide-pictogram41"))')
            expect(page.locator('.guide-pictogram41')).to_have_count(2)
            # Explicit classification excludes completed test activities without deleting original data.
            previous_logs=page.evaluate('JSON.stringify(state.sessions.find(s=>s.id==="upgrade-history").logs)')
            assert page.evaluate('classifyActivity38("upgrade-history","session",true)')
            assert page.evaluate('records().every(l=>l.sessionId!=="upgrade-history")')
            page.reload()
            assert page.evaluate('isTestSession31(state.sessions.find(s=>s.id==="upgrade-history"))')
            assert page.evaluate('JSON.stringify(state.sessions.find(s=>s.id==="upgrade-history").logs)')==previous_logs
            assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--material-chrome").trim()==="none"')
            assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--material-version").trim()==="008"')
            assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--material-identity-strength").trim()==="#d5729d"')
            if OLD_CACHE=='ascendbeta-3.1-beta5-material-007':
                assert page.evaluate("fetch('./material.css?v=3.1-beta5-material-007').then(r=>r.text()).then(s=>s.includes('--material-version:007'))"),'Old controlled client must still get its own versioned material CSS while offline'

            assert page.evaluate('getComputedStyle(document.querySelector("nav")).display==="flex"')
            assert page.evaluate("caches.open('ascendbeta-3.1-beta5-fluid-010-r1').then(c=>c.match('./atlas.css?v=3.1-beta5-fluid-010-r1')).then(Boolean)")
            assert not errors,errors
            browser.close()
            print('PASS: old client stays open; activation is not blocked; no forced reload; active workout and history survive explicit reload and offline logging.')
    finally:
        server.shutdown()
