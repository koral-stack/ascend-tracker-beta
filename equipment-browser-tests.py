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
    assert not errors,errors
    browser.close()
    print('PASS: equipment creation, reuse, isolation, reload, settings edit and immutable legacy/active logs, calculated load/reps, override and reload')
