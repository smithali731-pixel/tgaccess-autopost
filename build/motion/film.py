"""Film the reels frame by frame.  python film.py sheet|full NAME...  (needs `npm install` in ../ and Playwright)"""
import sys,json,re,subprocess,time
from pathlib import Path
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parent;NM=R.parent/'node_modules';BRAND=Path('/home/claude/tgaccess/web/static/img/brand');S=R/'src'
def html(name):
    js=(S/'videos.js').read_text()+((S/'extra.js').read_text() if (S/'extra.js').exists() else '')
    lib=(S/'lib.js').read_text()
    names=sorted(set(re.findall(r"'([a-z]+(?:-[a-z0-9]+)*)'",js+lib)))
    ic={n:re.sub(r'<!--.*?-->','',(NM/f'lucide-static/icons/{n}.svg').read_text(),flags=re.S).strip() for n in names if (NM/f'lucide-static/icons/{n}.svg').exists()}
    fonts=''.join(f"@font-face{{font-family:Poppins;font-weight:{w};src:url(file://{NM}/@fontsource/poppins/files/poppins-latin-{w}-normal.woff2)}}" for w in(500,600,700,800,900))
    logo=(BRAND/'tgaccess-icon.svg').read_text().replace('width="512" height="512"','width="100%" height="100%"',1)
    return f"""<!doctype html><meta charset=utf-8><style>{fonts}{(S/'base.css').read_text()}</style><div id=root></div><canvas id=fx width=1080 height=1920></canvas>
<script src="file://{NM}/gsap/dist/gsap.min.js"></script><script>window.ICONS={json.dumps(ic)};window.LOGO={json.dumps(logo)};window.ERR=[];onerror=(m,s,l)=>ERR.push(m+' @'+l);</script>
<script>{lib}</script><script>{js}
DUR=window.DURS&&DURS['{name}']||14;document.fonts.ready.then(async()=>{{await Promise.all([500,600,700,800,900].map(w=>document.fonts.load(w+' 40px Poppins')));V['{name}']();seek(0);window.READY=1}})</script>"""
def openp(p,name):
    f=R/f'out/{name}.html';f.parent.mkdir(exist_ok=True);f.write_text(html(name))
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--force-color-profile=srgb']);pg=b.new_page(viewport={'width':1080,'height':1920});pg.goto(f'file://{f}')
    try:pg.wait_for_function('window.READY===1',timeout=15000)
    except Exception:raise SystemExit(f"{name}: {pg.evaluate('ERR')}")
    if pg.evaluate('ERR.length'):raise SystemExit(f"{name}: {pg.evaluate('ERR')}")
    return b,pg
def shot(pg,cdp,q):
    import base64;return base64.b64decode(cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':q,'optimizeForSpeed':True})['data'])
def main():
    mode,names=sys.argv[1],sys.argv[2:]
    with sync_playwright() as p:
        for n in names:
            b,pg=openp(p,n);cdp=pg.context.new_cdp_session(pg);t0=time.time()
            if mode=='sheet':
                d=R/f'out/s_{n}';d.mkdir(exist_ok=True);D=pg.evaluate('DUR');K=[.0,.7,1.6,2.6,3.6,4.6,5.6,6.6,7.6,8.6,9.7,12.5]
                for i,t in enumerate(K):
                    pg.evaluate('t=>seek(t)',t);(d/f'{i:02d}.jpg').write_bytes(shot(pg,cdp,80))
                subprocess.run(['ffmpeg','-v','error','-y','-i',str(d/'%02d.jpg'),'-vf','scale=330:-1,tile=12x1:padding=4',str(R/f'out/{n}.jpg')],check=True)
            else:
                sf=json.dumps(pg.evaluate('SFX'));(R/f'out/{n}.sfx.json').write_text(sf);D=pg.evaluate('DUR')
                ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','19','-profile:v','high','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','2',str(R/f'out/{n}.v.mp4')],stdin=subprocess.PIPE)
                for i in range(int(D*30)):
                    pg.evaluate('t=>seek(t)',i/30);ff.stdin.write(shot(pg,cdp,92))
                ff.stdin.close();assert ff.wait()==0
            print(n,round(time.time()-t0,1),'s',flush=True);b.close()
main()
