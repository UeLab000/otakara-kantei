const ink='#e7efdb', paper='#101f29', mint='#c4dfa9', gold='#e5ca91';
function lines(ctx,text,x,y,width,lineHeight,max=5) {
  const output=[];let line='';
  for(const char of text){if(ctx.measureText(line+char).width>width){output.push(line);line='';}line+=char;}if(line)output.push(line);
  output.slice(0,max).forEach((s,i)=>{if(i===max-1&&output.length>max){while(ctx.measureText(s+'…').width>width)s=s.slice(0,-1);s+='…';}ctx.fillText(s,x,y+i*lineHeight);});
  return y+(Math.min(output.length,max)-1)*lineHeight;
}
export async function makeCard(result,photo,includePhoto=true) {
  await document.fonts.ready;
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630;const ctx=canvas.getContext('2d');
  ctx.fillStyle=paper;ctx.fillRect(0,0,1200,630);const glow=ctx.createRadialGradient(180,230,10,420,280,800);glow.addColorStop(0,'#30544c');glow.addColorStop(1,paper);ctx.fillStyle=glow;ctx.fillRect(0,0,1200,630);
  ctx.strokeStyle='#48665a';ctx.lineWidth=2;ctx.strokeRect(28,28,1144,574);
  ctx.fillStyle=mint;ctx.font='bold 24px sans-serif';ctx.fillText('ちいさな星の鑑定船',56,77);ctx.fillStyle='#9eb8a9';ctx.font='15px monospace';ctx.fillText('EARTH SALVAGE / NO. '+result.id,790,75);
  ctx.strokeStyle='#48665a';ctx.beginPath();ctx.moveTo(56,100);ctx.lineTo(1144,100);ctx.stroke();
  ctx.fillStyle='#12282e';ctx.fillRect(56,135,330,345);ctx.strokeStyle='#8aab88';ctx.strokeRect(56,135,330,345);
  if(includePhoto&&photo){const img=new Image();img.src=photo;await img.decode();const s=Math.min(310/img.width,325/img.height);ctx.drawImage(img,66+(310-img.width*s)/2,145+(325-img.height*s)/2,img.width*s,img.height*s);}
  else{ctx.fillStyle='#7f9c8c';ctx.font='20px monospace';ctx.fillText('PHOTO HIDDEN',145,306);}
  ctx.fillStyle=mint;ctx.font='15px monospace';ctx.fillText(result.world?.ship??'船内解析レポート',56,513);
  const x=427,width=710;ctx.fillStyle=mint;ctx.font='17px sans-serif';ctx.fillText(result.series,x,151);
  ctx.fillStyle=ink;ctx.font='bold 43px sans-serif';lines(ctx,result.name,x,210,width,54,2);
  ctx.fillStyle=gold;ctx.font='bold 37px monospace';ctx.fillText('価格:'+result.price,x,333);
  ctx.fillStyle='#cbdbc5';ctx.font='20px sans-serif';ctx.fillText(`架空重量 ${result.weight}  /  最大運搬数 ${result.maxCarriers}`,x,371);
  ctx.fillStyle='#9fbcad';ctx.font='13px monospace';ctx.fillText('ANALYSIS / 解析船の観察',x,410);
  ctx.fillStyle=ink;ctx.font='19px sans-serif';lines(ctx,result.description,x,441,width,29,3);
  ctx.fillStyle='#d2bc90';ctx.font='14px sans-serif';ctx.fillText('名称・価値・重さは架空設定です。実物の査定・計量ではありません。換金できません。',56,554);
  ctx.fillStyle='#9eb8a9';ctx.font='14px sans-serif';ctx.fillText('地球のふつうは、宇宙のお宝。',56,581);ctx.font='15px monospace';ctx.fillText('uelab000.github.io/otakara-kantei/',836,581);
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('画像を作成できませんでした')),'image/png'));
}
