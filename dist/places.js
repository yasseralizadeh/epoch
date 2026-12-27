// Windows control regional context. dates.js controls media availability.
const places=[[],[]]
function add(t,data){for(let line of data.trim().split('\n')){
let [lo,hi,img,area,place,title,story]=line.split('|')
places[t].push({lo:+lo,hi:+hi,img:+img,area,place,title,story})}}
add(0,`
-3000|300|0|Africa|Nile Valley|Life with the flood|As floodwaters recede, farmers plant in fresh silt. Reed boats connect fields with settlements along the Nile.
-3000|-300|1|Asia|Mesopotamia|Canals across a dry plain|Communities maintain channels that bring river water to grain fields. Boats carry surplus crops toward towns.
-3000|2026|3|Asia|Lower Yangtze|Rice country|Growers work the shallow paddies of the Yangtze lowlands. Water control shapes the rhythm of planting and harvest.
-3000|2026|36|Oceania|Coastal Australia|Reading the tide|Aboriginal communities draw on generations of knowledge about currents and the seasonal movements of fish.
-3000|1500|11|North America|Great Lakes|Waterways through the forest|Indigenous communities travel between fishing grounds and settlements along rivers and lake shores.
-1500|2026|2|South America|Andean highlands|Farming above the valleys|Stone terraces retain soil and water on steep slopes. Farmers grow different crops at different elevations.
-3000|-1501|0|South America|Peruvian coast|Fishing the Pacific|Fishing communities use reed craft and nets along the productive Humboldt Current. The scene illustrates reed boat technology.
-3000|2026|37|Africa|West African savanna|Fields beside the village|Farmers align planting with the rainy season. A harvest must support households through the long dry months.
-3000|-501|7|Europe|Central Europe|Early farming communities|Families tend cereal fields and keep livestock close to timber settlements. The village view is a later architectural analogy.
-500|400|51|Europe|Rome|At the Forum|Public squares bring merchants, petitioners and officials together as Rome grows from a republic into an empire.
401|1650|7|Europe|Western Europe|A village economy|Farmers work strips of land and move produce by cart. The local harvest determines how much can be traded.
-700|900|6|North America|Maya lowlands|Gathering in the plaza|Maya communities build stone platforms and temples around public spaces used for ceremonies and exchange.
-500|1900|52|Asia|Mongolian steppe|Moving with the herds|Pastoral households move between seasonal grazing grounds, carrying portable homes and supplies.
600|900|5|Asia|Chang’an|Markets of Tang China|Traders bring textiles, spices and unfamiliar languages into the markets of the Tang capital.
700|800|53|Asia|Khorasan|Caravans and a revolution|In 750, the Abbasid movement that gathered strength in Khorasan overthrows the Umayyad caliphate. Caravan routes carry news as well as goods.
700|1500|4|Africa|North African caravan routes|Crossing the Sahara|Camels carry salt and textiles between desert markets. Wells determine which routes caravans can follow.
950|1900|9|Africa|Inland Niger Delta|Trade along the Niger|River traffic meets overland caravans. Grain, fish and salt change hands in towns built from earth.
1000|1850|10|Oceania|Polynesia|Finding land by sea|Navigators read swells, stars and seabird movements to steer between islands.
1200|1300|8|Asia|Mongolia|Riders on the steppe|Mongol mounted archers carry composite bows and travel with spare horses. In 1206, Temüjin unites major steppe groups under his rule.
900|1700|53|Asia|Iranian Plateau|Across the mountains|Caravans move goods between plateau towns. Sheltered stopping places offer water and rest for pack animals.
1500|1800|14|Asia|Northern India|Inside a bazaar|Cotton cloth, spices and metal goods pass between specialized workshops and market stalls.
1650|1850|12|Asia|Suzhou|Canals of Qing China|Boats move silk and rice between workshops, warehouses and markets in the Yangtze Delta.
1650|1820|13|Europe|London|Working the Thames|Watermen ferry passengers between crowded wharves. The river carries provisions into a growing capital.
1650|1850|45|South America|Salvador, Brazil|An Atlantic port|Ships load sugar and tobacco. Enslaved Africans and their descendants perform much of the labor behind the port economy.
1600|1850|46|Europe|Istanbul|A crossroads on the Bosporus|Shopkeepers weigh spices brought by sea and caravan to the Ottoman capital.
1650|1850|47|Asia|Edo, Japan|A city of bridges|Merchants move goods by canal while pedestrians cross wooden bridges between neighborhoods.
1650|1850|48|Asia|Isfahan|Workshops beneath the domes|Metalworkers, textile merchants and artisans trade around the bazaar. In 1750 the city is still recovering from the upheavals of the 1720s.
1650|1820|49|North America|Québec|On the St. Lawrence|Cargo moves between river craft and ocean ships during the ice-free season. In 1750 Québec is part of New France.
1400|1900|50|Africa|Swahili coast|Sailing with the monsoon|Seasonal winds bring sailing vessels across the Indian Ocean. Coastal merchants exchange goods with the inland caravan trade.
1501|1649|81|North America|Eastern woodlands|River exchanges|Indigenous traders connect coastal settlements and inland communities by canoe as European contact reshapes trade.
1821|1930|15|Europe|Northern England|The railway age|Steam locomotives pull coal and manufactured goods between industrial towns and ports.
1821|1930|15|North America|Eastern United States|Rails across a continent|Railroads spread from eastern cities, linking farms and factories with new markets. Steam technology changes over the century.
1851|1930|15|South America|Southeastern Brazil|Coffee by rail|Railways link inland farms with Atlantic ports as international demand for coffee grows.
1931|1979|16|North America|New York|A motorized city|Cars, buses and pedestrians compete for street space in a city served by an extensive subway.
1931|1979|16|Europe|London|The commuter city|People move between suburbs and commercial streets by bus and train. The image is a period analogy.
1931|1979|16|South America|Buenos Aires|Growth along the avenues|Public transport links neighborhoods to downtown employment. The street view is a period analogy.
1980|2026|17|Asia|Shanghai|Growing upward|High-rise neighborhoods and mass transit reshape the city as its economy expands.
1980|2026|17|Europe|Frankfurt|A skyline on the Main|An international financial center grows around rail connections and the river.
1980|2026|17|North America|Toronto|A vertical city|Office towers and new residential buildings cluster around downtown transit corridors.
1980|2026|17|South America|São Paulo|A metropolitan economy|Commuters cross a vast urban region to reach business districts and industrial centers.
`)
// Millions of years before present, mapped to present-day reference regions.
add(1,`
0|3500|18|Australia|Western Australia|Living layers|Microbes trap sediment in sunlit shallows. Over generations the layers can build rounded structures called stromatolites.
0|3500|18|Africa|Southern Africa|A microbial shoreline|Thin mats spread across sheltered tidal flats. Only a small fraction of such communities leave recognizable fossils.
0|1900|18|North America|Canadian Shield|An underwater landscape|Light reaches microbial communities on a shallow seabed. The Gunflint rocks preserve tiny filaments from about 1.9 billion years ago.
0|1000|19|North America|Arctic Canada|Red algae in the shallows|Multicellular algae branch toward the light. Fossils from this region include some of the earliest known red algae.
0|800|19|Asia|South China|Sunlight beneath the waves|Algal communities use sunlight to build organic matter. Their exact colors and forms in ancient seas remain uncertain.
252|520|20|Africa|Morocco|Trilobite seas|Jointed legs carry trilobites over marine sediments. Different lineages occupy these seas over hundreds of millions of years.
252|510|20|North America|Western North America|Life on the shelf|Trilobites molt as they grow, leaving pieces of their hard outer skeleton scattered across the seabed.
360|420|21|Australia|Western Australian reefs|Armored fishes|Bony plates protect the head and trunk of reef predators. Fossils at Gogo preserve remarkable details of Devonian fish.
360|410|21|Europe|Northern European seas|The age of fishes|Jaws and paired fins allow armored fishes to pursue prey in shallow seas.
290|350|22|Europe|Equatorial Europe|Forests that become coal|Dense wetland vegetation falls into stagnant water. Buried plant material gradually becomes peat and later coal.
300|340|22|North America|Illinois Basin|Swamp canopy|Giant relatives of club mosses tower above smaller ferns near the equator.
272|295|23|North America|Texas red beds|A sail on the floodplain|Dimetrodon hunts near streams. Its lineage is closer to mammals than to dinosaurs.
250|300|43|South America|Gondwana forests|A southern forest|Seed ferns spread across southern continents still connected within Gondwana.
66|250|43|Antarctica|Antarctica|Forests near the pole|Trees grow through bright summers and endure months of winter darkness. These fossil forests predate the modern ice cap.
66|200|24|South America|Patagonia|Long-necked giants|Sauropods browse extensive floodplains. Their long necks allow them to reach vegetation over a wide area.
66|210|25|North America|Western North America|Hunters on the floodplain|Large theropods follow herbivores through river valleys. The species change considerably across this interval.
66|150|26|Asia|Northeast Asia|Feathers before flight|Small feathered dinosaurs move between trees. Feathers help with insulation and display as well as flight.
90|125|39|Australia|Queensland|Australian dinosaurs|Plant-eating dinosaurs forage along channels draining toward an inland sea. Tracks preserve evidence of how they moved.
66|155|24|Africa|Eastern Africa|Giants of Gondwana|Herds of long-necked dinosaurs move between patches of vegetation in lowland habitats.
40|65|38|South America|Southern forests|After the impact|Forests recover following the end-Cretaceous extinction. Small mammals diversify into newly available habitats.
47|53|27|Asia|Pakistan|Whales at the water’s edge|Early whale relatives still walk on land. Changes in their ear bones reveal their relationship to later whales.
0|38|28|Africa|Northern African seas|A life entirely at sea|Whales propel themselves with powerful tails. Early fully aquatic forms retain tiny hind limbs. The image shows a modern analogue.
0|30|28|South America|Pacific margin|Ocean giants|Marine mammals follow food along productive coastlines. Coastal sediments preserve successive generations of whales.
5|20|29|Africa|East African forests|Apes in the canopy|Early apes move among branches to find fruit. Fossil teeth offer clues to the foods they ate.
2|15|29|Asia|Southeast Asian forests|A changing canopy|Forest patches expand and contract as regional climate changes. Apes depend on connected trees for food and shelter.
0.005|0.15|30|Siberia|Northeastern Siberia|The mammoth steppe|Woolly mammoths sweep snow aside to reach dry grasses. Long guard hairs protect a dense insulating undercoat.
0.012|0.12|41|Asia|Northern Eurasia|Ice Age grazers|Woolly rhinoceroses graze the cold, dry steppe alongside horses and mammoths.
0.011|1.5|31|North America|Western North America|Saber-toothed cats|Smilodon uses powerful forelimbs to restrain prey. La Brea preserves thousands of bones from these cats.
0.012|1|44|South America|Patagonia|Ground sloths|Large herbivores reach branches and pull foliage toward them with curved claws.
0.05|1.5|32|Australia|Inland Australia|Giant marsupials|Diprotodon feeds on vegetation near water. This large relative of wombats once ranged across much of Australia.
0|1|33|Australia|Australian grasslands|Hopping across open country|Kangaroos move between feeding grounds as rainfall changes the distribution of grasses.
0|1.5|34|Africa|East African savanna|Following the rains|Elephant families use memory and social knowledge to reach seasonal water.
0|0.2|40|Siberia|Siberian taiga|Reindeer migrations|Herds follow the seasonal availability of lichens and fresh growth between forest and tundra.
0|5|35|South America|Amazon Basin|Rainforest colors|Fruit-eating birds move among trees and carry seeds across the forest.
0|15|42|North America|Pacific kelp forests|A submerged canopy|Kelp grows toward the surface, slowing currents and sheltering marine animals.
`)
add(0,`
-8100|-3001|74|Asia|Levant|Around the hearth|Families gather grain and build with local stone and earth. Early permanent settlements grow near springs.
-8100|-3001|75|Europe|Northern European woods|A forest returns|As ice retreats, woods spread across former tundra. Communities follow deer and gather seasonal plants.
-8100|-3001|76|Asia|Yangtze wetlands|At the water’s edge|Wetland communities gather wild plants and fish. Rice cultivation develops gradually across the region.
-8100|-3001|77|Africa|Green Sahara|Water in the desert|Stronger summer rains feed lakes across parts of today’s Sahara. People camp beside the water to fish and gather food.
-8100|-3001|78|South America|High Andes|Following guanacos|People move through high valleys where wild camelids provide meat and hides.
-8100|-3001|79|North America|Great Lakes|A changing shoreline|Communities camp near lakes and rivers as the retreat of glacial ice reshapes drainage.
-8100|-3001|80|Oceania|Australian coast|A rising sea|Rising seas shift the coastline. Aboriginal communities gather shellfish along rocky shores.
`)
// Coordinates are present-day reference points, including for ancient habitats.
const positions=[
[[31,26],[45,32],[120,31],[151,-34],[-85,45],[-72,-14],[-78,-9],[-3,12],[12,49],[12,42],[2,48],[-90,17],[105,47],[109,34],[59,36],[6,30],[-4,14],[-150,-17],[110,48],[53,32],[77,27],[120,31],[0,51],[-38,-13],[29,41],[140,36],[51.7,32.6],[-71,47],[40,-9],[-77,42],[-2,54],[-76,40],[-46,-22],[-74,41],[0,51],[-58,-35],[121,31],[9,50],[-79,44],[-46,-24],[35,32],[11,55],[116,30],[15,22],[-72,-14],[-84,45],[148,-34]],
[[115,-26],[28,-27],[-89,48],[-80,73],[110,25],[-6,31],[-115,51],[126,-18],[4,56],[1,54],[-89,40],[-99,34],[-52,-27],[165,-77],[-69,-41],[-107,41],[121,42],[143,-22],[38,-10],[-71,-46],[72,33],[30,29],[-80,-14],[35,0],[105,12],[135,69],[80,61],[-118,34],[-71,-51],[137,-28],[145,-33],[36,-3],[107,62],[-62,-5],[-124,39]]]
const variants=[{6:64,8:65,19:66,31:67,32:68,34:69,35:70,37:71,38:72,39:73},{1:54,2:55,4:56,6:57,8:58,10:59,13:60,18:61,22:63,24:62}]
places.forEach((rows,m)=>rows.forEach((s,i)=>{s.point=positions[m][i];s.img=variants[m][i]??s.img}))
