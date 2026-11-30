import mimetypes, pathlib, json, os, time
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path("/home/claude/absolute/frontend/dist-static"); OUT="/home/claude/motion/seq2/"
def serve(route):
    path=route.request.url.split("demo.test/",1)[1].split("?")[0].split("#")[0] or "index.html"
    f=ROOT/path
    route.fulfill(status=200 if f.is_file() else 404, body=f.read_bytes() if f.is_file() else b"", content_type=mimetypes.guess_type(str(f))[0] or "application/octet-stream")
K=1; rects={}
def rect(pg, js, name):
    r=pg.evaluate(f"(() => {{ const e = {js}; if (!e) return null; const b = e.getBoundingClientRect(); return [b.x,b.y,b.width,b.height]; }})()")
    rects[name]=[round(v*K,1) for v in r] if r else None
def shot(pg, name): pg.screenshot(path=OUT+name+".jpg", type="jpeg", quality=92)
def adv(pg, ms):
    pg.evaluate(f"window.__vt += {ms}")
    pg.evaluate("new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
def seq(pg, name, n, step=1000/15, each=None):
    os.makedirs(OUT+name, exist_ok=True)
    for i in range(n):
        if each: each(i)
        adv(pg, step)
        pg.screenshot(path=f"{OUT}{name}/{i:04d}.jpg", type="jpeg", quality=90)
    print(name, n, flush=True)
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    ctx=br.new_context(viewport={"width":1920,"height":1080}, device_scale_factor=1); ctx.route("http://demo.test/**", serve)
    # virtual time: the app's clock moves only when we say, frames still render normally
    ctx.add_init_script("""(() => { const real = performance.now.bind(performance); let off = null; window.__vt = null;
      performance.now = () => window.__vt === null ? real() : window.__vt;
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (cb) => raf((ts) => cb(window.__vt === null ? ts : window.__vt));
      const RD = Date; Date.now = () => window.__vt === null ? RD.prototype.getTime.call(new RD()) : 1790000000000 + window.__vt; })();""")
    pg=ctx.new_page()
    pg.goto("http://demo.test/#/"); pg.wait_for_timeout(300)
    pg.evaluate("sessionStorage.setItem('boviid.user', JSON.stringify({key:'vet',name:'Нурланова Д.',role:'vet',role_label:'Ветврач',duties:'',can:['treatment','vet_action','issue'],surname:'Нурланова'}))")
    pg.goto("http://demo.test/#/animals/37"); pg.reload()
    ok=False
    for attempt in range(3):
        for _ in range(60):
            pg.wait_for_timeout(3000)
            if "ready" in pg.evaluate("document.querySelector('.stage')?.className || ''"): ok=True; break
        if ok: break
        print("reload", flush=True); pg.reload()
    print("ready", ok, flush=True)
    pg.wait_for_timeout(2500)
    pg.evaluate('window.__vt = performance.now()')
    cb=pg.locator(".stage").first.bounding_box(); cx,cy=cb["x"]+cb["width"]*0.5, cb["y"]+cb["height"]*0.55
    pg.mouse.move(cx,cy); pg.mouse.down()
    seq(pg,"cow",100,each=lambda i: pg.mouse.move(cx - i*4.4, cy, steps=1))
    pg.mouse.up()
    for _ in range(20): adv(pg,33)
    pg.get_by_role("button", name="Медкарта").first.click()
    seq(pg,"med",50)
    rect(pg,"[...document.querySelectorAll('.mark.warn')][0]","mark_warn")
    pg.locator(".mark.warn").first.dispatch_event("click")
    for _ in range(10): adv(pg,33)
    shot(pg,"medsite"); rect(pg,"document.querySelector('.medcard .warnbox')","warnbox"); rect(pg,"document.querySelector('.medcard')","medcard")
    rects["marks"]=[[round(v*K,1) for v in m] for m in pg.evaluate("[...document.querySelectorAll('.mark')].map(e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height]})")]
    pg.get_by_role("button", name="Внести лечение сюда").click(); adv(pg,400)
    shot(pg,"treatform"); rect(pg,"document.querySelector('[role=dialog] .sitepick, [role=dialog] form, [role=dialog]')","treatdialog")
    pg.get_by_role("button", name="Внести лечение", exact=True).click(); adv(pg,600)
    shot(pg,"toast")
    rect(pg,"[...document.querySelectorAll('.pp-section > *')].find(e=>e.textContent.includes('Молоко НЕ'))","stopbanner")
    rect(pg,"[...document.querySelectorAll('[role=status], .toast')].find(e=>e.textContent.includes('Молоко'))","toastbox")
    pg.locator(".medcard .linkbtn").first.click() if pg.locator(".medcard .linkbtn").count() else None
    pg.get_by_role("button", name="Бирка").first.click()
    seq(pg,"tag",40)
    shot(pg,"tagcard"); rect(pg,"document.querySelector('.tagcard')","tagcard")
    json.dump(rects, open(OUT+"rects.json","w"), indent=1)
    br.close()
print("done")
