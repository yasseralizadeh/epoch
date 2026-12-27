"""Build scene-specific ambience from Mixkit sound effects.
Usage: python3 render/modern_audio.py /path/to/mixkit-mp3-directory
Source URLs use https://assets.mixkit.co/active_storage/sfx/{id}/{id}-preview.mp3
"""
import sys, subprocess as sp
from pathlib import Path
import numpy as np

# Scene, label, and source ID / offset / relative gain.
scenes = {
 15: ("Steam locomotive passing", [(1630,0,1)]),
 16: ("Cars passing on a city street", [(1554,0,1)]),
 17: ("Downtown pedestrian crowd", [(361,45,1)]),
 69: ("London street and passing bus", [(2706,0,1)]),
 70: ("Avenue traffic", [(2931,12,1)]),
 71: ("City traffic below the skyline", [(2930,25,1)]),
 72: ("Urban traffic along the waterfront", [(2929,18,1)]),
 73: ("Metropolitan street ambience", [(2465,30,1)]),
 220: ("Streetcar passing and passengers", [(3019,0,1),(375,12,.22)]),
 221: ("Manhattan construction machinery", [(819,20,1),(798,0,.12)]),
 222: ("Aircraft factory machinery", [(3178,0,1),(2980,0,.10)]),
 223: ("Electronics workbench clicks", [(2139,0,.32),(1376,0,1),(1397,0,.65)]),
 224: ("Visitors and footsteps in Berlin", [(375,25,.65),(361,80,.65)]),
 225: ("Sydney ferry engine and passengers", [(3077,0,1),(358,0,.38)]),
}
sr=32000
length=12*sr
root=Path(sys.argv[1])
out=Path("dist/modern-audio")
out.mkdir(exist_ok=True)
def read(id, offset):
    raw=sp.check_output(["ffmpeg","-v","error","-ss",str(offset),"-i",str(root/f"{id}.mp3"),"-t","12","-ac","1","-ar",str(sr),"-f","f32le","-"])
    return np.frombuffer(raw,dtype="<f4").copy()
def loop(x):
    if not len(x): raise ValueError("Empty source")
    overlap=min(sr//3,len(x)//4)
    while len(x)<length+overlap:
        f=np.linspace(0,1,overlap)
        x=np.concatenate([x[:-overlap],x[-overlap:]*(1-f)+x[:overlap]*f,x[overlap:]])
    x=x[:length].copy()
    # Blend the ending into the start for a smooth browser loop.
    f=np.linspace(0,1,overlap)
    x[:overlap]=x[:overlap]*f+x[-overlap:]*(1-f)
    return x
for scene,(label,layers) in scenes.items():
    mix=np.zeros(length,dtype=float)
    for k,(id,offset,gain) in enumerate(layers):
        x=read(id,offset)
        if scene==223 and id in (1376,1397):
            # Place brief bench sounds at different times over room tone.
            y=np.zeros(length); start=(2 if id==1376 else 8)*sr
            n=min(len(x),length-start); y[start:start+n]=x[:n]; x=y
        else: x=loop(x)
        rms=np.sqrt(np.mean(x*x))
        if rms: mix+=x*(gain/rms)
    mix*=min(.15/(np.sqrt(np.mean(mix**2))+1e-9),.90/(np.max(np.abs(mix))+1e-9))
    sp.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(sr),"-ac","1","-i","-","-c:a","aac","-b:a","96k",str(out/f"{scene}.m4a")],input=mix.astype("<f4").tobytes(),check=True)
