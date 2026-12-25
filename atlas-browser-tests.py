"""Approved Atlas UI on the real HTTP-served beta, with an empty isolated browser profile."""
from playwright.sync_api import sync_playwright,expect
import base64
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--no-sandbox'])
 c=b.new_context(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,reduced_motion='reduce')
 p=c.new_page();p.set_default_timeout(10000);errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('dialog',lambda d:d.accept())
 p.goto('http://127.0.0.1:8765/')
 p.wait_for_function('navigator.serviceWorker.controller !== null',timeout=20000)
 assert p.evaluate("ASCEND_BUILD32")=='ascendbeta-3.1-beta5-fluid-010-r1'
 assert p.evaluate("KEY")=='ascend.beta.v1'
 expect(p.locator('#brand-home-rc2 .fluid-signet')).to_be_visible()
 expect(p.locator('#brand-home-rc2 .fluid-wordmark')).to_be_visible()
 expect(p.locator('#brand-home-rc2 .slash')).to_have_count(0)
 assert p.locator('#brand-home-rc2').get_attribute('aria-label')=='ASCEND — return to Home'
 p.evaluate("state.settings.appearance4='dark';applyTheme4()")
 assert p.evaluate("getComputedStyle(document.querySelector('.fluid-signet')).color")=='rgb(203, 223, 163)'
 assert p.evaluate("fetch('./manifest.webmanifest').then(r=>r.json()).then(m=>m.id==='./?beta=1'&&m.icons.every(i=>i.src.startsWith('icon-fluid-'))&&m.icons.some(i=>i.purpose==='maskable'))")
 for width in [320,350,393,430]:
  p.set_viewport_size({'width':width,'height':852})
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),width
  assert p.locator('#brand-home-rc2').bounding_box()['height']>=44
 p.set_viewport_size({'width':393,'height':852})
 print('FLUID_HEADER_DARK='+base64.b64encode(p.locator('header').screenshot(type='jpeg',quality=92)).decode())
 p.evaluate("state.settings.appearance4='light';applyTheme4()")
 assert p.evaluate("getComputedStyle(document.querySelector('.fluid-signet')).color")=='rgb(64, 83, 51)'
 assert p.evaluate("getComputedStyle(document.querySelector('.fluid-lockup')).color")=='rgb(32, 39, 35)'
 print('FLUID_HEADER_LIGHT='+base64.b64encode(p.locator('header').screenshot(type='jpeg',quality=92)).decode())
 p.evaluate("state.settings.appearance4='dark';applyTheme4()")
 assert p.evaluate('state.sessions.length+state.runs.length+state.checkins.length')==0
 assert p.evaluate('state.schemaVersion')==1
 assert p.evaluate('typeof atlasShow44')=='undefined'
 expect(p.locator('h1')).to_contain_text('Built to')
 expect(p.locator('nav')).to_be_hidden()
 p.locator('#settings42').click()
 expect(p.get_by_text('ASCEND Fluid · Build 010',exact=True)).to_be_visible()
 p.locator('#brand-home-rc2').click()
 expect(p.locator('h1')).to_contain_text('Built to')
 p.locator('.atlas-home-action44 [data-id=today]').click()
 expect(p.locator('h1')).to_have_text('Today')
 expect(p.locator('nav')).to_be_visible()
 for width in [320,393,430]:
  p.set_viewport_size({'width':width,'height':852})
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),width
  assert p.evaluate("""() => {const a=document.querySelector('#brand-home-rc2').getBoundingClientRect();const b=document.querySelector('#network').getBoundingClientRect();return a.right<=b.left+1||!b.width}""")
 p.set_viewport_size({'width':393,'height':852})
 p.locator('nav [data-tab=progress]').click()
 expect(p.locator('h1')).to_have_text('Progress')
 assert p.locator('.atlas-performance44 [data-tone42=running]').count()==1
 assert p.locator('.atlas-performance44 [data-tone42=strength]').count()==1
 p.evaluate("navigate('milestones4')")
 expect(p.locator('.atlas-award44')).to_have_count(13)
 p.evaluate("navigate('journeyRC2')")
 expect(p.locator('.atlas-season-track44 span')).to_have_count(12)
 p.locator('#brand-home-rc2').click()
 expect(p.locator('h1')).to_contain_text('Built to')
 p.evaluate("navigate('exerciseLibrary33')")
 expect(p.locator('.exercise-result33 .exercise-thumb44 svg')).to_have_count(119)
 p.locator('[data-action=r2-muscle-filter]').click()
 expect(p.locator('.r3-anatomy svg')).to_have_count(2)
 # A group's bounding box may contain empty space between anatomical paths.
 # Click an actual painted point, not the unpainted center of the SVG group.
 core=p.locator('dialog[open] g[data-muscle=Core] path').first
 core.scroll_into_view_if_needed()
 xy=core.evaluate('''path=>{const b=path.getBBox(),m=path.getScreenCTM();for(let i=1;i<20;i++)for(let j=1;j<20;j++){const v=new DOMPoint(b.x+b.width*i/20,b.y+b.height*j/20);if(path.isPointInFill(v)){const q=v.matrixTransform(m);if(document.elementFromPoint(q.x,q.y)?.closest('[data-muscle=Core]'))return [q.x,q.y]}}throw Error('Missing clickable anatomical region')}''')
 p.mouse.click(*xy)
 expect(p.locator('dialog[open] button[data-muscle=Core]')).to_have_attribute('aria-pressed','true')
 p.locator('dialog[open] button[data-muscle=Glutes]').click()
 p.locator('[data-r2-apply]').click()
 expect(p.locator('input[name=muscle]')).to_have_value('Core|Glutes')
 assert p.locator('.exercise-result33').count()<119
 p.evaluate("navigate('skills')")
 expect(p.locator('.r2-garden h2')).to_have_text('Seedling')
 for cat,names in p.evaluate('Object.entries(SKILLS)'):
  p.evaluate('(k)=>navigate(k)','branch4_'+cat)
  expect(p.locator('.r3-skill-row')).to_have_count(len(names))
  expect(p.locator('.r3-skill-row .r3-skill-visual')).to_have_count(len(names))
  p.locator('.r3-art-button').first.click()
  a=p.locator('dialog[open] .r3-watch')
  expect(a).to_be_visible()
  assert a.get_attribute('href').startswith('https://')
  p.locator('dialog[open] [data-r2-close]').click()
  p.locator('.r3-skill-row select').first.select_option('focus')
  assert p.evaluate('(k)=>state.skills[k]',cat+':'+names[0])=='focus'
  for width in [320,393,430]:
   p.set_viewport_size({'width':width,'height':852})
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(cat,width)
 p.set_viewport_size({'width':393,'height':852})
 p.evaluate("""() => {for (const [k,v] of Object.entries(SKILLS))for(const n of v.slice(0,Math.ceil(v.length*.74)))state.skills[k+':'+n]='achieved';save();navigate('skills')}""")
 expect(p.locator('.r3-tree')).to_be_visible()
 p.evaluate("navigate('restorelib3')")
 expect(p.get_by_text('DOWNSHIFT',exact=True)).to_be_visible()
 assert p.evaluate('RECOVERY_PLANS45.length')==3
 assert p.evaluate('PLAN.length')==11
 p.evaluate("navigate('run')")
 p.locator('input[name=km]').fill('5')
 p.locator('input[name=minutes]').fill('27.5')
 expect(p.locator('[data-r2-pace]')).to_have_text('5:30')
 p.evaluate("""() => {state.active=null;state.timer=null;startSession({get:k=>({id:'foundation',minutes:'60'})[k],has:()=>false});goExercise4(state.active.queue.findIndex(q=>q.exerciseId==='foundation-7'));logSet({get:k=>({weight:'35',reps:'7',rir:'3',convention:'total',equipment31:'new',equipmentName31:'QA machine',equipmentStep31:'2.5',equipmentConvention31:'total'})[k]??null,has:()=>false});save();}""")
 expect(p.locator('#current-exercise')).to_have_text('Machine Hip Thrust')
 before=p.evaluate('JSON.stringify(state.active)')
 c.set_offline(True)
 p.reload()
 assert p.evaluate("Promise.all(['icon-fluid-192.png','icon-fluid-512.png','icon-fluid-maskable-512.png','apple-touch-icon-fluid-180.png','favicon-fluid-48.png'].map(x=>fetch('./'+x).then(r=>r.ok))).then(xs=>xs.every(Boolean))")
 expect(p.locator('#brand-home-rc2 .fluid-signet')).to_be_visible()
 assert p.evaluate('JSON.stringify(state.active)')==before
 assert p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--material-identity-strength').trim()")=='#d5729d'
 p.evaluate("openExerciseGuide33(exerciseKeyForName('Cat-Cow'))")
 expect(p.locator('h1')).to_have_text('Cat-Cow')
 expect(p.locator('.guide-pictogram41')).to_have_count(2)
 assert p.evaluate('state.active.logs.length')==1
 assert not errors,errors
 b.close()
 print('PASS: actual empty beta startup, landing, navigation, semantic colors, milestones/journey, anatomical muscle filter, all 95 skills, source actions, optional recovery, run pace, offline shell/guide/active workout persistence')
