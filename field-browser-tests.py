"""Mobile Field System interactions and rendering, using isolated synthetic fixtures."""
from playwright.sync_api import sync_playwright, expect
from PIL import Image
import io, base64, json
from pathlib import Path
DESIGN=json.loads(Path(__file__).with_name("material-design.json").read_text())
TOKENS=["strength","athletic","combat","running","mobility","core"]
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,reduced_motion='reduce')
    page=context.new_page()
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto('http://127.0.0.1:8765/')
    expect(page.locator('h1')).to_have_text('Today')
    expect(page.locator('nav button')).to_have_count(5)
    assert page.evaluate('Array.from(document.querySelectorAll("nav button")).map(x=>x.innerText.trim())')==['Today','Plan','Train','Progress','Recover']
    page.evaluate("state.planner[today()]='foundation';state.settings.appearance4='dark';save();render()")
    expect(page.locator('.field-session42')).to_have_attribute('data-tone42','strength')
    assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()')=='#141618'
    assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--material-version").trim()')=='008'
    for token,value in zip(TOKENS,DESIGN['categoryColors'].values()):
        assert page.evaluate('(t)=>getComputedStyle(document.documentElement).getPropertyValue("--material-identity-"+t).trim()',token)==value
    assert page.evaluate('getComputedStyle(document.querySelector(".field-session42")).backgroundImage.includes("radial-gradient")')
    assert page.evaluate('getComputedStyle(document.querySelector(".field-session42"),"::before").opacity')=='0.062'
    assert page.evaluate('getComputedStyle(document.querySelector("nav")).backdropFilter')!='none'
    page.locator('nav [data-tab=library]').click()
    expect(page.locator('h1')).to_have_text('Plan')
    expect(page.locator('.field-workout42')).to_have_count(11)
    assert page.evaluate('new Set([...document.querySelectorAll(".field-workout42")].filter(e=>["foundation","ascent","sculpt","elevate"].includes(e.dataset.id)).map(e=>e.dataset.tone42)).size')==1
    assert page.evaluate('["ignition","momentum"].every(id=>document.querySelector(".field-workout42[data-id="+id+"]").dataset.tone42==="athletic")')
    assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--lime").trim()')=='#cbdfa3'
    assert page.evaluate('new Set([...document.querySelectorAll(".field-workout42")].map(e=>e.dataset.tone42)).size')==5
    page.locator('#workout-search42').fill('foundation')
    expect(page.locator('.field-workout42')).to_have_count(1)
    page.locator('#workout-search42').fill('')
    page.locator('[data-filter=Mobility]').click()
    expect(page.locator('[data-filter=Mobility]')).to_have_attribute('aria-pressed','true')
    assert page.locator('.field-workout42').count()>=1
    page.locator('[data-filter=All]').click()
    for width in [320,360,393,430,768]:
        page.set_viewport_size({'width':width,'height':852})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
    page.set_viewport_size({'width':393,'height':852})
    shots=[]
    def capture():
        shots.append(Image.open(io.BytesIO(page.screenshot(type='jpeg',quality=72))).convert('RGB'))
    capture()
    page.locator('nav [data-tab=today]').click()
    expect(page.locator('h1')).to_have_text('Today')
    capture()
    page.locator('#settings42').click()
    expect(page.locator('h1')).to_have_text('Settings')
    page.evaluate("navigate('appearance4')")
    expect(page.locator('.material-palette43>span')).to_have_count(6)
    page.locator('#brand-home-rc2').click()
    expect(page.locator('h1')).to_have_text('Today')
    assert page.evaluate('history.state.depth')==0
    page.evaluate("startSession({get:k=>({id:'foundation',minutes:'60'})[k],has:()=>false})")
    expect(page.locator('#current-exercise')).to_be_visible()
    focus=page.locator('[data-action=toggle-focus42]')
    expect(focus).to_be_visible()
    previous=page.evaluate('JSON.stringify(state.active)')
    focus.click()
    expect(focus).to_have_attribute('aria-pressed','true')
    assert page.evaluate('JSON.stringify(state.active)')==previous
    cta=page.locator('.live3 form[data-form=set]>button.primary[type=submit]')
    expect(cta).to_be_in_viewport()
    assert page.evaluate('getComputedStyle(document.querySelector(".live3 form[data-form=set]>button.primary[type=submit]")).position')=='fixed'
    page.evaluate("startTimer(60,'REST TIMER')")
    expect(page.locator('#timer')).to_be_visible()
    expect(cta).to_be_in_viewport()
    for width in [320,393,430]:
        page.set_viewport_size({'width':width,'height':852})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
        assert page.evaluate('document.querySelector(".live3 form[data-form=set]>button.primary[type=submit]").getBoundingClientRect().bottom<=document.querySelector("#timer").getBoundingClientRect().top+1')
    page.set_viewport_size({'width':393,'height':852})
    page.evaluate("state.timer=null;save();updateTimer()")
    capture()
    page.locator('nav [data-tab=restore]').click()
    expect(page.locator('h1')).to_have_text('Recover')
    expect(page.locator('#resume42')).to_be_visible()
    page.locator('#resume42').click()
    expect(page.locator('#current-exercise')).to_be_visible()
    assert page.evaluate('JSON.stringify(state.active)')==previous
    page.locator('nav [data-tab=progress]').click()
    expect(page.locator('h1')).to_have_text('Progress')
    expect(page.locator('#resume42')).to_be_visible()
    capture()
    page.locator('nav [data-tab=today]').click()
    expect(page.locator('h1')).to_have_text('Today')
    expect(page.locator('#resume42')).to_be_hidden()
    page.evaluate("state.settings.appearance4='light';save();render()")
    assert page.evaluate('document.documentElement.dataset.appearance')=='light'
    assert page.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()')=='#f3f2ef'
    for token,value in zip(TOKENS,DESIGN['categoryColors'].values()):
        assert page.evaluate('(t)=>getComputedStyle(document.documentElement).getPropertyValue("--material-identity-"+t).trim()',token)==value
    capture()
    # Compact contact sheet for design inspection, no athlete data.
    thumb=(196,426)
    montage=Image.new('RGB',(thumb[0]*len(shots),thumb[1]),(20,23,22))
    for i,shot in enumerate(shots):montage.paste(shot.resize(thumb), (i*thumb[0],0))
    out=io.BytesIO();montage.save(out,format='JPEG',quality=72)
    b64=base64.b64encode(out.getvalue()).decode()
    for i in range(0,len(b64),1500):print(f'FIELD_SCREENSHOT_{i//1500:03d}:{b64[i:i+1500]}')
    assert not errors,errors
    # The standalone review is built from the same implementation with a separate data key.
    import subprocess, tempfile
    from pathlib import Path
    with tempfile.TemporaryDirectory() as tmp:
        f=Path(tmp)/'review.html'
        subprocess.run(['python','make-field-review.py',str(f)],check=True)
        preview=browser.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True)
        preview.on('pageerror',lambda e: errors.append(str(e)))
        preview.goto(f.as_uri())
        expect(preview.locator('h1')).to_have_text('Today')
        expect(preview.locator('#review-banner42')).to_contain_text('SAMPLE DATA ONLY')
        expect(preview.locator('.field-session42')).to_contain_text('FOUNDATION')
        assert preview.evaluate('KEY')=='ascend.matcha-final-review.v1'
        assert preview.evaluate('getComputedStyle(document.documentElement).getPropertyValue("--material-version").trim()')=='008'
        assert preview.evaluate('state.checkins[0].notes')=='Fictional review data'
        preview.locator('.field-readiness42 [data-action=checkin]').click()
        expect(preview.locator('form[data-form=checkin] [name=energy]')).to_have_value('8')
        expect(preview.locator('form[data-form=checkin] [name=sleep]')).to_have_value('7.5')
        preview.locator('nav [data-tab=library]').click()
        expect(preview.locator('.field-workout42')).to_have_count(11)
    assert not errors,errors
    browser.close()
    print('PASS: navigation, unique session colors, library search, mobile width, settings, Focus, persistent resume, themes, no browser exceptions')
