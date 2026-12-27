"""From dist run python ../render/mix.py /path/to/mixkit
Inputs are separate Mixkit Sound Effects (https://mixkit.co/license/#sfxFree)
named by item ID, e.g. 1630.mp3. Every recording is used only once."""
from pathlib import Path
import subprocess as sp,numpy as np,sys,json,hashlib,concurrent.futures
rows=[line.split(' ',2) for line in Path('../render/score.txt').read_text().splitlines()]
assert len(rows)==len(set(i for i,k,t in rows))==len(set(k for i,k,t in rows))==106
def track(row):
 i,k,label=row
 i=int(i)
 start={15:1.75,35:5,68:40,29:17,14:24,5:4,67:3}.get(i,0)
 fx='highpass=f=45'
 if i in (18,19,20,21,28,42,54,55,56,57,58,63,83,84,86,87,92,104):
  fx+=f',lowpass=f={260+31*(i%13)},lowpass=f=850'
 if i in (9,46,48,51,6,71,72,73):fx+=',lowpass=f=3400'
 x=sp.check_output(['ffmpeg','-v','error','-threads','1','-ss',str(start),'-i',f'{sys.argv[1]}/{k}.mp3','-t','11','-filter_threads','1','-af',fx,'-ac','2','-ar','32000','-f','f32le','-'])
 a=np.frombuffer(x,np.float32).reshape(-1,2).copy()
 assert a.std()>1e-6,(i,k)
 if len(a)<9*32000:
  from scipy.signal import resample
  a=resample(a,9*32000,axis=0).astype('f')
 f=np.linspace(0,np.pi/2,11520)[:,None]
 a[:len(f)]=a[:len(f)]*np.sin(f)+a[-len(f):]*np.cos(f)
 a=a[:-len(f)]
 a=.72*np.tanh(a*.083/a.std())
 sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar','32000','-i','-','-threads','1','-c:a','aac','-b:a','112k',f'ambience/{i}.m4a'],input=a.astype('f').tobytes(),check=True)
 return hashlib.sha256(x).hexdigest()
with concurrent.futures.ThreadPoolExecutor(5) as pool:
 assert len(set(pool.map(track,rows)))==len(rows)
Path('sound.js').write_text('const sceneSound=new Map([\n'+',\n'.join(' ['+i+',{url:"ambience/'+i+'.m4a",label:'+json.dumps(label)+'}]' for i,k,label in rows)+'\n])\n')
