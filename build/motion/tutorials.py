"""New edit of the older tutorials: animated opener, frame and closing around the original video.
Run after `film.py full o-...`, from this folder."""
import sys,json,subprocess,numpy as np
from audio import *
from PIL import Image,ImageDraw
M='../../media/video-'
MAP={'o-autopilot':('01-autopilot',0),'o-setup':('03-setup-guide',4),'o-payments':('05-payments',2),'o-anywhere':('07-phone-or-web',0),'o-sync':('08-sync',4),'o-everyone':('09-broadcast',2),'o-winback':('10-win-back',0),'o-longer':('11-extension',1),'o-promote':('12-affiliate',2),'o-links':('13-ad-space',4)}
im=Image.new('L',(2040,1148),0);ImageDraw.Draw(im).rounded_rectangle((0,0,2039,1147),104,fill=255);im.resize((1020,574)).save('out/mask.png')
S0=3.3
for n in sys.argv[1:]:
    src,sty=MAP[n];src=f'{M}{src}-landscape.mp4'
    vd=float(subprocess.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',src]))
    E=round((S0+vd+.15)*30)/30;seg=E-4;k=max(1,round(seg/8));f=seg/(8*k);T=E+3
    raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;a=np.frombuffer(raw,'<f4').astype(float)
    sfx=json.load(open(f'out/{n}.sfx.json'));N=int(T*SR);silent=np.sqrt((a**2).mean())<1e-3
    mus=music(sty,T)*.75;t=np.arange(N)/SR;mus=mus[:N]
    if not silent:mus*=np.interp(t,[0,S0-.2,S0+.5,E-.4,E+.1,T],[1,1,0,0,1,1])
    mus*=np.interp(t,[T-.9,T],[1,0])
    for e in sfx:
        x,g=FX[e['k']];add(mus,x,max(0,e['t'] if e['t']<11 else e['t']-12+E),g*e['v']*.8)
    if not silent:
        a=a*(.13/np.sqrt((a**2).mean()));r=int(.25*SR);a[:r]*=np.linspace(0,1,r);a[-r:]*=np.linspace(1,0,r);add(mus,a,S0,1)
    save(f'out/{n}.wav',np.tanh(mus*1.05))
    fc=(f"[0:v]split=3[a][b][c];[a]trim=0:4,setpts=PTS-STARTPTS[A];[b]trim=4:12,setpts=PTS-STARTPTS,loop=loop={k-1}:size=240:start=0,setpts=N/30/TB*{f},fps=30,trim=0:{seg},setpts=PTS-STARTPTS[B];[c]trim=12:15,setpts=PTS-STARTPTS[C];"
        f"[A][B][C]concat=n=3:v=1,fps=30[bg];[1:v]fps=30,scale=1020:574:flags=lanczos,setsar=1,format=yuv420p[v];[2:v]format=gray,loop=-1:size=1[m];[v][m]alphamerge,fade=t=in:st=0:d=0.25:alpha=1,fade=t=out:st={vd-.25}:d=0.25:alpha=1,setpts=PTS+{S0}/TB[ov];[bg][ov]overlay=30:553:eof_action=pass,format=yuv420p[o]")
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{n}.v.mp4','-i',src,'-loop','1','-framerate','30','-i','out/mask.png','-i',f'out/{n}.wav','-filter_complex',fc,'-map','[o]','-map','3:a','-t',f'{T:.3f}','-c:v','libx264','-preset','veryfast','-crf','19','-profile:v','high','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','44100','-c:a','aac','-b:a','128k','-movflags','+faststart',f'out/{n}.mp4'],check=True)
    print(n,round(T,1),flush=True)
