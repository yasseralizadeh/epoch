function extend(t,raw){
for(let line of raw.trim().split('\n')){
let [date,x,y,n,d]=line.split('|')
if(!d)throw Error(line)
library[t].push([Number(date),n,+x,+y,d+'.'])
}
library[t].sort((a,b)=>t?b[0]-a[0]:a[0]-b[0])
}
extend(0,`
-7000000|17|16|Sahelanthropus in Chad|A skull from the Djurab Desert may represent an early branch of the human lineage
-4400000|40|11|Ardi in Ethiopia|Ardipithecus combines adaptations for climbing with evidence for walking upright
-3660000|35|-3|Footprints at Laetoli|Hominins walk across volcanic ash in Tanzania, leaving a record of upright movement
-3300000|36|4|Lomekwi stone tools|Large stone artifacts near Lake Turkana suggest toolmaking predates the earliest known Homo fossils
-2600000|40|11|Oldowan technology|Flaked stones at Gona in Ethiopia show how early toolmakers produced cutting edges
-1800000|44|41|Hominins at Dmanisi|Skulls and tools in Georgia document early human relatives living outside Africa
-1500000|36|2|Acheulean hand axes|East African toolmakers shape both sides of stone blanks into durable cutting tools
-1000000|23|-28|Fire at Wonderwerk|Burned material deep inside a South African cave suggests early use of fire
-300000|-8|32|Early Homo sapiens|Fossils at Jebel Irhoud in Morocco combine modern-looking faces with more elongated skulls
-100000|21|-34|Ochre workshops|People at Blombos Cave prepare pigment mixtures in abalone shells
-65000|70|23|Dispersal beyond Africa|Expanding populations contribute much of the ancestry of present-day people outside Africa. Routes remain debated
-50000|133|-13|People in Sahul|People reach the connected Australia–New Guinea landmass after sea crossings. Earlier arrival dates are debated
-40000|120|-5|Cave art in Sulawesi|Rock shelters preserve early figurative paintings made by communities in Indonesia
-21000|-106|33|White Sands footprints|Footprints in New Mexico provide evidence of people in North America during the last ice age
-12500|-73|-41|Monte Verde settlement|Archaeological remains in southern Chile document people living near streams and forests
-9600|39|37|Göbekli Tepe|Communities erect monumental stone enclosures in southeastern Anatolia
-8500|35|32|Farming in the Levant|Cultivation and animal management reshape settlements across the Fertile Crescent
-7000|120|30|Rice cultivation|Communities in the lower Yangtze region cultivate rice during a long domestication process
-5000|145|-6|New Guinea gardens|At Kuk Swamp, people manage wet soils and grow plants on constructed mounds
-3500|45|31|Urban Uruk|Southern Mesopotamia supports a large urban center with specialized crafts and long-distance exchange
-3200|45|31|Early writing|Uruk scribes use clay tablets to track quantities, labor and goods
-3100|31|26|Egyptian unification|Royal imagery associated with Narmer reflects the consolidation of power along the Nile
-2700|-77|-11|Caral in Peru|People in the Supe Valley build monumental platforms and sunken plazas
-1750|44|33|Hammurabi’s laws|A carved stele presents judgments that illuminate power and social distinctions in Babylon
-1500|25|35|Minoan maritime trade|Palace centers on Crete exchange pottery, metals and other goods across the eastern Mediterranean
-1200|36|36|Bronze Age upheaval|Several eastern Mediterranean states collapse as trade networks fracture. Causes vary by region
-1100|35|34|Phoenician seafaring|Cities on the Levantine coast develop extensive Mediterranean trading networks
-800|10|37|Carthage emerges|Phoenician settlers establish a trading center on the North African coast
-600|84|27|Ganges cities|Growing towns and states reshape trade and political life in northern India
-508|23.7|38|Athenian reforms|Cleisthenes reorganizes civic participation. Citizenship remains restricted
-480|23.5|38|Battle of Salamis|A Greek coalition defeats a Persian fleet in the straits near Athens
-146|10|37|Rome destroys Carthage|The Third Punic War ends and Rome consolidates its western Mediterranean power
-138|109|34|Zhang Qian travels west|A Han diplomatic mission helps expand knowledge of Central Asia at the Chinese court
79|14.5|40.75|Pompeii buried|Vesuvius buries Roman towns and preserves streets, workshops and domestic life
224|50|29|Sasanian rule begins|Ardashir defeats the Parthian king and establishes a dynasty centered in Iran
320|85|26|Gupta state expands|A dynasty in northern India builds influence through military campaigns and alliances
400|38|14|Aksum and Red Sea trade|The kingdom links the Ethiopian highlands to trading communities across the Red Sea
476|12|44|Western Roman rule ends|Odoacer deposes Romulus Augustulus in Italy. The eastern empire continues
600|-79|-7|Moche craftsmanship|North coast Peruvian workshops produce elaborate ceramics and metalwork
618|109|34|Tang dynasty begins|Chang’an becomes a major center of government, commerce and cultural exchange
800|6|51|Charlemagne’s empire|Charlemagne rules much of western Europe and receives an imperial crown in Rome
802|104|13|Khmer kingship|Jayavarman II is traditionally associated with the founding of the Angkorian state
1001|20|11|Lake Chad trade|Kanem’s rulers draw wealth from routes joining the Sahel and North Africa
1066|0.5|51|Norman conquest|William defeats Harold at Hastings and reshapes landholding in England
1150|105|13|Angkor Wat|Khmer builders construct a vast temple complex under Suryavarman II
1275|31|-20|Great Zimbabwe|Stone enclosures reflect a powerful inland center linked to Indian Ocean trade
1280|174|-41|Settlement of Aotearoa|Polynesian voyagers settle New Zealand, founding communities ancestral to Māori
1521|-99|19|Fall of Tenochtitlan|Spanish forces and Indigenous allies take the Mexica capital after a prolonged siege
1526|77|29|Mughal Empire begins|Babur’s victory at Panipat establishes a new dynasty in northern India
1776|-75|40|US independence declared|Representatives of thirteen British colonies adopt the Declaration of Independence in Philadelphia
1822|-46|-23|Brazilian independence|Pedro declares Brazil independent of Portugal. Slavery continues for decades
1896|39|14|Battle of Adwa|Ethiopian forces defeat an invading Italian army and defend their independence
1945|132|34|Hiroshima|The United States drops an atomic bomb on Hiroshima, beginning the use of nuclear weapons in war
1994|28|-26|South African elections|South Africa holds its first national election with universal adult suffrage
2003|-77|39|Human Genome Project|An international collaboration announces completion of its human genome reference sequence
`)
extend(1,`
3.4e9|119|-21|Stromatolite reefs|Layered structures in Western Australia record the growth of ancient microbial mats
2.7e9|30|-26|Microbial shallows|South African carbonate platforms preserve extensive layered microbial communities
1.9e9|-89|48|Gunflint microbes|Ontario chert preserves microscopic filaments and spheres in fine detail
1.6e9|117|40|Complex cells|Decorated microfossils from northern China suggest early cells with internal organization
1.05e9|-80|73|Red algae|Bangiomorpha in Arctic Canada shows specialized cells within multicellular filaments
800e6|-139|65|Armored microbes|Yukon fossils preserve tiny mineral scales made by single-celled organisms
750e6|-112|36|Shelled protists|Grand Canyon rocks contain vase-shaped shells resembling those of modern amoebae
558e6|40|65|Dickinsonia|Molecular traces in White Sea fossils support an animal identity for this flat organism
555e6|40|65|Kimberella grazing|Fan-shaped scratches suggest animals scraped food from microbial mats in Russia
550e6|17|-27|Cloudina reefs|Namibian fossils show early animals building reefs with mineral tubes
539e6|-55|47|Burrowing animals|Complex tunnels at Fortune Head mark a change in how animals disturbed seafloor sediment
518e6|103|25|Early vertebrates|Fish-like Haikouichthys in China preserves muscle blocks along its body
515e6|138|-36|Trilobite eyes|Australian fossils preserve compound eyes that gave marine arthropods detailed vision
508e6|-116|51|Burgess Shale|Burial in mud preserves delicate bodies of Cambrian animals in British Columbia
505e6|-113|39|Swimming predators|Utah fossils reveal large radiodonts with grasping appendages
480e6|-6|30|Fezouata seas|Moroccan fossils show Cambrian survivors living alongside newer marine groups
470e6|-65|-24|Land plant spores|Argentine spores provide evidence of early plants colonizing land
460e6|-85|36|Marine diversification|Brachiopods and other filter feeders diversify across North American shelf seas
445e6|-5|31|Ordovician extinction|Glaciation and changing sea levels disrupt marine communities worldwide
435e6|104|29|Armored fishes|Chinese deposits reveal diverse early jawed fishes with protective plates
425e6|-3|52|Cooksonia|Small branching plants in Wales bear spore capsules at their tips
420e6|-76|43|Sea scorpions|Large aquatic arthropods inhabit shallow environments across ancient New York
407e6|-3|57|Rhynie ecosystem|Scottish silica deposits preserve land plants and fungi living together
390e6|-74|42|Early forests|Root systems in New York reveal complex forests well before modern trees
383e6|126|-18|Gogo reef fish|Australian reef deposits preserve fish embryos indicating live birth
372e6|6|51|Devonian reef crisis|Oxygen loss and other environmental shifts devastate tropical reef builders
365e6|-22|73|Early tetrapods|Acanthostega in Greenland has digits on limbs adapted to water
358e6|-106|38|Hangenberg crisis|Major fish lineages disappear near the end of the Devonian
330e6|-3|55|Shark diversity|Scottish limestone records a variety of sharks and their relatives
315e6|-64|46|Early amniotes|Hylonomus remains in Nova Scotia tree trunks document early reptiles
310e6|-88|41|Coal swamp forests|Illinois fossils reveal giant relatives of modern club mosses
305e6|3|46|Giant flying insects|Meganeura in France develops wings spanning over half a meter
290e6|-99|34|Sail-backed predators|Dimetrodon hunts in Texas long before dinosaurs appear
280e6|-49|-25|Glossopteris forests|Tongue-shaped leaves link southern Brazil to forests across Gondwana
260e6|22|-32|Therapsid communities|South African rocks preserve mammal relatives with increasingly specialized teeth
250e6|25|-31|Lystrosaurus recovery|A tusked herbivore becomes abundant after the Permian extinction
245e6|117|31|Early ichthyosaurs|Marine reptiles adapt to swimming in ancient seas covering China
240e6|9|46|Long-necked reptiles|Tanystropheus hunts in coastal waters recorded near the Swiss–Italian border
225e6|-111|35|Petrified forests|Arizona river sediments bury large conifers that later turn to stone
215e6|-52|-30|Small mammal relatives|Brazilian fossils document changes to jaw joints near the origin of mammals
210e6|10|46|Early pterosaurs|Italian fossils show reptiles capable of powered flight
201e6|-64|45|Triassic extinction|Many large reptile groups disappear as massive eruptions disrupt climate
190e6|28|-29|Dinosaur nesting|Eggs and embryos at South African nesting grounds reveal early dinosaur reproduction
183e6|9|49|Jurassic marine reptiles|Oxygen-poor sediments in Germany preserve outlines of streamlined ichthyosaurs
170e6|-6|57|Skye trackways|Large dinosaurs leave footprints in Scottish coastal lagoons
160e6|119|41|Gliding mammals|Fossils in China preserve membranes stretched between limbs for gliding
155e6|-105|39|Stegosaurus|Plate-backed herbivores browse low vegetation in western North America
149e6|11|49|Archaeopteryx|German limestone preserves flight feathers alongside teeth and a long bony tail
130e6|0|39|Early flowering plants|Aquatic plants in Spanish deposits illuminate early flowering plant evolution
125e6|121|42|Four-winged Microraptor|Long feathers on both legs and arms form aerodynamic surfaces
115e6|145|-39|Polar dinosaurs|Victorian fossils show small dinosaurs thriving through long periods of seasonal darkness
110e6|-111|57|Armored dinosaur skin|Borealopelta in Alberta preserves armor and traces of body coloration
99e6|97|26|Amber forests|Myanmar amber traps insects and other small animals in tree resin
95e6|-5|31|Spinosaurus|Long jaws and conical teeth help this North African dinosaur catch fish
90e6|-69|-39|Patagonian giants|Argentina’s giant titanosaurs reach extraordinary body sizes
85e6|-100|39|Western Interior Sea|Kansas chalk records marine reptiles and large predatory fish far inland
75e6|-112|51|Horned dinosaurs|Alberta floodplains support diverse herbivores with elaborate skull ornaments
71e6|104|44|Gobi nesting grounds|Mongolian fossils preserve dinosaurs brooding eggs beneath feathered arms
67e6|-106|47|Tyrannosaurus|Massive predators share Montana landscapes with Triceratops
65e6|-105|39|Mammals rebound|Colorado fossils record increasing mammal size after the asteroid impact
60e6|-73|11|Titanoboa|An enormous snake inhabits tropical wetlands in Colombia
56e6|-109|44|Early horses|Small hoofed mammals appear in Wyoming during rapid global warming
52e6|-110|42|Early bats|Wyoming skeletons reveal mammals already capable of powered flight
47e6|9|50|Messel forests|German lake sediments preserve primates and insects from a warm forest
40e6|-75|-7|South American monkeys|Peruvian teeth suggest an early connection with African primates
37e6|30|29|Walking to swimming|Egyptian whale skeletons retain tiny hind limbs despite fully aquatic lives
30e6|30|29|Fayum primates|Egyptian fossils illuminate the ancestry of Old World monkeys and apes
23e6|-80|9|Giant sharks|Large serrated teeth document the rise of giant marine predators
18e6|34|0|East African apes|Kenyan fossils reveal tailless apes moving along forest branches
15e6|-116|45|Volcanic forest burial|Ash preserves diverse temperate forest plants in Idaho
12e6|-98|42|Ashfall mammals|Nebraska ash beds preserve rhinoceroses gathered around a waterhole
10e6|-71|-12|Giant caimans|Enormous crocodilians dominate western Amazonian wetlands
8e6|72|33|Grassland expansion|Tooth chemistry in Pakistan records herbivores shifting toward tropical grasses
6e6|-69|-34|Terror birds|Large flightless predators stalk open habitats in South America
3e6|-80|9|American interchange|A land connection allows mammals to spread between the Americas
2e6|37|-3|Early elephants|East African basins preserve several elephant relatives living side by side
1e6|114|-32|Giant kangaroos|Short-faced kangaroos browse Australian vegetation during the Pleistocene
300000|1|52|Straight-tusked elephants|Giant elephants inhabit Britain during warm intervals between glaciations
50000|14|46|Cave bears|European caves preserve generations of bears that sheltered there in winter
30000|129|65|Woolly rhinoceroses|Thick coats help grazing rhinoceroses survive the Siberian steppe
15000|-70|-52|Giant ground sloths|Patagonian caves preserve hair and dung from large extinct herbivores
12000|-8|53|Giant deer|Irish lake deposits preserve deer with exceptionally broad antlers
600|172|-43|Loss of moa|Hunting drives New Zealand’s flightless moa to extinction over a short interval
`)
extend(2,`
4.5e9|0|0|Moon formation|A giant impact likely sends material into orbit that gathers into the Moon
4.03e9|-116|65|Acasta gneiss|Canadian rocks preserve some of the oldest known intact continental crust
3.8e9|-50|65|Isua rocks|Greenland preserves deeply altered volcanic and sedimentary rocks from early Earth
3.55e9|31|-26|Barberton greenstones|Ancient lava and sediment accumulate in what becomes southern Africa
3.48e9|119|-21|Pilbara hot springs|Silica deposits in Australia suggest hot springs on exposed land
3.26e9|31|-26|Barberton impact|Tiny molten droplets record debris thrown out by a giant asteroid strike
3.2e9|118|-21|Early crustal motion|Magnetic signals in ancient Australian rocks suggest large horizontal movements
3e9|28|-27|Pongola glaciation|South African sediments preserve possible traces of very early ice
2.9e9|28|-26|Witwatersrand basin|Rivers concentrate gold in gravel beds on the Kaapvaal craton
2.75e9|121|-29|Yilgarn volcanism|Lava and sediment build greenstone belts in Western Australia
2.7e9|-79|48|Abitibi belt|Volcanic activity builds crust across parts of Ontario and Quebec
2.5e9|118|-23|Banded iron formations|Iron-rich layers accumulate in the Hamersley Basin of Australia
2.45e9|-83|46|Huronian ice|Glacial debris accumulates along the margins of the ancient Canadian Shield
2.22e9|119|-25|Yarrabubba impact|An asteroid shocks minerals in Western Australia, leaving a datable impact record
2.06e9|29|-25|Bushveld intrusion|Magma cools underground into layered rocks rich in platinum group metals
2.02e9|27|-27|Vredefort impact|An enormous collision deforms crust beneath modern South Africa
1.88e9|-91|47|Superior iron ranges|Iron deposits accumulate on continental shelves around the future Great Lakes
1.85e9|-81|47|Sudbury impact|An impact melts Canadian crust and helps concentrate nickel and copper
1.8e9|-105|58|Trans-Hudson collision|Ancient continental blocks join to form much of northern Laurentia
1.7e9|-112|36|Grand Canyon basement|Collision and deep burial reshape volcanic rocks into schist in Arizona
1.58e9|136|-31|Gawler volcanism|Silica-rich eruptions cover large areas of South Australia
1.47e9|-114|48|Belt Basin|Thick mud and sand layers accumulate in western North America
1.1e9|-90|47|Midcontinent Rift|Continental stretching generates thick lava flows around Lake Superior
1.05e9|-74|44|Grenville mountains|Continental collision forms mountains along eastern North America
900e6|32|-16|Southern African belts|Crustal deformation reshapes parts of southeastern Africa during supercontinent assembly
800e6|115|-28|Rodinia breaks apart|Continental stretching opens basins along the margins of Australia
750e6|-82|37|Laurentian rifting|Ancient crust stretches along the future Appalachian margin
635e6|138|-32|Marinoan thaw|Carbonate beds overlie glacial deposits as widespread ice retreats
600e6|35|24|Arabian–Nubian Shield|Island arcs join through collisions in northeast Africa and Arabia
580e6|-53|47|Gaskiers ice|Glaciers deposit sediment in what becomes Newfoundland
550e6|-42|-20|Gondwana assembles|Mountain belts connect the future African and South American margins
520e6|-63|48|Iapetus Ocean|An ocean separates Laurentia from neighboring continental blocks
505e6|-116|51|Canadian shelf collapse|Underwater mud flows bury organisms near a steep submarine escarpment
485e6|-112|37|Laurentian seas|Warm shallow seas deposit carbonates across western North America
465e6|-73|44|Taconic collision|An island arc collides with Laurentia and raises early Appalachian mountains
450e6|8|24|Saharan ice|Ice sheets cross North Africa when it lies near the South Pole
425e6|8|62|Caledonian mountains|Baltica and Laurentia converge as the Iapetus Ocean closes
400e6|-68|45|Acadian uplift|Terranes collide with eastern North America and feed sediment into nearby basins
380e6|126|-18|Canning Basin reefs|Massive limestone reefs grow along an Australian basin margin
350e6|-4|50|Variscan convergence|The ocean between Gondwana and Laurussia narrows across western Europe
320e6|-81|38|Appalachian collision|Africa presses into eastern North America and folds thick sedimentary layers
310e6|-2|54|Coal measures|Repeated flooding and burial preserve peat in northern England
290e6|59|57|Ural Mountains|Collision between continental blocks closes an ocean along eastern Europe
280e6|24|-32|Karoo glacial deposits|Melting ice leaves debris across southern Africa as Gondwana moves north
260e6|103|26|Emeishan basalts|Large volumes of basalt erupt across southwestern China
252e6|92|66|Siberian Traps|Massive eruptions and intrusions release gases that disrupt the global climate
230e6|12|46|Tethys platforms|Marine carbonates accumulate in the region that becomes the Dolomites
215e6|-69|51|Manicouagan impact|A large asteroid creates a circular structure in Quebec
201e6|-74|41|Atlantic flood basalts|Magma spreads through fractures across several connected continents
183e6|28|-30|Karoo eruptions|Extensive lava flows blanket southern Africa as Gondwana stretches
170e6|46|-19|Madagascar rifting|Madagascar and India begin separating from eastern Africa
155e6|-120|38|Sierra Nevada magma|Subduction feeds magma that cools into granite beneath California
145e6|115|-32|Western Australia separates|Oceanic crust develops as Greater India pulls away from Australia
134e6|-52|-25|Paraná–Etendeka lavas|Basalts spread across what are now Brazil and Namibia
120e6|160|0|Ontong Java Plateau|Vast submarine eruptions build a thick volcanic plateau in the Pacific
105e6|16|34|Africa moves north|Convergence with Eurasia gradually consumes parts of the Tethys Ocean
95e6|-99|39|North American seaway|High seas and crustal subsidence divide North America into two landmasses
83e6|165|-41|Zealandia separates|Seafloor spreading opens the Tasman Sea between Australia and Zealandia
75e6|-106|42|Rocky Mountain uplift|Compression raises deep blocks of crust far inland from the Pacific margin
66e6|74|19|Deccan Traps|Repeated lava flows build a thick basalt pile in western India
66e6|-89|21|Chicxulub crater|An asteroid excavates a vast crater beneath Mexico’s Yucatán region
56e6|-7|57|North Atlantic opening|Greenland separates from northern Europe amid intense volcanism
47e6|-170|32|Hawaiian–Emperor bend|A shift in relative motion changes the direction of the Pacific volcanic chain
40e6|10|46|Alpine collision|Convergence of Africa and Europe thickens crust in the Alps
34e6|165|-77|Antarctic ice expands|Global cooling allows a large persistent ice sheet to develop
28e6|-107|38|La Garita eruption|A huge eruption spreads volcanic ash across Colorado
23e6|169|-44|Alpine Fault|Oblique plate motion begins reshaping New Zealand’s South Island
17e6|-117|46|Columbia River basalts|Flood lavas spread across Oregon, Washington and Idaho
14e6|140|39|Sea of Japan|Back-arc extension separates the Japanese islands from mainland Asia
10e6|40|10|Ethiopian Rift|Crustal extension forms fault-bounded basins in Ethiopia
6e6|-113|27|Gulf of California|Baja California begins moving northwest relative to mainland Mexico
5.96e6|14|37|Mediterranean salt crisis|Restricted Atlantic exchange allows thick salt deposits to form
4.5e6|-159|22|Kauaʻi volcano|Pacific plate motion carries a growing Hawaiian volcano across a hot spot
3e6|-80|9|Isthmus of Panama|Uplift and sedimentation restrict marine exchange between two oceans
2.58e6|-70|60|Quaternary glaciations|Repeated expansion and retreat of northern ice sheets reshape continents
2.08e6|-111|45|Huckleberry Ridge eruption|A major Yellowstone eruption spreads ash across North America
773000|140|35|Magnetic reversal|Earth’s magnetic field switches to its present polarity, recorded in Japanese sediments
74000|99|3|Toba eruption|A major Sumatran eruption spreads ash across southern Asia
50000|-111|35|Meteor Crater|An iron meteorite excavates a crater in the Arizona desert
15000|-119|47|Missoula floods|Repeated ice dam failures carve channels across eastern Washington
7700|-122|43|Mount Mazama|A collapsing volcano creates the basin now filled by Oregon’s Crater Lake
211|118|-8|Tambora eruption|A large Indonesian eruption sends sulfur high into the atmosphere and cools global climate
120|-122.4|37.8|San Francisco earthquake|The San Andreas Fault ruptures along hundreds of kilometers of California
22|96|3|Indian Ocean tsunami|Sudden movement on the Sunda megathrust displaces the seabed off Sumatra
`)
