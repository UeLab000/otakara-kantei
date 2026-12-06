import { appraise, recognitionDecision } from './appraise.js';
import { classify, prepareImage } from './recognize.js';
import { makeCard } from './card.js';
const $=id=>document.getElementById(id), storageKey='rojiura:last:v1', siteUrl='https://uelab000.github.io/otakara-kantei/';
let data,image,current,last,generation=0,animation=null,audio,cardBlob,cardUrl,cardGeneration=0;
const voices=new Set();
function message(text=''){ $('message').textContent=text; }
function stopEffects(){ navigator.vibrate?.(0);for(const voice of voices){try{voice.stop();}catch{}}voices.clear(); }
function stopAnimation(){if(animation){cancelAnimationFrame(animation);animation=null;}stopEffects();}
function show(id){document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!==id);message();window.scrollTo(0,0);const title=$(id).querySelector('h2');title?.focus({preventScroll:true});}
function sound(freq=500){if(!$('sound').checked||!audio||document.hidden)return;try{const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.035,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.12);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.13);voices.add(o);o.onended=()=>voices.delete(o);}catch{}}
function vibrate(p){if($('vibration').checked&&!document.hidden)navigator.vibrate?.(p);}
function save(result){last=result;try{localStorage.setItem(storageKey,JSON.stringify(result));$('previous').hidden=false;}catch{$('previous').hidden=false;message('端末に保存できませんでした。この画面から共有できます。');}}
function restore(){try{const r=JSON.parse(localStorage.getItem(storageKey));if(r&&r.version===1&&typeof r.name==='string'&&Number.isFinite(r.price)&&typeof r.photo==='string'){last=r;$('previous').hidden=false;}}catch{}}
function finishReveal(){stopAnimation();$('result-card').classList.remove('revealing');$('treasure-name').textContent=current.name;$('price').textContent='価格:'+current.price;for(const el of $('result-card').querySelectorAll('.note,.boss,.fiction,.registered'))el.style.opacity='';$('skip').hidden=true;$('result-actions').hidden=false;$('announce').textContent=`登録完了。${current.name}。価格:${current.price}。架空重量${current.weight}。${current.comment}`;}
function renderResult(result,reveal=false){
  stopAnimation();current=result;show('result');$('result-photo').src=result.photo;$('ticket-number').textContent='NO. '+result.id;
  $('series').textContent=result.series;$('treasure-name').textContent=result.name;$('price').textContent='価格:'+result.price;
  $('weight').textContent='架空重量 '+result.weight;$('carriers').textContent=`最大運搬数: ${result.maxCarriers}（架空の運搬設定）`;
  $('description').textContent=result.description;$('analysis').textContent=result.analysis;$('comment').textContent=result.comment;
  $('source-note').textContent=result.source==='fallback'?'用途不明：平均色と画像ハッシュによる架空の登録です。':result.source==='manual'?'あなたが選んだ分類から登録しました。':'端末内の画像認識による推測から登録しました。';
  $('share-x').href='https://x.com/intent/post?'+new URLSearchParams({text:`身近なものが「${result.name}」に。価格:${result.price} / 架空重量${result.weight}\n#路地裏収蔵室 #日常採集`,url:siteUrl});
  $('result-card').classList.remove('revealing');$('result-actions').hidden=false;$('skip').hidden=true;
  if(!reveal||$('short').checked||matchMedia('(prefers-reduced-motion: reduce)').matches){finishReveal();return;}
  $('result-card').classList.add('revealing');$('skip').hidden=false;$('result-actions').hidden=true;$('treasure-name').textContent='';$('price').textContent='価格:—';
  const started=performance.now();let phase=-1;const chars=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(result.name),p=>p.segment):Array.from(result.name);
  const tick=now=>{const t=now-started;
    const next=t<350?0:t<1150?1:t<2000?2:t<2600?3:4;
    if(next!==phase){phase=next;if(phase===0){sound(330);vibrate(10);}if(phase===2){sound(630);vibrate([12,35,18]);}if(phase===4){sound(270);vibrate(15);}}
    if(t>=1150)$('treasure-name').textContent=chars.slice(0,Math.ceil(chars.length*Math.min(1,(t-1150)/Math.min(650,chars.length*35)))).join('');
    if(t>=2000)$('price').textContent='価格:'+Math.round(result.price*Math.min(1,(t-2000)/600));
    if(t>=2600)for(const el of $('result-card').querySelectorAll('.note,.boss,.fiction,.registered'))el.style.opacity='1';
    if(t>=3350){finishReveal();return;}animation=requestAnimationFrame(tick);
  };animation=requestAnimationFrame(tick);
}
function conclude(recognition){generation++;$('scan-photo').parentElement.classList.remove('scanning');const result={...appraise(recognition,image.features,image.seed,data),id:image.seed.slice(0,8).toUpperCase(),photo:image.photo,version:1};renderResult(result,true);save(result);}
function offer(predictions=[],note='候補を選ぶか、未知の珍品として登録してください。'){
  $('work-title').textContent='分類を確認してください';$('work-status').textContent=note;$('choices').hidden=false;$('scan-photo').parentElement.classList.remove('scanning');
  $('candidates').replaceChildren();const decision=recognitionDecision(predictions,data.labelMap);
  for(const p of decision.candidates){const c=data.treasures.categories.find(c=>c.id===p.categoryId);const b=document.createElement('button');b.textContent=c.japaneseName;b.onclick=()=>conclude({categoryId:c.id,manual:true});$('candidates').append(b);}
}
async function recognize(){const token=++generation;$('choices').hidden=true;$('scan-photo').src=image.photo;$('scan-photo').parentElement.classList.add('scanning');show('working');$('work-title').textContent='写っているものを確認中';$('work-status').textContent='認識モデルを準備しています。画像は送信しません。';
  const waiting=setTimeout(()=>{if(token===generation){$('work-status').textContent='少し時間がかかっています。種類を選ぶか、色から登録することもできます。';$('choices').hidden=false;$('candidates').replaceChildren();}},8000);
  let deadline;const timeout=new Promise((_,reject)=>{deadline=setTimeout(()=>reject(new Error('認識が時間内に完了しませんでした。')),45000);});
  try{const predictions=await Promise.race([classify(image.canvas),timeout]);if(token!==generation)return;const decision=recognitionDecision(predictions,data.labelMap);if(decision.automatic)conclude({categoryId:decision.categoryId});else offer(predictions,'認識結果は推測です。候補が違う場合は種類を選び直してください。');}
  catch(e){if(token===generation)offer([],`${e.message} 明るい場所で撮り直すか、種類を選んで続けられます。`);}
  finally{clearTimeout(waiting);clearTimeout(deadline);}
}
async function selectFile(){const file=$('photo').files[0];if(!file)return;const token=++generation;stopAnimation();message('写真を準備しています…');try{const prepared=await prepareImage(file);if(token!==generation)return;image=prepared;$('manual').value='';$('preview').src=image.photo;show('confirm');}catch(e){message(e.message+' 別の写真やJPEG・PNGをお試しください。');}finally{$('photo').value='';}}
async function updateCard(){const token=++cardGeneration;$('share-file').disabled=true;$('share-file').textContent='画像を準備中…';try{const blob=await makeCard(current,current.photo,$('include-photo').checked);if(token!==cardGeneration)return;if(cardUrl)URL.revokeObjectURL(cardUrl);cardBlob=blob;cardUrl=URL.createObjectURL(blob);$('share-image').src=cardUrl;$('share-file').disabled=false;const file=new File([blob],'rojiura-card.png',{type:'image/png'});$('share-file').textContent=navigator.canShare?.({files:[file]})?'この画像を共有する ↗':'この画像を保存する ↓';}catch(e){if(token===cardGeneration)message(e.message);}}
$('photo').addEventListener('change',selectFile);
$('sound').onchange=()=>{if($('sound').checked){try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});}catch{}}else stopEffects();};
$('vibration').onchange=()=>{if(!$('vibration').checked)navigator.vibrate?.(0);};
$('appraise').onclick=()=>{if(data)recognize();else message('鑑定辞書を読み込み中です。少し待ってから、もう一度お試しください。');};$('retry').onclick=recognize;
$('retake').onclick=()=>{generation++;show('home');$('photo').click();};
$('cancel').onclick=()=>{generation++;stopEffects();show('confirm');};
$('fallback').onclick=()=>conclude({});$('manual-go').onclick=()=>{$('manual').value?conclude({categoryId:$('manual').value,manual:true}):message('種類を選んでください。');};
$('skip').onclick=finishReveal;$('previous').onclick=()=>renderResult(last);$('again').onclick=()=>{generation++;stopAnimation();image=null;show('home');};
$('forget').onclick=()=>{try{localStorage.removeItem(storageKey);}catch{}last=null;current=null;$('previous').hidden=true;image=null;show('home');message('この端末の前回結果を削除しました。');};
$('share-preview').onclick=()=>{$('include-photo').checked=false;show('share');updateCard();};$('include-photo').onchange=updateCard;$('share-back').onclick=()=>renderResult(current);
$('share-file').onclick=async()=>{const file=new File([cardBlob],'rojiura-card.png',{type:'image/png'});try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'路地裏収蔵室の登録票'});}else{const a=document.createElement('a');a.href=cardUrl;a.download='rojiura-card.png';a.click();message('登録票を保存しました。Xには画像を手動で添付してください。');}}catch(e){if(e.name!=='AbortError')message('共有できませんでした。画像を長押しして保存することもできます。');}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopEffects();if(animation)finishReveal();}});
restore();
try{const [treasures,fallback,labelMap]=await Promise.all(['treasures','fallback','label-map'].map(async name=>{const r=await fetch(`src/data/${name}.json`);if(!r.ok)throw new Error('辞書を取得できません');return r.json();}));data={treasures,fallback,labelMap};for(const c of [...treasures.categories].sort((a,b)=>a.japaneseName.localeCompare(b.japaneseName,'ja'))){const o=document.createElement('option');o.value=c.id;o.textContent=c.japaneseName;$('manual').append(o);}}
catch{$('appraise').disabled=true;message('鑑定辞書を読み込めませんでした。通信を確認してページを再読み込みしてください。');}
