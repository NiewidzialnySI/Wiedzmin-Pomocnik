import numpy as np, subprocess
SR=44100
def load(p,ch=2):
    r=subprocess.run(["ffmpeg","-v","error","-i",p,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True,check=True).stdout
    return np.frombuffer(r,dtype=np.float32).reshape(-1,2).astype(np.float64)
def scale(x,db):
    rms=np.sqrt(np.mean(x**2)); return x*(10**(db/20)/rms)
def xfade(a,b,n):
    t=np.linspace(0,np.pi/2,n)[:,None]
    return np.concatenate([a[:-n], a[-n:]*np.cos(t)+b[:n]*np.sin(t), b[n:]])
def periodic(x,T,X):
    x=x[:T+X]; o=x[:T].copy(); t=np.linspace(0,np.pi/2,X)[:,None]
    o[:X]=o[:X]*np.sin(t)+x[T:T+X]*np.cos(t); return o
def bp(x,lo,hi):
    X=np.fft.rfft(x,axis=0); f=np.fft.rfftfreq(len(x),1/SR)[:,None]
    g=np.ones_like(f)
    if lo: g*=1/(1+(lo/np.maximum(f,1e-9))**4)
    if hi: g*=1/(1+(f/hi)**4)
    return np.fft.irfft(X*g,len(x),axis=0)
def declatter(x, thr=2.5, k=100):
    """Zmniejsza ostre, krótkie impulsy (talerze, stuki): obwiednia 5 ms pasma >2,5 kHz vs mediana otoczenia."""
    m=x.mean(1); h=m-bp(m[:,None],0,2500)[:,0]
    w=int(SR*0.005); n=len(h)//w
    e=np.sqrt((h[:n*w].reshape(n,w)**2).mean(1))+1e-9
    loc=np.array([np.median(e[max(0,i-k):i+k]) for i in range(n)])
    g=np.minimum(1,thr*loc/e)
    g=np.convolve(np.pad(g,2,mode='edge'),np.ones(5)/5,'valid')
    gs=np.repeat(g,w); gs=np.concatenate([gs,np.ones(len(x)-len(gs))])
    # delikatniejsze przejścia
    gs=np.convolve(np.pad(gs,110,mode='edge'),np.ones(221)/221,'valid')
    return x*gs[:,None]
def clean_segment(x,L):
    """Wybierz okno długości L o najmniejszej liczbie impulsów."""
    m=x.mean(1); h=m-bp(m[:,None],0,2500)[:,0]; w=int(SR*0.005); n=len(h)//w
    e=np.sqrt((h[:n*w].reshape(n,w)**2).mean(1))+1e-9
    loc=np.array([np.median(e[max(0,i-100):i+100]) for i in range(n)]); bad=(e/loc>3.5).astype(float)
    cs=np.concatenate([[0],np.cumsum(bad)]); Lw=L//w; best=min(range(0,n-Lw,int(SR/w)),key=lambda i:cs[i+Lw]-cs[i])
    return x[best*w:best*w+L]
music=load("/tmp/cand/Loop_The_Old_Tower_Inn.wav"); music=periodic(music,len(music)-441,441); T=len(music); X=SR*2
tdc=load("/tmp/amb/tdc_bar.mp3"); seg=clean_segment(tdc,T+X)
murmur=periodic(declatter(bp(seg,120,4800)),T,X)
saloon=declatter(bp(load("/tmp/amb/AMBRest_Saloon__barroom__or_indoor_party_walla__men_CS_USC.mp3"),120,4800))
laugh=declatter(bp(load("/tmp/amb/AMBRest_Active_bar_walla__crazy_drunken_laughter_CS_USC.mp3"),120,4800),thr=2.0)
crowd=declatter(bp(load("/tmp/amb2/AMBRest_Crowd_in_barroom_CS_USC.mp3"),120,4800),thr=2.0)
voices=xfade(xfade(laugh,crowd,X),saloon,X); voices=periodic(np.concatenate([voices]*3),T,X)
fire=load("/tmp/amb2/fire_loop.wav"); fire=bp(fire,60,6000)
fire=periodic(np.concatenate([fire]*(T//len(fire)+2)),T,X)
def build(name,mdb,murdb,voidb,firedb):
    mix=scale(music,mdb)+scale(murmur,murdb)+scale(voices,voidb)+scale(fire,firedb)
    pk=np.abs(mix).max(); mix*=min(1,0.89/pk)
    m=mix.mean(1); h=m-bp(m[:,None],0,2500)[:,0]
    print(name,"peak %.2f seam %.4f step %.4f"%(np.abs(mix).max(),np.abs(mix[0]-mix[-1]).max(),np.abs(np.diff(mix,axis=0)).mean()))
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-c:a","libvorbis","-q:a","3",name+".ogg"],input=mix.astype(np.float32).tobytes(),check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",name+".ogg","-c:a","libmp3lame","-b:a","96k",name+".mp3"],check=True)
# poziomy w dB RMS (względnie): muzyka, gwar tła, głosy/śmiech, ogień
build("V3_karczma",-24,-31,-38,-34)
build("V4_ogien_i_lutnia",-22,-45,-60,-28)
build("V5_gwar_i_smiech",-32,-27,-31,-38)
