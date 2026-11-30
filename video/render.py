import subprocess, os, json
from playwright.sync_api import sync_playwright
FPS=30
SC=[("s1", 0, 5.93), ("s2", 5.93, 11.5), ("s3", 11.5, 18.93), ("s4", 18.93, 28.21), ("s5", 28.21, 35.64), ("s6", 35.64, 43.07), ("s7", 43.07, 54.21), ("s8", 54.21, 60)]
os.makedirs("out", exist_ok=True)
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={"width":1920,"height":1080})
    pg.goto("file:///home/claude/motion/index.html"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(800)
    for name,a,b in SC:
        n=round((b-a)*FPS); tmp=f"out/{name}.part.mp4"
        ff=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-preset","veryfast","-crf","18","-pix_fmt","yuv420p","-r",str(FPS),"-f","mp4",tmp],stdin=subprocess.PIPE)
        for i in range(n):
            pg.evaluate(f"seek({a + i/FPS})")
            ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close()
        if ff.wait()==0: os.replace(tmp, f"out/{name}.mp4"); print(name, n, flush=True)
    br.close()
open("out/list.txt","w").write("".join(f"file '{n}.mp4'\n" for n,_,_ in SC))
