import onnxruntime as ort
from piper_tts import PiperVoice,SynthesisConfig
import numpy as np,subprocess as sp,json,pathlib
v=PiperVoice.load('/tmp/ryan.onnx')
opts=ort.SessionOptions();opts.intra_op_num_threads=3
v.session=ort.InferenceSession('/tmp/ryan.onnx',sess_options=opts)
book=[[],[],[]];i=0
pathlib.Path('voice').mkdir(exist_ok=True)
for l in open('../render/stories.txt'):
 if l.startswith('#'):
  m,title=l.strip()[1:].split('|'); beats=[];book[int(m)].append([title,beats]);continue
 beat=[];beats.append(beat)
 for s in l.strip().split('|'):
  key,line=s.strip().split(' ',1)
  a=np.concatenate([c.audio_float_array for c in v.synthesize(line,SynthesisConfig(length_scale=1.02,noise_scale=.42,noise_w_scale=.45))])
  rate=v.config.sample_rate
  end=np.where(abs(a)>.006)[0][-1];a=a[:end+int(.12*rate)]
  speed=max(1,len(a)/rate/4.42)
  sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(rate),'-ac','1','-i','-','-af',f'atempo={speed},loudnorm=I=-17:TP=-2:LRA=7','-ar','24000','-b:a','72k',f'voice/{i}.mp3'],input=a.astype('f').tobytes(),check=True)
  beat.append([float(key),line,i]);i+=1
open('stories.js','w').write('const stories='+json.dumps(book)+';')
