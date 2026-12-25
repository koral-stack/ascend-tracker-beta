import os,sys,json,base64,io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright,expect
from screens import GROUPS
p=Path(__file__).parent
group=sys.argv[1]
key=list(GROUPS)[int(group)-1]
data=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--no-sandbox'])
 page=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,reduced_motion='reduce')
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto((p/'prototype.html').as_uri())
 # Verify full render of the prototype before any screen jumps.
 assert page.locator('h1').count(),page.locator('#app').inner_text()
 print('INVENTORY',page.evaluate('JSON.stringify(Object.keys(pages3))'),flush=True)
 if group=='1':
  # Verify embedded, isolated live preview can navigate via the same message used by the board.
  host=b.new_page(viewport={'width':1024,'height':1000})
  host.set_content('<iframe sandbox="allow-scripts allow-forms allow-popups" width="393" height="852"></iframe>')
  host.locator('iframe').evaluate('(e,v)=>e.srcdoc=v',(p/'prototype.html').read_text())
  frame=host.frame_locator('iframe')
  expect(frame.locator('h1')).to_contain_text('Built to')
  host.locator('iframe').evaluate("e=>e.contentWindow.postMessage({type:'atlas-screen',key:'progress',light:true},'*')")
  expect(frame.locator('h1')).to_have_text('Progress')
  expect(frame.locator('html')).to_have_attribute('data-appearance','light')
  host.close()

 if group=='1':
  assert page.locator('h1').inner_text().startswith('Built to')
  page.locator('[data-action=entry-route-rc2][data-id=today]').click()
  expect(page.locator('h1')).to_have_text('Today')
  page.locator('#brand-home-rc2').click()
  expect(page.locator('h1')).to_contain_text('Built to')
  page.evaluate("atlasShow44('exerciseLibrary33')")
  assert page.locator('.exercise-result33 .exercise-thumb44 svg').count()==119
  page.evaluate("atlasShow44('history')")
  assert page.locator('.journal4[data-tone42=athletic]').count()>=2
  page.evaluate("atlasShow44('progress')")
  assert page.locator('.atlas-performance44 [data-tone42=running]').count()==1
  assert page.locator('.atlas-performance44 [data-tone42=strength]').count()==1
  page.evaluate("atlasShow44('milestones4')")
  assert page.locator('.atlas-award44').count()==13
  page.evaluate("atlasShow44('journeyRC2')")
  assert page.locator('.atlas-season-track44 span').count()==12
 if group=='1':
  page.evaluate("atlasShow44('workoutBuilder41:picker')")
  page.locator('dialog [data-r2-search]').fill('bird dog')
  page.locator('dialog [data-r2-pick=ex-bird-dog]').click()
  assert page.locator('form[data-form=personalWorkout41] select[name=key-0]').input_value()=='ex-bird-dog'
 if group=='2':
  page.evaluate("atlasShow44('exerciseLibrary33:muscles')")
  assert page.locator('dialog button[data-muscle=Core][aria-pressed=true]').count()==1
  assert page.locator('dialog button[data-muscle=Glutes][aria-pressed=true]').count()==1
  page.locator('dialog [data-r2-apply]').click()
  assert page.locator('input[name=muscle]').input_value()=='Core|Glutes'
  assert page.locator('#exercise-results33 .exercise-result33').count()<119
 if group=='4':
  page.evaluate("atlasShow44('run')")
  page.locator('input[name=km]').fill('5')
  page.locator('input[name=minutes]').fill('27.5')
  assert page.locator('[data-r2-pace]').inner_text()=='5:30'
 if group=='6':
  for cat,names in page.evaluate('Object.entries(SKILLS)'):
   page.evaluate('(k)=>atlasShow44(k)','branch4_'+cat)
   assert page.locator('.r3-skill-row').count()==len(names)
   assert page.locator('.r3-skill-row .r3-skill-visual').count()==len(names)
   page.locator('.r3-skill-row .r3-art-button').first.click()
   assert page.locator('dialog[open] .r3-watch').count()==1
   page.locator('dialog[open] [data-r2-close]').click()
   page.locator('.r3-skill-row select').first.select_option('focus')
   assert page.locator('.r3-skill-row select').first.input_value()=='focus'
  page.wait_for_timeout(3000)
 if group=='5':
  page.evaluate("atlasShow44('skills:seed')")
  assert page.locator('.r2-garden h2').inner_text()=='Seedling'
  page.evaluate("atlasShow44('skills:canopy')")
  assert page.locator('.r2-garden h2').inner_text() in ['Canopy','Mature tree']
  assert page.locator('.r3-tree ellipse').count()>100
 for k,n,desc in GROUPS[key]:
  try:
   page.evaluate('(k)=>atlasShow44(k)',k)
   page.wait_for_timeout(80)
   heading=page.locator('h1').first.inner_text() if page.locator('h1').count() else page.locator('#app').inner_text()[:70]
   assert 'could not be read' not in heading and heading.strip(),heading
   if k=='exerciseLibrary33:muscles': assert page.locator('dialog[open] [data-muscle]').count()>20 and page.locator('.r3-anatomy svg').count()==2
   if k.endswith(':technique'): assert page.locator('dialog[open] .r3-watch').count()==1
   if k=='live:video': assert heading=='Kettlebell Swing' and page.locator('dialog[open] [data-video]').count()==1
   if k=='workoutBuilder41:picker': assert page.locator('dialog[open] [data-r2-pick]').count()==119
   if k=='swap33': assert heading=='Swap exercise',heading
   if k=='finish': assert heading.startswith('Finish'),heading
   if k=='achievementReveal36': assert heading=='Achievement unlocked',heading
   width=page.evaluate('document.documentElement.scrollWidth')
   assert width<=394,(k,width,page.evaluate('''() => [...document.querySelectorAll('body *')].map(e=>[e.className?.baseVal||String(e.className),e.getBoundingClientRect().right]).filter(a=>a[1]>394).slice(0,25)'''))
   shot=Image.open(io.BytesIO(page.screenshot(type='jpeg',quality=78))).convert('RGB')
   shot=shot.resize((218,473),Image.Resampling.LANCZOS)
   out=io.BytesIO();shot.save(out,'JPEG',quality=62,optimize=True)
   blocks=page.evaluate('''() => [...document.querySelectorAll('header,#app>*,nav:not([hidden]),#timer:not([hidden]),#resume42:not([hidden]),dialog[open]')].map(e=>{let r=e.getBoundingClientRect();return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),tag:e.tagName.toLowerCase(),label:(e.matches('h1,h2,.field-heading42')?e.textContent.trim().slice(0,35):'')};}).filter(r=>r.w>0&&r.h>0&&r.y<852&&r.y+r.h>0).slice(0,23)''')
   data.append(dict(key=k,name=n,note=desc,heading=heading,blocks=blocks,img=base64.b64encode(out.getvalue()).decode()))
   print('PASS_SCREEN',k,heading,flush=True)
  except Exception as e: print('FAIL_SCREEN',k,str(e),flush=True);raise
 assert not errors,errors
 b.close()
raw=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()
encoded=base64.b64encode(raw).decode()
for i in range(0,len(encoded),1500):print(f'ATLAS_PART_{i//1500:04d}:{encoded[i:i+1500]}')
print('ATLAS_COMPLETE',group,len(data),len(encoded))
