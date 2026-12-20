from playwright.sync_api import sync_playwright,expect
from pathlib import Path
from PIL import Image
import base64,io
f=Path(__file__).with_name('ASCEND-Material-Lab.html').resolve()
with sync_playwright() as p:
    browser=p.chromium.launch(args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(f.as_uri())
    expect(page.locator('h1')).to_have_text('Today')
    assert page.evaluate('KEY')=='ascend.material-review.v1'
    assert page.evaluate('document.documentElement.dataset.labMaterial')=='satin'
    assert page.evaluate('state.checkins[0].notes')=='Fictional review data'
    shots=[]
    def cap():
        shots.append(Image.open(io.BytesIO(page.screenshot(type='jpeg',quality=78))).convert('RGB'))
    cap()
    expect(page.locator('#lab-open')).to_be_visible()
    page.locator('#lab-open').click()
    expect(page.locator('#lab-dialog')).to_be_visible()
    expect(page.locator('#lab-palettes button')).to_have_count(3)
    expect(page.locator('#lab-materials button')).to_have_count(4)
    expect(page.locator('[data-lab-color]')).to_have_count(11)
    assert page.evaluate('document.documentElement.style.getPropertyValue("--bg")')=='#121416'
    cap()
    page.locator('[data-lab-material=frost]').click()
    expect(page.locator('#lab-glass')).to_be_enabled()
    page.locator('#lab-glass').evaluate('(el)=>{el.value=90;el.dispatchEvent(new Event("input",{bubbles:true}))}')
    expect(page.locator('#lab-glass-out')).to_have_text('90%')
    page.locator('[data-lab-preset=mineral]').click()
    expect(page.locator('[data-lab-color=foundation]')).to_have_value('#9f774b')
    page.locator('[data-lab-preset=electric]').click()
    expect(page.locator('[data-lab-color=foundation]')).to_have_value('#8154a4')
    page.locator('[data-lab-preset=wine]').click()
    page.locator('#lab-preview-select').select_option('sculpt')
    expect(page.locator('#lab-demo-title')).to_have_text('SCULPT')
    page.locator('[data-lab-color=sculpt]').evaluate('(el)=>{el.value="#cc5577";el.dispatchEvent(new Event("input",{bubbles:true}))}')
    expect(page.locator('[data-lab-hex=sculpt]')).to_have_text('#CC5577')
    page.locator('#lab-apply').click()
    expect(page.locator('#lab-dialog')).not_to_be_visible()
    assert page.evaluate('getComputedStyle(document.querySelector("nav")).backdropFilter')!='none'
    assert page.evaluate('getComputedStyle(document.querySelector(".field-session42")).backgroundImage')!='none'
    cap()
    page.locator('nav [data-tab=library]').click()
    expect(page.locator('h1')).to_have_text('Plan')
    expect(page.locator('.field-workout42')).to_have_count(11)
    page.locator('.field-workout42').first.scroll_into_view_if_needed()
    cap()
    page.locator('#lab-open').click()
    page.locator('[data-lab-material=relief]').click()
    page.locator('[data-lab-theme=light]').click()
    assert page.evaluate('document.documentElement.dataset.appearance')=='light'
    assert page.evaluate('document.documentElement.style.getPropertyValue("--bg")')=='#f3f2ef'
    cap()
    for w in [320,360,393,430,768]:
        page.set_viewport_size({'width':w,'height':852})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),w
        assert page.evaluate('document.querySelector("#lab-dialog").scrollWidth<=document.querySelector("#lab-dialog").clientWidth+1'),w
    page.set_viewport_size({'width':393,'height':852})
    page.locator('#lab-apply').click()
    assert page.evaluate('JSON.parse(reviewStorage.getItem("ascend.material-lab.config.v1")).material')=='relief'
    page.reload()
    assert page.evaluate('document.documentElement.dataset.labMaterial')=='relief'
    assert page.evaluate('state.settings.appearance4')=='light'
    page.locator('nav [data-tab=today]').click()
    expect(page.locator('h1')).to_have_text('Today')
    cap()
    assert not errors,errors
    thumb=(196,426)
    montage=Image.new('RGB',(thumb[0]*len(shots),thumb[1]),(18,20,22))
    for i,img in enumerate(shots):montage.paste(img.resize(thumb),(i*thumb[0],0))
    out=io.BytesIO();montage.save(out,format='JPEG',quality=73)
    b64=base64.b64encode(out.getvalue()).decode()
    for i in range(0,len(b64),1500):print(f'LABSHOT_{i//1500:03d}:{b64[i:i+1500]}')
    print('PASS: palettes, surfaces, live color customization, glass controls, light mode, layout widths, app routes, persisted isolated preview and no uncaught JS errors')
    browser.close()
