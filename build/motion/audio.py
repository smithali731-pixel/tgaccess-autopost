"""Original music and effects, synthesised here: no samples, no third-party rights."""
import numpy as np,json,sys,subprocess,wave,zlib
SR=44100;rng=np.random.default_rng(7)
def env(n,a,d):t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/d)
def tone(f,d,dec,kind='sin',a=.004):
    n=int(d*SR);t=np.arange(n)/SR;p=2*np.pi*f*t
    w={'sin':np.sin(p),'tri':np.sin(p)-np.sin(3*p)/9+np.sin(5*p)/25,'bell':np.sin(p+1.6*np.exp(-t*9)*np.sin(3.01*p)),'saw':sum(np.sin(k*p)/k for k in range(1,7))*.6}[kind];return w*env(n,a,dec)
def sweep(f0,f1,d,dec,curve=1):
    n=int(d*SR);x=np.linspace(0,1,n)**curve;return np.sin(2*np.pi*np.cumsum(f0*(f1/f0)**x)/SR)*env(n,.003,dec)
def lp(x,k):return np.convolve(x,np.hanning(k)/np.hanning(k).sum(),'same')
def noise(d,dec,a=.002,k=0,hp=0):
    x=rng.normal(size=int(d*SR));x=lp(x,k) if k else x;x=x-lp(x,hp) if hp else x;x/=abs(x).max();return x*env(len(x),a,dec)
def wh():
    n=int(.45*SR);x=rng.normal(size=n);y=lp(x,60);y/=abs(y).max();return y*np.sin(np.linspace(0,np.pi,n))**2
def seq(l,g):
    out=np.zeros(int(SR*(len(l)*g+1.2)))
    for i,x in enumerate(l):o=int(i*g*SR);out[o:o+len(x)]+=x
    return out
FX={'whoosh':(wh(),.5),'swish':(wh()[::2],.35),'pop':(sweep(320,900,.12,.05),.4),'tick':(tone(1500,.05,.012),.22),'boing':(sweep(180,520,.32,.13,.5)+.3*sweep(360,1040,.32,.1,.5),.35),
'sparkle':(seq([tone(f,.5,.12,'bell') for f in(1568,2093,2637,3136)],.045),.17),'chime':(seq([tone(f,1.1,.4,'bell') for f in(784,988,1175,1568)],.07),.2),'coin':(seq([tone(1319,.12,.05,'tri'),tone(1760,.5,.16,'tri')],.06),.24),
'tap':(noise(.05,.012,hp=30)+.8*sweep(900,300,int(.05*SR)/SR,.02),.35),'msg':(seq([tone(880,.1,.04),tone(1175,.2,.07)],.06),.3),'send':(sweep(500,1200,.16,.08),.3),'key':(noise(.03,.008,hp=20),.2),'thud':(sweep(160,48,.3,.09),.8),
'horn':(tone(392,.4,.16,'saw')+tone(494,.4,.16,'saw'),.16),'bell':(seq([tone(1319,.5,.2,'bell')]*3,.16),.22)}
m=lambda n:440*2**((n-69)/12)
STY=[dict(b=118,ch=[(57,60,64),(53,57,60),(60,64,67),(55,59,62)],arp=[0,2,1,2,0,2,1,2],k='tri'),   # bright pop
 dict(b=104,ch=[(62,65,69),(58,62,65),(65,69,72),(60,64,67)],arp=[0,1,2,1],k='bell'),               # warm bounce
 dict(b=124,ch=[(52,55,59),(60,64,67),(55,59,62),(62,66,69)],arp=[0,0,2,1,0,2,1,2],k='saw'),       # driving
 dict(b=92,ch=[(59,62,66),(55,59,62),(62,66,69),(57,61,64)],arp=[0,2,1],k='bell'),                  # night, slow
 dict(b=112,ch=[(60,64,67),(57,60,64),(65,69,72),(55,59,62)],arp=[2,1,0,1,2,0],k='tri')]           # playful
def add(o,x,t,g):
    i=int(t*SR)
    if i<len(o):x=x[:len(o)-i];o[i:i+len(x)]+=x*g
def music(sty,D,shift=0):
    s=STY[sty%5];b=60/s['b'];n=int(D*SR);mel=np.zeros(n);dr=np.zeros(n);bars=int(D/(4*b))+1;kick=sweep(150,46,.28,.1);hat=noise(.06,.018,hp=14);clap=noise(.18,.05,hp=60);duck=np.ones(n)
    for B in range(bars):
        c=[x+shift for x in s['ch'][B%4]];T=B*4*b
        for x in c:add(mel,tone(m(x),4*b,2.2*b,'sin',.08),T,.055)
        for i in range(16):
            t=T+i*b/4
            if i%2==0 or sty%5==2:add(mel,tone(m(c[s['arp'][(i//(1 if sty%5==2 else 2))%len(s['arp'])]]+12*(1+(i%8==6))),.4,.13,s['k']),t,.075)
            if B>0 or i>=8:add(dr,hat,t,.05 if i%4!=2 else .11)
        for i in(0,1.5,2.5,3):add(mel,tone(m(c[0]-24+(12 if i==2.5 else 0)),b*.8,.2,'tri'),T+i*b,.22)
        for i in range(4):
            t=T+i*b;slow=sty%5==3
            if not slow or i%2==0:
                add(dr,kick,t,.42);j=int(t*SR);l=int(.2*SR)
                if j<n:duck[j:j+l]=np.minimum(duck[j:j+l],np.linspace(.45,1,l)[:max(0,n-j)])
            if i%2==1:add(dr,clap,t,.13)
    return mel*duck+dr
def build(sfx,D,sty,shift,gain=.75):
    o=music(sty,D,shift)*gain
    for e in sfx:
        x,g=FX[e['k']];add(o,x,max(0,e['t']),g*e['v']*.8)
    f=int(.9*SR);o[-f:]*=np.linspace(1,0,f)**1.5;return np.tanh(o*1.1)
def save(p,o):
    d=int(.011*SR);r=o+.0;l=o;w=np.stack([l,.88*r+.12*np.concatenate([np.zeros(d),r[:-d]])],1);w=(w/abs(w).max()*.89*32767).astype('<i2')
    with wave.open(p,'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(w.tobytes())
if __name__=='__main__':
    for n,sty,sh in [a.split(':') for a in sys.argv[1:]]:
        save(f'out/{n}.wav',build(json.load(open(f'out/{n}.sfx.json')),14,int(sty),int(sh)))
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'out/{n}.v.mp4','-i',f'out/{n}.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=9','-ar','44100','-c:a','aac','-b:a','128k','-t','14','-movflags','+faststart',f'out/{n}.mp4'],check=True)
