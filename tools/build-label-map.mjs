// Exact ImageNet labels, never runtime substring matching. Unlisted classes = unknown.
import { writeFile } from 'node:fs/promises';
import vm from 'node:vm';
const source = 'https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/imagenet_classes.js';
const context = { exports: {} }; vm.runInNewContext(await (await fetch(source)).text(), context);
const classes = context.exports.IMAGENET_CLASSES;
const groups = {
  bicycle:'bicycle-built-for-two|mountain bike', car:'cab|convertible|jeep|limousine|minivan|racer|sports car|beach wagon', motorcycle:'moped|motor scooter', airplane:'airliner|warplane', bus:'minibus|school bus|trolleybus', train:'bullet train|electric locomotive|steam locomotive', truck:'garbage truck|pickup|tow truck|trailer truck|moving van', boat:'canoe|catamaran|gondola|lifeboat|speedboat|trimaran|yawl|schooner', traffic_light:'traffic light', bench:'park bench', backpack:'backpack', umbrella:'umbrella', handbag:'purse', tie:'bow tie|Windsor tie', suitcase:'suitcase', skis:'ski', sports_ball:'baseball|basketball|croquet ball|golf ball|ping-pong ball|rugby ball|soccer ball|tennis ball|volleyball', baseball_glove:'ballplayer', skateboard:'skateboard', tennis_racket:'racket', bottle:'beer bottle|wine bottle', plastic_bottle:'pop bottle', water_bottle:'water bottle|water jug', wine_glass:'goblet', cup:'cup', mug:'coffee mug', bowl:'soup bowl|mixing bowl', banana:'banana', apple:'Granny Smith', orange:'orange', broccoli:'broccoli', hot_dog:'hotdog', pizza:'pizza', chair:'folding chair|rocking chair|throne|barber chair', couch:'studio couch', bed:'four-poster|cradle', dining_table:'dining table', toilet:'toilet seat', tv:'television', laptop:'laptop|notebook', mouse:'mouse', remote:'remote control', keyboard:'computer keyboard|typewriter keyboard', cell_phone:'cellular telephone', microwave:'microwave', oven:'stove|Dutch oven', toaster:'toaster', sink:'washbasin', refrigerator:'refrigerator', book:'book jacket', clock:'analog clock|digital clock|wall clock', vase:'vase', teddy_bear:'teddy', hair_drier:'hand blower', wallet:'wallet', glasses:'sunglasses|sunglass', shoes:'running shoe|Loafer', lipstick:'lipstick', flower:'daisy|yellow lady\'s slipper', shell:'conch', towel:'bath towel|paper towel', soap:'soap dispenser', comb:'comb', mirror:'hand glass', watch:'digital watch', necklace:'necklace', mask:'mask', hat:'bonnet|cowboy hat|sombrero|crash helmet', socks:'sock', shirt:'jersey|sweatshirt|cardigan', pants:'jean', belt:'seat belt', slippers:'sandal', plate:'plate', kettle:'teapot|coffeepot', frying_pan:'frying pan|wok', pot:'caldron|Crock Pot', can:'beer glass', jar:'water jug', bread:'French loaf|bagel|pretzel', ice_cream:'ice cream|ice lolly', strawberry:'strawberry', lemon:'lemon', potato:'mashed potato', cucumber:'cucumber', headphones:'headphone', speaker:'loudspeaker', camera:'reflex camera|Polaroid camera', game_controller:'joystick', light_bulb:'spotlight', fan:'electric fan', vacuum_cleaner:'vacuum', washing_machine:'washer', pillow:'pillow', door:'sliding door', window:'window screen|window shade', ruler:'rule', envelope:'envelope', perfume:'perfume', nail_polish:'nail', sponge:'sponge', trash_bin:'ashcan', shopping_bag:'shopping basket', box:'carton|crate', toy_car:'Model T', dice:'dice', safety_pin:'safety pin', acorn:'acorn', feather:'quill', pencil:'pencil', pen:'ballpoint|fountain pen', eraser:'rubber eraser', flashlight:'torch', scissors:'scissors', spoon:'wooden spoon', knife:'cleaver', potted_plant:'pot', cauliflower:'cauliflower'
};
// Avoid misleading associations (e.g. person wearing a glove is not the glove).
delete groups.baseball_glove; delete groups.can; delete groups.nail_polish; delete groups.toy_car; delete groups.cauliflower;
const firstToCategory = new Map();
for (const [id, terms] of Object.entries(groups)) for (const term of terms.split('|')) firstToCategory.set(term, id);
const labels = {}, classIds = {};
for (const [i, label] of Object.entries(classes)) {
  const n = Number(i); let category = firstToCategory.get(label.split(',')[0]);
  if ((n>=7&&n<=24)||(n>=80&&n<=100)||(n>=127&&n<=146)) category='bird';
  if (n>=151&&n<=268) category='dog';
  if (n>=281&&n<=285) category='cat';
  if (n>=294&&n<=297) category='bear';
  if (n===340) category='zebra'; if(n===345)category='cow'; if(n===348)category='sheep';
  if(n===385||n===386)category='elephant';
  if(category) { labels[label]=category; classIds[i]=category; }
}
await writeFile('src/data/label-map.json', JSON.stringify({schemaVersion:1, model:'MobileNet V2 1.0', packageVersion:'2.1.1', source, thresholds:{score:.6,margin:.2}, labels,classIds},null,2)+'\n');
console.log(`${Object.keys(labels).length} labels / ${new Set(Object.values(labels)).size} categories`);
