from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
root=Path(__file__).parent
html=(root/'index.html').read_text()
for js in ('app.js','sesh.js'):
 html=html.replace(f'<script src="{js}"></script>',f'<script>{(root/js).read_text()}</script>')
html=html.replace('<script>', '<script>window.__testStore=__FIXTURE__;Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:k=>window.__testStore[k]??null,setItem:(k,v)=>window.__testStore[k]=v}});</script><script>',1)

server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  for w,h in [(1280,900),(390,844)]:
   page=browser.new_page(viewport={'width':w,'height':h}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   page.set_content(html.replace('__FIXTURE__','{}'));  assert page.locator('#sesh-question').inner_text(); assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
   page.locator('#sesh-options button').nth(1).click(); assert 'Revisemos' in page.locator('#sesh-feedback').inner_text(); assert page.locator('#sesh-feedback a').count()==1
   page.locator('#sesh-review').click(); assert page.locator('#sesh-step').inner_text()=='1 de 1'
   page.locator('#sesh-options button').nth(0).click();page.locator('#sesh-next').click();assert '1/1' in page.locator('#sesh-question').inner_text()
   snapshot=page.evaluate('JSON.stringify(window.__testStore)');page.close();page=browser.new_page(viewport={'width':w,'height':h});page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html.replace('__FIXTURE__',snapshot));assert '1 de 12' in page.locator('#sesh-progress').inner_text();page.locator('#sesh-review').click();assert 'No hay repasos' in page.locator('#sesh-question').inner_text()
   for lvl,correct in [(0,[0,1,2,0]),(1,[1,2,0,1]),(2,[0,2,1,1])]:
    page.locator(f'[data-level="{lvl}"]').click()
    for index in correct:
     page.locator('#sesh-options button').nth(index).click();assert 'Correcto' in page.locator('#sesh-feedback').inner_text();page.locator('#sesh-next').click()
    assert '4/4' in page.locator('#sesh-question').inner_text()
   assert page.locator('#sesh-meter').get_attribute('max')=='12';assert page.locator('#sesh-meter').evaluate('(e)=>e.value')==12
   angle=page.locator('#angle').input_value();page.locator('#right').click();assert page.locator('#angle').input_value()!=angle;page.locator('#reset').click();assert page.locator('#angle').input_value()=='35';assert page.locator('#tiles article').count()==9
   assert not errors,errors
   page.close();print(f'PASS {w}x{h}: 12 exercises, review, simulated storage persistence, sources, baseline rotation, no horizontal overflow or JS errors')
  browser.close()
finally:server.shutdown()
