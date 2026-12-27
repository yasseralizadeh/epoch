// Sound follows the activity shown in each modern scene.
const modernTracks={
 15:"Steam locomotive passing",16:"Cars passing on a city street",17:"Downtown pedestrian crowd",
 69:"London street and passing bus",70:"Avenue traffic",71:"City traffic below the skyline",
 72:"Urban traffic along the waterfront",73:"Metropolitan street ambience",
 220:"Streetcar passing and passengers",221:"Manhattan construction machinery",
 222:"Aircraft factory machinery",223:"Electronics workbench clicks",
 224:"Visitors and footsteps in Berlin",225:"Sydney ferry engine and passengers"
};
for(const [id,label] of Object.entries(modernTracks)){
 sceneSound.set(Number(id),{url:'modern-audio/'+id+'.m4a?v=19',label});
}
