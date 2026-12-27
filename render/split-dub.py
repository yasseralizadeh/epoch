"""Export an approved timed studio take. Refuse a cut without clear silence."""
from pathlib import Path
from sys import argv
import json,subprocess,wave,numpy as np
with wave.open(argv[1]) as w:
 rate=w.getframerate()
 assert w.getsampwidth()==2
 arr=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').reshape(-1,w.getnchannels()).mean(axis=1).astype(float)
dest=Path('dist/fa')
dest.mkdir(exist_ok=True)
# Align adjoining takes to the nearest quiet gap, accounting for slow final syllables.
from scipy.ndimage import maximum_filter1d
envelope=maximum_filter1d(np.max(abs(arr[:len(arr)//480*480].reshape(-1,480)),axis=1),9)
quiet=np.where(envelope<290)[0]
def edge(sec):
 if sec<.14:return 0
 if sec>len(arr)/rate-.14:return len(arr)
 candidates=quiet[np.abs(quiet-sec*100)<75]
 if not candidates.size: raise ValueError(('No quiet boundary',sec))
 return int(candidates[np.argmin(abs(candidates-sec*100))]*480)
rows=json.load(open(argv[2]))
for pos,(key,start,end) in enumerate(rows):
 if not key: continue
 a=edge((rows[pos-1][2]+start)/2) if pos else 0
 b=edge((rows[pos+1][1]+end)/2) if pos<len(rows)-1 else len(arr)
 raw=arr[a:b]
 if len(raw)<.5*rate or np.max(np.abs(raw))<450:raise ValueError(('empty',key))
 for chunk in [raw[:int(.03*rate)],raw[-int(.035*rate):]]:
  if np.abs(chunk).max()>750:raise ValueError(('unsafe cut',key,start,end))
 # Mono speech with a little breathing room and click-free edges.
 ix=np.where(abs(raw)>max(130,np.abs(raw).max()*.016))[0]
 raw=raw[max(0,ix[0]-int(.075*rate)):ix[-1]+int(.16*rate)]
 n=int(.012*rate)
 raw=raw.copy()
 raw[:n]*=np.linspace(0,1,n);raw[-n:]*=np.linspace(1,0,n)
 gain=min(27852/np.max(abs(raw)),3410/(np.mean(raw**2)**.5))
 path=dest/(key+'.mp3')
 subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-f','s16le','-ar',str(rate),'-ac','1','-i','pipe:0','-ar','22050','-codec:a','libmp3lame','-b:a','48k',str(path)],input=(raw*gain).astype('<i2').tobytes(),check=True)
