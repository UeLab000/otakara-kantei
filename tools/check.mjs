import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { appraise,recognitionDecision } from '../src/js/appraise.js';
import { revealFrame,REVEAL_DURATION } from '../src/js/reveal.js';
for(const name of await readdir('src/data'))if(name.endsWith('.json'))JSON.parse(await readFile('src/data/'+name,'utf8'));
const [treasures,fallback,labelMap]=await Promise.all(['treasures','fallback','label-map'].map(async n=>JSON.parse(await readFile(`src/data/${n}.json`,'utf8'))));
const data={treasures,fallback,labelMap}, ids=new Set(treasures.categories.map(c=>c.id));
assert.equal(ids.size,treasures.categories.length);
for(const id of [...Object.values(labelMap.labels),...Object.values(labelMap.classIds)])assert(ids.has(id),`Missing category ${id}`);
const forbidden=/\{[^}]+\}|ポコ|ドルフィン|オリマー|ホコタテ|ピクミン/;
let count=0;
function validate(r){for(const value of Object.values(r))if(typeof value==='string')assert(!forbidden.test(value),`Forbidden text in ${r.name}: ${value}`);for(const key of ['name','type','description','analysis','comment'])assert.equal(typeof r[key],'string');assert(r.price>=Math.ceil(r.baseValue*.85)&&r.price<=Math.floor(r.baseValue*1.15));assert(Number.isInteger(r.price)&&r.weight>=1&&r.maxCarriers>=r.weight);count++;}
const representative=['coffee mug','banana','Granny Smith','orange','broccoli','pizza','cellular telephone','laptop','computer keyboard','mouse','remote control','water bottle','wine bottle','analog clock','vase','backpack','umbrella','running shoe','teapot','frying pan'];
for(const first of representative){const label=Object.keys(labelMap.labels).find(l=>l.split(',')[0]===first);assert(label,first);const predictions=[{className:label,probability:.85},{className:'unknown',probability:.05}];for(let seed=0;seed<30;seed++)validate(appraise({predictions},{},String(seed),data));}
for(const c of treasures.categories)for(let seed=0;seed<c.names.length*3;seed++){const r=appraise({categoryId:c.id,manual:true},{},String(seed),data);validate(r);assert.deepEqual(r,appraise({categoryId:c.id,manual:true},{},String(seed),data));}
for(const color of fallback.parts.colors)for(let seed=0;seed<30;seed++){validate(appraise({predictions:[{className:'unknown',probability:.99}]},{color:color.id},String(seed),data));}
const labels=Object.keys(labelMap.labels);const a=labels[0],b=labels.find(l=>labelMap.labels[l]!==labelMap.labels[a]);
assert(!recognitionDecision([{className:a,probability:.59},{className:b,probability:.1}],labelMap).automatic);
assert(!recognitionDecision([{className:a,probability:.6},{className:b,probability:.6}],labelMap).automatic);
assert(!recognitionDecision([{className:a,probability:.99}],labelMap).automatic);
assert(recognitionDecision([{className:a,probability:.8},{className:b,probability:.1}],labelMap).automatic);
assert.equal(appraise({predictions:[{className:a,probability:.3}]},{},'same',data).source,'fallback');
console.log(`PASS: JSON valid; ${Object.keys(labelMap.labels).length} labels reference ${new Set(Object.values(labelMap.labels)).size}/${ids.size} categories.`);
console.log(`PASS: 20 representative labels + every category + fallback; ${count} appraisals; deterministic output, clean text, price within ±15%.`);
console.log('PASS: low confidence, tie, insufficient alternatives => confirmation/fallback; high confidence + margin => automatic.');
assert(REVEAL_DURATION>=5000&&REVEAL_DURATION<=8000);
for(const [time,phase] of [[0,0],[1300,1],[2450,2],[3150,3],[4400,4],[5350,5],[6250,6]])assert.equal(revealFrame(time).phase,phase);
assert.equal(revealFrame(3450).nameProgress,0);assert.equal(revealFrame(4150).nameProgress,1);
assert.equal(revealFrame(4400).priceProgress,0);assert.equal(revealFrame(5100).priceProgress,1);assert(revealFrame(REVEAL_DURATION).done);
console.log('PASS: 7100ms reveal: recovery → scan → series → name → price → description → boss; bounded text/count progress.');
