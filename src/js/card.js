const ink='#243342', paper='#f3efe6', red='#b84430';
function lines(ctx,text,x,y,width,lineHeight,max=5) {
  let line='',count=0;
  for(const char of text){if(ctx.measureText(line+char).width>width){ctx.fillText(line,x,y);y+=lineHeight;line='';if(++count>=max){ctx.fillText('…',x,y);return y;}}line+=char;}
  if(line)ctx.fillText(line,x,y);return y;
}
export async function makeCard(result,photo,includePhoto=false) {
  await document.fonts.ready;
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630;const ctx=canvas.getContext('2d');
  ctx.fillStyle=paper;ctx.fillRect(0,0,1200,630);ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.strokeRect(32,32,1136,566);
  ctx.fillStyle=ink;ctx.font='bold 22px sans-serif';ctx.fillText('路地裏収蔵室 / 珍品登録票',64,80);ctx.font='14px monospace';ctx.fillText('NO. '+result.id,930,80);
  ctx.beginPath();ctx.moveTo(64,105);ctx.lineTo(1136,105);ctx.stroke();
  let x=64,width=1072;
  if(includePhoto&&photo){const img=new Image();img.src=photo;await img.decode();ctx.fillStyle='#e7e2d8';ctx.fillRect(64,140,310,340);const s=Math.min(310/img.width,340/img.height);ctx.drawImage(img,64+(310-img.width*s)/2,140+(340-img.height*s)/2,img.width*s,img.height*s);x=414;width=722;}
  else{ctx.strokeStyle=red;ctx.strokeRect(1010,132,110,56);ctx.fillStyle=red;ctx.font='bold 24px sans-serif';ctx.fillText('登録済',1027,168);}
  ctx.fillStyle=red;ctx.font='17px sans-serif';ctx.fillText(result.series,x,151);
  ctx.fillStyle=ink;ctx.font='bold 42px serif';const y=lines(ctx,result.name,x,218,width,54,2);
  ctx.font='bold 31px monospace';ctx.fillText('価格:'+result.price,x,y+60);ctx.font='18px sans-serif';ctx.fillText(`架空重量 ${result.weight} / 最大運搬数 ${result.maxCarriers}`,x,y+98);
  ctx.font='19px sans-serif';lines(ctx,result.comment,x,y+153,width,30,3);
  ctx.fillStyle=red;ctx.font='16px sans-serif';ctx.fillText('名称・価値・重さは架空設定です。実物の査定・計量ではありません。換金できません。',64,548);
  ctx.fillStyle=ink;ctx.font='14px sans-serif';ctx.fillText('いつもの物を、未知の珍品に。',64,579);ctx.font='14px monospace';ctx.fillText('uelab000.github.io/otakara-kantei/',805,579);
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('画像を作成できませんでした')),'image/png'));
}
