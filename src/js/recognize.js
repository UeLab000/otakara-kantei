let modelPromise;
function script(src) {
  return new Promise((resolve, reject) => {
    const el = document.createElement('script'); el.src = src; el.crossOrigin = 'anonymous';
    const timeout = setTimeout(() => { el.remove(); reject(new Error('ライブラリの読込がタイムアウトしました')); }, 30000);
    el.onload = () => { clearTimeout(timeout); resolve(); };
    el.onerror = () => { clearTimeout(timeout); el.remove(); reject(new Error('認識ライブラリを読み込めませんでした')); };
    document.head.append(el);
  });
}
export function loadModel() {
  if (!modelPromise) modelPromise = (async () => {
    if (!window.tf) await script('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js');
    if (!window.mobilenet) await script('https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js');
    await window.tf.ready();
    return window.mobilenet.load({ version: 2, alpha: 1.0 });
  })().catch(e => { modelPromise = null; throw e; });
  return modelPromise;
}
export async function classify(canvas) {
  const model = await loadModel();
  return model.classify(canvas, 20);
}
export async function prepareImage(file) {
  if (!file.type.startsWith('image/')) throw new Error('画像ファイルを選んでください。');
  if (file.size > 30 * 1024 * 1024) throw new Error('30MB以下の画像を選んでください。');
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1000 / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.round(img.naturalWidth * scale); canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    const roi = document.createElement('canvas'); roi.width = roi.height = 224;
    const side = Math.min(canvas.width, canvas.height);
    roi.getContext('2d').drawImage(canvas, (canvas.width - side) / 2, (canvas.height - side) / 2, side, side, 0, 0, 224, 224);
    const sample = document.createElement('canvas'); sample.width = sample.height = 32;
    const ctx = sample.getContext('2d', { willReadFrequently: true }); ctx.drawImage(roi, 0, 0, 32, 32);
    const pixels = ctx.getImageData(0, 0, 32, 32).data;
    let r=0,g=0,b=0;
    for (let i=0;i<pixels.length;i+=4) { r+=pixels[i];g+=pixels[i+1];b+=pixels[i+2]; }
    r/=1024;g/=1024;b/=1024;
    const max=Math.max(r,g,b),min=Math.min(r,g,b);
    let color = max < 55 ? 'black' : min > 210 ? 'white' : max-min < 28 ? 'gray' : r>g*1.2 && r>b*1.2 ? 'red' : g>r && g>b ? 'green' : b>r && b>g ? 'blue' : r>160 && g>130 ? 'yellow' : 'brown';
    const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
    const seed = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
    return { canvas: roi, photo: canvas.toDataURL('image/jpeg', .8), seed, features: { color, shape: 'irregular', size: 'medium' } };
  } finally { URL.revokeObjectURL(url); }
}
