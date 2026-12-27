const year=new Date().getFullYear()
// Each image and track belongs to one dated stop.
const datesByArt=[
 [-2500,-2950,-500,-1500,1000,700,600,1100,1250,1300,1200,1,1700,1800,1600,1850,1950,2000],
 [3500,1000,500,400,350,275,90,200,125,50,30,15,.005,.25,.5,.003,.001,0],
 [-700,400,60,100,.002,.1,5,300,1,1700,1650,1800,1750,1750,1500,100,300,750],
 [3000,1500,800,450,400,300,250,150,10,20],
 [-2400,-1800,1400,1900,1920,1960,1970,2010,2020,2026,-8000,-7000,-6000,-5000,-4000,-5500,-4500,1550],
 [2500,2000,900,700,600,550,225,175,75,66,40,2,.05,.02,.01,.009,.008,.007,.006,.004,.003,.002,.001,0]
].flat()
const extras=[
 ['Pilbara',118,-21,'Volcanic shores','Microbial mats occupy the shallow pools between dark volcanic rocks.'],
 ['South African interior',27,-26,'Threads in a pool','Filaments of microscopic life form tangled layers on submerged rock.'],
 ['Shallow seas of China',112,28,'Color in the shallows','Light reaches a seabed carpeted with microbial communities. The colors are speculative.'],
 ['High Arctic',-85,73,'Light beneath ice','Sunlight passing through thin ice could sustain photosynthesis in sheltered waters.'],
 ['Newfoundland',-53,47,'A frond garden','An imagined early community of soft-bodied organisms rises from a quiet seabed.'],
 ['White Sea',38,65,'Traces on the seabed','A ribbed Dickinsonia rests on microbial mats in a shallow sea.'],
 ['Arizona',-110,35,'Along a Triassic river','A land-dwelling relative of crocodiles crosses an exposed bank among horsetails.'],
 ['Jurassic Patagonia',-69,-45,'Among the conifers','A small theropod searches the forest floor for prey. Its feather covering is an interpretation.'],
 ['Montana',-109,48,'Marshland browsers','A duck-billed dinosaur feeds along the margin of a broad wetland.'],
 ['Hell Creek',-106,47,'Before the impact','A Triceratops moves through low brush near the close of the Cretaceous.'],
 ['Egypt',30,29,'A whale in the shallows','Early whales swim over a seabed where the Western Desert lies today.'],
 ['Kenya',36,0,'A predator in the shade','A saber-toothed cat watches for movement across open woodland.'],
 ['Pampas',-61,-36,'A giant in the grass','A ground sloth rises to reach vegetation above the grasses.'],
 ['Beringia',-151,65,'Steppe bison','A herd grazes on open ground in a cold landscape of grasses and herbs.'],
 ['Scandinavia',16,61,'Return to the lakes','Moose browse along the edges of lakes as forests expand after the ice retreats.'],
 ['Amazon foothills',-72,-10,'A forest hunter','A jaguar watches the understory from a fallen trunk.'],
 ['Gulf coastal plain',-89,30,'A quiet ambush','An alligator waits at the surface in a flooded forest.'],
 ['Central Asian grasslands',76,48,'Wild horses','Horses graze across open steppe in small groups.'],
 ['North Pacific',-144,57,'A whale breaches','A humpback breaks the surface in coastal waters rich in food.'],
 ['South Asian foothills',85,27,'A family at the stream','Elephants follow familiar routes between patches of forest and fresh water.'],
 ['Baltic woods',25,58,'At the forest edge','A red fox pauses among birch trunks to listen for prey.'],
 ['Alaska',-155,58,'The salmon run','A brown bear waits where fast water slows migrating salmon.'],
 ['Atlantic Ocean',-39,16,'Across open water','A leatherback sea turtle crosses deep water in search of jellyfish.'],
 ['Virunga Mountains',29,-1.5,'Cloud forest','A mountain gorilla feeds among ferns and dense vegetation.']
]
extras.forEach(([place,x,y,title,story],i)=>{
 const img=82+i,age=datesByArt[img]
 places[1].push({img,lo:age,hi:age,point:[x,y],area:place,place,title,story})
})
function illustrated(s,date=value){return datesByArt[s.img]===date}

// Every selectable Life marker is backed by an illustration at its own date.
datesByArt[226]=75
places[1].push({img:226,place:'Arctic Canada',area:'North America',point:[-92,79],
 title:'A polar floodplain',
 story:'A duck-billed dinosaur wades through a northern river. A fossil vertebra found on Axel Heiberg Island places these herbivores in the high Arctic.'})
for(const s of places[1])s.lo=s.hi=datesByArt[s.img]

function lifeStops(v){
 const here=places[1].filter(s=>s.lo===v)
 const index=original[1].indexOf(closestDate(1,v))
 const distance=s=>Math.abs(original[1].indexOf(s.lo)-index)
 const nearby=places[1].filter(s=>s.lo!==v).sort((a,b)=>distance(a)-distance(b))
 const list=here.slice()
 for(const s of nearby){
  if(list.length>=9)break
  if(list.every(t=>s.place!==t.place&&d3.geoDistance(sceneLocation(s,v),sceneLocation(t,v))>.14))list.push(s)
 }
 return list
}
