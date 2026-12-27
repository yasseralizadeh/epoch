const $=id=>document.getElementById(id), planet=$('planet'),g=planet.getContext('2d'),TW=1024,TH=512,N=TW*TH
const surface=new Uint8Array(N)
let longitude=37,latitude=18,rotation=0,detail,cacheAge,terrain,clouds,ridge,coast,mask,lastDraw=0,drag=null,projection,pin=null
const mix=(a,b,f)=>a+(b-a)*f,clip=x=>Math.min(1,Math.max(0,x))
function prep(){
 let seed=501,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function field(k,count,decay){
 let z=new Float32Array(N),amp=1
 for(let j=0;j<count;j++,k*=2,amp*=decay){
 let r=Float32Array.from({length:k*(k/2+1)},()=>rand()-.5)
 for(let y=0;y<TH;y++){let b=y*k/TW,p=Math.floor(b)*k,h=b%1;h=h*h*(3-2*h)
 for(let x=0;x<TW;x++){let a=x*k/TW,f=a%1,i=Math.floor(a),u=(i+1)%k;f=f*f*(3-2*f)
 z[y*TW+x]+=amp*mix(mix(r[p+i],r[p+u],f),mix(r[p+k+i],r[p+k+u],f),h)}}}
 return z}
 terrain=field(6,8,.64);clouds=field(12,7,.75);ridge=field(8,7,.68);detail=field(64,5,.79)
 let c=document.createElement('canvas');c.width=TW;c.height=TH;let ctx=c.getContext('2d')
 ctx.beginPath();d3.geoPath(d3.geoEquirectangular().scale(TW/(2*Math.PI)).translate([512,256]),ctx)(land);ctx.fill()
 coast=ctx.getImageData(0,0,TW,TH).data
}
function texture(a){
 if(!terrain)prep()
 mask=new Uint8ClampedArray(N*4);cacheAge=a
 let frame=a>10&&a<450?paleoMask(a):coast,f=clip((a-1)/30),q=clip((a-350)/100),fire=a>4250,ice=(a>=635&&a<=720)||a===2400
 for(let i=0;i<N;i++){
 let x=i%TW,y=i>>10,u=x/512-1,v=y/256-1,t=terrain[i],b=ridge[i],d=detail[i],r=0,j=0,k=0
 let coastX=Math.round(x+f*(b*12+d*5)+TW)%TW,coastY=Math.max(0,Math.min(511,Math.round(y+f*(b*9+d*5))))
 let recent=frame[(coastY*TW+coastX)*4+3]>100
 let h=mix(t,b,(1+Math.sin(a/310))*.5)+d*.085
 let ancient=h>.14+clip((a-700)/3300)*.39
 let landPixel=q===0?recent:q===1?ancient:mix((recent?.24:-.23),h-.14,q)>0

 surface[i]=landPixel?1:0
 let polar=Math.abs(v)+d*.05+b*.07
 if(fire){let hot=clip((.23-Math.abs(t+.23*b+d*.12))*6);r=69+hot*250+d*40;j=31+155*hot**2;k=28+38*hot**3}
 else if(a>3970){r=48+d*37;j=44+d*31;k=42+d*24}
 else if(polar>(ice?.19:a<.03&&a>.014?.68:a<35?.84:.99)){r=195+t*42;j=r+18;k=r+24}
 else if(landPixel){
 let dry=clip(.95-Math.abs(Math.abs(v)-.31)*6+b*.94+d*.4+clip((a-350)/100))
 let mountain=Math.max(0,(Math.abs(b)+d*.17-.38)*90)
 r=51+dry*125+d*43+mountain;j=94+dry*44+d*39+mountain;k=66+dry*29+d*27+mountain
 }else{r=8+d*5;j=50+t*25+(a>1200?23:0)+d*6;k=87+t*38+d*12;if(a>500&&a<3500&&h>.1)j+=18}
 let w=i*4;mask[w]=r;mask[w+1]=j;mask[w+2]=k;mask[w+3]=255
 }}
function globe(a,fast=false){
 if(siteView)a=0
 if(cacheAge!==a)texture(a)
 let W=$('stage').clientWidth,H=$('stage').clientHeight,phone=W<700,R=Math.min(W*(phone?.455:.29),H*(phone?.28:.44)),X=phone?W*.5:W*.63,Y=phone?H*.38:H*.49
 let dim=fast?285:Math.min(850,Math.ceil(R*2*devicePixelRatio))
 if(planet.width!==dim||planet.height!==dim)planet.width=planet.height=dim
 planet.style.cssText='inset:auto;left:'+(X-R)+'px;top:'+(Y-R)+'px;width:'+2*R+'px;height:'+2*R+'px;border-radius:50%;box-shadow:0 0 42px '+(a>4250?'#f75b2277':'#469be666')
 projection=renderDisk(g,dim,a,longitude,latitude,rotation)
 if(pin&&d3.geoDistance(pin,[longitude+rotation,latitude])<1.57){let [x,y]=projection(pin);if(siteView){drawImpact(g,x,y,dim);return}g.beginPath();g.arc(x,y,dim*.01,0,7);g.fillStyle='#ffcb70';g.fill();g.stroke()}
}
planet.onpointerdown=e=>{drag=[e.clientX,e.clientY,longitude,latitude];planet.setPointerCapture(e.pointerId)}
planet.onpointermove=e=>{if(!drag)return;longitude=drag[2]+(drag[0]-e.clientX)*120/planet.clientWidth;latitude=Math.max(-89,Math.min(89,drag[3]+(e.clientY-drag[1])*120/planet.clientWidth));globe(value,true)}
planet.onpointercancel=()=>drag=null
planet.onpointerup=e=>{if(!drag)return
 if(siteView){drag=null;globe(value);return}
 if(Math.hypot(drag[0]-e.clientX,drag[1]-e.clientY)<5){let r=planet.getBoundingClientRect();linkedScene=null;pin=projection.invert([(e.clientX-r.left)*planet.width/r.width,(e.clientY-r.top)*planet.height/r.height]);readPin()}
 drag=null;globe(value)}
function readPin(){
 if(!pin)return
 let [x,y]=pin,now=new Date(),day=(now-Date.UTC(now.getUTCFullYear(),0,1))/864e5,b=6.283*(day-80)/365.24,decl=23.44*Math.sin(b),eq=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b)
 let sun=[180-360*(day%1)-eq/4,decl],s=['Winter','Spring','Summer','Autumn'][(Math.floor(((now.getUTCMonth()+1)%12)/3)+(y<0?2:0))%4]
 $('step').textContent=y.toFixed(1)+'°, '+x.toFixed(1)+'° · '+(value>1?'Model coordinates':value?'Modern coordinates':new Date(+now+x*240000).toISOString().slice(11,16)+' solar · '+(d3.geoDistance(pin,sun)<Math.PI/2?'Day':'Night')+' · '+s)
}

function renderDisk(g,dim,a,longitude,latitude,rotation){
 if(cacheAge!==a)texture(a)
 let now=new Date(),day=(now-Date.UTC(now.getUTCFullYear(),0,1))/864e5,B=6.283*(day-80)/365.24,decl=.4091*Math.sin(B),sunLon=Math.PI-6.283*(day%1)-(9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B))*Math.PI/720;let img=g.createImageData(dim,dim),data=img.data,lat=latitude*Math.PI/180,cl=Math.cos(lat),sl=Math.sin(lat),ang=(longitude+rotation)*Math.PI/180
 let view=d3.geoOrthographic().translate([dim/2,dim/2]).scale(dim/2).rotate([-longitude-rotation,-latitude])
 for(let y=0;y<dim;y++){let ny=1-(2*y+1)/dim
 for(let x=0;x<dim;x++){
 let nx=(2*x+1)/dim-1,z2=1-nx*nx-ny*ny;if(z2<0)continue
 let z=Math.sqrt(z2),lon=Math.atan2(nx,z*cl-ny*sl)+ang,phi=Math.asin(ny*cl+z*sl)
 let u=((lon*162.97466+512)|0)&1023,v=Math.max(0,Math.min(511,(256-phi*162.97466)|0)),i=v*TW+u,o=(y*dim+x)*4
 let l=.13+1.03*Math.sqrt(Math.max(0,z*.67-nx*.62+ny*.38)),rim=(1-z)**4
 if(a===0)l=.29+Math.sqrt(Math.max(0,Math.sin(phi)*Math.sin(decl)+Math.cos(phi)*Math.cos(decl)*Math.cos(lon-sunLon)))
 let ci=v*TW+((u+Math.floor(9*ridge[i]+5*Math.sin(phi*19)+rotation*.8))&1023)
 let cloud=clip((clouds[ci]+detail[i]*.21-.115)*2)*(a>4250?.16:a>3970?.92:.82)
 for(let m=0;m<3;m++)data[o+m]=mix(mask[i*4+m],240,cloud)*(a>4250?.93:l)+rim*(a>4250?90:60+m*68)
 data[o+3]=255
 }}
 g.putImageData(img,0,0)
 return view
}
