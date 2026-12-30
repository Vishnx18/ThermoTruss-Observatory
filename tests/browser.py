from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
file=Path('dist/index.html').resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    ctx=b.new_context(viewport={'width':1360,'height':1040})
    assert not ctx.cookies()
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    r=p.goto(sys.argv[1] if len(sys.argv)>1 else file.as_uri())
    if len(sys.argv)>1:
        assert r.status==200 and r.body()==file.read_bytes()
    assert '0.393 MPa' in p.inner_text('#peak'),errors
    assert p.locator('circle').count()==4
    p.screenshot(path='assets/study.png',full_page=True)
    p.select_option('#mode','legacy')
    assert 'lost' in p.inner_text('#peak')
    p.select_option('#mode','uniform')
    assert '0.645 MPa' in p.inner_text('#peak')
    p.set_viewport_size({'width':390,'height':844})
    p.select_option('#areaRatio','2')
    p.select_option('#height','2')
    assert 'Hz' in p.inner_text('#modes')
    p.locator('#width').press('Home')
    with p.expect_download() as f:p.click('#save')
    data=json.loads(f.value.path().read_text())
    assert data['settings']['width']==1 and data['settings']['height']==2
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    b.close()
