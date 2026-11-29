import { readFileSync, writeFileSync } from 'node:fs';

const FILE = new URL('../src/data/gifts5.ts', import.meta.url);
let src = readFileSync(FILE, 'utf8');

// id -> real product data
const products = {
  'wood-watch':        { url: 'https://www.amazon.com/dp/B07VM5MBTF', retailer: 'Amazon', title: 'Engraved Wood Watch for Men — Personalized Anniversary Gift', price: '$35 – $90' },
  'wood-pendant':      { url: 'https://www.amazon.com/dp/B0FB94SZ7K', retailer: 'Amazon', title: 'Personalized Wooden Pendant with Custom Name Engraving', price: '$15 – $30' },
  'wood-ring':         { url: 'https://www.amazon.com/dp/B018R39G1K', retailer: 'Amazon', title: 'Zebrano Wood Ring for Men and Women, Custom Engraved Band', price: '$30 – $60' },
  'wood-sunglasses':   { url: 'https://www.amazon.com/dp/B07BSBLDMN', retailer: 'Amazon', title: 'Polarized Bamboo Wood Sunglasses for Men and Women', price: '$40 – $60' },
  'wood-bracelet':     { url: 'https://www.amazon.com/dp/B07BSWTVP8', retailer: 'Amazon', title: 'MILAKOO Wooden Beaded Bracelet, Elastic Fit', price: '$10 – $20' },
  'wood-photo-frame':  { url: 'https://www.amazon.com/dp/B0B82WTR7L', retailer: 'Amazon', title: 'Personalized Engraved Wood Photo Frame, 4 x 6 in', price: '$25 – $45' },
  'wood-star-map':     { url: 'https://shop.com/products/6990851833934/wooden-framed-constellation-star-map-night-light?variantId=40603866955854', retailer: 'SHOP.COM', title: 'Wooden Framed Constellation Star Map Night Light', price: '$30 – $60' },
  'wood-wind-chime':   { url: 'https://shop.com/products/9712842768667/medium-bamboo-windchime?variantId=49521369055515', retailer: 'SHOP.COM', title: 'Medium Bamboo Windchime', price: '$30 – $50' },
  'wood-jewelry-box':  { url: 'https://shop.com/products/8119751377076/handmade-wooden-jewelry-box-with-tree-of-life-engraving-antique-handcarved?variantId=44385249165492', retailer: 'SHOP.COM', title: 'Handmade Wooden Jewellery Box with Tree of Life Engraving', price: '$40 – $70' },
  'wood-wall-art':     { url: 'https://shop.com/products/8828840575113/custom-wood-sign-prsonalized-text-business-3d-home-decor-personalized-rustic?variantId=48277677932681', retailer: 'SHOP.COM', title: 'Custom Wood Sign — Personalised Hanging Name Sign', price: '$20 – $50' },
  'wood-cutting-board':{ url: 'https://www.amazon.com/dp/B0BT1D8R8B', retailer: 'Amazon', title: 'Personalized Wood Engraved Cutting Board', price: '$35 – $70' },
  'wood-coasters':     { url: 'https://www.uncommongoods.com/product/beginner-engraving-wood-coaster-add-on-set', retailer: 'Uncommon Goods', title: 'Beginner Engraving Wood Coaster Add-On Set', price: '$35 – $50' },
  'wood-wine-stopper': { url: 'https://www.amazon.com/dp/B0B4JMGZNP', retailer: 'Amazon', title: 'Folkulture Wooden Wine Stopper for Wine Bottles, Set of 2', price: '$12 – $25' },
  'wood-music-box':    { url: 'https://www.amazon.com/dp/B08RMVTMZH', retailer: 'Amazon', title: 'Wood Music Box with Engraving — Selectable Melody', price: '$15 – $30' },
  'wood-bookmark':     { url: 'https://shop.com/products/8741699154/engraved-handmade-wooden-bookmark-battlestar-made-in-the-usa?variantId=29435963410', retailer: 'SHOP.COM', title: 'Engraved Handmade Wooden Bookmark — Made in the USA', price: '$15 – $30' },
  'wood-compass':      { url: 'https://shop.com/products/9396107903222/vintage-brass-compass-with-wooden-box-antique-navigation-compass-for-hiking?variantId=50688614498550', retailer: 'SHOP.COM', title: 'Compass with Wooden Box — Antique Navigation Style', price: '$25 – $45' },
  'wood-pen':          { url: 'https://www.amazon.com/dp/B09QQHH3N1', retailer: 'Amazon', title: 'Engraved Custom Wood Pen Set, Personalised Ballpoint', price: '$20 – $40' },
  'wood-love-letter':  { url: 'https://www.uncommongoods.com/product/better-every-year-tree-ring-art', retailer: 'Uncommon Goods', title: 'Better Every Year Tree Ring Art — Personalised Anniversary Print', price: '$100 – $250' },
};

function escapeSingle(s) {
  return s.replace(/'/g, "\\'");
}

let applied = 0;
for (const [id, p] of Object.entries(products)) {
  // Locate the object block starting at this id, up to the next id or end
  const idIdx = src.indexOf(`id: '${id}',`);
  if (idIdx === -1) { console.error('MISSING id:', id); continue; }
  const nextIdIdx = src.indexOf("id: 'wood-", idIdx + 10);
  const end = nextIdIdx === -1 ? src.length : nextIdIdx;
  let block = src.slice(idIdx, end);
  const before = block;

  block = block.replace(/productUrl: '#',/, `productUrl: '${p.url}',`);
  block = block.replace(/retailer: '[^']*',/, `retailer: '${p.retailer}',`);
  block = block.replace(/productTitle: '[^']*',/, `productTitle: '${escapeSingle(p.title)}',`);
  block = block.replace(/priceRange: '[^']*',/, `priceRange: '${p.price}',`);

  if (block === before) { console.error('NO CHANGE for:', id); continue; }
  src = src.slice(0, idIdx) + block + src.slice(end);
  applied++;
}

writeFileSync(FILE, src, 'utf8');
console.log(`Applied ${applied}/${Object.keys(products).length} products.`);
