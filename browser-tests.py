"""Chromium integration tests. No real user data. Requires playwright and Chromium."""
import contextlib, functools, http.server, json, os, threading, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
handler=functools.partial(Quiet,directory=str(ROOT))
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
INLINE=os.getenv('ASCEND_INLINE_TEST')=='1'
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  ctx=browser.new_context(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,accept_downloads=True)
  page=ctx.new_page(); errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.on('dialog',lambda d:d.accept())
  page.set_default_timeout(5000)
  if INLINE:
   html=(ROOT/'index.html').read_text();html=html.replace('<link rel="stylesheet" href="style.css?v=beta2">','<style>'+ (ROOT/'style.css').read_text()+'</style>');html=html.replace('<script src="plan.js?v=beta2"></script>','<script>'+ (ROOT/'plan.js').read_text()+'</script>');html=html.replace('<script src="app.js?v=beta2"></script>','<script>'+ (ROOT/'app.js').read_text()+'</script>');html=html.replace('<head>','<head><script>const betaTestStore=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>betaTestStore.get(k)??null,setItem:(k,v)=>betaTestStore.set(k,String(v)),removeItem:k=>betaTestStore.delete(k)}});</script>');page.set_content(html,wait_until='domcontentloaded',timeout=5000)
  else: page.goto(url)
  expect(page.locator('#app h1').first).to_have_text('Ready to ascend?');expect(page.locator('#nav button')).to_have_count(6)
  assert page.evaluate('typeof window.history.pushState')=='function'
  page.evaluate("localStorage.setItem('ascend.v1','production-sentinel')")
  # Main tab transitions and browser back.
  for tab in ['library','progress','restore','more','train']:
   page.locator(f'[data-tab="{tab}"]').click();expect(page.locator(f'[data-tab="{tab}"]')).to_have_class('active');page.evaluate("window.history.back()");expect(page.locator('[data-tab="today"]')).to_have_class('active')
  page.locator('[data-tab="library"]').click(); page.locator('[data-action="preview"][data-id="foundation"]').click();expect(page.locator('#app h1')).to_have_text('FOUNDATION');page.evaluate("window.history.back()");expect(page.locator('#app h1')).to_have_text('Choose your session');page.evaluate("window.history.back()");expect(page.locator('[data-tab="today"]')).to_have_class('active')
  page.locator('[data-tab="library"]').click();page.locator('[data-tab="progress"]').click();page.evaluate("window.history.back()");expect(page.locator('[data-tab="today"]')).to_have_class('active')
  page.locator('[data-tab="more"]').click();page.locator('[data-action="history"]').click();expect(page.locator('#app h1')).to_have_text('Activity log');page.locator('#back').click();expect(page.locator('#app h1')).to_have_text('Your ASCEND');page.evaluate("window.history.back()");expect(page.locator('[data-tab="today"]')).to_have_class('active');print('PASS: startup, all main tabs, preview, nested history, header and browser back, native History API')
  # Simulated old backup, no real data.
  old=page.evaluate('defaults()');old['sessions']=[{'id':'synthetic-legacy','title':'Legacy circuit','planId':'community','date':page.evaluate('today()'),'category':'Athletic','durationMinutes':30,'rpe':5,'logs':[],'details':'Original free-text stations','updatedAt':page.evaluate('iso()')}];old['baselines']={'L-Sit':'15 seconds','V-Sit':'0–5 seconds'};old['skills']={'CORE:L-Sit':'achieved'}
  page.locator('[data-tab="more"]').click();page.locator('#import').set_input_files({'name':'test-old-backup.json','mimeType':'application/json','buffer':json.dumps(old).encode()});expect(page.locator('[data-tab="today"]')).to_have_class('active');assert page.evaluate('state.sessions[0].details')=='Original free-text stations';assert page.evaluate('state.baselines["V-Sit"]')=='0–5 seconds';assert page.evaluate("localStorage.getItem('ascend.v1')")=='production-sentinel';print('PASS: legacy schema-v1 backup import, baseline and legacy text preserved, production storage untouched')
  # Community structured creation, edit, duplicate protection and export.
  page.get_by_role('button',name='Community log',exact=True).click();page.locator('[name=title]').fill('Synthetic stations');page.locator('[name=duration]').fill('60');page.locator('[name=rpe]').fill('7');page.locator('[data-action=station-add]').click();page.locator('[name=station-name]').fill('SkiErg');page.locator('[name=station-distance]').fill('600');page.locator('[data-action=station-add]').click();page.locator('[name=station-name]').nth(1).fill('DB Press');page.locator('[name=station-weight]').nth(1).fill('5');page.locator('[name=station-reps]').nth(1).fill('30');page.locator('[name=station-convention]').nth(1).select_option('per dumbbell');page.get_by_role('button',name='SAVE ACTIVITY').click();expect(page.locator('#app h1')).to_have_text('Activity log');expect(page.locator('#app')).to_contain_text('2 stations');assert page.evaluate('state.sessions[1].stations[0].distance')==600;assert page.evaluate('records().length')==0
  sid=page.evaluate('state.sessions[1].id');page.locator(f'[data-action=edit22][data-id="{sid}"]').click();expect(page.locator('[name=station-name]')).to_have_count(2);page.locator('[name=station-reps]').nth(1).fill('31');page.get_by_role('button',name='SAVE ACTIVITY').click();assert page.evaluate('state.sessions[1].stations[1].reps')==31;assert page.evaluate('state.sessions.length')==2
  page.locator('[data-tab=more]').click();expect(page.locator('#app h1')).to_have_text('Your ASCEND');
  if INLINE: snapshot=page.evaluate('snapshot22()')
  else:
   with page.expect_download() as dl: page.locator('[data-action=snapshot]').click()
   snapshot=Path(dl.value.path()).read_text()
  assert '3.0-beta.2' in snapshot and 'Original free-text stations' in snapshot and '"stations"' in snapshot and '"reps": 31' in snapshot
  if INLINE:
   page.evaluate("window.betaCsv='';download=(name,data)=>{window.betaCsv=data};exportCSV()");assert 'community-station' in page.evaluate('window.betaCsv')
  else:
   with page.expect_download() as dl: page.locator('[data-action=csv]').click()
   assert 'community-station' in Path(dl.value.path()).read_text()
  print('PASS: structured community creation/edit, station count, legacy text, no false strength sets, coach snapshot and CSV')
  # Real click flow through live workout, save state and timer, navigate back, reload offline.
  page.locator('[data-tab=today]').click();expect(page.locator('[data-tab=today]')).to_have_class('active');page.locator('[data-tab=library]').click();page.locator('[data-action=preview][data-id=foundation]').click();page.get_by_role('button',name='START SESSION').click();expect(page.locator('[data-tab=train]')).to_have_class('active');page.evaluate('state.active.index=3;save();render()');expect(page.locator('#app h1')).to_have_text('Machine Hip Thrust');page.locator('[name=weight]').fill('50');page.locator('[name=reps]').fill('8');page.locator('[name=rir]').fill('3');page.locator('form[data-form=set] button[type=submit]').click();assert page.evaluate('state.active.logs.length')==1;deadline=page.evaluate('state.timer.deadline');page.locator('[data-action=finish-view]').click();expect(page.locator('#app h1')).to_have_text('Finish FOUNDATION?');page.evaluate("window.history.back()");expect(page.locator('[data-tab=train]')).to_have_class('active');page.evaluate("window.history.back()");expect(page.locator('[data-tab=today]')).to_have_class('active');assert page.evaluate('state.active.logs.length')==1 and page.evaluate('state.timer.deadline')==deadline
  if INLINE:
   assert page.evaluate('JSON.parse(localStorage.getItem(KEY)).active.logs.length')==1;assert page.evaluate('JSON.parse(localStorage.getItem(KEY)).timer.deadline')==deadline;print('PASS: real DOM and browser History API, workout and timer state saved to simulated storage; offline not exercised')
  else:
   page.wait_for_function('navigator.serviceWorker.controller !== null');cache_names=page.evaluate('caches.keys()');assert 'ascendbeta-3.0-beta2-001' in cache_names
   ctx.set_offline(True);page.reload();expect(page.locator('#app h1').first).to_have_text('Ready to ascend?');assert page.evaluate('state.active.logs.length')==1;assert page.evaluate('state.timer.deadline')==deadline;assert page.evaluate('state.sessions[1].stations[1].reps')==31;page.locator('[data-tab=train]').click();expect(page.locator('[data-tab=train]')).to_have_class('active');page.evaluate("window.history.back()");expect(page.locator('[data-tab=today]')).to_have_class('active');print('PASS: live workout set, timer deadline, finish/back, real service worker, offline reload, persisted station and active data')
  # Beta 2 timer expiration, cue selection, scroll and draft round-trip.
  page.evaluate("state.settings.workout2={prep:false,voice:false,sound:false,vibration:false,dismiss:true,awake:false};startTimer(30,'WORK TIMER');state.timer.deadline=Date.now()-1;updateTimer()")
  assert page.evaluate('state.timer===null');expect(page.locator('#timer')).to_be_hidden()
  assert page.evaluate("timerCue2({label:'WORK TIMER',duration:30,last:16},15,prefDefaults2)")=='Halfway done'
  assert page.evaluate("timerCue2({label:'WORK TIMER',duration:30,last:11},10,prefDefaults2)")=='Ten seconds left'
  assert page.evaluate("timerCue2({label:'WORK TIMER',duration:30,last:6},5,prefDefaults2)")=='5'
  page.locator('[data-tab=train]').click();expect(page.locator('[data-tab=train]')).to_have_class('active');page.locator('[data-action=skip-exercise]').click();assert page.evaluate('window.scrollY')<=5
  page.locator('[data-tab=today]').click();expect(page.locator('[data-tab=today]')).to_have_class('active');page.get_by_role('button',name='Community log',exact=True).click();page.locator('[name=title]').fill('Draft test');page.locator('[name=duration]').fill('25');page.locator('[data-action=station-add]').click();page.locator('[name=station-name]').fill('Row');page.locator('[name=station-distance]').fill('500');page.evaluate('window.history.back()');expect(page.locator('[data-tab=today]')).to_have_class('active');page.get_by_role('button',name='Community log',exact=True).click();expect(page.locator('[name=title]')).to_have_value('Draft test');expect(page.locator('[name=station-distance]')).to_have_value('500');assert page.evaluate('state.sessions.length')==2
  print('PASS: Beta 2 expiry auto-hide, cue selection, skip auto-scroll and draft round-trip; physical audio not tested')
  assert not errors,errors
  assert page.evaluate("localStorage.getItem('ascend.v1')")=='production-sentinel'
  browser.close();print('PASS: no uncaught JavaScript errors; stable data key not changed')
finally: server.shutdown()
