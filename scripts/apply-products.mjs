import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../src/data/gifts7.ts', import.meta.url);
let src = readFileSync(FILE, 'utf8');

const map = {
  'hammered-copper-cuff': {
    url: 'https://www.amazon.com/dp/B01MYNT6ND',
    retailer: 'Amazon',
    title: '3mm Hammered Copper Cuff Bracelet by John S. Brana',
    price: '$25 – $55',
  },
  'engraved-copper-pendant': {
    url: 'https://www.amazon.com/dp/B016JXZZSS',
    retailer: 'Amazon',
    title: 'Personalized Copper Disc Necklace by Love It Personalized',
    price: '$18 – $35',
  },
  'copper-disc-earrings': {
    url: 'https://www.amazon.com/dp/B0C9LM8XVN',
    retailer: 'Amazon',
    title: 'Handmade Hammered Copper Teardrop Dangle Earrings',
    price: '$9 – $25',
  },
  'tree-of-life-bracelet': {
    url: 'https://shop.com/products/10395078066471/pave-interlocking-jewelry-necklace-bracelet-or-earrings?variantId=52053962883367',
    retailer: 'SHOP.COM',
    title: 'Pavé Interlocking Copper-Base Bracelet',
    price: '$20 – $45',
  },
  'copper-keychain': {
    url: 'https://www.amazon.com/dp/B07MJ7TPJR',
    retailer: 'Amazon',
    title: 'Set of 2 Personalized Lucky Copper Penny Keychains',
    price: '$12 – $28',
  },
  'copper-wind-chimes': {
    url: 'https://www.amazon.com/dp/B0B9XKXP3Z',
    retailer: 'Amazon',
    title: 'PORTHO Personalized 7th Anniversary Wind Chime',
    price: '$45 – $60',
  },
  'copper-photo-frame': {
    url: 'https://www.amazon.com/dp/B0C8JK7TJS',
    retailer: 'Amazon',
    title: '7th Anniversary Engraved Glass & Copper Photo Frame',
    price: '$29 – $46',
  },
  'marble-copper-candlesticks': {
    url: 'https://www.amazon.com/dp/B0BMVGB2NL',
    retailer: 'Amazon',
    title: 'WORHE Natural Travertine Marble Candlestick Holders, Set of 2',
    price: '$30 – $42',
  },
  'copper-star-map': {
    url: 'https://www.uncommongoods.com/product/personalized-constellation-of-love',
    retailer: 'Uncommon Goods',
    title: 'Personalized Constellation of Love Star Map',
    price: '$135 – $210',
  },
  'copper-ring-dish': {
    url: 'https://shop.com/products/7066371784765/round-jewellery-tray-with-ring-holders-handmade-trinket-dish?variantId=40720334848061',
    retailer: 'SHOP.COM',
    title: 'Handmade Round Jewellery Tray with Ring Holders',
    price: '$28 – $40',
  },
  'copper-mug': {
    url: 'https://www.amazon.com/dp/B01M13IZ4W',
    retailer: 'Amazon',
    title: 'CopperMules Pure Copper Moscow Mule Mugs, Set of 2',
    price: '$25 – $40',
  },
  'copper-tea-kettle': {
    url: 'https://www.amazon.com/dp/B0CY49D3KG',
    retailer: 'Amazon',
    title: 'Handmade Solid Copper Stovetop Tea Kettle',
    price: '$50 – $70',
  },
  'copper-cocktail-kit': {
    url: 'https://www.uncommongoods.com/product/industrial-brass-copper-drink-dispenser',
    retailer: 'Uncommon Goods',
    title: 'Industrial Brass & Copper Drink Dispenser',
    price: '$170 – $185',
  },
  'copper-calendar-keychain': {
    url: 'https://shop.com/products/9866006823245/hand-rolled-pure-copper-bracelet?variantId=50621277569357',
    retailer: 'SHOP.COM',
    title: 'Hand Rolled Pure Copper Keepsake Bracelet',
    price: '$30 – $45',
  },
  'interlinked-copper-hearts': {
    url: 'https://shop.app/products/7516958621754/copper-infinity-braid-bracelet',
    retailer: 'SHOP.COM',
    title: 'Copper Infinity Braid Bracelet',
    price: '$35 – $55',
  },
  'copper-sound-wave-art': {
    url: 'https://shop.com/products/3445026357325/star-map-galaxy-canvas-by-date-and-circular-soundwave-art?variantId=27722872127565',
    retailer: 'SHOP.COM',
    title: 'Star Map Galaxy Canvas with Circular Soundwave Art',
    price: '$65 – $160',
  },
  'copper-bookmark': {
    url: 'https://shop.com/products/7802340081900/personalized-copper-bookmark-engraved-metal-gift-for-book-lovers?variantId=45033683714284',
    retailer: 'SHOP.COM',
    title: 'Personalized Copper Bookmark with Seven Tally Marks',
    price: '$18 – $30',
  },
  'copper-compass': {
    url: 'https://shop.com/products/7288205508803/engraved-photo-compass?variantId=41890111094979',
    retailer: 'SHOP.COM',
    title: 'Engraved Photo Compass with Custom Message',
    price: '$55 – $90',
  },
};

function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

let count = 0;
for (const [id, data] of Object.entries(map)) {
  const marker = `id: '${id}',`;
  const start = src.indexOf(marker);
  if (start === -1) throw new Error('Gift not found: ' + id);
  const next = src.indexOf("\n  {", start);
  const end = next === -1 ? src.length : next;
  let block = src.slice(start, end);

  const urlRe = /productUrl: '[^']*',/;
  if (!urlRe.test(block)) throw new Error('productUrl not found: ' + id);
  block = block.replace(urlRe,
    `productUrl: '${esc(data.url)}',\n    retailer: '${esc(data.retailer)}',\n    productTitle: '${esc(data.title)}',`);

  const priceRe = /priceRange: '[^']*',/;
  if (!priceRe.test(block)) throw new Error('priceRange not found: ' + id);
  block = block.replace(priceRe, `priceRange: '${esc(data.price)}',`);

  src = src.slice(0, start) + block + src.slice(end);
  count++;
}

writeFileSync(FILE, src, 'utf8');
console.log(`Updated ${count} gifts with real product data.`);
