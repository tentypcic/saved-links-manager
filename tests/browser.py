from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
 b=p.chromium.launch()
 c=b.new_context(locale='pl-PL',viewport={'width':1360,'height':820})
 a=c.new_page();a.set_default_timeout(2200);a.on('pageerror',lambda e: print('error',e))
 a.goto('http://127.0.0.1:8111')
 a.evaluate("""localStorage.links=JSON.stringify(['Siemens','GitHub','FANUC','Tia Portal','Dokumentacja S7','Stack Overflow'].map((description,i)=>({description,url:'https://example'+i+'.com'})))""")
 a.reload()
 def click(s): a.locator(s).first.click()
 def save():click('#buttons .primary')
 click('#add')
 a.locator('#fields input').first.fill('test.pl/?utm_source=abc')
 click('#fields .outline')
 a.locator('#fields input').nth(1).fill('Żółć')
 a.locator('#fields input').nth(2).fill('test, plc')
 save()
 assert a.locator('article').count()==7
 click('article .star');click('article .pin')
 a.locator('#query').fill('zolc');a.wait_for_timeout(220)
 assert a.locator('article').count()==1
 click('article .cardActions button:last-child');click('#fields .danger')
 click('#toast button');a.reload()
 assert a.locator('article').count()==7
 click('#settings')
 with a.expect_download() as info:click('#fields button:has-text("HTML")')
 path=info.value.path()
 assert len(a.evaluate('(s)=>bookmarks(s)',path.read_text())[0]['links'])==7
 click('#close')
 a.locator('#file').set_input_files({'name':'test.html','mimeType':'text/html','buffer':b'<DL><p><DT><H3>Test</H3><DL><p><DT><A HREF="https://foo.org">Foo</A></DL></DL>'})
 save()
 assert a.evaluate('data().folders')==['Test']
 assert a.locator('article').count()==8
 a.set_viewport_size({'width':375,'height':810})
 for v in ['list','compact','grid']:
  a.locator('#views button').nth(['grid','list','compact'].index(v)).click()
  assert a.evaluate('document.body.scrollWidth')==375
 click('#select');click('#bulk button');click('#bulk .danger')
 click('#menu');click('nav button:nth-child(6)')
 assert a.locator('article').count()==8
 click('#select');click('#bulk button');click('#bulk button:nth-of-type(2)')
 click('#menu');click('nav button:nth-child(2)')
 assert a.locator('article').count()==8
 a.set_viewport_size({'width':1360,'height':820})
 a.locator('#sort').select_option('manual')
 a.locator('article').nth(1).drag_to(a.locator('article').nth(2))
 assert a.locator('article strong').nth(1).inner_text()=='GitHub'
 click('#add');a.locator('#fields input').first.fill('draft.org')
 other=c.new_page();other.goto(a.url);other.locator('article .star').first.click();a.wait_for_timeout(200)
 assert a.locator('#fields input').first.input_value()=='draft.org'
 save();assert a.locator('article').count()==9
 c.route('https://draft.org/**',lambda route:route.fulfill(body='test'))
 with a.expect_popup() as popup: click('article a[href="https://draft.org/"]')
 popup.value.close()
 click('#lang');click('#theme')
 assert a.locator('html').get_attribute('lang')=='en'
 click('#settings')
 with a.expect_download() as info: click('#fields .primary')
 backup=info.value.path().read_bytes()
 assert len(json.loads(backup)['links'])==9
 click('#close')
 a.locator('#file').set_input_files({'name':'test.json','mimeType':'application/json','buffer':backup})
 a.locator('#fields select').select_option('replace')
 a.locator('#fields input').check()
 save()
 assert a.locator('article').count()==9
