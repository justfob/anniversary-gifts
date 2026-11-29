import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../public/images/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const C = '#B87333';
const C2 = '#A65D2E';
const LIGHT = '#F3E4D3';
const INK = '#3A2A1E';

function wrap(inner, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400" role="img" aria-label="${title}"><rect width="400" height="400" fill="#FFFFFF"/><g fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
}

const drawings = {
  'cuff.svg': wrap(`<path d="M120 120 C 80 160, 80 240, 120 280 C 150 312, 250 312, 280 280 C 320 240, 320 160, 280 120 C 250 88, 150 88, 120 120 Z" fill="${LIGHT}"/>
    <path d="M118 130 l14 8 M132 118 l8 14 M150 110 l6 15 M170 105 l4 15 M200 103 v15 M230 105 l-4 15 M250 110 l-6 15 M270 118 l-8 14 M284 130 l-14 8" stroke="${C2}" stroke-width="3"/>
    <text x="200" y="215" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="${INK}" stroke="none">7</text>`, 'Hammered copper cuff bracelet'),

  'pendant.svg': wrap(`<path d="M200 70 C 165 70, 150 95, 150 120 C 150 145, 175 160, 200 175 C 225 160, 250 145, 250 120 C 250 95, 235 70, 200 70 Z" fill="${LIGHT}"/>
    <circle cx="200" cy="70" r="10" fill="#FFFFFF"/>
    <path d="M200 20 v40 M170 30 q30 -22 60 0" stroke="${C2}"/>
    <text x="200" y="132" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="${INK}" stroke="none">7</text>
    <path d="M120 175 C 120 300, 280 300, 280 175" stroke="${C2}" stroke-width="3"/>`, 'Engraved copper pendant necklace'),

  'earrings.svg': wrap(`<circle cx="140" cy="90" r="12" fill="#FFFFFF"/>
    <path d="M140 102 v40" stroke="${C2}"/>
    <circle cx="140" cy="200" r="58" fill="${LIGHT}"/>
    <circle cx="260" cy="90" r="12" fill="#FFFFFF"/>
    <path d="M260 102 v40" stroke="${C2}"/>
    <circle cx="260" cy="200" r="58" fill="${LIGHT}"/>
    <path d="M110 190 l15 -20 M140 180 v18 M170 190 l-15 -20 M230 190 l15 -20 M260 180 v18 M290 190 l-15 -20" stroke="${C2}" stroke-width="3"/>`, 'Chased copper disc drop earrings'),

  'tree-bracelet.svg': wrap(`<path d="M100 220 C 100 300, 300 300, 300 220" stroke="${C2}" stroke-width="10"/>
    <circle cx="200" cy="180" r="14" fill="${LIGHT}"/>
    <path d="M200 194 v40 M200 168 l-28 -26 M200 168 l28 -26 M200 150 l-18 -30 M200 150 l18 -30" stroke="${C}" stroke-width="5"/>
    <circle cx="172" cy="142" r="7" fill="${LIGHT}"/><circle cx="228" cy="142" r="7" fill="${LIGHT}"/>
    <circle cx="182" cy="120" r="7" fill="${LIGHT}"/><circle cx="218" cy="120" r="7" fill="${LIGHT}"/>`, 'Copper tree of life bracelet'),

  'keychain.svg': wrap(`<circle cx="200" cy="70" r="26" fill="#FFFFFF" stroke="${C2}"/>
    <rect x="155" y="100" width="90" height="130" rx="12" fill="${LIGHT}"/>
    <text x="200" y="165" text-anchor="middle" font-family="Georgia,serif" font-size="36" fill="${INK}" stroke="none">7</text>
    <path d="M170 195 h60" stroke="${C2}" stroke-width="3"/>`, 'Personalised copper keychain'),

  'windchimes.svg': wrap(`<path d="M100 80 h200" stroke="${C2}" stroke-width="6"/>
    <path d="M140 80 v40 M200 80 v40 M260 80 v40" stroke="${C2}"/>
    <rect x="126" y="120" width="28" height="120" rx="6" fill="${LIGHT}"/>
    <rect x="186" y="120" width="28" height="150" rx="6" fill="${LIGHT}"/>
    <rect x="246" y="120" width="28" height="100" rx="6" fill="${LIGHT}"/>
    <circle cx="200" cy="300" r="22" fill="${LIGHT}"/>
    <text x="200" y="309" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="${INK}" stroke="none">7</text>
    <path d="M200 120 v-40" stroke="${C2}"/>`, 'Copper wind chimes'),

  'frame.svg': wrap(`<rect x="90" y="70" width="220" height="260" rx="6" fill="${LIGHT}" stroke-width="10"/>
    <rect x="120" y="100" width="160" height="190" rx="2" fill="#FFFFFF" stroke="${C2}" stroke-width="3"/>
    <circle cx="165" cy="150" r="18" fill="${LIGHT}" stroke="none"/>
    <path d="M125 270 l45 -50 l35 38 l30 -28 l40 40" stroke="${C2}" stroke-width="3"/>
    <path d="M100 320 l16 -10 M130 330 l16 -10 M270 330 l-16 -10 M300 320 l-16 -10" stroke="${C2}" stroke-width="2"/>`, 'Engraved copper photo frame'),

  'candlesticks.svg': wrap(`<rect x="120" y="250" width="60" height="30" rx="4" fill="${LIGHT}"/>
    <path d="M135 250 v-90 h30 v90" fill="${LIGHT}"/>
    <path d="M150 160 v-20" stroke="${C2}"/>
    <path d="M150 140 l8 -25 h-16 z" fill="${LIGHT}" stroke="${C2}"/>
    <rect x="220" y="250" width="60" height="30" rx="4" fill="${LIGHT}"/>
    <path d="M235 250 v-130 h30 v130" fill="${LIGHT}"/>
    <path d="M250 120 v-20" stroke="${C2}"/>
    <path d="M250 100 l8 -25 h-16 z" fill="${LIGHT}" stroke="${C2}"/>`, 'Marble and copper candlestick holders'),

  'starmap.svg': wrap(`<rect x="70" y="60" width="260" height="280" rx="6" fill="#FFFFFF" stroke="${C2}"/>
    <circle cx="130" cy="120" r="4" fill="${C}" stroke="none"/><circle cx="200" cy="100" r="5" fill="${C}" stroke="none"/>
    <circle cx="270" cy="140" r="4" fill="${C}" stroke="none"/><circle cx="160" cy="190" r="6" fill="${C}" stroke="none"/>
    <circle cx="240" cy="220" r="4" fill="${C}" stroke="none"/><circle cx="120" cy="260" r="5" fill="${C}" stroke="none"/>
    <circle cx="290" cy="280" r="4" fill="${C}" stroke="none"/><circle cx="200" cy="300" r="5" fill="${C}" stroke="none"/>
    <path d="M130 120 L200 100 L270 140 M160 190 L240 220 L290 280 M120 260 L200 300" stroke="${C2}" stroke-width="1.5"/>
    <path d="M95 315 h210" stroke="${C2}" stroke-width="2"/>`, 'Personalised copper star map print'),

  'ringdish.svg': wrap(`<ellipse cx="200" cy="230" rx="120" ry="45" fill="${LIGHT}"/>
    <path d="M80 230 v18 C 80 290, 320 290, 320 248 v-18" fill="${LIGHT}"/>
    <ellipse cx="200" cy="230" rx="120" ry="45" fill="none"/>
    <path d="M170 218 v24 M190 214 v24 M210 214 v24 M230 218 v24" stroke="${C2}" stroke-width="3"/>`, 'Copper ring dish with seven tally marks'),

  'mug.svg': wrap(`<path d="M130 130 h140 v150 C 270 310, 130 310, 130 280 Z" fill="${LIGHT}"/>
    <path d="M270 160 C 330 160, 330 250, 270 250" stroke-width="10"/>
    <ellipse cx="200" cy="130" rx="70" ry="16" fill="#FFFFFF"/>
    <path d="M150 150 l12 12 M180 145 l8 14 M210 145 l-8 14 M240 150 l-12 12 M150 190 l12 12 M180 185 l8 14 M210 185 l-8 14 M240 190 l-12 12" stroke="${C2}" stroke-width="2.5"/>`, 'Hand-hammered copper mug'),

  'kettle.svg': wrap(`<path d="M110 200 C 110 130, 290 130, 290 200 C 290 270, 250 290, 200 290 C 150 290, 110 270, 110 200 Z" fill="${LIGHT}"/>
    <path d="M290 190 l55 -35 M290 205 l55 -25" stroke="${C2}" stroke-width="5"/>
    <path d="M100 160 C 60 160, 60 240, 100 240" stroke-width="8"/>
    <path d="M170 130 v-20 h60 v20" stroke="${C2}"/>
    <circle cx="200" cy="98" r="12" fill="${LIGHT}"/>`, 'Copper stovetop tea kettle'),

  'cocktailkit.svg': wrap(`<path d="M110 130 h120 l-20 150 h-80 Z" fill="${LIGHT}"/>
    <path d="M105 130 h130" stroke="${C2}" stroke-width="6"/>
    <path d="M250 130 l70 -20 v70 z" fill="${LIGHT}" stroke="${C2}"/>
    <path d="M255 210 h55 v40 h-55 z" fill="${LIGHT}" stroke="${C2}"/>
    <path d="M275 210 v-30" stroke="${C2}"/>
    <path d="M130 300 h40 v20 h-40 z" fill="${LIGHT}" stroke="${C2}"/>`, 'Copper cocktail making kit'),

  'calendar.svg': wrap(`<rect x="140" y="90" width="120" height="130" rx="10" fill="${LIGHT}"/>
    <path d="M140 125 h120" stroke="${C2}" stroke-width="3"/>
    <path d="M170 90 v-18 M230 90 v-18" stroke="${C2}" stroke-width="5"/>
    <circle cx="200" cy="75" r="24" fill="#FFFFFF" stroke="${C2}" stroke-width="4"/>
    <text x="200" y="180" text-anchor="middle" font-family="Georgia,serif" font-size="38" fill="${INK}" stroke="none">7</text>
    <path d="M190 50 C 180 25, 220 25, 210 50" stroke="${C2}"/>`, 'Copper calendar keychain'),

  'hearts.svg': wrap(`<path d="M150 150 C 120 110, 60 140, 80 195 C 95 235, 150 270, 150 270 C 150 270, 205 235, 220 195 C 240 140, 180 110, 150 150 Z" fill="${LIGHT}"/>
    <path d="M250 150 C 220 110, 160 140, 180 195 C 195 235, 250 270, 250 270 C 250 270, 305 235, 320 195 C 340 140, 280 110, 250 150 Z" fill="${LIGHT}" stroke="${C2}"/>
    <path d="M185 205 l22 22 M207 205 l-22 22" stroke="${C2}" stroke-width="5"/>`, 'Two interlinked copper hearts'),

  'soundwave.svg': wrap(`<rect x="60" y="70" width="280" height="260" rx="6" fill="#FFFFFF" stroke="${C2}"/>
    <path d="M90 200 v-20 M110 200 v-50 M130 200 v-80 M150 200 v-45 M170 200 v-100 M190 200 v-60 M210 200 v-90 M230 200 v-40 M250 200 v-70 M270 200 v-30 M290 200 v-55
             M90 200 v20 M110 200 v50 M130 200 v80 M150 200 v45 M170 200 v100 M190 200 v60 M210 200 v90 M230 200 v40 M250 200 v70 M270 200 v30 M290 200 v55" stroke="${C}" stroke-width="4"/>
    <path d="M95 305 h210" stroke="${C2}" stroke-width="2"/>`, 'Copper sound wave art print'),

  'bookmark.svg': wrap(`<path d="M165 70 h70 v260 l-35 -30 l-35 30 Z" fill="${LIGHT}"/>
    <path d="M185 120 v40 M200 115 v45 M215 120 v40" stroke="${C2}" stroke-width="4"/>
    <path d="M185 190 v40 M200 185 v45 M215 190 v40" stroke="${C2}" stroke-width="4"/>`, 'Hand-stamped copper bookmark'),

  'compass.svg': wrap(`<circle cx="200" cy="200" r="120" fill="${LIGHT}" stroke-width="8"/>
    <circle cx="200" cy="200" r="95" fill="#FFFFFF" stroke="${C2}" stroke-width="3"/>
    <path d="M200 110 l18 90 l-18 90 l-18 -90 Z" fill="${C}" stroke="none"/>
    <path d="M200 110 l18 90 h-18 Z" fill="${C2}" stroke="none"/>
    <path d="M110 200 h180 M200 110 v180" stroke="${C2}" stroke-width="1.5"/>
    <text x="200" y="80" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${INK}" stroke="none">N</text>
    <circle cx="200" cy="200" r="8" fill="${INK}" stroke="none"/>`, 'Engraved copper compass'),
};

for (const [name, svg] of Object.entries(drawings)) {
  writeFileSync(new URL(name, OUT), svg, 'utf8');
}
console.log(`Generated ${Object.keys(drawings).length} images.`);
