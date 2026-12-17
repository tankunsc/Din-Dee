// Din-Dee plant data
// min = water when moisture drops below this %
// max = stop watering at this %
// Scale: 0% = sensor in dry air, 100% = sensor in water (after calibration)
// g = watering group (see GROUPS).
// rate = how fast soil dries in the fast demo simulation (every 2 seconds).
// perHour = roughly how many % the soil dries per hour in real life (used to make the sample history).

const GROUPS={
  desert:{label:'Desert',rate:.16,perHour:.15,desc:'Cacti and succulents. Let the soil dry out fully.'},
  dry:{label:'Dry-lover',rate:.26,perHour:.22,desc:'Tough plants that rot if kept wet.'},
  mod:{label:'Moderate',rate:.4,perHour:.5,desc:'Most foliage plants and herbs. Top of soil dries, then water.'},
  moist:{label:'Moist',rate:.55,perHour:.7,desc:'Wilts quickly when dry. Keep evenly damp.'},
  wet:{label:'Wet-lover',rate:.7,perHour:.9,desc:'Never let these dry out.'}
};

const DB = [
 {id:'cactus',en:'Cactus',th:'กระบองเพชร',sci:'Cactaceae',g:'desert',min:5,max:30,light:'Full sun',icon:'cactus',tip:'Water deeply, then wait until the soil is completely dry. Needs a fast-draining cactus mix.'},
 {id:'echeveria',en:'Echeveria',th:'กุหลาบหิน',sci:'Echeveria spp.',g:'desert',min:10,max:35,light:'Full sun to bright light',icon:'succulent',tip:'Use a wet-then-dry cycle. Soft, see-through leaves mean too much water.'},
 {id:'aloe',en:'Aloe vera',th:'ว่านหางจระเข้',sci:'Aloe vera',g:'desert',min:10,max:35,light:'Bright light, some sun',icon:'succulent',tip:'Thin, curling leaves mean it is thirsty. Mushy leaves mean overwatering.'},
 {id:'adenium',en:'Desert rose',th:'ชวนชม',sci:'Adenium obesum',g:'desert',min:10,max:35,light:'Full sun',icon:'flower',tip:'Flowers best with lots of sun and a dry spell between waterings.'},
 {id:'snake',en:'Snake plant',th:'ลิ้นมังกร',sci:'Dracaena trifasciata',g:'dry',min:15,max:40,light:'Low to bright indirect',icon:'grass',tip:'One of the hardest plants to kill, except by overwatering. Root rot is the main risk.'},
 {id:'zz',en:'ZZ plant',th:'กวักมรกต',sci:'Zamioculcas zamiifolia',g:'dry',min:15,max:40,light:'Low to bright indirect',icon:'sprout',tip:'Stores water in thick roots. Every 2–3 weeks is usually enough.'},
 {id:'jade',en:'Jade plant',th:'',sci:'Crassula ovata',g:'dry',min:15,max:40,light:'Bright light, some sun',icon:'succulent',tip:'Let the soil dry before watering. Wrinkled leaves mean it needs water.'},
 {id:'bougain',en:'Bougainvillea',th:'เฟื่องฟ้า',sci:'Bougainvillea spp.',g:'dry',min:20,max:45,light:'Full sun',icon:'flower',tip:'Slightly dry soil helps it flower. Too much water gives leaves but few flowers.'},
 {id:'pothos',en:'Golden pothos',th:'พลูด่าง',sci:'Epipremnum aureum',g:'mod',min:30,max:60,light:'Low to bright indirect',icon:'heart',tip:'Very forgiving. Drooping leaves mean it is thirsty and recovers fast after watering.'},
 {id:'monstera',en:'Monstera',th:'มอนสเตอร่า',sci:'Monstera deliciosa',g:'mod',min:35,max:60,light:'Bright indirect',icon:'leaf',tip:'Water when the top 2–3 cm of soil is dry. Yellow lower leaves often mean too wet.'},
 {id:'philo',en:'Philodendron',th:'ฟิโลเดนดรอน',sci:'Philodendron spp.',g:'mod',min:35,max:60,light:'Medium to bright indirect',icon:'heart',tip:'Likes airy, chunky soil that drains well but holds some moisture.'},
 {id:'rubber',en:'Rubber plant',th:'ยางอินเดีย',sci:'Ficus elastica',g:'mod',min:30,max:55,light:'Bright indirect',icon:'leaf',tip:'Let the top layer dry between waterings. Dropping leaves can mean too much water.'},
 {id:'fiddle',en:'Fiddle-leaf fig',th:'ไทรใบสัก',sci:'Ficus lyrata',g:'mod',min:35,max:60,light:'Bright indirect, some sun',icon:'tree',tip:'Dislikes change. Keep watering steady and the pot in the same spot.'},
 {id:'spider',en:'Spider plant',th:'เศรษฐีเรือนใน',sci:'Chlorophytum comosum',g:'mod',min:35,max:60,light:'Medium to bright indirect',icon:'grass',tip:'Brown tips often come from tap-water minerals or very dry soil.'},
 {id:'aglaonema',en:'Chinese evergreen',th:'อโกลนีมา',sci:'Aglaonema spp.',g:'mod',min:35,max:60,light:'Low to medium indirect',icon:'leaf',tip:'Handles low light well. Water when the top of the soil is dry.'},
 {id:'dracaena',en:'Corn plant',th:'วาสนา',sci:'Dracaena fragrans',g:'mod',min:30,max:55,light:'Medium indirect',icon:'grass',tip:'Sensitive to soggy soil. Let the top half dry in cool months.'},
 {id:'pachira',en:'Money tree',th:'',sci:'Pachira aquatica',g:'mod',min:35,max:60,light:'Bright indirect',icon:'tree',tip:'Water thoroughly, then let the top of the soil dry. Needs a pot with drainage.'},
 {id:'orchid',en:'Moth orchid',th:'กล้วยไม้',sci:'Phalaenopsis spp.',g:'mod',min:25,max:50,light:'Bright indirect',icon:'flower',tip:'Usually grown in bark, where soil sensors read low. Silvery roots mean water it.'},
 {id:'anthurium',en:'Anthurium',th:'หน้าวัว',sci:'Anthurium andraeanum',g:'mod',min:40,max:65,light:'Bright indirect',icon:'heart',tip:'Likes humid air and lightly moist, airy soil.'},
 {id:'jasmine',en:'Arabian jasmine',th:'มะลิ',sci:'Jasminum sambac',g:'mod',min:40,max:65,light:'Full sun to part sun',icon:'flower',tip:'Keep lightly moist while flowering. Pots dry fast in hot sun.'},
 {id:'kaffir',en:'Kaffir lime',th:'มะกรูด',sci:'Citrus hystrix',g:'mod',min:35,max:60,light:'Full sun',icon:'tree',tip:'Water well and let it drain. Citrus hates standing water around its roots.'},
 {id:'holybasil',en:'Holy basil',th:'กะเพรา',sci:'Ocimum tenuiflorum',g:'mod',min:40,max:65,light:'Full sun',icon:'herb',tip:'Pinch off flower tips to keep leaves coming. Water when the top of the soil dries.'},
 {id:'chili',en:'Chili pepper',th:'พริก',sci:'Capsicum spp.',g:'mod',min:40,max:65,light:'Full sun',icon:'herb',tip:'Keep evenly moist when flowering and fruiting. Very dry soil makes flowers drop.'},
 {id:'peacelily',en:'Peace lily',th:'เดหลี',sci:'Spathiphyllum spp.',g:'moist',min:45,max:75,light:'Low to medium indirect',icon:'flower',tip:'Droops when thirsty and perks up within hours of watering. Likes moist soil.'},
 {id:'calathea',en:'Calathea',th:'คล้า',sci:'Goeppertia spp.',g:'moist',min:45,max:75,light:'Medium indirect',icon:'leaf',tip:'Keep evenly damp. Curling leaves mean thirst or dry air.'},
 {id:'thaibasil',en:'Thai basil',th:'โหระพา',sci:'Ocimum basilicum var. thyrsiflora',g:'moist',min:45,max:70,light:'Full sun',icon:'herb',tip:'Soil should feel like a wrung-out sponge. Pots in sun may need water daily.'},
 {id:'tomato',en:'Tomato',th:'มะเขือเทศ',sci:'Solanum lycopersicum',g:'moist',min:45,max:75,light:'Full sun',icon:'herb',tip:'Uneven watering causes split fruit. Keep moisture steady.'},
 {id:'lemongrass',en:'Lemongrass',th:'ตะไคร้',sci:'Cymbopogon citratus',g:'moist',min:45,max:75,light:'Full sun',icon:'grass',tip:'Grows fast and drinks a lot in hot weather.'},
 {id:'fern',en:'Boston fern',th:'เฟิร์นบอสตัน',sci:'Nephrolepis exaltata',g:'wet',min:50,max:80,light:'Medium indirect',icon:'fern',tip:'Never let it dry out. Crispy brown fronds mean it got too dry.'},
 {id:'mint',en:'Mint',th:'สะระแหน่',sci:'Mentha spp.',g:'wet',min:50,max:80,light:'Sun to part shade',icon:'herb',tip:'Loves water and spreads fast, so a pot of its own is best.'},
 {id:'bamboo',en:'Lucky bamboo',th:'ไผ่กวนอิม',sci:'Dracaena sanderiana',g:'wet',min:55,max:85,light:'Low to medium indirect',icon:'grass',tip:'Often kept in water. In soil, keep it constantly moist.'}
];
