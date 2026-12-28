import numpy as np, subprocess, sys
SR=44100
def load(p):
    r=subprocess.run(["ffmpeg","-v","error","-i",p,"-f","f32le","-ac","2","-ar",str(SR),"-"],capture_output=True,check=True).stdout
    return np.frombuffer(r,dtype=np.float32).reshape(-1,2).astype(np.float64)
def lufs_scale(x,target):
    # grube normalizacja RMS -> przybliżone LUFS (offset stały)
    rms=np.sqrt(np.mean(x**2)); return x*(10**((target+0.7)/20)/rms)
def xfade(a,b,n):
    t=np.linspace(0,np.pi/2,n)[:,None]
    return np.concatenate([a[:-n], a[-n:]*np.cos(t)+b[:n]*np.sin(t), b[n:]])
def periodic(x,T,X):
    x=x[:T+X]; o=x[:T].copy(); t=np.linspace(0,np.pi/2,X)[:,None]
    o[:X]=o[:X]*np.sin(t)+x[T:T+X]*np.cos(t); return o
music=load("/tmp/cand/Loop_The_Old_Tower_Inn.wav")
music=periodic(music,len(music)-441,441)
T=len(music)
walla=load("/tmp/amb/AMBRest_Restaurant_background_walla_and_dishes_CS_USC.mp3")
laugh=load("/tmp/amb/AMBRest_Active_bar_walla__crazy_drunken_laughter_CS_USC.mp3")
tdc=load("/tmp/amb/tdc_bar.mp3")[SR*20:SR*60]
X=SR*2
bed=xfade(xfade(walla,tdc,X),laugh,X)
bed=periodic(bed,T,X)
bed=bed-bed.mean(0)
def build(m_lufs,a_lufs,out):
    mix=lufs_scale(music,m_lufs)+lufs_scale(bed,a_lufs)
    pk=np.abs(mix).max(); 
    if pk>0.89: mix*=0.89/pk
    seam=np.abs(mix[0]-mix[-1]).max(); step=np.abs(np.diff(mix,axis=0)).mean()
    print(out,"peak %.2f seam %.4f step %.4f"%(np.abs(mix).max(),seam,step))
    subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","2","-i","-","-c:a","libvorbis","-q:a","3",out+".ogg"],input=mix.astype(np.float32).tobytes(),check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-i",out+".ogg","-c:a","libmp3lame","-b:a","96k",out+".mp3"],check=True)
build(-27,-23,"V1_gwar_i_lutnia")      # więcej gwaru, lutnia cicho w tle
build(-23,-29,"V2_lutnia_i_cichy_gwar") # lutnia na pierwszym planie, gwar delikatny
