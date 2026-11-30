import mimetypes, pathlib, json
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path("/home/claude/absolute/frontend/dist-static"); OUT="/home/claude/motion/seq2/"
def serve(route):
    path=route.request.url.split("demo.test/",1)[1].split("?")[0].split("#")[0] or "index.html"
    f=ROOT/path
    route.fulfill(status=200 if f.is_file() else 404, body=f.read_bytes() if f.is_file() else b"", content_type=mimetypes.guess_type(str(f))[0] or "application/octet-stream")
K=1
rects=json.load(open(OUT+"rects.json"))
with sync_playwright() as p:
    br=p.chromium.launch(); ctx=br.new_context(viewport={"width":1920,"height":1080}, device_scale_factor=1); ctx.route("http://demo.test/**", serve)
    pg=ctx.new_page()
    pg.goto("http://demo.test/#/vhod"); pg.wait_for_timeout(800)
    pg.fill("input[autocomplete=family-name]","Нурланова"); pg.get_by_role("radio", name="Ветврач").first.click(); pg.fill("input[type=password]","bovi2026")
    pg.get_by_role("button", name="Войти", exact=True).click(); pg.wait_for_timeout(1200)
    pg.goto("http://demo.test/#/scan"); pg.wait_for_timeout(1200)
    pg.locator(".scan-examples button, button:has(img)").first.click(); pg.wait_for_timeout(14000)
    pg.evaluate("window.scrollTo(0,0)"); pg.wait_for_timeout(300)
    pg.screenshot(path=OUT+"scan.jpg", type="jpeg", quality=92)
    def r(js):
        b=pg.evaluate(f"(() => {{ const e={js}; if(!e) return null; const b=e.getBoundingClientRect(); return [b.x,b.y,b.width,b.height]; }})()")
        return [round(v*K,1) for v in b] if b else None
    rects["scanfound"]=r("document.querySelector('.scan-found')")
    rects["scanphoto"]=r("document.querySelector('.scan-photo img') || document.querySelector('.scan-photo')")
    br.close()
json.dump(rects, open(OUT+"rects.json","w"), indent=1)
open(OUT+"rects.js","w").write("window.RECTS="+json.dumps(rects)+";")
print(rects)
