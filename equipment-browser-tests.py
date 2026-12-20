"""Run against local HTTP, using only synthetic training data."""
from playwright.sync_api import sync_playwright, expect
import os
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True)
    errors=[]
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.on('dialog',lambda dialog: dialog.accept())
    page.goto('http://127.0.0.1:8765/')
    expect(page.locator('h1')).to_be_visible()
    page.evaluate("""() => {
      state.sessions.push({id:'synthetic-legacy-equipment-test',date:today(),updatedAt:iso(),
        title:'Synthetic legacy',planId:'foundation',category:'Strength',durationMinutes:10,
        logs:[{id:'legacy-set',exerciseId:'foundation-7',name:'Machine Hip Thrust',mode:'weight',weight:37,reps:7,rir:2,convention:'total',warmup:false}]});
      save();
      startSession({get:k=>({id:'foundation',minutes:'60'})[k],has:()=>false});
      goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-7'));
    }""")
    form=page.locator('form[data-form=set]')
    expect(form.locator('[name=equipment31]')).to_have_value('new')
    expect(form.locator('[name=weight]')).to_have_value('')
    form.locator('[name=equipmentName31]').fill('Synthetic machine A')
    form.locator('[name=equipmentConvention31]').select_option('machine setting')
    form.locator('[name=equipmentStep31]').fill('2')
    form.locator('[name=weight]').fill('42')
    form.locator('[name=reps]').fill('7')
    form.locator('[name=rir]').fill('3')
    form.locator('button[type=submit]').click()
    profile=page.evaluate('state.settings.equipment31[0]')
    assert profile['step']==2 and profile['convention']=='machine setting'
    expect(form.locator('[name=equipment31]')).to_have_value(profile['id'])
    expect(form.locator('[name=weight]')).to_have_value('42')
    assert page.evaluate('state.active.logs[0].equipmentId')==profile['id']
    form.locator('[name=equipment31]').select_option('new')
    expect(form.locator('[name=weight]')).to_have_value('')
    form.locator('[name=equipmentName31]').fill('Synthetic machine B')
    form.locator('[name=equipmentConvention31]').select_option('per side')
    form.locator('[name=equipmentStep31]').fill('5')
    form.locator('[name=weight]').fill('15')
    form.locator('[name=reps]').fill('7')
    form.locator('[name=rir]').fill('3')
    form.locator('button[type=submit]').click()
    assert page.evaluate('state.settings.equipment31.length')==2
    assert page.evaluate('state.active.logs[0].equipmentId!==state.active.logs[1].equipmentId')
    page.reload()
    assert page.evaluate('state.active.logs.length')==2
    assert page.evaluate('state.sessions.find(s=>s.id==="synthetic-legacy-equipment-test").logs[0].weight')==37
    assert page.evaluate('state.sessions.find(s=>s.id==="synthetic-legacy-equipment-test").logs[0].equipmentId') is None
    page.evaluate("navigate('equipment4')")
    expect(page.locator('form[data-form=equipmentEdit31]')).to_have_count(2)
    first=page.locator('form[data-form=equipmentEdit31]').first
    first.locator('[name=step]').fill('2.5')
    first.locator('button').click()
    assert page.evaluate('state.settings.equipment31[0].step')==2.5
    assert page.evaluate('state.active.logs[0].equipmentSnapshot.step')==2
    # A profile saved during warm-up is reused, without treating its load as a working set.
    page.evaluate("""() => {
      navigate('train');
      goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-8'));
    }""")
    expect(form.locator('[name=equipment31]')).to_have_value('new')
    form.locator('[name=equipmentName31]').fill('Synthetic squat rack')
    form.locator('[name=equipmentConvention31]').select_option('including bar')
    form.locator('[name=equipmentStep31]').fill('2.5')
    form.locator('[name=weight]').fill('20')
    form.locator('[name=reps]').fill('8')
    form.locator('[name=warmup]').check()
    form.locator('button[type=submit]').click()
    warm=page.evaluate('state.settings.equipment31.at(-1)')
    expect(form.locator('[name=equipment31]')).to_have_value(warm['id'])
    expect(form.locator('[name=weight]')).to_have_value('')
    assert page.evaluate('state.active.logs.at(-1).warmup')
    assert page.evaluate('suggestion(current()).p===undefined')
    # Isolated fixture: emulate a completed comparable full workout.
    page.evaluate("""pid => {
      state.active=null; state.timer=null; state.seasonStart=today();
      state.settings.calendarSeasonWeeks=false;
      state.sessions.push({id:'synthetic-progression-fixture',date:today(),updatedAt:iso(),
        title:'Synthetic comparison',planId:'foundation',category:'Strength',durationMinutes:60,
        logs:Array.from({length:3},(_,i)=>({id:'prog-'+i,exerciseId:'foundation-7',
          exerciseKey:exerciseKeyForName('Machine Hip Thrust'),equipmentId:pid,
          name:'Machine Hip Thrust',mode:'weight',weight:42,reps:8,rir:3,
          convention:'machine setting',set:i+1,warmup:false}))});
      save();
      startSession({get:k=>({id:'foundation',minutes:'60'})[k],has:()=>false});
      goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-7'));
    }""",profile['id'])
    expect(form.locator('[name=equipment31]')).to_have_value(profile['id'])
    expect(form.locator('[name=weight]')).to_have_value('44.5')
    expect(form.locator('[name=reps]')).to_have_value('6')
    expect(page.locator('.previous3')).to_contain_text('PROGRESS')
    form.locator('[name=weight]').fill('43')
    form.locator('[name=reps]').fill('7')
    form.locator('[name=rir]').fill('3')
    form.locator('button[type=submit]').click()
    assert page.evaluate('state.active.logs[0].recommendation31.load')==44.5
    assert page.evaluate('state.active.logs[0].recommendation31.override && state.active.logs[0].recommendation31.loadOverride && state.active.logs[0].recommendation31.repOverride')
    expect(form.locator('[name=weight]')).to_have_value('43')
    expect(form.locator('[name=reps]')).to_have_value('7')
    page.reload()
    assert page.evaluate('state.active.logs[0].weight')==43
    # Beta 2: real preview controls, protected queue, clock, navigation and settings.
    if page.evaluate('typeof adaptivePlan32==="function"'):
        page.evaluate("state.active=null;state.timer=null;save();preview('foundation')")
        expect(page.locator('[name=mode32]')).to_have_value('adaptive')
        expect(page.locator('[name=impact]')).to_be_checked()
        page.locator('[name=minutes]').fill('25')
        page.locator('[name=minutes]').press('Tab')
        expect(page.locator('#preview-queue')).to_contain_text('Estimated duration')
        expect(page.locator('#preview-queue')).to_contain_text('lower-priority sets omitted')
        page.locator('form[data-form=start] button[type=submit]').click()
        assert page.evaluate('state.active.minutes')==25
        assert page.evaluate('state.active.queue.filter(q=>q.exerciseId==="foundation-7").length')==3
        assert page.evaluate('state.active.omittedSets32')>0
        expect(page.locator('#session-clock32')).to_be_visible()
        page.evaluate('state.active.startedAt=new Date(Date.now()-65000).toISOString();save();updateSessionClock32()')
        expect(page.locator('#session-clock32')).to_have_text('00:01:05')
        page.reload()
        if page.locator('[data-action=resume]').count() and not page.locator('#session-clock32').count():
            page.locator('[data-action=resume]').first.click()
        expect(page.locator('#session-clock32')).to_be_visible()
        assert page.evaluate('Date.now()-Date.parse(state.active.startedAt)')>=65000
        page.evaluate('goExercise4(state.active.queue.length-1)')
        assert page.locator('.dots4 .selected4').evaluate('(a)=>{const b=a.parentElement.getBoundingClientRect(),r=a.getBoundingClientRect();return r.left>=b.left-2&&r.right<=b.right+2}')
        page.locator('[data-action=transition32]').click()
        assert page.evaluate('state.timer.label')=='TRANSITION TIMER'
        page.locator('#timer [data-action=extend]').click()
        assert page.evaluate('state.timer.deadline-Date.now()')>39000
        page.locator('#timer [data-action=stop-timer]').click()
        assert page.evaluate('state.timer') is None
        page.evaluate("navigate('audio3')")
        expect(page.locator('[name=voiceVolume]')).to_be_visible()
        page.locator('[name=voiceVolume]').fill('25')
        page.locator('[name=soundVolume]').fill('85')
        page.locator('form[data-form=prefs2] button[type=submit]').click()
        assert page.evaluate('prefs2().voiceVolume')==25
        assert page.evaluate('prefs2().soundVolume')==85
        page.evaluate("navigate('workoutprefs3')")
        page.locator('[name=transitionSeconds]').fill('45')
        page.locator('form[data-form=prefs2] button[type=submit]').click()
        assert page.evaluate('prefs2().transitionSeconds')==45
        assert page.evaluate('prefs2().voiceVolume')==25
        # Work timer completion must still populate measured duration, with no auto-log.
        page.evaluate("""() => {state.active=null;state.timer=null;startSession({get:k=>({id:'restore-b',minutes:'15',mode32:'full'})[k],has:k=>k==='impact'});goExercise4(state.active.queue.findIndex(q=>activePlan().exercises.find(e=>e.id===q.exerciseId).name==='Dead Hang'));}""")
        expect(page.locator('#workclock3')).to_be_visible()
        page.locator('.workactions3 [data-action=work-timer]').click()
        assert page.evaluate('state.timer.label')=='WORK TIMER'
        page.evaluate('state.timer.startsAt=Date.now()-20000;state.timer.deadline=Date.now()-1;updateTimer()')
        expect(page.locator('[name=seconds]')).to_have_value('20')
        assert page.evaluate('state.active.logs.length')==0
        page.evaluate("state.active=null;state.timer=null;state.planner[today()]='foundation';save();navigate('community')")
        page.locator('[name=title]').fill('Synthetic community alternative')
        page.locator('[name=duration]').fill('35')
        page.locator('[name=replacesPlan32]').select_option('foundation')
        page.locator('[data-action=community-next4]').click()
        page.locator('[data-action=community-next4]').click()
        expect(page.locator('#community-review4')).to_contain_text('Replaces FOUNDATION')
        page.locator('form[data-form=community22] [data-community-stage="2"] button.primary').click()
        assert page.evaluate('replacementFor32(today()).title')=='Synthetic community alternative'
        assert page.evaluate('state.planner[today()]')=='foundation'
        page.evaluate("navigate('today')")
        expect(page.locator('.hero')).to_contain_text('no additional session required' if page.evaluate('typeof FIELD42!=="undefined"') else 'SESSION REPLACED')
        print('PASS: adaptive preview and queue, persistent live clock, strip centering, transition controls, independent volumes, measured work timer, explicit community replacement')
    if page.evaluate('typeof exerciseCatalog33==="function"'):
        page.evaluate("state.active=null;state.timer=null;save();navigate('exerciseLibrary33')")
        expect(page.locator('.catalog-count33')).to_have_text('119 exercises')
        page.locator('#exercise-filters33 [name=q]').fill('Bird Dog')
        expect(page.locator('.catalog-count33')).to_have_text('1 exercises')
        page.locator('.exercise-result33').click()
        expect(page.locator('h1')).to_have_text('Bird Dog')
        expect(page.locator('.exercise-illustration33 svg')).to_have_count(2)
        expect(page.locator('#app')).to_contain_text('Keep the pelvis level')
        page.evaluate("navigate('customExercise33')")
        page.locator('[name=name]').fill('Synthetic personal row')
        page.locator('[name=muscles]').fill('Back')
        page.locator('[name=equipment]').fill('Band')
        page.locator('[name=pattern]').fill('Horizontal pull')
        page.locator('form[data-form=customExercise33] textarea[name=description]').fill('Synthetic personal instruction')
        page.locator('form[data-form=customExercise33] button[type=submit]').click()
        expect(page.locator('h1')).to_have_text('Synthetic personal row')
        page.reload()
        expect(page.locator('h1')).to_have_text('Synthetic personal row')
        expect(page.locator('#app')).to_contain_text('Synthetic personal instruction')
        assert page.evaluate('exerciseCatalog33().length')==120
        page.evaluate("""() => {state.active=null;state.timer=null;startSession({get:k=>({id:'sculpt',minutes:'60',mode32:'full'})[k],has:k=>k==='impact'});goExercise4(state.active.queue.findIndex(q=>activePlan().exercises.find(e=>e.id===q.exerciseId).name==='Bird Dog'));}""")
        before=page.evaluate('JSON.stringify(state.active)')
        page.locator('[data-action=exercise-guide33]').click()
        expect(page.locator('h1')).to_have_text('Bird Dog')
        page.locator('[data-action=resume]').click()
        expect(page.locator('#current-exercise')).to_have_text('Bird Dog')
        assert page.evaluate('JSON.stringify(state.active)')==before
        print('PASS: catalogue search, offline original guide, custom exercise persistence and safe live guide navigation')
    if page.evaluate('typeof swapOptions33==="function"'):
        page.evaluate("""() => {state.active=null;state.timer=null;startSession({get:k=>({id:'foundation',minutes:'60',mode32:'full'})[k],has:k=>k==='impact'});goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-7'));logSet({get:k=>({weight:'40',reps:'8',rir:'3'})[k]??null,has:()=>false});}""")
        before=page.evaluate('JSON.stringify(state.active.logs)')
        master=page.evaluate('JSON.stringify(PLAN)')
        page.locator('.workcontrols3 [data-action=options4]').click()
        page.locator('dialog.sheet4 [data-action=swap]').click()
        expect(page.locator('h1')).to_have_text('Swap exercise')
        expect(page.locator('#app')).to_contain_text('Cable Glute Kickback')
        swapform=page.locator('form[data-form=swap33]')
        swapform.locator('[name=replacement]').select_option('ex-cable-glute-kickback')
        expect(swapform.locator('[name=target]')).to_have_value('12–15/side')
        swapform.locator('button[type=submit]').click()
        expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
        assert page.evaluate('JSON.stringify(state.active.logs)')==before
        assert page.evaluate('JSON.stringify(PLAN)')==master
        expect(form.locator('[name=weight]')).to_have_value('')
        expect(form.locator('[name=right]')).to_be_visible()
        page.reload()
        expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
        form.locator('[name=equipment31]').select_option('')
        form.locator('[name=weight]').fill('7.5')
        form.locator('[name=reps]').fill('12')
        form.locator('[name=right]').fill('12')
        form.locator('[name=rir]').fill('3')
        form.locator('button[type=submit]').click()
        assert page.evaluate('state.active.logs.at(-1).exerciseKey')=='ex-cable-glute-kickback'
        page.locator('.workcontrols3 [data-action=options4]').click()
        page.locator('dialog.sheet4 [data-action=swap]').click()
        swapform.locator('[name=replacement]').select_option('original')
        swapform.locator('button[type=submit]').click()
        expect(page.locator('#current-exercise')).to_have_text('Machine Hip Thrust')
        assert page.evaluate('state.active.logs.length')==2
        assert page.evaluate('JSON.stringify(PLAN)')==master
        print('PASS: curated temporary swap, target and mode, no weight transfer, reload, distinct logged identity and restore')
    if page.evaluate('typeof linkedSkillAttempts34==="function"'):
        page.evaluate("""() => {state.active=null;state.timer=null;startSession({get:k=>({id:'sculpt',minutes:'60',mode32:'full'})[k],has:k=>k==='impact'});goExercise4(state.active.queue.findIndex(q=>activePlan().exercises.find(e=>e.id===q.exerciseId).name==='L-Sit Hold'));}""")
        expect(page.locator('#current-exercise')).to_have_text('L-Sit Hold')
        expect(form.locator('[name=rir]')).to_have_count(0)
        expect(form.locator('[name=secondsReserve34]')).to_be_visible()
        form.locator('[name=skillVariant34]').select_option('Tuck')
        form.locator('[name=seconds]').fill('14')
        form.locator('[name=secondsReserve34]').fill('4')
        page.locator('.exercise-feedback34 summary').click()
        feedback=page.locator('form[data-form=exerciseFeedback34]')
        feedback.locator('[name=technique]').select_option('limited')
        feedback.locator('[name=targetMuscle]').select_option('clear')
        feedback.locator('[name=complaints]').select_option('yes')
        feedback.locator('[name=notes]').fill('Synthetic exercise note')
        feedback.locator('button[type=submit]').click()
        expect(feedback.locator('[data-feedback-status34]')).to_have_text('Saved for this exercise')
        expect(form.locator('[name=seconds]')).to_have_value('14')
        expect(form.locator('[name=secondsReserve34]')).to_have_value('4')
        form.locator('button[type=submit]').click()
        assert page.evaluate('state.active.logs.at(-1).skill34.reserve')==4
        expect(form.locator('[name=skillVariant34]')).to_have_value('Tuck')
        page.reload()
        expect(page.locator('#current-exercise')).to_have_text('L-Sit Hold')
        page.locator('.exercise-feedback34 summary').click()
        expect(feedback.locator('[name=technique]')).to_have_value('limited')
        expect(feedback.locator('[name=notes]')).to_have_value('Synthetic exercise note')
        mastery=page.evaluate('JSON.stringify(state.skills)')
        manual_count=page.evaluate('state.skillLogs.length')
        page.evaluate("""() => {let s=state.active;state.sessions.push({...s,updatedAt:iso()});state.active=null;state.timer=null;save();navigate('skillattempt4');}""")
        expect(page.locator('#app')).to_contain_text('Linked workout sets')
        expect(page.locator('#app')).to_contain_text('Review technique or discomfort before progressing.')
        assert page.evaluate('state.skillLogs.length')==manual_count
        assert page.evaluate('JSON.stringify(state.skills)')==mastery
        assert page.evaluate('skillAttempts34().filter(a=>a.source==="workout"&&a.exerciseName==="L-Sit Hold"&&a.variant==="Tuck").length')>=1
        print('PASS: skill variation and seconds reserve, once-per-exercise feedback without losing unlogged fields, reload and linked history without mastery changes')
    if page.evaluate('typeof validateRecommendation35==="function"'):
        import json
        page.evaluate("state.active=null;state.timer=null;state.coachHistory35=[];save();navigate('coach35')")
        expect(page.locator('h1')).to_have_text('ASCEND AI Coach')
        before=page.evaluate('JSON.stringify(state.sessions)')
        master=page.evaluate('JSON.stringify(PLAN)')
        rec=page.evaluate("""() => coachEnvelope35([{type:'exercise',planId:'foundation',slotId:'foundation-7',exerciseKey:exerciseKeyForName('Machine Hip Thrust'),effectiveFrom:today(),effectiveUntil:null,patch:{replacementKey:exerciseKeyForName('Cable Glute Kickback'),sets:2,target:'12–15/side',rir:3}}],'Synthetic coach replacement')""")
        page.locator('#coach-import35').set_input_files({'name':'recommendation.json','mimeType':'application/json','buffer':json.dumps(rec).encode()})
        expect(page.locator('#app')).to_contain_text('Review proposed changes')
        assert page.evaluate('effectivePlan35("foundation").exercises[6].name')=='Machine Hip Thrust'
        page.locator('[data-action=coach-apply35]').click()
        expect(page.locator('#coach-status35')).to_contain_text('Plan updated')
        assert page.evaluate('effectivePlan35("foundation").exercises[6].name')=='Cable Glute Kickback'
        assert page.evaluate('JSON.stringify(state.sessions)')==before
        assert page.evaluate('JSON.stringify(PLAN)')==master
        page.locator('#coach-import35').set_input_files({'name':'duplicate.json','mimeType':'application/json','buffer':json.dumps(rec).encode()})
        expect(page.locator('#coach-status35')).to_contain_text('already imported')
        page.reload()
        assert page.evaluate('effectivePlan35("foundation").exercises[6].name')=='Cable Glute Kickback'
        page.evaluate("preview('foundation')")
        expect(page.locator('#preview-queue')).to_contain_text('Cable Glute Kickback')
        page.locator('form[data-form=start] [name=mode32]').select_option('full')
        page.locator('form[data-form=start] button[type=submit]').click()
        page.evaluate("goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-7'))")
        expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
        expect(form.locator('[name=weight]')).to_have_value('')
        assert page.evaluate('state.active.queue.filter(q=>q.exerciseId==="foundation-7").length')==2
        page.reload()
        expect(page.locator('#current-exercise')).to_have_text('Cable Glute Kickback')
        page.evaluate("state.active=null;state.timer=null;save();navigate('coach35')")
        page.once('dialog',lambda dialog:dialog.accept())
        page.locator('[data-action=coach-undo35]').click()
        expect(page.locator('#coach-status35')).to_contain_text('Revision undone')
        assert page.evaluate('effectivePlan35("foundation").exercises[6].name')=='Machine Hip Thrust'
        assert page.evaluate('JSON.stringify(state.sessions)')==before
        assert page.evaluate('JSON.stringify(PLAN)')==master
        print('PASS: file import, explicit preview and confirmation, duplicate guard, frozen replacement prescription across reload, undo and original history')
    if page.evaluate('typeof collectAchievements36==="function"'):
        page.evaluate("""() => {state.active=null;state.timer=null;state.sessions=[];state.runs=[];state.checkins=[];state.skillLogs=[];state.skills={};state.seasonReflections36=[];delete state.achievements36;achievementContext36=null;save();state.runs.push({id:'synthetic-run',date:today(),updatedAt:iso(),km:3,minutes:25});save();navigate('milestones4')}""")
        expect(page.locator('h1')).to_have_text('Achievements')
        expect(page.locator('[data-id=achievementReveal36]')).to_contain_text('2 unseen achievements')
        page.locator('[data-id=achievementReveal36]').click()
        expect(page.locator('.achievement-hero36 h2')).to_have_text('First session logged')
        page.reload()
        expect(page.locator('.achievement-hero36 h2')).to_have_text('First session logged')
        page.locator('[data-action=achievement-seen36]').click()
        expect(page.locator('.achievement-hero36 h2')).to_have_text('Endurance foundation')
        page.reload()
        expect(page.locator('.achievement-hero36 h2')).to_have_text('Endurance foundation')
        page.locator('[data-action=achievement-seen36]').click()
        expect(page.locator('h1')).to_have_text('Achievement collection')
        assert page.evaluate('achievementPending36().length')==0
        page.evaluate('state.runs=[];save();navigate("milestones4")')
        assert page.evaluate('achievementRecords36().length')==2
        expect(page.locator('.signature-achievement.milestone-earned')).to_have_count(2)
        print('PASS: achievement notification, explicit acknowledgement, reload persistence, no duplicate unlock and retained collection')
    if page.evaluate('BETA_NAV==="ascend-beta-nav-2"'):
        page.evaluate("state.active=null;state.timer=null;save();navigate('welcomeRC2')")
        expect(page.locator('.entry-hero-hit37')).to_be_visible()
        assert page.evaluate('history.state.depth')==0
        expect(page.get_by_text('Enter ASCEND',exact=False)).to_have_count(0)
        page.locator('.entry-hero-hit37').tap()
        expect(page.locator('h1')).to_have_text('Ready to ascend?')
        assert page.evaluate('history.state.depth')==1
        page.locator('#back').tap()
        expect(page.locator('.entry-hero-hit37')).to_be_visible()
        page.locator('.entry-pillar[data-id=train]').tap()
        expect(page.locator('h1')).to_have_text('Choose your session')
        page.go_back()
        expect(page.locator('.entry-hero-hit37')).to_be_visible()
        page.locator('.entry-pillar[data-id=progress]').tap()
        expect(page.locator('[data-id=milestones4]').first).to_be_visible()
        page.locator('[data-id=milestones4]').first.tap()
        expect(page.locator('h1')).to_have_text('Achievements')
        page.go_back()
        expect(page.locator('[data-id=milestones4]').first).to_be_visible()
        page.locator('#brand-home-rc2').tap()
        expect(page.locator('.entry-hero-hit37')).to_be_visible()
        page.locator('.entry-pillar[data-id=restore]').tap()
        expect(page.locator('h1')).to_have_text('Restore & Recover')
        page.locator('[data-tab=today]').tap()
        expect(page.locator('h1')).to_have_text('Ready to ascend?')
        page.go_back()
        expect(page.locator('.entry-hero-hit37')).to_be_visible()
        page.evaluate("startSession({get:k=>({id:'foundation',minutes:'60',mode32:'full'})[k],has:k=>k==='impact'});goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-7'))")
        expect(page.locator('#current-exercise')).to_have_text('Machine Hip Thrust')
        snapshot=page.evaluate('JSON.stringify(state.active)')
        page.locator('#brand-home-rc2').tap()
        expect(page.locator('.entry-resume37')).to_be_visible()
        page.reload()
        expect(page.locator('.entry-resume37')).to_be_visible()
        page.locator('.entry-resume37').tap()
        expect(page.locator('#current-exercise')).to_have_text('Machine Hip Thrust')
        assert page.evaluate('JSON.stringify(state.active)')==snapshot
        for width in [320,393,768]:
            page.set_viewport_size({'width':width,'height':852})
            page.locator('#brand-home-rc2').tap()
            expect(page.locator('.entry-hero-hit37')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            page.locator('.entry-resume37').tap()
            expect(page.locator('#current-exercise')).to_have_text('Machine Hip Thrust')
        print('PASS: Home Hub hero, direct pillars, hierarchical back, browser history, active resume, reload and responsive widths')
    if page.evaluate('typeof EXERCISE_GUIDES38==="object"'):
        page.evaluate("state.active=null;state.timer=null;save();navigate('exerciseLibrary33')")
        page.locator('#exercise-filters33 [name=q]').fill('Cat-Cow')
        page.locator('.exercise-result33').click()
        expect(page.locator('h1')).to_have_text('Cat-Cow')
        expect(page.locator('.exercise-illustration33 svg')).to_have_count(2)
        expect(page.locator('#app')).to_contain_text('Variations')
        page.evaluate("openExerciseGuide33(exerciseKeyForName('KB Swing'))")
        expect(page.locator('.guide-video38')).to_have_attribute('href','https://commons.wikimedia.org/wiki/File:Kettlebell_Swing_Hip_Hinge_Style.webm')
        expect(page.locator('#app')).to_contain_text('CC BY-SA 4.0')
        assert page.evaluate('Object.keys(EXERCISE_GUIDES38).length')==119
        page.evaluate("""() => {state.sessions.push({id:'synthetic-classification-browser',title:'Synthetic classify activity',date:today(),updatedAt:iso(),planId:'foundation',category:'Strength',durationMinutes:20,rpe:5,logs:[{id:'synthetic-set',name:'Machine Hip Thrust',mode:'weight',weight:42,reps:7,warmup:false}]});save();navigate('history');}""")
        page.locator('.journal4[data-id=synthetic-classification-browser]').click()
        expect(page.locator('#app')).to_contain_text('Data classification')
        page.locator('[data-action=classify-activity38]').click()
        expect(page.locator('#app')).to_contain_text('Test activity · excluded')
        assert page.evaluate('records().every(l=>l.sessionId!=="synthetic-classification-browser")')
        page.reload()
        # The journal detail selection is local UI state; reopen from the journal after reload.
        page.evaluate("navigate('history')")
        expect(page.locator('.journal4[data-id=synthetic-classification-browser]')).to_contain_text('TEST / excluded')
        page.locator('.journal4[data-id=synthetic-classification-browser]').click()
        page.locator('[data-action=classify-activity38]').click()
        assert page.evaluate('records().some(l=>l.sessionId==="synthetic-classification-browser")')
        print('PASS: new offline written guide, movement illustration, attribution, local test classification and reload')
    if page.evaluate('typeof linkCommunitySet39==="function"'):
        page.evaluate("""() => {state.active=null;state.timer=null;state.settings.equipment31=[{id:'synthetic-profile39',name:'Synthetic rack',exerciseKey:exerciseKeyForName('Barbell Back Squat'),exerciseName:'Barbell Back Squat',step:2.5,convention:'total'}];state.sessions.push({id:'synthetic-community39',title:'Synthetic comparison',date:today(),updatedAt:iso(),planId:'community',category:'Strength',durationMinutes:25,rpe:6,logs:[],stations:[{name:'Barbell Back Squat',weight:42,reps:8,convention:'total',distance:null,seconds:null,notes:''}]});save();navigate('history');}""")
        load=page.evaluate('weekLoadBeta().load')
        page.locator('.journal4[data-id=synthetic-community39]').click()
        linkform=page.locator('form[data-form=communityLink39]')
        linkform.locator('xpath=..').locator('summary').click()
        linkform.locator('[name=equipmentId]').select_option('synthetic-profile39')
        linkform.locator('[name=rir]').fill('3')
        linkform.locator('[name=confirmed]').check()
        linkform.locator('button[type=submit]').click()
        expect(page.locator('#app')).to_contain_text('Confirmed from community station')
        assert page.evaluate('records().some(l=>l.sessionId==="synthetic-community39"&&l.weight===42)')
        assert page.evaluate('weekLoadBeta().load')==load
        page.reload()
        page.evaluate("navigate('history')")
        page.locator('.journal4[data-id=synthetic-community39]').click()
        expect(page.locator('[data-action=unlink-community39]')).to_be_visible()
        page.locator('[data-action=unlink-community39]').click()
        assert page.evaluate('state.sessions.find(s=>s.id==="synthetic-community39").stations.length')==1
        assert page.evaluate('records().every(l=>l.sessionId!=="synthetic-community39")')
        assert page.evaluate('weekLoadBeta().load')==load
        print('PASS: confirmed community single-set link, reload, safe unlink and unchanged workload')
    if page.evaluate('typeof linkCommunitySet39==="function" && typeof FIELD42==="undefined"'):
        page.evaluate("state.active=null;state.timer=null;save();navigate('welcomeRC2')")
        expect(page.locator('.entry-hero-hit37')).to_be_visible()
        assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--material-chrome").includes("chrome-studio-40.webp")')
        assert page.evaluate("""async () => {const img=new Image();img.src='chrome-studio-40.webp';await img.decode();return img.naturalWidth===1200&&img.naturalHeight===800}""")
        page.locator('.entry-hero-hit37').tap()
        expect(page.locator('.session-card40')).to_be_visible()
        assert page.evaluate("""() => ['::before','::after'].every(p=>getComputedStyle(document.querySelector('.session-card40'),p).display==='none')""")
        assert page.evaluate("""() => !getComputedStyle(document.querySelector('.session-card40')).backgroundImage.includes('chrome-studio')""")
        assert page.evaluate("""() => document.documentElement.scrollWidth<=window.innerWidth""")
        print('PASS: studio metal decoded, Home navigation intact, functional dashboard without decorative slashes or texture')
    if page.evaluate('typeof GUIDE_VISUALS41!=="undefined"'):
        page.evaluate("state.active=null;state.timer=null;save();navigate('personalWorkouts41')")
        page.locator('[data-action=personal-new41]').click()
        builder=page.locator('form[data-form=personalWorkout41]')
        expect(builder).to_be_visible()
        builder.locator('[name=title]').fill('Synthetic browser workout')
        builder.locator('[name=key-0]').select_option(page.evaluate("exerciseByName33('Synthetic personal row').id"))
        builder.locator('[name=sets-0]').fill('2')
        builder.locator('[data-action=personal-row-add41]').click()
        builder.locator('[name=key-1]').select_option(page.evaluate("exerciseKeyForName('Bird Dog')"))
        for width in [320,360,393,430]:
            page.set_viewport_size({'width':width,'height':852})
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        builder.locator('button[type=submit]').click()
        expect(page.locator('#app')).to_contain_text('Synthetic browser workout')
        personal_id=page.evaluate("personalWorkouts41().at(-1).id")
        assert page.evaluate('PLAN.length')==11
        page.locator('[data-action=preview][data-id="'+personal_id+'"]').click()
        expect(page.locator('h1')).to_have_text('Synthetic browser workout')
        page.locator('form[data-form=start] [name=mode32]').select_option('full')
        page.locator('form[data-form=start] button[type=submit]').click()
        expect(page.locator('#current-exercise')).to_have_text('Synthetic personal row')
        assert page.evaluate('backupIntegrity41(JSON.parse(localStorage.getItem(KEY)))')
        page.reload()
        expect(page.locator('#current-exercise')).to_have_text('Synthetic personal row')
        assert page.evaluate("state.active.planId")==personal_id
        for key in page.evaluate('GUIDE_VISUALS41.ids'):
            html=page.evaluate("(key)=>{const prev=routeBeta;routeBeta={...prev,id:key};const h=exerciseGuidePage33();routeBeta=prev;return h}",key)
            assert html.count('class="guide-pictogram41"')==2 and 'Movement illustration pending' not in html,key
        page.evaluate("openExerciseGuide33(exerciseKeyForName('Bird Dog'))")
        expect(page.locator('.guide-pictogram41')).to_have_count(2)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        print('PASS: all 119 rendered guides, personal workout with custom exercise, preview, active session/reload, backup validation and mobile widths')
    assert not errors,errors
    browser.close()
    print('PASS: equipment creation, reuse, isolation, reload, settings edit and immutable legacy/active logs, calculated load/reps, override and reload')
