import QRCode from 'qrcode';
await QRCode.toFile('docs/qr.png','https://uelab000.github.io/otakara-kantei/',{width:600,margin:4,errorCorrectionLevel:'M',color:{dark:'#243342',light:'#ffffff'}});
console.log('docs/qr.png: https://uelab000.github.io/otakara-kantei/');
