import numpy as np, scipy.signal as sig, scipy.io.wavfile as wav,subprocess
r=np.random.default_rng(411)
sr=32000
t=np.arange(24*sr)/sr
def band(a,b):
 y=sig.sosfilt(sig.butter(2,[a,b],fs=sr,btype='bandpass',output='sos'),r.normal(size=t.size))
 return y/y.std()
def swell():
 x=band(.12,.48)
 return .14+.86/(1+np.exp(-1.6*x))
for name in ['wind','leaves','shore','deep']:
 gust=swell()
 base=band(60,225)*(.53+.47*gust)
 waves=sum(np.exp(-((t-a)/np.where(t<a,.77,2.1))**2) for a in [1.8,7.3,14,18.9])
 def side():
  s=base*.7+band(80,350)*.26
  if name=='deep':return base+.33*band(120,460)*swell()
  s+=band(210,850)*(.2+.42*gust)
  if name=='shore':s+=waves*(band(140,920)*.95+band(670,5600)*(.36+.5*swell()))
  else:s+=band(800,4400)*swell()*gust*(.74 if name=='leaves' else .17)
  return s
 y=np.stack([side(),side()],axis=1)
 y[:sr]=y[:sr]*t[:sr,None]+y[-sr:]*(1-t[:sr,None])
 y=y[:-sr]
 wav.write('/tmp/amb.wav',sr,(y/y.std()*1180).astype('int16'))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/amb.wav','-c:a','aac','-b:a','112k','ambience/'+name+'.m4a'],check=True)
