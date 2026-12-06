import { Resvg } from '@resvg/resvg-js';
import { readFile,writeFile } from 'node:fs/promises';
await import('./retheme-ogp.mjs');
const png=new Resvg(await readFile('assets/ogp.svg'),{font:{loadSystemFonts:true,defaultFontFamily:'Yu Gothic'}}).render().asPng();
await writeFile('assets/ogp.png',png);console.log('assets/ogp.png: 1200 × 630');
