// Curated entries use dates of activity, not dates of birth.
const personRows=`
-1750|Hammurabi|Babylon|44|33|His law collection sets out penalties, wages and obligations in Babylonian society.
-1470|Hatshepsut|Thebes|32.6|25.7|Egypt’s pharaoh sends a trading expedition to Punt and records it on her temple walls.
-539|Cyrus the Great|Babylon|44|33|Cyrus takes Babylon, extending Persian rule across Mesopotamia.
-518|Darius I|Persepolis|52.9|29.9|He begins a ceremonial capital where visitors encounter the scale of the Persian Empire.
-500|Confucius|Qufu|117|35.6|His teaching ties good government to education, family duties and personal conduct.
-450|Gautama Buddha|Sarnath|83|25.4|Tradition places his first teaching about suffering and its end here. His dates are debated.
-399|Socrates|Athens|23.7|38|His trial and execution leave later philosophers a question about conscience and civic duty.
-387|Plato|Athens|23.7|38|His Academy makes philosophical debate a shared practice across generations.
-335|Aristotle|Athens|23.7|38|At the Lyceum he pursues systematic inquiry into living things, politics and logic.
-330|Alexander the Great|Persepolis|52.9|29.9|His conquest of the Persian capital opens a new era of exchange across Eurasia.
-260|Ashoka|Kalinga|85.8|20.2|After conquering Kalinga, the Mauryan emperor expresses remorse in his inscriptions.
-221|Qin Shi Huang|Xianyang|108.7|34.3|The first emperor unifies rival states and standardizes weights and written forms.
-218|Hannibal|Western Alps|7|45|The Carthaginian general leads an army over the Alps into Italy. His route remains disputed.
-212|Archimedes|Syracuse|15.3|37.1|His work on buoyancy, levers and geometry survives the Roman capture of his city.
-49|Julius Caesar|Rubicon|12.4|44.1|Caesar crosses into Italy with troops, beginning a civil war that transforms Rome.
-51|Cleopatra VII|Alexandria|29.9|31.2|She ascends the throne of Egypt as rival Roman leaders struggle for power.
-27|Augustus|Rome|12.5|41.9|The Senate grants Octavian the title Augustus, marking the start of imperial rule.
30|Jesus of Nazareth|Galilee|35.5|32.8|His teachings about mercy and the kingdom of God become central to Christianity.
105|Cai Lun|Luoyang|112.5|34.6|Court tradition credits him with reporting improvements in papermaking to the Han emperor.
330|Constantine the Great|Constantinople|29|41|He dedicates a new imperial capital on the Bosporus.
415|Hypatia|Alexandria|29.9|31.2|Her teaching connects philosophy, mathematics and astronomy in late antique Alexandria.
499|Aryabhata|Pataliputra|85.1|25.6|His mathematical astronomy describes Earth turning on its axis.
537|Justinian I|Constantinople|29|41|The emperor dedicates Hagia Sophia as his officials reshape Roman law.
622|Muhammad|Medina|39.6|24.5|The migration from Mecca brings a Muslim community together in Medina and marks the Islamic calendar’s starting point.
690|Wu Zetian|Luoyang|112.5|34.6|She takes the imperial title in her own right and establishes the Zhou dynasty.
800|Charlemagne|Rome|12.5|41.9|His coronation revives an imperial title in western Europe.
820|Al-Khwarizmi|Baghdad|44.4|33.3|His book on solving equations gives algebra its name.
1000|Murasaki Shikibu|Kyoto|135.8|35|Her Tale of Genji explores ambition, loss and intimacy at the Japanese court.
1010|Ferdowsi|Tus|59.5|36.5|The Shahnameh retells Iran’s legendary and royal past in Persian verse.
1020|Ibn al-Haytham|Cairo|31.2|30|His experiments explain how light entering the eye makes vision possible.
1025|Avicenna (Ibn Sina)|Iran|48.5|34.8|His Canon of Medicine organizes medical knowledge for centuries of study.
1080|Omar Khayyam|Isfahan|51.7|32.7|He helps refine a solar calendar and studies cubic equations using geometry.
1187|Saladin|Jerusalem|35.2|31.8|His forces regain Jerusalem after defeating a Crusader army at Hattin.
1206|Genghis Khan|Onon River|109|48|Temüjin unites Mongol groups under his leadership, laying the foundation for an empire.
1235|Sundiata Keita|Upper Niger|-8|12|Oral traditions describe his victory at Kirina as a turning point in the rise of Mali.
1260|Rumi|Konya|32.5|37.9|His Persian poetry uses everyday encounters to explore love and spiritual longing.
1271|Kublai Khan|Khanbaliq|116.4|39.9|He proclaims the Yuan dynasty from the city now known as Beijing.
1275|Marco Polo|Yuan China|116.4|39.9|His later account describes the cities, currencies and trade routes of Kublai Khan’s realm.
1324|Mansa Musa|Cairo|31.2|30|His pilgrimage through Cairo draws attention to the scale of Mali’s gold wealth.
1325|Ibn Battuta|Tangier|-5.8|35.8|He leaves for Mecca on a journey that grows into decades of travel.
1377|Ibn Khaldun|Qalat Ibn Salama|1.1|35.1|His introduction to history asks why social solidarity helps dynasties rise and decline.
1405|Zheng He|Nanjing|118.8|32|His first great fleet sets out toward the trading ports of the Indian Ocean.
1438|Pachacuti|Cusco|-72|-13.5|His reign marks the expansion of Inca power far beyond the Cusco valley.
1446|Sejong the Great|Seoul|127|37.6|He promulgates the Korean alphabet now called Hangul.
1453|Mehmed II|Constantinople|29|41|His army captures the Byzantine capital and makes it an Ottoman center.
1455|Johannes Gutenberg|Mainz|8.3|50|Movable metal type makes it possible to print many copies of a large Bible in Europe.
1492|Christopher Columbus|Bahamas|-74|24|His Atlantic crossing opens sustained European colonization with devastating consequences for Indigenous peoples.
1498|Vasco da Gama|Kozhikode|75.8|11.3|He reaches India by sea around Africa, bringing Portugal into established Indian Ocean networks.
1503|Leonardo da Vinci|Florence|11.3|43.8|His portraits draw on close study of light, anatomy and facial expression.
1512|Michelangelo|Vatican City|12.45|41.9|He completes the monumental frescoes on the Sistine Chapel ceiling.
1517|Martin Luther|Wittenberg|12.6|51.9|His challenge to indulgences helps spark the Protestant Reformation.
1521|Hernán Cortés|Tenochtitlan|-99.1|19.4|Spanish forces and Indigenous allies capture the Mexica capital after a siege.
1526|Babur|Panipat|77|29.4|His victory at Panipat establishes Mughal power in northern India.
1543|Nicolaus Copernicus|Frombork|19.7|54.4|His published model places Earth among the planets orbiting the Sun.
1558|Elizabeth I|London|-0.1|51.5|Her accession begins a reign of religious settlement and expanding ocean trade.
1575|Akbar|Fatehpur Sikri|77.7|27.1|The Mughal emperor creates a space for religious discussion at court.
1600|Tokugawa Ieyasu|Sekigahara|136.5|35.4|His victory prepares the way for more than two centuries of Tokugawa rule.
1601|William Shakespeare|London|-0.1|51.5|Hamlet brings a prince’s private doubts to the public stage.
1610|Galileo Galilei|Padua|11.9|45.4|He observes four moons circling Jupiter, challenging old ideas about the heavens.
1624|Queen Nzinga|Ndongo|14|-9|She takes power in central Africa and uses diplomacy and warfare to resist Portuguese expansion.
1687|Isaac Newton|London|-0.1|51.5|The Principia explains falling bodies and planetary orbits through universal gravitation.
1705|Kangxi Emperor|Beijing|116.4|39.9|His court brings Chinese and European expertise together in astronomy and mapping.
1769|James Watt|Glasgow|-4.3|55.9|His separate condenser patent points toward steam engines that waste less fuel.
1776|Adam Smith|Scotland|-3.2|56|The Wealth of Nations examines how specialization changes productivity.
1776|George Washington|New York|-74|40.7|He leads the Continental Army through a difficult campaign for American independence.
1792|Mary Wollstonecraft|London|-0.1|51.5|She argues that women deserve the education needed to exercise reason independently.
1801|Toussaint Louverture|Saint-Domingue|-72.3|18.6|His constitution affirms the abolition of slavery while retaining formal ties to France.
1804|Napoleon Bonaparte|Paris|2.35|48.9|His civil code reshapes property and family law as he consolidates power.
1819|Simón Bolívar|Boyacá|-73.4|5.5|Victory at Boyacá helps end Spanish control over New Granada.
1836|Charles Darwin|Falmouth|-5.1|50.2|He returns from the Beagle voyage with evidence that later informs natural selection.
1843|Ada Lovelace|London|-0.1|51.5|Her published notes describe how a proposed machine could calculate Bernoulli numbers.
1848|Karl Marx|London|-0.1|51.5|The Communist Manifesto, written with Engels, frames history through class struggle.
1854|Florence Nightingale|Scutari|29|41|She leads nurses caring for wounded soldiers during the Crimean War.
1863|Abraham Lincoln|Washington DC|-77|38.9|The Emancipation Proclamation declares enslaved people in rebelling areas free.
1865|Gregor Mendel|Brno|16.6|49.2|He presents experiments showing predictable patterns of inheritance in peas.
1868|Emperor Meiji|Kyoto|135.8|35|Imperial restoration opens a period of rapid institutional change in Japan.
1885|Louis Pasteur|Paris|2.35|48.9|His team administers a pioneering rabies vaccine after a dog bite.
1893|Kate Sheppard|New Zealand|174.8|-41.3|A petition campaign helps secure women’s voting rights in parliamentary elections.
1898|Marie Curie|Paris|2.35|48.9|She and Pierre Curie announce evidence for polonium and radium.
1905|Albert Einstein|Bern|7.45|46.95|His special theory of relativity changes how physicists understand space and time.
1911|Sun Yat-sen|Nanjing|118.8|32|Revolutionaries elect him provisional president as imperial rule collapses.
1917|Vladimir Lenin|Petrograd|30.3|59.9|He leads the Bolsheviks as they seize power in the Russian capital.
1923|Mustafa Kemal Atatürk|Ankara|32.9|39.9|He becomes the first president of the Republic of Turkey.
1928|Alexander Fleming|London|-0.1|51.5|He notices that a mold inhibits bacterial growth, leading to the discovery of penicillin.
1930|Mahatma Gandhi|Dandi|72.8|20.9|He challenges the British salt monopoly with a march to the coast.
1933|Adolf Hitler|Berlin|13.4|52.5|Appointed chancellor, he dismantles democracy. Nazi rule brings aggressive war and the Holocaust.
1933|Franklin D. Roosevelt|Washington DC|-77|38.9|He launches New Deal programs during the Great Depression.
1937|Joseph Stalin|Moscow|37.6|55.8|His regime intensifies mass arrests and executions during the Great Terror.
1940|Winston Churchill|London|-0.1|51.5|He becomes prime minister as Britain confronts Nazi Germany.
1941|Alan Turing|Bletchley Park|-0.7|52|His wartime work forms part of a wider career that shapes modern computing.
1945|Ho Chi Minh|Hanoi|105.8|21|He declares Vietnamese independence as Japanese occupation ends.
1948|Eleanor Roosevelt|Paris|2.35|48.9|She chairs the UN commission that helps draft the Universal Declaration of Human Rights.
1949|Mao Zedong|Beijing|116.4|39.9|He proclaims the People’s Republic of China after years of civil war.
1952|Rosalind Franklin|London|-0.1|51.5|Her work with Raymond Gosling produces an X-ray image crucial to understanding DNA.
1957|Kwame Nkrumah|Accra|-0.2|5.6|He leads Ghana into independence and advocates African unity.
1963|Martin Luther King Jr.|Washington DC|-77|38.9|He addresses the March on Washington demanding racial equality and economic justice.
1969|Neil Armstrong|Kennedy Space Center|-80.65|28.6|He becomes the first person to walk on the Moon. The marker shows the Florida launch site.
1977|Wangari Maathai|Nairobi|36.8|-1.3|She founds the Green Belt Movement, linking tree planting to women’s livelihoods.
1989|Tim Berners-Lee|CERN|6.05|46.2|He proposes a linked information system that becomes the World Wide Web.
1994|Nelson Mandela|Pretoria|28.2|-25.7|He is inaugurated after South Africa’s first national election with universal adult suffrage.
`.trim().split('\n').map(line=>{
 const [v,name,place,x,y,story]=line.split('|')
 const existing=library[0].find(r=>r[1]===name)
 const row=[+v,name,+x,+y,story,place]
 if(existing)existing[1]=name==='Cyrus the Great'?'Cyrus defeats Astyages':'Alexander crosses the Hellespont'
 return row
})
const people100=personRows.slice().sort((a,b)=>a[0]-b[0])
// Extend coverage of modern history while retaining the early archive.
const events100=library[0].filter(r=>r[0]>=-50000&&!['Moche craftsmanship','Lake Chad trade','Mongols enter Central Asia','Fall of Persepolis','Mongols take Baghdad','Napoleon invades Russia'].includes(r[1]))
const additionalEvents=`
-490|23.97|38.1|Battle of Marathon|An Athenian-led force repels a Persian landing on the plain of Marathon
-431|23.7|38|Peloponnesian War|Athens and Sparta enter a prolonged struggle that reshapes the Greek world
1054|29|41|East–West Schism|Mutual excommunications in Constantinople become a landmark in the separation of Latin and Greek churches
1215|-0.56|51.44|Magna Carta|At Runnymede, rebellious barons force King John to accept limits on royal power
1453|29|41|Fall of Constantinople|Ottoman forces capture the city, bringing the Byzantine Empire to an end
1517|12.6|51.9|Protestant Reformation|Luther’s challenge to indulgences spreads in print and divides western Christianity
1648|7.6|51.96|Peace of Westphalia|Treaties negotiated at Münster and Osnabrück end the Thirty Years’ War
1807|-0.1|51.5|Britain abolishes the slave trade|Parliament outlaws the British trade in enslaved people. Slavery itself continues
1861|-79.87|32.75|American Civil War|Firing on Fort Sumter begins a war rooted in slavery and secession
1917|30.3|59.9|Russian Revolution|Two revolutions topple the monarchy and bring the Bolsheviks to power
1945|-122.4|37.8|United Nations Charter|Representatives sign the UN Charter in San Francisco after years of global war
1948|2.3|48.9|Universal Declaration of Human Rights|The UN General Assembly adopts a common statement of human rights in Paris
1949|116.4|39.9|People’s Republic of China|Communist victory on the mainland transforms the political map of East Asia
1962|-82.4|23.1|Cuban Missile Crisis|Soviet missiles in Cuba bring two nuclear powers close to war before a negotiated withdrawal
1989|13.38|52.52|Fall of the Berlin Wall|Crowds cross checkpoints as East Germany opens its border, paving the way for reunification
1991|37.6|55.8|Dissolution of the Soviet Union|The Soviet Union breaks apart into fifteen independent states
2015|2.44|48.94|Paris Agreement|Countries agree to work together to limit global warming
`
function records(text){return text.trim().split('\n').map(l=>{const [v,x,y,t,s,p]=l.split('|');return [+v,t,+x,+y,s+'.',p]})}
const modernEvents=records(additionalEvents)
events100.push(...modernEvents)
events100.sort((a,b)=>a[0]-b[0])
library[0].push(...modernEvents,...people100)
library[0].sort((a,b)=>a[0]-b[0])
const impacts=records(`
2229000000|118.84|-27.17|Yarrabubba impact|Shock resets mineral clocks in Western Australia. Erosion has erased the original crater rim|Western Australia
2020000000|27.5|-27|Vredefort impact|The collision lifts deep rocks into a central dome. Erosion exposes the roots of a vast crater|South Africa
1850000000|-81.2|46.6|Sudbury impact|A sheet of molten rock cools and concentrates nickel and copper in the basin|Ontario, Canada
215000000|-68.7|51.38|Manicouagan impact|The impact melts bedrock. A ring of water now surrounds the central uplift|Québec, Canada
66000000|-89.52|21.3|Chicxulub crater|Debris blocks sunlight, disrupting food webs worldwide. Non-avian dinosaurs and many marine species die out|Yucatán, Mexico
35700000|111.2|71.65|Popigai impact|Extreme pressure transforms graphite in the target rocks into tiny diamonds|Siberia, Russia
35500000|-76.02|37.28|Chesapeake Bay impact|A shallow ocean strike shatters coastal rocks. Sediments bury the crater beneath the lower bay|Virginia, USA
14800000|10.49|48.88|Ries impact|Impact melt mixes with shattered rock. Centuries later, builders use this stone in Nördlingen|Bavaria, Germany
50000|-111.02|35.03|Meteor Crater|An iron meteorite blasts a bowl over a kilometer across into the desert plateau|Arizona, USA
`)
for(const r of impacts){
 const i=library[2].findIndex(x=>x[1]===r[1])
 if(i>=0)library[2][i]=r
 else library[2].push(r)
}
library[2].sort((a,b)=>b[0]-a[0])
const marine=records(`
3400000000|119|-21|Stromatolite reefs|Successive layers of sediment record the work of microbial mats in shallow water|Pilbara
2700000000|30|-26|Microbial shallows|Wrinkled communities of microbes build layered surfaces where waves wash across the platform|South Africa
1900000000|-89|48|Gunflint microbes|Microscopic chains and spheres survive in silica. Their shapes offer clues to early microbial communities|Lake Superior
1600000000|117|40|Complex cells|Large, ornamented microfossils suggest cells with complex interiors. Their living appearance is speculative|Northern China
1050000000|-80|73|Red algae|Bangiomorpha forms filaments with specialized cells, evidence for division of labor within one organism|Arctic Canada
810000000|-139|65|Scales in miniature|Tiny mineral scales protect single cells long before large animals grow shells|Yukon
750000000|-112|36|Shelled protists|Vase-shaped fossils once housed single cells resembling modern shelled amoebae|Grand Canyon
650000000|17|-20|Light through the ice|During a great glaciation, thin ice or open water may have allowed algae to keep harvesting light|Namibia
575000000|-53|47|Ediacaran communities|Branching fronds rise from the deep seabed. Their repeated patterns resemble leaves, far below sunlight|Newfoundland
558000000|40|65|Dickinsonia|This flattened, ribbed organism leaves impressions in microbial mats. Preserved molecules support its animal identity|White Sea
555000000|40|65|Kimberella grazing|Fans of scratches suggest that a soft-bodied animal scraped food from the seafloor|White Sea
550000000|17|-27|Cloudina reefs|Small animals make nested mineral tubes. Their colonies help build some of the earliest animal reefs|Namibia
539000000|-55|47|Burrowing animals|Branching tunnels mark a shift from grazing on top of the seabed to probing beneath it|Fortune Head
525000000|111|60|Sponge cities|Cup-shaped archaeocyaths grow together with microbes, creating shelter in early Cambrian reefs|Siberian platform
518000000|103|25|Early vertebrates|Haikouichthys swims by flexing a body lined with muscle segments. Its delicate outline survives in mud|Chengjiang
515000000|138|-36|Trilobite eyes|A mosaic of lenses gives an arthropod many views of a seafloor full of movement|South Australia
505000000|-116|51|Five eyes and a claw|Opabinia swims with lateral flaps and reaches toward food with a flexible, claw-tipped proboscis|Burgess Shale
508000000|-116|51|Anomalocaris|A pair of curved appendages sweeps prey toward a circular mouth. This swimmer is a giant among its neighbors|British Columbia
460000000|-85|36|Marine diversification|Stalked crinoids lift feathery arms into currents to catch drifting food. Filter feeders fill the shallow seas|North American shelf
455000000|-74|45|A chambered shell|Straight-shelled cephalopods regulate buoyancy with chambers of gas and fluid, hunting above the seabed|Laurentian seas
`)
marine.forEach((r,i)=>{
 const j=library[1].findIndex(x=>x[1]===r[1])
 if(j>=0)library[1][j]=r
 else library[1].push(r)
 const img=247+i,age=r[0]/1e6
 wetScenes.add(img);datesByArt[img]=age
 places[1].push({img,lo:age,hi:age,title:r[1],story:r[4],area:'Ancient seas',place:r[5],point:r.slice(2,4)})
 sceneSound.set(img,{url:'ambience/'+img+'.m4a',label:'Underwater ambience'})
})
library[1].sort((a,b)=>b[0]-a[0])
// Each biography uses a dedicated image and a spoken caption.
const portraits=new Map(personRows.map((r,i)=>{
 const img=267+i
 sceneSound.set(img,{url:'voice/bio'+i+'.mp3',label:'Narrated biography · synthetic voice',once:true})
 return [r[1],{img,place:r[5],point:r.slice(2,4),area:'Historical figure',lo:r[0],hi:r[0],title:r[1],story:r[4],portrait:true}]
}))
const shelves=[
 ['People',0,people100],['Events',0,events100],['Impacts',2,impacts],['Early seas',1,marine]
]
function drawImpact(c,x,y,size){
 c.save()
 const r=size*.12
 const light=c.createRadialGradient(x,y,0,x,y,r)
 light.addColorStop(0,'#ffffe0');light.addColorStop(.13,'#ffce62');light.addColorStop(.44,'#ff642aad');light.addColorStop(1,'#ff411000')
 c.fillStyle=light;c.fillRect(x-r,y-r,2*r,2*r)
 for(const k of [.28,.62,.97]){
  c.strokeStyle=k<.3?'#fffbd1':'#ffcb7caa';c.lineWidth=Math.max(1,size*.003)
  c.beginPath();c.arc(x,y,r*k,0,2*Math.PI);c.stroke()
 }
 c.restore()
}
for(const s of portraits.values()){
 datesByArt[s.img]=s.lo
 places[0].push(s)
}
