# Mixkit excerpts from distinct portions after the existing score. New per-scene Foley.
import numpy as np,subprocess as sp,sys,json,concurrent.futures as cf
from pathlib import Path
codes='field stone river herd stone river river wind grain coast clay lake wood flute grain river reed frost clay green sea grain wind wood clay herd stone herd wood wood metal stone river grove field clay wood clay clay coast crowd frost stone crowd fire herd herd stone herd clay stone stone stone river clay metal march sea fire brick grain herd herd clay loom clay fire march metal horse sea fire paint march fire sea stone grain horse harbor field horse metal wind clay stone brick stone stone stone march elephant harbor field sea herd metal oven stone wind horse harbor stone paint stone herd paper harbor paper grove field stone crowd paint tram steel mill lab stone ferry'.split()
groups=[
 ('field grain flute reed', [2472,2467,2473,1221,1210,1234], 'Birds in open country'),
 ('stone wood brick metal paint clay loom paper',[1220,1213,1235,2472,1221,1238,2450,1216,1234,1210,2467,2459,1227,1239,2456],'Workshop sounds'),
 ('river lake elephant green grove',[2454,2455,2452,2458,2453,61,1241,2451],'Water and wildlife'),
 ('coast sea harbor ferry',[1189,1190,1206,1208,1194,1187,1196],'Waterfront'),
 ('herd horse march crowd',[7,1755,364,444,453,434,2459,2495,2658,1221],'Outdoor activity'),
 ('frost wind fire oven',[2658,1267,2495,1276,1330,1329,2459],'Wind and shelter'),
 ('tram steel mill lab',[2931,2929,2678],'Urban activity')]
cursors={};jobs=[]
length=json.loads('{"2455":351,"2429":2,"1194":135,"1331":16,"1329":33,"358":22,"1201":41,"2676":17,"3126":105,"2465":123,"3074":30,"2505":87,"2467":234,"371":119,"2472":409,"2929":88,"2931":92,"2678":242,"61":93,"1756":21,"1755":104,"1234":159,"1227":240,"1216":189,"1239":105,"1221":213,"1276":60,"2658":117,"2392":150,"2450":239,"1220":292,"325":85,"1241":221,"2460":116,"1784":73,"1225":49,"1238":241,"1785":116,"1235":189,"2456":236,"1190":233,"2473":175,"1182":23,"2452":117,"1189":292,"1195":56,"2453":116,"1200":58,"1206":229,"1208":150,"2495":116,"1175":25,"2414":170,"2431":60,"1185":73,"2427":28,"1210":294,"1330":57,"2451":116,"2930":125,"1237":49,"2458":116,"2454":347,"7":85,"1213":311,"361":230,"78":28,"1267":62,"2459":344,"377":55,"1196":93,"2434":118,"77":28,"364":113,"434":94,"368":29,"1187":66,"444":229,"453":89}')
for i,code in enumerate(codes):
 k,g,title=next(row for row in groups if code in row[0].split())
 if code in ['fire','oven']:g=[1330,1329,1227,1220,2495]
 if code in ['wind','frost']:g=[1267,2658,1276,2495,1238,1220]
 if code in ['herd','horse']:g=[1755,7,2495,2658,2459]
 if code in ['crowd','march']:g=[364,444,453,434]
 if code=='tram':g=[2676]
 src=min((j for j in g if cursors.get(j,12 if j!=2676 else 0)+9<length[str(j)]*.49 or j==2676),key=lambda j:cursors.get(j,12))
 start=cursors.get(src,12 if src!=2676 else 0);cursors[src]=start+10
 jobs.append((i+106,code,src,start,title))
Path('../render/excerpts.json').write_text(json.dumps(jobs))
def make(job):
 i,kind,src,start,label=job
 r=np.random.default_rng(i);sr=24000
 x=sp.check_output(['ffmpeg','-v','error','-threads','1','-ss',str(start),'-i',sys.argv[1]+'/'+str(src)+'.mp3','-t','9','-filter_threads','1','-ac','1','-ar',str(sr),'-f','f32le','-'])
 a=np.frombuffer(x,'<f').copy()
 assert len(a)>=sr*8.6 and a.std()>1e-6,(i,src,start,len(a))
 a*=.05/a.std()
 if kind in 'stone brick wood metal steel mill lab clay paint paper grain loom oven horse march herd fire'.split():
  t=np.arange(sr//3)/sr
  f={'stone':1100,'metal':1800,'wood':450,'steel':1350,'horse':130,'herd':160,'march':110,'loom':500,'mill':380}.get(kind,680)
  for n in np.arange(.3,8.35, r.uniform(.42,.85)):
   j=int((n+r.uniform(-.07,.07))*sr)
   q=f*r.uniform(.88,1.12)
   ring=kind in ['metal','steel','stone','brick','horse','wood','loom','herd','mill']
   a[j:j+len(t)]+=r.uniform(.035,.1)*np.minimum(1,t*800)*(np.exp(-75*t)*r.normal(size=len(t))+(np.sin(q*t*6.283)+.36*np.sin(q*t*9.78))*np.exp(-t*(23 if kind in ['metal','steel'] else 58))*ring)
 f=np.linspace(0,np.pi/2,7200)
 a[:7200]=a[:7200]*np.sin(f)+a[-7200:]*np.cos(f)
 a=.75*np.tanh(a[:-7200]*1.65)
 sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','1','-ar',str(sr),'-i','-','-filter_threads','1','-threads','1','-c:a','aac','-b:a','64k',f'ambience/{i}.m4a'],input=a.astype('f').tobytes(),check=True)
with cf.ThreadPoolExecutor(4) as pool:list(pool.map(make,jobs))
