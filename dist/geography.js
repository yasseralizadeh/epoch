// Illustrative keyframes, not measured plate rotations. Each vertex pairs
// modern reference geography with an approximate late Pangaea position.
// Longitudes are relative, the modern prime meridian has no ancient meaning.
const blocksGeo=[
 // Laurentia
 [200,[[-168,66,-79,56],[-143,70,-64,57],[-123,70,-59,52],[-99,75,-44,58],[-82,72,-37,55],[-79,61,-36,44],[-61,55,-23,38],[-53,48,-18,31],[-69,44,-26,24],[-76,36,-32,16],[-81,26,-37,9],[-91,29,-43,9],[-97,21,-45,1],[-88,17,-41,-4],[-94,15,-52,-6],[-108,23,-59,1],[-117,32,-62,9],[-124,43,-65,22],[-127,53,-69,31],[-148,60,-75,45]]],
 [200,[[-73,78,-43,59],[-40,84,-20,64],[-15,77,-10,49],[-42,60,-18,33],[-59,68,-31,43]]],
 // Eurasia, including the northern rim of Tethys
 [200,[[-10,37,-23,24],[-6,49,-18,36],[6,55,-10,42],[10,70,-12,56],[39,67,13,57],[63,71,22,65],[98,77,55,72],[115,72,81,69],[145,72,99,58],[175,67,104,50],[162,58,98,40],[142,52,83,36],[131,42,79,31],[123,39,68,31],[122,25,61,23],[108,20,53,19],[105,9,47,24],[96,20,40,31],[90,30,31,34],[74,36,23,29],[64,27,17,26],[54,37,8,31],[45,39,1,29],[37,41,-2,23],[23,38,-10,26],[14,38,-15,21],[4,43,-18,22]]],
 // Africa
 [200,[[-17,15,-44,-1],[-16,26,-37,9],[-7,36,-26,21],[10,37,-14,22],[22,31,-6,16],[33,31,6,12],[44,12,16,-3],[51,11,21,-11],[40,-4,13,-22],[34,-20,10,-32],[30,-31,5,-42],[19,-35,-5,-45],[12,-20,-12,-32],[9,-4,-15,-18],[9,4,-18,-12],[-4,5,-31,-10],[-14,10,-40,-7]]],
 // South America
 [135,[[-80,8,-54,-2],[-70,12,-46,0],[-60,7,-39,-6],[-50,0,-29,-10],[-35,-6,-17,-12],[-41,-20,-14,-25],[-49,-28,-10,-35],[-58,-38,-8,-45],[-66,-55,-16,-62],[-75,-50,-29,-55],[-72,-30,-38,-40],[-80,-14,-47,-26],[-81,0,-55,-11]]],
 // Antarctica, Australia, India, Arabia and Madagascar
 [165,[[-63,-64,-27,-57],[-37,-77,-4,-43],[1,-71,12,-41],[50,-68,34,-42],[100,-66,64,-50],[147,-70,82,-61],[174,-78,91,-73],[74,-87,23,-80],[-65,-83,-49,-72]]],
 [100,[[113,-22,50,-40],[127,-14,61,-35],[138,-17,73,-36],[143,-11,78,-38],[153,-26,89,-46],[146,-39,78,-59],[134,-33,64,-53],[116,-35,49,-48]]],
 [125,[[66,25,14,-24],[76,34,25,-20],[93,26,43,-28],[82,16,36,-40],[77,8,27,-44],[70,18,21,-36]]],
 [55,[[35,30,5,12],[47,30,17,8],[58,23,25,1],[48,13,16,-4],[42,15,12,0]]],
 [160,[[44,-13,13,-23],[50,-12,17,-25],[47,-25,19,-37],[43,-24,10,-34]]]
]
function fraction(a,end){return clip(a/end)}
// Keep Africa and South America together through the early Jurassic.
function africaShift(a){return Math.max(0,clip(a/135)-clip(a/200))}

function paleoMask(a){
 const c=document.createElement('canvas');c.width=TW;c.height=TH;let p=c.getContext('2d')
 for(const [end,ring] of blocksGeo){
 const f=fraction(a,end)
 p.beginPath()
 for(let [x,y,X,Y] of ring){let [u,v]=ageOffset(a,X,Y);let dx=end===135?africaShift(a):0
 p.lineTo((180+mix(x,u,f)+dx*25)*TW/360,(90-mix(y,v,f)-dx*15)*TH/180)}
 p.closePath();p.fill()
 }
 return p.getImageData(0,0,TW,TH).data
}
function ageOffset(a,x,y){let s=clip((a-200)/100);return [x+8*s*Math.sin(y*.04),y-13*s]}
// Modern geographical references remain the scene keys. Target values are
// sketch anchors in the same frame as the land polygons.
const anchors=[[50,-39,100],[6,-43,200],[-39,44,200],[-38,59,200],[57,19,200],[-36,11,200],[-67,27,200],[61,-34,100],[-9,40,200],[-14,34,200],[-40,21,200],[-47,12,200],[-22,-38,135],[55,-59,165],[-23,-49,135],[-53,17,200],[64,36,200],[73,-42,100],[9,-23,200],[-22,-50,135],[25,-23,125],[3,15,200],[-49,-26,135],[11,-19,200],[48,24,200]]
function estimateAnchor(s,a){
 const anchor=anchors[places[1].indexOf(s)]
 if(!anchor||a<=1)return s.point
 let [x,y,end]=anchor,f=fraction(a,end),[X,Y]=ageOffset(a,x,y)
 let dx=end===135?africaShift(a):0;return [mix(s.point[0],X,f)+dx*25,mix(s.point[1],Y,f)+dx*15]
}
function referenceLabel(a){return a>350?'Illustrative locations · Geography uncertain':a>1?'Approximate ancient locations':'Modern reference locations'}

// Keep terrestrial vignettes inland and marine sites on the wet side of
// the drawn coast. These are display anchors, never fossil coordinates.
const wetScenes=new Set([18,19,20,21,28,42,54,55,56,57,58,63,82,83,84,85,86,87,92,100,104])
const anchorCache=new WeakMap()
function sceneLocation(s,a){
 if(a<=1)return s.point
 let old=anchorCache.get(s)
 if(old?.age===a)return old.pos
 if(cacheAge!==a)texture(a)
 let [lon,lat]=estimateAnchor(s,a),wet=wetScenes.has(s.img)
 let pos=[lon,lat],best=Infinity
 let x=Math.round((lon+180)*TW/360),y=Math.round((90-lat)*TH/180)
 for(let r=0;r<=150;r++){
 for(let i=0;i<Math.max(1,8*r);i++){
 let theta=r?i*Math.PI/(4*r):0
 let u=x+Math.round(r*Math.cos(theta)),v=y+Math.round(r*Math.sin(theta))
 if(v<2||v>=TH-2)continue
 let index=v*TW+(u&1023)
 if([0,-1,1,-TW,TW].some(j=>!!surface[index+j]===wet))continue
 let cost=Math.hypot((u-x)*Math.cos(lat*Math.PI/180),v-y)
 if(cost<best){best=cost;pos=[(u&1023)*360/TW-180,90-v*180/TH]}
 }
 if(best<Infinity)break
 }
 anchorCache.set(s,{age:a,pos});return pos
}
