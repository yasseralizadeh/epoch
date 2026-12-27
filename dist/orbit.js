const orb=$('orbit'),brush=orb.getContext('2d'),proj=d3.geoOrthographic().translate([150,150]).scale(150),path=d3.geoPath(proj,brush)
let facing=[0,0],gesture=null,startSwipe=null
// Angular distance stays correct at high latitude and across the antimeridian.
function centerTarget(){
 let nearest=null,best=34*Math.PI/180
 for(const s of choices){
  const distance=d3.geoDistance(sceneLocation(s,orbitAge()),facing)
  if(distance<best){nearest=s;best=distance}
 }
 return nearest
}
function drawOrbit(){
 proj.rotate([-facing[0],-facing[1]])
 const c=brush;c.clearRect(0,0,300,300)
 function paint(obj,fill,line,width){c.beginPath();path(obj);if(fill){c.fillStyle=fill;c.fill()}if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke()}}
 renderDisk(c,300,orbitAge(),facing[0],facing[1],0)
 paint({type:'Sphere'},null,'#b3daea',2)
 const dragging=gesture?.moved, target=dragging?centerTarget():null
 if(dragging){
  $('where').textContent=target?markerText(target):'Center a dot'
  c.beginPath();c.arc(150,150,29,0,Math.PI*2)
  c.strokeStyle='#04152199';c.lineWidth=8;c.stroke()
  c.strokeStyle=target?'#ffcf76':'white';c.lineWidth=4;c.stroke()
 }
 const active=dragging?target:scene
 for(let s of [...choices.filter(x=>x!==active),...(active?[active]:[])]){
 if(d3.geoDistance(sceneLocation(s,orbitAge()),facing)>Math.PI/2)continue
 let [x,y]=proj(sceneLocation(s,orbitAge()));c.beginPath();c.arc(x,y,s===active?14:10,0,7);c.fillStyle=s===active?'#ffba4a':'#fff';c.fill();c.strokeStyle='#07192c';c.lineWidth=4;c.stroke()
 if(s===active){c.beginPath();c.arc(x,y,21,0,7);c.strokeStyle='#ffcb73';c.stroke()}
 }}
function markerText(s){return s.place+' · '+label(mode,s.lo)}
function selectScene(s){
 stop();locked='';show(s.lo,s.place)
}
function shiftScene(delta){
 const list=activePlaces().slice().sort((a,b)=>mode===0?a.lo-b.lo:b.lo-a.lo)
 selectScene(list[(list.indexOf(scene)+delta+list.length)%list.length])
}
orb.onpointerdown=e=>{
 if(gesture||e.button!==0)return
 e.stopPropagation();orb.setPointerCapture(e.pointerId)
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,origin:facing.slice(),moved:false}
}
function rotateTo(e){
 let g=gesture
 if(!g||e.pointerId!==g.id)return
 const dx=e.clientX-g.x,dy=e.clientY-g.y
 if(!g.moved&&Math.hypot(dx,dy)<5)return
 g.moved=true
 const k=145/orb.clientWidth
 facing=[g.origin[0]-dx*k,Math.max(-90,Math.min(90,g.origin[1]+dy*k))]
 drawOrbit()
}
orb.onpointermove=rotateTo
orb.onpointercancel=orb.onlostpointercapture=e=>{
 if(gesture?.id!==e.pointerId)return
 facing=gesture.origin;gesture=null;$('where').textContent=scene.place;drawOrbit()
}
orb.onpointerup=e=>{
 if(gesture?.id!==e.pointerId)return
 rotateTo(e)
 const {moved}=gesture;gesture=null
 if(moved){
  const target=centerTarget()
  if(target&&target!==scene){selectScene(target);return}
  if(target)facing=sceneLocation(target,orbitAge()).slice()
  $('where').textContent=scene.place;elapsed=0;drawOrbit();return
 }
 const r=orb.getBoundingClientRect()
 let best=Math.min(60,5400/r.width),hit
 for(const s of choices){
  const pt=sceneLocation(s,orbitAge())
  if(d3.geoDistance(pt,facing)>Math.PI/2)continue
  const [a,b]=proj(pt),dist=Math.hypot(a-(e.clientX-r.left)*300/r.width,b-(e.clientY-r.top)*300/r.height)
  if(dist<best){best=dist;hit=s}
 }
 if(hit&&hit!==scene)selectScene(hit);else atlas()
}
orb.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')atlas();else if(e.key==='ArrowRight')shiftScene(1);else if(e.key==='ArrowLeft')shiftScene(-1)}
$('stage').addEventListener('pointerdown',e=>{if(mode===2||e.target.closest('button,canvas'))return;startSwipe=[e.clientX,e.clientY];$('stage').setPointerCapture(e.pointerId)})
$('stage').onpointercancel=()=>startSwipe=null
$('stage').onpointerup=e=>{if(!startSwipe)return;let dx=e.clientX-startSwipe[0],dy=e.clientY-startSwipe[1];startSwipe=null;if(Math.abs(dx)>Math.max(34,Math.abs(dy)*1.3))shiftScene(dx<0?1:-1)}
function atlas(){
 $('heading').textContent=label(mode,value)
 $('body').innerHTML='<p>Choose a scene to visit its date.</p><div id=cards></div>'
 for(const s of choices){
  const b=document.createElement('button')
  b.innerHTML='<img src="scenes/'+s.img+'.webp?v=9" alt=""><span>'+markerText(s)+'</span>'
  b.setAttribute('aria-pressed',s===scene)
  b.onclick=()=>{dialog.close();selectScene(s)}
  $('cards').append(b)
 }
 dialog.showModal()
}
$('where').onclick=atlas

function orbitAge(){return mode===1?value:0}
