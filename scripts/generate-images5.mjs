import { writeFileSync, mkdirSync } from 'node:fs';

const OUT = new URL('../public/images/', import.meta.url);
mkdirSync(OUT, { recursive: true });

// Warm walnut / oak palette for the wood anniversary
const W = '#9C6B3F';      // primary wood
const WD = '#6E4626';     // dark woodgrain
const WL = '#E7CEA9';     // light wood fill
const INK = '#3A2A1E';

function wrap(inner, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400" role="img" aria-label="${title}"><rect width="400" height="400" fill="#FFFFFF"/><g fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
}

const grain = (x, y, w, h) =>
  `<path d="M${x} ${y + h * 0.25} q${w * 0.25} -8 ${w * 0.5} 0 t${w * 0.5} 0 M${x} ${y + h * 0.55} q${w * 0.3} 8 ${w * 0.6} 0" stroke="${WD}" stroke-width="2" opacity="0.5"/>`;

const drawings = {
  'w-watch.svg': wrap(`
    <rect x="170" y="40" width="60" height="90" rx="10" fill="${WL}"/>
    <rect x="170" y="270" width="60" height="90" rx="10" fill="${WL}"/>
    ${grain(172, 42, 56, 86)}${grain(172, 272, 56, 86)}
    <circle cx="200" cy="200" r="82" fill="${WL}" stroke-width="8"/>
    <circle cx="200" cy="200" r="66" fill="#FFFFFF" stroke="${WD}" stroke-width="3"/>
    <path d="M200 200 v-38 M200 200 l28 20" stroke="${INK}" stroke-width="4"/>
    <circle cx="200" cy="200" r="5" fill="${WD}" stroke="none"/>
    <text x="200" y="166" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="${WD}" stroke="none">5</text>`, 'Engraved wooden watch'),

  'w-pendant.svg': wrap(`
    <path d="M200 20 C 170 20, 165 60, 200 78 C 235 60, 230 20, 200 20 Z" fill="${WL}"/>
    <circle cx="200" cy="20" r="9" fill="#FFFFFF"/>
    <circle cx="200" cy="175" r="62" fill="${WL}" stroke-width="7"/>
    <circle cx="200" cy="175" r="48" fill="#FFFFFF" stroke="${WD}" stroke-width="2.5"/>
    <text x="200" y="188" text-anchor="middle" font-family="Georgia,serif" font-size="40" fill="${WD}" stroke="none">5</text>
    <path d="M120 190 C 120 320, 280 320, 280 190" stroke="${WD}" stroke-width="3"/>`, 'Carved wooden pendant necklace'),

  'w-ring.svg': wrap(`
    <path d="M200 130 C 140 130, 110 180, 110 230 C 110 285, 150 315, 200 315 C 250 315, 290 285, 290 230 C 290 180, 260 130, 200 130 Z" fill="${WL}" stroke-width="10"/>
    <path d="M200 130 C 175 130, 160 150, 160 175 C 160 195, 180 205, 200 205 C 220 205, 240 195, 240 175 C 240 150, 225 130, 200 130 Z" fill="#FFFFFF" stroke="${WD}" stroke-width="3"/>
    ${grain(125, 235, 150, 55)}`, 'Hand-carved wooden ring'),

  'w-sunglasses.svg': wrap(`
    <path d="M60 160 h280" stroke="${WD}" stroke-width="5"/>
    <path d="M75 160 h105 l-8 70 q-45 18 -88 0 Z" fill="${WL}" stroke-width="7"/>
    <path d="M220 160 h105 l-9 70 q-43 18 -88 0 Z" fill="${WL}" stroke-width="7"/>
    <path d="M180 165 q20 -14 40 0" stroke="${WD}" stroke-width="6"/>
    ${grain(90, 175, 70, 45)}${grain(235, 175, 70, 45)}`, 'Walnut wood sunglasses'),

  'w-bracelet.svg': wrap(`
    <path d="M200 90 C 120 90, 80 160, 90 240 C 100 310, 300 310, 310 240 C 320 160, 280 90, 200 90 Z" stroke="${WD}" stroke-width="6"/>
    <circle cx="200" cy="100" r="16" fill="${WL}"/><circle cx="150" cy="115" r="16" fill="${WL}"/>
    <circle cx="112" cy="155" r="16" fill="${WL}"/><circle cx="100" cy="210" r="16" fill="${WL}"/>
    <circle cx="112" cy="265" r="16" fill="${WL}"/><circle cx="150" cy="300" r="16" fill="${WL}"/>
    <circle cx="200" cy="315" r="16" fill="${WL}"/><circle cx="250" cy="300" r="16" fill="${WL}"/>
    <circle cx="288" cy="265" r="16" fill="${WL}"/><circle cx="300" cy="210" r="16" fill="${WL}"/>
    <circle cx="288" cy="155" r="16" fill="${WL}"/><circle cx="250" cy="115" r="16" fill="${WL}"/>`, 'Wooden beaded bracelet'),

  'w-photo-frame.svg': wrap(`
    <rect x="80" y="60" width="240" height="280" rx="6" fill="${WL}" stroke-width="14"/>
    ${grain(84, 64, 232, 272)}
    <rect x="112" y="92" width="176" height="216" rx="2" fill="#FFFFFF" stroke="${WD}" stroke-width="3"/>
    <circle cx="160" cy="150" r="18" fill="${WL}" stroke="none"/>
    <path d="M120 280 l50 -55 l40 42 l35 -30 l43 43" stroke="${WD}" stroke-width="3"/>
    <text x="200" y="330" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="${INK}" stroke="none">5 YEARS</text>`, 'Engraved wooden photo frame'),

  'w-star-map.svg': wrap(`
    <rect x="70" y="55" width="260" height="290" rx="6" fill="${WL}" stroke-width="12"/>
    ${grain(74, 59, 252, 282)}
    <rect x="98" y="83" width="204" height="234" fill="#FFFFFF" stroke="${WD}" stroke-width="2"/>
    <circle cx="140" cy="130" r="4" fill="${W}" stroke="none"/><circle cx="205" cy="110" r="5" fill="${W}" stroke="none"/>
    <circle cx="270" cy="150" r="4" fill="${W}" stroke="none"/><circle cx="165" cy="190" r="6" fill="${W}" stroke="none"/>
    <circle cx="245" cy="220" r="4" fill="${W}" stroke="none"/><circle cx="130" cy="260" r="5" fill="${W}" stroke="none"/>
    <circle cx="280" cy="280" r="4" fill="${W}" stroke="none"/>
    <path d="M140 130 L205 110 L270 150 M165 190 L245 220 L280 280 M130 260 L205 240" stroke="${WD}" stroke-width="1.5"/>
    <path d="M120 300 h160" stroke="${WD}" stroke-width="2"/>`, 'Wood-framed star map print'),

  'w-windchime.svg': wrap(`
    <path d="M100 70 h200" stroke="${WD}" stroke-width="7"/>
    <path d="M200 70 v30 M140 70 v30 M260 70 v30" stroke="${WD}" stroke-width="3"/>
    <rect x="126" y="100" width="28" height="150" rx="5" fill="${WL}"/>
    <rect x="186" y="100" width="28" height="190" rx="5" fill="${WL}"/>
    <rect x="246" y="100" width="28" height="125" rx="5" fill="${WL}"/>
    ${grain(130, 110, 20, 130)}${grain(190, 110, 20, 170)}${grain(250, 110, 20, 105)}
    <circle cx="200" cy="320" r="26" fill="${WL}" stroke="${WD}" stroke-width="4"/>
    <text x="200" y="330" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="${INK}" stroke="none">5</text>`, 'Wooden wind chime'),

  'w-jewelry-box.svg': wrap(`
    <rect x="90" y="170" width="220" height="130" rx="8" fill="${WL}" stroke-width="8"/>
    <path d="M90 170 q0 -80 110 -80 q110 0 110 80 Z" fill="${WL}" stroke-width="8"/>
    ${grain(96, 180, 208, 110)}
    <path d="M200 90 v80" stroke="${WD}" stroke-width="3"/>
    <circle cx="200" cy="205" r="9" fill="${WD}" stroke="none"/>
    <path d="M120 250 h40 M240 250 h40" stroke="${WD}" stroke-width="2"/>`, 'Wooden jewellery box'),

  'w-wall-art.svg': wrap(`
    <rect x="60" y="110" width="280" height="180" rx="6" fill="${WL}" stroke-width="12"/>
    ${grain(64, 114, 272, 172)}
    <text x="200" y="200" text-anchor="middle" font-family="Georgia,serif" font-size="52" fill="${INK}" stroke="none">5</text>
    <text x="200" y="240" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${WD}" stroke="none">YEARS</text>
    <path d="M110 262 h180" stroke="${WD}" stroke-width="2"/>`, 'Personalised wooden wall sign'),

  'w-cutting-board.svg': wrap(`
    <rect x="80" y="120" width="240" height="180" rx="16" fill="${WL}" stroke-width="8"/>
    ${grain(88, 130, 224, 160)}
    <circle cx="290" cy="150" r="12" fill="#FFFFFF" stroke="${WD}" stroke-width="3"/>
    <text x="180" y="225" text-anchor="middle" font-family="Georgia,serif" font-size="42" fill="${WD}" stroke="none">5</text>
    <path d="M110 260 h140" stroke="${WD}" stroke-width="2"/>`, 'Engraved wood cutting board'),

  'w-coasters.svg': wrap(`
    <circle cx="140" cy="150" r="55" fill="${WL}" stroke-width="6"/>
    <circle cx="260" cy="150" r="55" fill="${WL}" stroke-width="6"/>
    <circle cx="140" cy="270" r="55" fill="${WL}" stroke-width="6"/>
    <circle cx="260" cy="270" r="55" fill="${WL}" stroke-width="6"/>
    ${grain(100, 120, 80, 60)}${grain(220, 120, 80, 60)}${grain(100, 240, 80, 60)}${grain(220, 240, 80, 60)}
    <text x="140" y="165" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="${WD}" stroke="none">5</text>`, 'Wooden coaster set'),

  'w-wine-stopper.svg': wrap(`
    <path d="M170 90 h60 v70 h-60 Z" fill="${WL}" stroke-width="6"/>
    <circle cx="200" cy="70" r="34" fill="${WL}" stroke-width="7"/>
    ${grain(172, 40, 56, 60)}
    <text x="200" y="80" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="${WD}" stroke="none">5</text>
    <path d="M170 160 q30 18 60 0 v40 q-30 18 -60 0 Z" fill="${WL}" stroke="${WD}" stroke-width="4"/>`, 'Wooden wine stopper'),

  'w-music-box.svg': wrap(`
    <rect x="100" y="180" width="200" height="120" rx="8" fill="${WL}" stroke-width="8"/>
    <path d="M100 180 q0 -70 100 -70 q100 0 100 70 Z" fill="${WL}" stroke-width="8"/>
    ${grain(106, 190, 188, 100)}
    <path d="M200 110 v70" stroke="${WD}" stroke-width="3"/>
    <path d="M150 240 q25 -25 50 0 q25 25 50 0" stroke="${WD}" stroke-width="3"/>
    <text x="200" y="215" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${INK}" stroke="none">5</text>`, 'Personalised wooden music box'),

  'w-bookmark.svg': wrap(`
    <path d="M160 60 h80 v270 l-40 -32 l-40 32 Z" fill="${WL}" stroke-width="7"/>
    ${grain(170, 70, 60, 250)}
    <text x="200" y="150" text-anchor="middle" font-family="Georgia,serif" font-size="40" fill="${WD}" stroke="none">5</text>
    <path d="M180 200 h40 M180 230 h40 M180 260 h40" stroke="${WD}" stroke-width="3"/>`, 'Engraved wooden bookmark'),

  'w-compass.svg': wrap(`
    <circle cx="200" cy="200" r="120" fill="${WL}" stroke-width="10"/>
    ${grain(95, 95, 210, 210)}
    <circle cx="200" cy="200" r="92" fill="#FFFFFF" stroke="${WD}" stroke-width="4"/>
    <path d="M200 118 l18 82 l-18 82 l-18 -82 Z" fill="${W}" stroke="none"/>
    <path d="M200 118 l18 82 h-18 Z" fill="${WD}" stroke="none"/>
    <path d="M118 200 h164 M200 118 v164" stroke="${WD}" stroke-width="1.5"/>
    <text x="200" y="86" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${INK}" stroke="none">N</text>
    <circle cx="200" cy="200" r="8" fill="${INK}" stroke="none"/>`, 'Wooden compass'),

  'w-pen.svg': wrap(`
    <path d="M150 60 l100 0 l-14 200 l-36 70 l-36 -70 Z" fill="${WL}" stroke-width="6"/>
    ${grain(155, 70, 90, 180)}
    <path d="M164 260 h72" stroke="${WD}" stroke-width="5"/>
    <path d="M186 330 l14 40 l14 -40" fill="${WD}" stroke="none"/>
    <text x="200" y="180" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="${WD}" stroke="none">5</text>`, 'Engraved wooden pen'),

  'w-love-letter.svg': wrap(`
    <rect x="70" y="110" width="260" height="180" rx="6" fill="${WL}" stroke-width="12"/>
    ${grain(74, 114, 252, 172)}
    <text x="200" y="175" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${WD}" stroke="none">FIVE YEARS</text>
    <path d="M150 195 C 125 165, 85 195, 115 225 L150 255 L185 225 C 215 195, 175 165, 150 195 Z" fill="${W}" stroke="${WD}" stroke-width="3"/>
    <text x="200" y="285" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="${WD}" stroke="none">always yours</text>`, 'Wooden engraved anniversary plaque'),
};

for (const [name, svg] of Object.entries(drawings)) {
  writeFileSync(new URL(name, OUT), svg, 'utf8');
}
console.log(`Generated ${Object.keys(drawings).length} wood anniversary images.`);
