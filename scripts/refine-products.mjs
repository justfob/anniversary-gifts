import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../src/data/gifts7.ts', import.meta.url);
let src = readFileSync(FILE, 'utf8');

const fixes = {
  'interlinked-copper-hearts': {
    url: 'https://www.uncommongoods.com/product/interlocked-hearts-custom-anniversary-necklace',
    retailer: 'Uncommon Goods',
    title: 'Interlocked Hearts Custom Anniversary Necklace',
    price: '$55 – $90',
  },
  'copper-cocktail-kit': {
    url: 'https://shop.com/products/4429615136881/moscow-mule-mug-hammered-copper?variantId=31500802424945',
    retailer: 'SHOP.COM',
    title: 'Hand-Hammered Pure Copper Moscow Mule Mug',
    price: '$30 – $55',
  },
  'copper-calendar-keychain': {
    url: 'https://www.amazon.com/dp/B0C16FW2JY',
    retailer: 'Amazon',
    title: 'Custom Engraved Copper Penny Keychain',
    price: '$12 – $25',
  },
};

function esc(s) { return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }

for (const [id, data] of Object.entries(fixes)) {
  const start = src.indexOf(`id: '${id}',`);
  if (start === -1) throw new Error('not found: ' + id);
  const next = src.indexOf('\n  {', start);
  const end = next === -1 ? src.length : next;
  let block = src.slice(start, end);
  block = block.replace(/productUrl: '[^']*',/, `productUrl: '${esc(data.url)}',`);
  block = block.replace(/retailer: '[^']*',/, `retailer: '${esc(data.retailer)}',`);
  block = block.replace(/productTitle: '[^']*',/, `productTitle: '${esc(data.title)}',`);
  block = block.replace(/priceRange: '[^']*',/, `priceRange: '${esc(data.price)}',`);
  src = src.slice(0, start) + block + src.slice(end);
}

writeFileSync(FILE, src, 'utf8');
console.log('Refined 3 gifts.');
