import { writeFileSync } from 'node:fs';

const OUT = new URL('../public/images/', import.meta.url);

// Four material palettes: primary, dark, light fill, ink
const palettes = {
  leather: { W: '#9C6138', WD: '#6B3F22', WL: '#E0BC97', INK: '#3A2416', num: '3' },
  bronze:  { W: '#9A8250', WD: '#6A5836', WL: '#D6C596', INK: '#3B321E', num: '8' },
  alum:    { W: '#8A959E', WD: '#5C6872', WL: '#D9E0E5', INK: '#2F3A42', num: '10' },
  steel:   { W: '#75838F', WD: '#48535E', WL: '#CCD5DC', INK: '#2B353D', num: '11' },
  paper:   { W: '#B9A98C', WD: '#7E6E52', WL: '#F3EBDB', INK: '#534734', num: '1' },
  cotton:  { W: '#C3B393', WD: '#8C7B5D', WL: '#F1EADB', INK: '#51463A', num: '2' },
  linen:   { W: '#C9BCA4', WD: '#8E8067', WL: '#F2EBDD', INK: '#544833', num: '4' },
  iron:    { W: '#6E767D', WD: '#414A50', WL: '#CCD3D9', INK: '#2B3238', num: '6' },
  pottery: { W: '#B98A6B', WD: '#8A5F45', WL: '#EAD7C6', INK: '#50362A', num: '9' },
  silk:     { W: '#C9A96B', WD: '#8E6E3C', WL: '#F5EBD7', INK: '#5A4526', num: '12' },
  lace:     { W: '#B9A9BE', WD: '#7E6C86', WL: '#F2ECF3', INK: '#4E4056', num: '13' },
  ivory:    { W: '#D9CDB4', WD: '#9E9175', WL: '#F6F1E6', INK: '#574F3D', num: '14' },
  crystal:  { W: '#9FB8C4', WD: '#67818F', WL: '#E4EEF3', INK: '#384E5A', num: '15' },
  wax:      { W: '#D9A85C', WD: '#9C7132', WL: '#F7E9CE', INK: '#5B431F', num: '16' },
  furniture:{ W: '#A07A52', WD: '#6B4E30', WL: '#EADCC9', INK: '#46341F', num: '17' },
  porcelain:{ W: '#9DB5B8', WD: '#647D80', WL: '#E8F0F0', INK: '#385052', num: '18' },
  bronze19: { W: '#9A8250', WD: '#6A5836', WL: '#D6C596', INK: '#3B321E', num: '19' },
  china:    { W: '#94AEBE', WD: '#5E7889', WL: '#E5EDF3', INK: '#334A59', num: '20' },
  brass:    { W: '#B5A642', WD: '#7E7530', WL: '#EFE9C4', INK: '#4B4620', num: '21' },
  copper22: { W: '#B87333', WD: '#82521F', WL: '#EBD5BE', INK: '#4E3118', num: '22' },
  coral:    { W: '#E07A5F', WD: '#A4503A', WL: '#F7DDD2', INK: '#5C2E21', num: '35' },
  sapphire: { W: '#4A6FA5', WD: '#2E4A75', WL: '#DCE5F1', INK: '#1F3352', num: '45' },
  gold55:   { W: '#D4AF37', WD: '#9A7C22', WL: '#F6ECC6', INK: '#5A4818', num: '55' },
  silver25: { W: '#C0C0C0', WD: '#4C5560', WL: '#EEF2F5', INK: '#39424C', num: '25' },
};

function wrap(inner, c, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400" role="img" aria-label="${title}"><rect width="400" height="400" fill="#FFFFFF"/><g fill="none" stroke="${c.W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
}
function num(c, x, y, size = 40) {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${size}" fill="${c.INK}" stroke="none">${c.num}</text>`;
}
function grain(c, x, y, w, h) {
  return `<path d="M${x} ${y + h * 0.25} q${w * 0.25} -7 ${w * 0.5} 0 t${w * 0.5} 0 M${x} ${y + h * 0.55} q${w * 0.3} 7 ${w * 0.6} 0" stroke="${c.WD}" stroke-width="2" opacity="0.45"/>`;
}

// Generic shape library keyed by product type. Each returns inner SVG.
const shapes = {
  wallet: (c) => `<rect x="90" y="120" width="220" height="160" rx="12" fill="${c.WL}" stroke-width="8"/>
    <path d="M90 175 h220" stroke="${c.WD}" stroke-width="4"/>
    <rect x="200" y="175" width="100" height="105" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 150, 220, 44)}<path d="M215 230 h70 M215 255 h50" stroke="${c.WD}" stroke-width="3"/>`,
  bracelet: (c) => `<path d="M200 95 C 115 95, 78 165, 90 245 C 102 312, 298 312, 310 245 C 322 165, 285 95, 200 95 Z" stroke="${c.WD}" stroke-width="9"/>
    <circle cx="200" cy="100" r="17" fill="${c.WL}"/><circle cx="145" cy="118" r="17" fill="${c.WL}"/>
    <circle cx="105" cy="165" r="17" fill="${c.WL}"/><circle cx="100" cy="225" r="17" fill="${c.WL}"/>
    <circle cx="130" cy="285" r="17" fill="${c.WL}"/><circle cx="200" cy="310" r="17" fill="${c.WL}"/>
    <circle cx="270" cy="285" r="17" fill="${c.WL}"/><circle cx="300" cy="225" r="17" fill="${c.WL}"/>
    <circle cx="295" cy="165" r="17" fill="${c.WL}"/><circle cx="255" cy="118" r="17" fill="${c.WL}"/>${num(c, 200, 210, 30)}`,
  cuff: (c) => `<path d="M130 90 C 80 120, 80 280, 130 310 L190 310 C 145 275, 145 125, 190 90 Z" fill="${c.WL}" stroke-width="9"/>
    <path d="M150 120 C 120 155, 120 245, 150 280" stroke="${c.WD}" stroke-width="3"/>
    <path d="M170 100 C 145 140, 145 260, 170 300" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 125, 210, 34)}`,
  keychain: (c) => `<circle cx="200" cy="80" r="34" stroke="${c.WD}" stroke-width="10"/>
    <path d="M200 114 v26" stroke="${c.WD}" stroke-width="6"/>
    <rect x="150" y="140" width="100" height="150" rx="18" fill="${c.WL}" stroke-width="8"/>
    ${num(c, 200, 220, 56)}`,
  pendant: (c) => `<path d="M140 40 C 140 100, 260 100, 260 40" stroke="${c.WD}" stroke-width="5"/>
    <circle cx="200" cy="185" r="72" fill="${c.WL}" stroke-width="8"/>
    <circle cx="200" cy="185" r="56" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 205, 54)}`,
  dogtag: (c) => `<path d="M145 35 C 145 95, 255 95, 255 35" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="200" cy="55" r="9" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <rect x="145" y="70" width="110" height="150" rx="22" fill="${c.WL}" stroke-width="7"/>
    ${num(c, 200, 140, 44)}<path d="M170 170 h60 M170 192 h45" stroke="${c.WD}" stroke-width="3"/>`,
  earrings: (c) => `<circle cx="135" cy="90" r="12" fill="#FFFFFF" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="265" cy="90" r="12" fill="#FFFFFF" stroke="${c.WD}" stroke-width="4"/>
    <path d="M135 102 v40 M265 102 v40" stroke="${c.WD}" stroke-width="4"/>
    <path d="M135 142 C 95 190, 105 250, 135 265 C 165 250, 175 190, 135 142 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M265 142 C 225 190, 235 250, 265 265 C 295 250, 305 190, 265 142 Z" fill="${c.WL}" stroke-width="6"/>
    ${num(c, 135, 232, 26)}${num(c, 265, 232, 26)}`,
  ring: (c) => `<ellipse cx="200" cy="215" rx="105" ry="120" stroke="${c.W}" stroke-width="26"/>
    <ellipse cx="200" cy="215" rx="78" ry="92" stroke="${c.WD}" stroke-width="3"/>
    <rect x="170" y="70" width="60" height="46" rx="8" fill="${c.WL}" stroke-width="6"/>
    ${num(c, 200, 104, 26)}`,
  watch: (c) => `<rect x="168" y="35" width="64" height="95" rx="10" fill="${c.WL}"/>
    <rect x="168" y="270" width="64" height="95" rx="10" fill="${c.WL}"/>
    <circle cx="200" cy="200" r="84" fill="${c.WL}" stroke-width="9"/>
    <circle cx="200" cy="200" r="66" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M200 200 v-38 M200 200 l28 18" stroke="${c.INK}" stroke-width="4"/>
    <circle cx="200" cy="200" r="5" fill="${c.WD}" stroke="none"/>${num(c, 200, 168, 20)}`,
  strap: (c) => `<path d="M170 60 q30 -22 60 0 l-8 130 q-22 -12 -44 0 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M162 190 q38 14 76 0 l-10 145 q-28 16 -56 0 Z" fill="${c.WL}" stroke-width="7"/>
    ${grain(c, 170, 70, 60, 110)}${grain(c, 166, 200, 68, 130)}
    <circle cx="200" cy="185" r="16" fill="#FFFFFF" stroke="${c.WD}" stroke-width="4"/>${num(c, 200, 158, 22)}`,
  album: (c) => `<rect x="80" y="95" width="240" height="215" rx="8" fill="${c.WL}" stroke-width="10"/>
    ${grain(c, 86, 101, 228, 203)}
    <rect x="120" y="135" width="160" height="140" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M135 250 l40 -45 l35 38 l30 -28 l30 35" stroke="${c.WD}" stroke-width="3"/>
    <circle cx="160" cy="170" r="14" fill="${c.WL}" stroke="none"/>${num(c, 200, 290, 26)}`,
  journal: (c) => `<rect x="110" y="70" width="180" height="260" rx="10" fill="${c.WL}" stroke-width="8"/>
    <path d="M138 70 v260 M150 70 v260" stroke="${c.WD}" stroke-width="3"/>
    ${grain(c, 160, 80, 120, 240)}
    <rect x="185" y="150" width="72" height="90" rx="4" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 221, 205, 40)}`,
  bookmark: (c) => `<path d="M158 55 h84 v265 l-42 -34 l-42 34 Z" fill="${c.WL}" stroke-width="7"/>
    ${grain(c, 168, 65, 64, 240)}<path d="M172 70 v230" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 200, 160, 46)}<path d="M178 205 h44 M178 232 h30" stroke="${c.WD}" stroke-width="3"/>`,
  frame: (c) => `<rect x="80" y="60" width="240" height="280" rx="6" fill="${c.WL}" stroke-width="14"/>
    ${grain(c, 84, 64, 232, 272)}
    <rect x="112" y="92" width="176" height="200" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <circle cx="160" cy="150" r="18" fill="${c.WL}" stroke="none"/>
    <path d="M120 270 l48 -52 l40 40 l35 -30 l45 42" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 322, 22)}`,
  portrait: (c) => `<rect x="70" y="70" width="260" height="260" rx="6" fill="${c.WL}" stroke-width="14"/>
    <rect x="102" y="102" width="196" height="196" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <circle cx="200" cy="170" r="34" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    <path d="M140 270 q22 -55 60 -55 q38 0 60 55" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 305, 26)}`,
  wallart: (c) => `<rect x="55" y="105" width="290" height="190" rx="8" fill="${c.WL}" stroke-width="13"/>
    ${grain(c, 60, 110, 280, 180)}
    ${num(c, 200, 205, 76)}<text x="200" y="248" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${c.WD}" stroke="none">YEARS</text>
    <path d="M110 268 h180" stroke="${c.WD}" stroke-width="2"/>`,
  plaque: (c) => `<rect x="60" y="130" width="280" height="140" rx="10" fill="${c.WL}" stroke-width="10"/>
    ${grain(c, 66, 136, 268, 128)}
    ${num(c, 200, 205, 62)}<text x="200" y="240" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="${c.WD}" stroke="none">ANNIVERSARY</text>
    <circle cx="82" cy="152" r="5" fill="${c.WD}" stroke="none"/><circle cx="318" cy="152" r="5" fill="${c.WD}" stroke="none"/>
    <circle cx="82" cy="248" r="5" fill="${c.WD}" stroke="none"/><circle cx="318" cy="248" r="5" fill="${c.WD}" stroke="none"/>`,
  starmap: (c) => `<rect x="70" y="55" width="260" height="290" rx="6" fill="${c.WL}" stroke-width="12"/>
    <rect x="98" y="83" width="204" height="234" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    <circle cx="140" cy="130" r="5" fill="${c.W}" stroke="none"/><circle cx="205" cy="110" r="6" fill="${c.W}" stroke="none"/>
    <circle cx="270" cy="150" r="5" fill="${c.W}" stroke="none"/><circle cx="165" cy="190" r="7" fill="${c.W}" stroke="none"/>
    <circle cx="245" cy="220" r="5" fill="${c.W}" stroke="none"/><circle cx="130" cy="260" r="6" fill="${c.W}" stroke="none"/>
    <path d="M140 130 L205 110 L270 150 M165 190 L245 220" stroke="${c.WD}" stroke-width="1.5"/>
    <path d="M120 300 h160" stroke="${c.WD}" stroke-width="2"/>${num(c, 200, 295, 22)}`,
  map: (c) => `<rect x="70" y="80" width="260" height="240" rx="6" fill="${c.WL}" stroke-width="12"/>
    ${grain(c, 76, 86, 248, 228)}
    <path d="M100 130 q40 -30 80 0 t80 0 t40 0 M100 190 q40 30 80 0 t80 0 t40 0 M100 250 q40 -30 80 0 t80 0 t40 0" stroke="${c.WD}" stroke-width="2.5" opacity="0.7"/>
    <path d="M200 110 l8 18 l20 4 l-14 14 l3 20 l-17 -10 l-17 10 l3 -20 l-14 -14 l20 -4 Z" fill="${c.W}" stroke="none"/>
    ${num(c, 200, 300, 24)}`,
  heart: (c) => `<path d="M200 300 C 150 240, 100 205, 100 160 C 100 120, 145 110, 170 140 L200 172 L230 140 C 255 110, 300 120, 300 160 C 300 205, 250 240, 200 300 Z" fill="${c.WL}" stroke-width="9"/>
    ${num(c, 200, 205, 48)}`,
  apron: (c) => `<path d="M150 70 h100 l-8 45 h40 l-12 200 q-70 25 -140 0 l-12 -200 h40 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M155 75 q45 35 90 0" stroke="${c.WD}" stroke-width="4"/>
    <rect x="165" y="170" width="70" height="60" rx="4" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 200, 212, 38)}`,
  mat: (c) => `<rect x="60" y="130" width="280" height="140" rx="10" fill="${c.WL}" stroke-width="9"/>
    ${grain(c, 66, 136, 268, 128)}
    ${num(c, 130, 210, 56)}<path d="M210 180 h90 M210 215 h70 M210 245 h85" stroke="${c.WD}" stroke-width="4"/>`,
  coasters: (c) => `<circle cx="140" cy="150" r="56" fill="${c.WL}" stroke-width="7"/>
    <circle cx="260" cy="150" r="56" fill="${c.WL}" stroke-width="7"/>
    <circle cx="140" cy="270" r="56" fill="${c.WL}" stroke-width="7"/>
    ${num(c, 140, 165, 40)}${num(c, 260, 165, 40)}${num(c, 140, 285, 40)}
    <path d="M245 270 q15 -22 30 0 q15 22 30 0" stroke="${c.WD}" stroke-width="4"/>`,
  vase: (c) => `<path d="M170 80 h60 v30 q40 30 40 110 q0 90 -70 90 q-70 0 -70 -90 q0 -80 40 -110 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M160 190 q40 20 80 0 M160 230 q40 20 80 0" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 265, 34)}<path d="M200 80 v-25" stroke="${c.WD}" stroke-width="4"/>`,
  candlesticks: (c) => `<path d="M150 130 h30 v150 h-30 Z M220 130 h30 v150 h-30 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M140 130 h50 M210 130 h50 M135 280 h60 M205 280 h60" stroke="${c.WD}" stroke-width="6"/>
    <path d="M165 130 v-30 q0 -15 15 -15 t15 15 v30 Z M235 130 v-40 q0 -15 15 -15 t15 15 v40 Z" fill="${c.WL}" stroke-width="4"/>
    <path d="M180 85 v-28 M250 75 v-38" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="180" cy="52" r="7" fill="${c.W}" stroke="none"/><circle cx="250" cy="34" r="7" fill="${c.W}" stroke="none"/>${num(c, 200, 350, 28)}`,
  opener: (c) => `<path d="M150 90 h60 l-6 190 q-24 20 -48 0 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M150 90 q30 -35 60 0" stroke="${c.WD}" stroke-width="5"/>
    <path d="M165 120 h30" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 180, 205, 34)}<path d="M168 265 h24" stroke="${c.WD}" stroke-width="3"/>`,
  letterOpener: (c) => `<path d="M120 300 q-14 -10 -10 -30 l24 -120 q4 -18 22 -18 h8 q18 0 22 18 l24 120 q4 20 -10 30 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M137 132 q63 -22 126 0" stroke="${c.WD}" stroke-width="4"/>
    <path d="M150 175 h100 M154 205 h92 M160 235 h80" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    ${num(c, 200, 268, 36)}<path d="M180 300 h40" stroke="${c.WD}" stroke-width="3"/>`,
  stopper: (c) => `<circle cx="200" cy="85" r="40" fill="${c.WL}" stroke-width="8"/>
    ${num(c, 200, 98, 34)}
    <path d="M175 125 h50 v60 h-50 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M175 185 q25 18 50 0 v45 q-25 18 -50 0 Z" fill="${c.WL}" stroke="${c.WD}" stroke-width="4"/>`,
  shaker: (c) => `<path d="M150 110 l10 -35 h80 l10 35 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M150 110 q-10 40 5 90 l5 110 q40 20 80 0 l5 -110 q15 -50 5 -90 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M158 155 h84 M160 250 h80" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 215, 44)}`,
  windchime: (c) => `<path d="M100 70 h200" stroke="${c.WD}" stroke-width="7"/>
    <path d="M140 70 v25 M200 70 v25 M260 70 v25" stroke="${c.WD}" stroke-width="3"/>
    <rect x="124" y="95" width="32" height="150" rx="5" fill="${c.WL}"/>
    <rect x="184" y="95" width="32" height="200" rx="5" fill="${c.WL}"/>
    <rect x="244" y="95" width="32" height="125" rx="5" fill="${c.WL}"/>
    ${num(c, 200, 180, 26)}<circle cx="200" cy="335" r="28" fill="${c.WL}" stroke="${c.WD}" stroke-width="4"/>${num(c, 200, 345, 26)}`,
  compass: (c) => `<circle cx="200" cy="200" r="122" fill="${c.WL}" stroke-width="10"/>
    <circle cx="200" cy="200" r="94" fill="#FFFFFF" stroke="${c.WD}" stroke-width="4"/>
    <path d="M200 120 l18 80 l-18 80 l-18 -80 Z" fill="${c.W}" stroke="none"/>
    <path d="M200 120 l18 80 h-18 Z" fill="${c.WD}" stroke="none"/>
    <path d="M120 200 h160 M200 120 v160" stroke="${c.WD}" stroke-width="1.5"/>
    <text x="200" y="88" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${c.INK}" stroke="none">N</text>
    <circle cx="200" cy="200" r="8" fill="${c.INK}" stroke="none"/>${num(c, 200, 275, 22)}`,
  tray: (c) => `<rect x="80" y="120" width="240" height="160" rx="18" fill="${c.WL}" stroke-width="8"/>
    <rect x="96" y="136" width="208" height="128" rx="10" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 200, 205, 56)}<path d="M120 245 h160" stroke="${c.WD}" stroke-width="2"/>`,
  wineLabel: (c) => `<rect x="110" y="100" width="180" height="200" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M125 125 h150 M125 275 h150" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 200, 205, 60)}<text x="200" y="240" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="${c.WD}" stroke="none">ANNIVERSARY</text>`,
  photoBook: (c) => `<rect x="95" y="80" width="210" height="240" rx="6" fill="${c.WL}" stroke-width="8"/>
    <path d="M200 80 v240" stroke="${c.WD}" stroke-width="4"/>
    <rect x="112" y="108" width="72" height="88" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    <rect x="216" y="108" width="72" height="88" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    <path d="M120 180 l20 -22 l16 16 l14 -12 l14 18" stroke="${c.WD}" stroke-width="2"/>
    <path d="M224 180 l20 -22 l16 16 l14 -12 l14 18" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 200, 265, 42)}`,
  letter: (c) => `<rect x="90" y="95" width="220" height="210" rx="4" fill="${c.WL}" stroke-width="7"/>
    <path d="M90 105 L200 200 L310 105" stroke="${c.WD}" stroke-width="3"/>
    <path d="M115 150 h60 M115 180 h90 M115 240 h170 M115 265 h140" stroke="${c.WD}" stroke-width="2.5" opacity="0.7"/>
    ${num(c, 200, 235, 30)}`,
  newspaper: (c) => `<rect x="80" y="90" width="240" height="220" rx="3" fill="${c.WL}" stroke-width="6"/>
    <path d="M92 118 h216" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 200, 165, 40)}<text x="200" y="192" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="${c.WD}" stroke="none">ANNIVERSARY EDITION</text>
    <path d="M95 215 h90 M95 235 h90 M95 255 h90 M200 215 h105 M200 235 h105 M200 255 h80" stroke="${c.WD}" stroke-width="2.5"/>`,
  scarf: (c) => `<path d="M118 92 q82 -44 164 0 l-10 40 q-72 -34 -144 0 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M132 128 l-22 196 q34 18 68 0 l10 -194 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M222 128 l22 196 q-34 18 -68 0 l-10 -194 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M118 300 q32 -16 64 0 M218 300 q32 -16 64 0" stroke="${c.WD}" stroke-width="3"/>
    ${grain(c, 140, 160, 50, 120)}${num(c, 170, 235, 30)}`,
  tote: (c) => `<path d="M118 150 q0 -70 82 -70 q82 0 82 70" stroke="${c.WD}" stroke-width="7"/>
    <path d="M138 150 q0 -56 62 -56 q62 0 62 56" stroke="${c.WD}" stroke-width="4"/>
    <path d="M95 150 h210 l-18 170 q-87 22 -174 0 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M120 185 h160" stroke="${c.WD}" stroke-width="3"/>
    <rect x="150" y="215" width="100" height="70" rx="4" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2"/>
    ${num(c, 200, 262, 40)}`,
  throw: (c) => `<rect x="70" y="100" width="260" height="195" rx="10" fill="${c.WL}" stroke-width="8"/>
    <path d="M70 158 h260 M70 240 h260" stroke="${c.WD}" stroke-width="3"/>
    <path d="M110 158 v82 M160 158 v82 M210 158 v82 M260 158 v82" stroke="${c.WD}" stroke-width="2" opacity="0.55"/>
    <path d="M82 295 v20 M104 295 v20 M126 295 v20 M148 295 v20 M170 295 v20 M192 295 v20 M214 295 v20 M236 295 v20 M258 295 v20 M280 295 v20 M302 295 v20 M318 295 v20" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 143, 34)}`,
  pillow: (c) => `<path d="M95 95 q105 -18 210 0 q18 105 0 210 q-105 18 -210 0 q-18 -105 0 -210 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M110 110 q90 -12 180 0 q12 90 0 180 q-90 12 -180 0 q-12 -90 0 -180 Z" stroke="${c.WD}" stroke-width="2"/>
    <path d="M155 200 q45 -26 90 0 M200 155 v90" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 216, 50)}`,
  basket: (c) => `<path d="M120 180 q80 -110 160 0" stroke="${c.WD}" stroke-width="8"/>
    <path d="M75 180 h250 l-22 130 q-103 26 -206 0 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M70 210 h260 M73 250 h254" stroke="${c.WD}" stroke-width="3"/>
    <path d="M110 182 l-8 126 M160 182 l-5 130 M210 182 l5 130 M260 182 l8 126" stroke="${c.WD}" stroke-width="2" opacity="0.55"/>
    ${num(c, 200, 262, 38)}`,
  quilt: (c) => `<rect x="65" y="95" width="270" height="210" rx="8" fill="${c.WL}" stroke-width="8"/>
    <path d="M65 165 h270 M65 235 h270 M155 95 v210 M245 95 v210" stroke="${c.WD}" stroke-width="3"/>
    <path d="M86 116 l28 28 M162 276 l28 -28 M262 116 l28 28 M86 274 l28 -28" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 110, 141, 30)}`,
  towel: (c) => `<rect x="105" y="110" width="190" height="180" rx="8" fill="${c.WL}" stroke-width="8"/>
    <path d="M140 110 q60 -26 120 0" stroke="${c.WD}" stroke-width="3"/>
    <path d="M105 160 h190" stroke="${c.WD}" stroke-width="4"/>
    <path d="M125 185 v80 M150 185 v80 M175 185 v80 M200 185 v80 M225 185 v80 M250 185 v80 M275 185 v80" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 150, 32)}`,
  handkerchief: (c) => `<rect x="105" y="105" width="190" height="190" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M116 116 h168 v168 h-168 Z" stroke="${c.WD}" stroke-width="2" stroke-dasharray="6 6"/>
    <path d="M105 105 l48 0 l-48 48 Z" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 205, 228, 56)}`,
  runner: (c) => `<rect x="70" y="155" width="260" height="100" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M122 155 v100 M278 155 v100" stroke="${c.WD}" stroke-width="3"/>
    <path d="M78 182 h244 M78 228 h244" stroke="${c.WD}" stroke-width="2" opacity="0.6"/>
    <path d="M80 255 v20 M100 255 v20 M120 255 v20 M140 255 v20 M160 255 v20 M180 255 v20 M200 255 v20 M220 255 v20 M240 255 v20 M260 255 v20 M280 255 v20 M300 255 v20 M320 255 v20" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 220, 40)}`,
  napkins: (c) => `<path d="M85 245 L140 130 L195 245 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M205 245 L260 130 L315 245 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M112 190 h56 M232 190 h56" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 140, 232, 34)}${num(c, 260, 232, 34)}`,
  cufflinks: (c) => `<circle cx="140" cy="160" r="42" fill="${c.WL}" stroke-width="7"/>
    <circle cx="260" cy="160" r="42" fill="${c.WL}" stroke-width="7"/>
    <circle cx="140" cy="160" r="26" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2.5"/>
    <circle cx="260" cy="160" r="26" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2.5"/>
    <path d="M140 202 v60 M260 202 v60" stroke="${c.WD}" stroke-width="6"/>
    <path d="M124 262 h32 M244 262 h32" stroke="${c.WD}" stroke-width="7"/>
    ${num(c, 140, 170, 28)}${num(c, 260, 170, 28)}`,
  bookends: (c) => `<path d="M70 305 v-160 h36 v160 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M330 305 v-160 h-36 v160 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M55 305 h290" stroke="${c.WD}" stroke-width="6"/>
    <rect x="130" y="172" width="26" height="133" fill="${c.WL}" stroke-width="4"/>
    <rect x="162" y="162" width="26" height="143" fill="${c.WL}" stroke-width="4"/>
    <rect x="194" y="182" width="26" height="123" fill="${c.WL}" stroke-width="4"/>
    <rect x="226" y="170" width="26" height="135" fill="${c.WL}" stroke-width="4"/>
    ${num(c, 88, 230, 22)}${num(c, 312, 230, 22)}`,
  plantstand: (c) => `<path d="M200 220 v-70 M200 180 q-40 -30 -30 -64 q34 6 30 64 M200 170 q40 -30 30 -64 q-34 6 -30 64" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    <path d="M158 220 h84 l-14 62 h-56 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M152 220 h96" stroke="${c.WD}" stroke-width="7"/>
    <path d="M200 282 l-32 52 M200 282 l32 52 M200 282 v52" stroke="${c.WD}" stroke-width="5"/>
    ${num(c, 200, 262, 26)}`,
  memorybox: (c) => `<rect x="95" y="160" width="210" height="150" rx="8" fill="${c.WL}" stroke-width="8"/>
    <path d="M95 196 h210" stroke="${c.WD}" stroke-width="5"/>
    <path d="M200 196 v114" stroke="${c.WD}" stroke-width="4"/>
    <path d="M138 160 v-38 q0 -20 20 -20 h84 q20 0 20 20 v38" fill="${c.WL}" stroke="${c.WD}" stroke-width="5"/>
    ${num(c, 200, 268, 40)}`,
  skillet: (c) => `<ellipse cx="160" cy="210" rx="92" ry="72" fill="${c.WL}" stroke-width="8"/>
    <ellipse cx="160" cy="210" rx="68" ry="50" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M246 190 L338 178 L338 202 L246 230 Z" fill="${c.WL}" stroke-width="6"/>
    ${num(c, 160, 230, 46)}`,
  brooch: (c) => `<circle cx="200" cy="200" r="88" fill="${c.WL}" stroke-width="8"/>
    <circle cx="200" cy="200" r="70" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <circle cx="200" cy="200" r="52" fill="${c.WL}" stroke="${c.WD}" stroke-width="2"/>
    <path d="M200 130 v-24 M200 270 v24 M130 200 h-24 M270 200 h24" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 200, 222, 46)}`,
  bowl: (c) => `<path d="M90 180 q110 -30 220 0 q-12 120 -110 120 q-98 0 -110 -120 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M90 180 q110 34 220 0" fill="none" stroke="${c.WD}" stroke-width="4"/>
    <path d="M108 215 q92 26 184 0" fill="none" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    <path d="M150 302 h100" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 200, 260, 40)}`,
  planter: (c) => `<path d="M130 220 h140 l-16 110 h-108 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M124 220 h152" stroke="${c.WD}" stroke-width="7"/>
    <path d="M200 220 v-70 M200 180 q-40 -30 -30 -64 q34 6 30 64 M200 170 q40 -30 30 -64 q-34 6 -30 64" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 288, 44)}`,
  figurine: (c) => `<ellipse cx="200" cy="332" rx="66" ry="14" fill="${c.WL}" stroke-width="6"/>
    <path d="M188 320 q-6 -52 12 -88 q18 36 12 88 Z" fill="${c.WL}" stroke-width="6"/>
    <circle cx="200" cy="218" r="26" fill="${c.WL}" stroke-width="6"/>
    <path d="M224 214 l28 6 l-28 8 Z" fill="${c.WD}" stroke="none"/>
    <path d="M186 250 q-44 8 -34 44 q26 -8 34 -44" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 302, 22)}`,
  ornament: (c) => `<path d="M200 40 v32" stroke="${c.WD}" stroke-width="5"/>
    <rect x="186" y="68" width="28" height="18" rx="3" fill="${c.WL}" stroke-width="4"/>
    <circle cx="200" cy="205" r="90" fill="${c.WL}" stroke-width="8"/>
    <circle cx="200" cy="205" r="72" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M150 150 q50 30 100 0 M150 260 q50 -30 100 0" fill="none" stroke="${c.WD}" stroke-width="2.5" opacity="0.7"/>
    ${num(c, 200, 228, 46)}`,
  mug: (c) => `<path d="M110 140 h160 v140 q-80 30 -160 0 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M270 170 q55 -10 55 45 q0 55 -55 45" fill="none" stroke="${c.WD}" stroke-width="9"/>
    <ellipse cx="190" cy="140" rx="80" ry="20" fill="#FFFFFF" stroke="${c.WD}" stroke-width="4"/>
    <path d="M120 195 h140" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    ${num(c, 190, 265, 44)}`,
  teapot: (c) => `<path d="M120 175 q80 -40 160 0 q20 90 -80 110 q-100 -20 -80 -110 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M125 190 q-50 -10 -55 30 q-2 18 20 18 q20 0 38 -22" fill="${c.WL}" stroke-width="6"/>
    <path d="M280 185 q45 -5 40 35 q-5 30 -38 20" fill="none" stroke="${c.WD}" stroke-width="8"/>
    <path d="M160 160 q40 -30 80 0" fill="none" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="200" cy="145" r="12" fill="${c.WL}" stroke-width="4"/>
    ${num(c, 200, 238, 44)}`,
  dinnerPlate: (c) => `<circle cx="200" cy="200" r="130" fill="${c.WL}" stroke-width="9"/>
    <circle cx="200" cy="200" r="104" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <circle cx="200" cy="200" r="80" fill="${c.WL}" stroke="${c.WD}" stroke-width="2.5" opacity="0.7"/>
    ${num(c, 200, 225, 56)}`,

  // --- new material shapes (silk / lace / ivory / crystal / wax / furniture / china) ---
  pillowcase: (c) => `<path d="M95 120 q105 -14 210 0 q14 80 0 160 q-105 14 -210 0 q-14 -80 0 -160 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M95 152 q105 -12 210 0" stroke="${c.WD}" stroke-width="3"/>
    <path d="M120 178 q80 18 160 0" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 245, 44)}`,
  tie: (c) => `<path d="M170 80 l30 30 l30 -30 l18 34 l-34 46 l34 160 q-48 22 -96 0 l34 -160 l-34 -46 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M170 114 l30 30 l30 -30" stroke="${c.WD}" stroke-width="3"/>
    <path d="M182 262 h36 M184 300 h32" stroke="${c.WD}" stroke-width="3" opacity="0.6"/>
    ${num(c, 200, 218, 28)}`,
  pocketSquare: (c) => `<path d="M120 300 L200 92 L280 300 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M145 300 L200 132 L255 300" stroke="${c.WD}" stroke-width="3"/>
    <path d="M170 300 L200 172 L230 300" stroke="${c.WD}" stroke-width="2" opacity="0.6"/>
    ${num(c, 200, 268, 32)}`,
  blouse: (c) => `<path d="M158 92 L200 118 L242 92 L292 132 L262 172 L250 158 L250 310 Q200 326 150 310 L150 158 L138 172 L108 132 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M158 92 L200 160 L242 92" stroke="${c.WD}" stroke-width="3"/>
    <path d="M150 205 h100 M150 248 h100" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 285, 26)}`,
  sleepMask: (c) => `<path d="M100 150 q100 -30 200 0 q14 70 -30 90 q-70 22 -140 0 q-44 -20 -30 -90 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M100 170 q-40 -6 -55 -30 M300 170 q40 -6 55 -30" stroke="${c.WD}" stroke-width="6"/>
    <path d="M200 150 v90" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 218, 40)}`,
  duvet: (c) => `<rect x="70" y="120" width="260" height="180" rx="10" fill="${c.WL}" stroke-width="8"/>
    <path d="M70 165 h260" stroke="${c.WD}" stroke-width="4"/>
    <path d="M100 195 q100 30 200 0 M100 235 q100 30 200 0" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    <path d="M82 285 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0" stroke="${c.WD}" stroke-width="2.5"/>
    ${num(c, 200, 158, 32)}`,
  robe: (c) => `<path d="M160 90 L200 115 L240 90 L290 135 L260 180 L248 168 L258 320 Q200 336 142 320 L152 168 L140 180 L110 135 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M160 90 L200 200 L240 90" stroke="${c.WD}" stroke-width="3"/>
    <path d="M150 230 q50 16 100 0" stroke="${c.WD}" stroke-width="8"/>
    <path d="M198 232 v70" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 285, 26)}`,
  scrunchie: (c) => `<circle cx="200" cy="205" r="74" fill="${c.WL}" stroke-width="8"/>
    <circle cx="200" cy="205" r="40" fill="#FFFFFF" stroke="${c.WD}" stroke-width="5"/>
    <path d="M200 131 q22 -14 40 2 q24 -6 34 16 q22 4 24 28 q16 14 6 36 q8 22 -12 36 q-2 24 -26 28 q-14 18 -36 10 q-18 14 -36 -2 q-20 12 -36 -8 q-24 0 -30 -24 q-18 -12 -12 -36 q-12 -20 6 -38 q-2 -24 22 -32 q10 -22 34 -18 q14 -18 36 -4 Z" fill="none" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 218, 28)}`,
  camisole: (c) => `<path d="M160 95 v55 M240 95 v55" stroke="${c.WD}" stroke-width="5"/>
    <path d="M160 150 q40 -20 80 0 l16 20 l-12 150 q-44 18 -88 0 l-12 -150 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M160 150 q40 26 80 0" stroke="${c.WD}" stroke-width="3"/>
    <path d="M152 212 q48 20 96 0" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 268, 34)}`,
  jewelryPouch: (c) => `<path d="M150 150 q50 -30 100 0 l26 150 q-76 26 -152 0 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M150 150 h100" stroke="${c.WD}" stroke-width="4"/>
    <path d="M150 150 q-30 -20 -20 -50 M250 150 q30 -20 20 -50" stroke="${c.WD}" stroke-width="4"/>
    <path d="M150 150 q50 24 100 0" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 245, 44)}`,
  teaTowel: (c) => `<path d="M110 110 h180 v190 q-90 20 -180 0 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M110 150 h180" stroke="${c.WD}" stroke-width="4"/>
    <path d="M110 176 h180" stroke="${c.WD}" stroke-width="2" opacity="0.6"/>
    <path d="M140 200 v45 M170 200 v45 M200 200 v45 M230 200 v45 M260 200 v45" stroke="${c.WD}" stroke-width="2" opacity="0.4"/>
    ${num(c, 200, 275, 34)}`,
  choker: (c) => `<path d="M110 200 C 110 130, 290 130, 290 200 C 290 250, 110 250, 110 200 Z" stroke="${c.WD}" stroke-width="9"/>
    <circle cx="200" cy="238" r="20" fill="${c.WL}" stroke-width="5"/>
    ${num(c, 200, 246, 22)}`,
  tablecloth: (c) => `<path d="M80 130 h240 v120 q-20 20 -40 0 q-20 20 -40 0 q-20 20 -40 0 q-20 20 -40 0 q-20 20 -40 0 q-20 20 -40 0 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M80 165 h240" stroke="${c.WD}" stroke-width="3"/>
    <path d="M120 195 h160" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 176, 34)}`,
  curtains: (c) => `<path d="M80 90 h240" stroke="${c.WD}" stroke-width="8"/>
    <path d="M100 90 q-12 120 0 230 q20 -14 40 0 q14 -120 26 -230 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M234 90 q12 120 26 230 q20 -14 40 0 q12 -120 0 -230 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M130 130 v170 M270 130 v170" stroke="${c.WD}" stroke-width="2" opacity="0.5"/>
    ${num(c, 200, 235, 44)}`,
  doily: (c) => `<circle cx="200" cy="200" r="120" fill="${c.WL}" stroke-width="6"/>
    <circle cx="200" cy="200" r="96" fill="none" stroke="${c.WD}" stroke-width="2.5" stroke-dasharray="5 7"/>
    <circle cx="200" cy="200" r="60" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M200 140 v-18 M200 278 v18 M140 200 h-18 M278 200 h18 M158 158 l-13 -13 M260 260 l13 13 M260 158 l13 -13 M158 260 l-13 13" stroke="${c.WD}" stroke-width="2.5"/>
    ${num(c, 200, 218, 42)}`,
  candleHolder: (c) => `<path d="M150 300 q50 -34 100 0 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M190 300 v-20 h20 v20" fill="${c.WL}" stroke-width="4"/>
    <rect x="184" y="170" width="32" height="110" rx="4" fill="${c.WL}" stroke-width="5"/>
    <path d="M200 170 v-14" stroke="${c.WD}" stroke-width="4"/>
    <path d="M200 156 q-16 -18 0 -40 q16 22 0 40 Z" fill="${c.W}" stroke="none"/>
    ${num(c, 200, 235, 26)}`,
  decanter: (c) => `<path d="M180 70 h40 v40 q45 40 45 120 q0 90 -65 90 q-65 0 -65 -90 q0 -80 45 -120 Z" fill="${c.WL}" stroke-width="7"/>
    <rect x="184" y="52" width="32" height="20" rx="4" fill="${c.WL}" stroke-width="4"/>
    <path d="M160 200 q40 16 80 0 M165 250 q35 12 70 0" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    ${num(c, 200, 285, 34)}`,
  wineGlasses: (c) => `<path d="M120 100 h60 q-4 60 -30 60 q-26 0 -30 -60 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M150 160 v110 M120 275 h60" stroke="${c.WD}" stroke-width="5"/>
    <path d="M220 100 h60 q-4 60 -30 60 q-26 0 -30 -60 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M250 160 v110 M220 275 h60" stroke="${c.WD}" stroke-width="5"/>
    ${num(c, 150, 235, 22)}${num(c, 250, 235, 22)}`,
  sealStamp: (c) => `<circle cx="200" cy="95" r="38" fill="${c.WL}" stroke-width="7"/>
    <path d="M185 128 h30 v40 h-30 Z" fill="${c.WL}" stroke-width="5"/>
    <path d="M165 168 h70 l-10 40 h-50 Z" fill="${c.WL}" stroke-width="5"/>
    <circle cx="200" cy="265" r="52" fill="${c.WL}" stroke-width="6"/>
    ${num(c, 200, 278, 36)}`,
  candleSet: (c) => `<rect x="110" y="200" width="44" height="110" rx="4" fill="${c.WL}" stroke-width="5"/>
    <rect x="180" y="160" width="44" height="150" rx="4" fill="${c.WL}" stroke-width="5"/>
    <rect x="250" y="230" width="44" height="80" rx="4" fill="${c.WL}" stroke-width="5"/>
    <path d="M132 200 v-18 M202 160 v-18 M272 230 v-18" stroke="${c.WD}" stroke-width="3"/>
    <path d="M132 182 q-12 -14 0 -28 q12 14 0 28 Z M202 142 q-12 -14 0 -28 q12 14 0 28 Z M272 212 q-12 -14 0 -28 q12 14 0 28 Z" fill="${c.W}" stroke="none"/>
    <path d="M95 310 h210" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 202, 245, 26)}`,
  waxWarmer: (c) => `<path d="M130 150 q70 -30 140 0 q-6 40 -70 40 q-64 0 -70 -40 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M170 190 h60 l-10 40 h-40 Z" fill="${c.WL}" stroke-width="5"/>
    <rect x="150" y="230" width="100" height="70" rx="10" fill="${c.WL}" stroke-width="6"/>
    <path d="M200 230 v-10" stroke="${c.WD}" stroke-width="4"/>
    <path d="M200 220 q-12 -14 0 -28 q12 14 0 28 Z" fill="${c.W}" stroke="none"/>
    ${num(c, 200, 272, 36)}`,
  beeswaxWraps: (c) => `<path d="M90 140 L200 100 L310 140 L280 300 L120 300 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M200 100 v200" stroke="${c.WD}" stroke-width="3"/>
    <path d="M130 170 L200 150 L270 170 M120 220 L200 200 L280 220 M115 265 L200 245 L285 265" stroke="${c.WD}" stroke-width="2" opacity="0.6"/>
    ${num(c, 200, 285, 34)}`,
  waxSculpture: (c) => `<ellipse cx="200" cy="332" rx="80" ry="14" fill="${c.WL}" stroke-width="6"/>
    <path d="M160 320 q-30 -60 10 -110 q-20 -50 30 -70 q50 20 30 70 q40 50 10 110 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M180 210 q20 20 40 0" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    ${num(c, 200, 302, 26)}`,
  sealKit: (c) => `<rect x="80" y="120" width="240" height="180" rx="10" fill="${c.WL}" stroke-width="7"/>
    <path d="M80 175 h240" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="140" cy="242" r="34" fill="#FFFFFF" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="222" cy="242" r="20" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M268 222 h30 v40 h-30 Z" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 140, 252, 24)}`,
  teaLights: (c) => `<ellipse cx="140" cy="252" rx="52" ry="24" fill="${c.WL}" stroke-width="6"/>
    <ellipse cx="260" cy="252" rx="52" ry="24" fill="${c.WL}" stroke-width="6"/>
    <ellipse cx="140" cy="246" rx="52" ry="24" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <ellipse cx="260" cy="246" rx="52" ry="24" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M140 240 q-10 -14 0 -26 q10 12 0 26 Z M260 240 q-10 -14 0 -26 q10 12 0 26 Z" fill="${c.W}" stroke="none"/>
    ${num(c, 140, 252, 26)}${num(c, 260, 252, 26)}`,
  taperCandles: (c) => `<path d="M170 320 L176 190 h18 l6 130 Z" fill="${c.WL}" stroke-width="5"/>
    <path d="M215 320 L221 160 h18 l6 160 Z" fill="${c.WL}" stroke-width="5"/>
    <path d="M185 190 v-16 M230 160 v-16" stroke="${c.WD}" stroke-width="3"/>
    <path d="M185 174 q-10 -14 0 -28 q10 14 0 28 Z M230 144 q-10 -14 0 -28 q10 14 0 28 Z" fill="${c.W}" stroke="none"/>
    <path d="M150 320 h110" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 200, 268, 24)}`,
  floatingCandles: (c) => `<path d="M80 220 q120 -30 240 0 q-14 110 -120 110 q-106 0 -120 -110 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M80 220 q120 30 240 0" fill="none" stroke="${c.WD}" stroke-width="4"/>
    <ellipse cx="150" cy="230" rx="34" ry="12" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <ellipse cx="250" cy="235" rx="30" ry="11" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M150 222 q-10 -14 0 -26 q10 12 0 26 Z M250 227 q-9 -12 0 -24 q9 12 0 24 Z" fill="${c.W}" stroke="none"/>
    ${num(c, 200, 292, 34)}`,
  armchair: (c) => `<path d="M120 180 q0 -60 80 -60 q80 0 80 60 v90 h-160 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M120 200 h-26 q-14 0 -14 20 v60 q0 16 20 16 h30 M280 200 h26 q14 0 14 20 v60 q0 16 -20 16 h-30" fill="${c.WL}" stroke-width="6"/>
    <rect x="130" y="250" width="140" height="50" rx="8" fill="${c.WL}" stroke-width="6"/>
    <path d="M140 300 v30 M260 300 v30" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 200, 285, 34)}`,
  sideTable: (c) => `<ellipse cx="200" cy="150" rx="95" ry="24" fill="${c.WL}" stroke-width="7"/>
    <path d="M120 152 v150 M280 152 v150" stroke="${c.WD}" stroke-width="6"/>
    <path d="M140 250 h120" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 200, 148, 30)}`,
  coffeeTable: (c) => `<rect x="70" y="170" width="260" height="60" rx="8" fill="${c.WL}" stroke-width="7"/>
    <path d="M95 230 v80 M305 230 v80" stroke="${c.WD}" stroke-width="6"/>
    <path d="M110 280 h180" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 200, 208, 36)}`,
  bookshelf: (c) => `<rect x="90" y="80" width="220" height="240" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M90 160 h220 M90 240 h220" stroke="${c.WD}" stroke-width="5"/>
    <rect x="105" y="100" width="20" height="60" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2.5"/>
    <rect x="130" y="115" width="18" height="45" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2.5"/>
    <rect x="155" y="95" width="22" height="65" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2.5"/>
    <rect x="105" y="180" width="18" height="60" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2.5"/>
    <rect x="128" y="195" width="22" height="45" fill="#FFFFFF" stroke="${c.WD}" stroke-width="2.5"/>
    ${num(c, 250, 288, 44)}`,
  floorLamp: (c) => `<path d="M140 120 h120 l-20 80 h-80 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M200 200 v130" stroke="${c.WD}" stroke-width="6"/>
    <path d="M160 330 h80 l-10 14 h-60 Z" fill="${c.WL}" stroke-width="5"/>
    ${num(c, 200, 165, 34)}`,
  ottoman: (c) => `<ellipse cx="200" cy="180" rx="100" ry="34" fill="${c.WL}" stroke-width="7"/>
    <path d="M100 180 v70 q100 46 200 0 v-70" fill="${c.WL}" stroke-width="7"/>
    <path d="M150 212 q50 22 100 0" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    <path d="M140 262 v24 M260 262 v24" stroke="${c.WD}" stroke-width="5"/>
    ${num(c, 200, 196, 40)}`,
  bedsideTable: (c) => `<rect x="110" y="160" width="180" height="120" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M110 200 h180" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="200" cy="185" r="8" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    <path d="M130 280 v40 M270 280 v40" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 200, 248, 40)}`,
  dresser: (c) => `<rect x="90" y="170" width="220" height="140" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M90 215 h220 M90 265 h220 M200 170 v140" stroke="${c.WD}" stroke-width="4"/>
    <rect x="150" y="55" width="100" height="100" rx="40" fill="${c.WL}" stroke-width="6"/>
    <circle cx="175" cy="193" r="6" fill="${c.WD}" stroke="none"/><circle cx="225" cy="193" r="6" fill="${c.WD}" stroke="none"/>
    <circle cx="175" cy="242" r="6" fill="${c.WD}" stroke="none"/><circle cx="225" cy="242" r="6" fill="${c.WD}" stroke="none"/>
    <path d="M110 310 v20 M290 310 v20" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 200, 125, 44)}`,
  mirror: (c) => `<ellipse cx="200" cy="170" rx="82" ry="110" fill="${c.WL}" stroke-width="9"/>
    <ellipse cx="200" cy="170" rx="64" ry="92" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M180 280 L160 340 M220 280 L240 340" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 200, 200, 44)}`,
  bench: (c) => `<rect x="70" y="170" width="260" height="34" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M95 204 v110 M305 204 v110" stroke="${c.WD}" stroke-width="7"/>
    <path d="M95 260 h210" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 200, 196, 26)}`,
  wardrobe: (c) => `<rect x="100" y="60" width="200" height="260" rx="6" fill="${c.WL}" stroke-width="7"/>
    <path d="M200 60 v260" stroke="${c.WD}" stroke-width="5"/>
    <circle cx="185" cy="195" r="8" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    <circle cx="215" cy="195" r="8" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    <path d="M120 300 v30 M280 300 v30" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 150, 120, 44)}`,
  bedFrame: (c) => `<path d="M70 200 v-70 q0 -20 20 -20 h40 q20 0 20 20 v70" fill="${c.WL}" stroke-width="7"/>
    <rect x="70" y="200" width="260" height="60" rx="8" fill="${c.WL}" stroke-width="7"/>
    <path d="M70 260 v50 M330 260 v50" stroke="${c.WD}" stroke-width="7"/>
    <path d="M120 200 q40 -24 80 0 q40 -24 80 0" stroke="${c.WD}" stroke-width="3" opacity="0.6"/>
    ${num(c, 200, 240, 34)}`,
  diningChair: (c) => `<path d="M140 100 q60 -20 120 0 l-10 130 h-100 Z" fill="${c.WL}" stroke-width="7"/>
    <rect x="130" y="230" width="140" height="30" rx="6" fill="${c.WL}" stroke-width="6"/>
    <path d="M145 260 v70 M255 260 v70" stroke="${c.WD}" stroke-width="6"/>
    <path d="M160 150 h80" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    ${num(c, 200, 200, 40)}`,
  diningTable: (c) => `<ellipse cx="200" cy="180" rx="130" ry="34" fill="${c.WL}" stroke-width="7"/>
    <path d="M100 190 v120 M300 190 v120" stroke="${c.WD}" stroke-width="7"/>
    <path d="M120 270 h160" stroke="${c.WD}" stroke-width="5"/>
    ${num(c, 200, 190, 40)}`,
  barStool: (c) => `<ellipse cx="200" cy="120" rx="66" ry="24" fill="${c.WL}" stroke-width="7"/>
    <path d="M150 128 l-16 190 M250 128 l16 190" stroke="${c.WD}" stroke-width="7"/>
    <path d="M145 230 h110" stroke="${c.WD}" stroke-width="5"/>
    <path d="M132 318 h30 M238 318 h30" stroke="${c.WD}" stroke-width="5"/>
    ${num(c, 200, 130, 30)}`,
  plateSet: (c) => `<ellipse cx="200" cy="250" rx="110" ry="26" fill="${c.WL}" stroke-width="7"/>
    <ellipse cx="200" cy="220" rx="100" ry="24" fill="${c.WL}" stroke-width="6"/>
    <ellipse cx="200" cy="190" rx="90" ry="22" fill="#FFFFFF" stroke="${c.WD}" stroke-width="5"/>
    <path d="M110 250 q90 26 180 0" fill="none" stroke="${c.WD}" stroke-width="2.5" opacity="0.6"/>
    ${num(c, 200, 200, 36)}`,
  dinnerSet: (c) => `<circle cx="200" cy="210" r="110" fill="${c.WL}" stroke-width="8"/>
    <circle cx="200" cy="210" r="84" fill="none" stroke="${c.WD}" stroke-width="3"/>
    <circle cx="200" cy="210" r="50" fill="${c.WL}" stroke="${c.WD}" stroke-width="3"/>
    <path d="M330 180 q40 -10 40 30 q0 40 -40 30" fill="none" stroke="${c.WD}" stroke-width="6"/>
    ${num(c, 200, 230, 44)}`,
  teaSet: (c) => `<path d="M110 170 q70 -34 140 0 q18 70 -70 88 q-88 -18 -70 -88 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M250 180 q35 -5 32 28 q-4 24 -30 16" fill="none" stroke="${c.WD}" stroke-width="6"/>
    <path d="M115 185 q-38 -8 -42 24 q0 14 16 14" fill="${c.WL}" stroke-width="5"/>
    <circle cx="180" cy="152" r="10" fill="${c.WL}" stroke-width="4"/>
    <path d="M115 300 h60 v26 h-60 Z M225 300 h60 v26 h-60 Z" fill="${c.WL}" stroke-width="5"/>
    <ellipse cx="145" cy="300" rx="30" ry="8" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <ellipse cx="255" cy="300" rx="30" ry="8" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 180, 225, 36)}`,

  // --- 25th silver anniversary shapes ---
  locket: (c) => `<path d="M150 48 C 150 105, 250 105, 250 48" stroke="${c.WD}" stroke-width="5"/>
    <circle cx="200" cy="108" r="9" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <path d="M200 117 v22" stroke="${c.WD}" stroke-width="4"/>
    <path d="M200 320 C 160 285, 118 250, 118 205 C 118 170, 150 152, 176 168 L200 188 L224 168 C 250 152, 282 170, 282 205 C 282 250, 240 285, 200 320 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M200 188 v132" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="200" cy="244" r="16" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 252, 26)}`,
  jewelryBox: (c) => `<path d="M100 180 L140 110 h120 l40 70 Z" fill="${c.WL}" stroke-width="7"/>
    <path d="M100 180 h200 v130 q-100 24 -200 0 Z" fill="${c.WL}" stroke-width="8"/>
    <path d="M100 200 h200 M200 200 v110" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="150" cy="255" r="20" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    <rect x="222" y="238" width="44" height="38" rx="3" fill="#FFFFFF" stroke="${c.WD}" stroke-width="3"/>
    ${num(c, 200, 160, 28)}`,
  keepsakeBox: (c) => `<rect x="90" y="150" width="220" height="170" rx="10" fill="${c.WL}" stroke-width="8"/>
    <rect x="90" y="118" width="220" height="42" rx="8" fill="${c.WL}" stroke-width="7"/>
    <path d="M200 118 v202" stroke="${c.WD}" stroke-width="6"/>
    <path d="M170 118 q30 -30 60 0" stroke="${c.WD}" stroke-width="4"/>
    <circle cx="200" cy="232" r="36" fill="#FFFFFF" stroke="${c.WD}" stroke-width="4"/>
    ${num(c, 200, 245, 36)}`,
  champagneFlutes: (c) => `<path d="M120 80 h48 q-3 70 -24 70 q-21 0 -24 -70 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M144 150 v130 M116 285 h56" stroke="${c.WD}" stroke-width="5"/>
    <path d="M232 80 h48 q-3 70 -24 70 q-21 0 -24 -70 Z" fill="${c.WL}" stroke-width="6"/>
    <path d="M256 150 v130 M228 285 h56" stroke="${c.WD}" stroke-width="5"/>
    <circle cx="136" cy="110" r="3" fill="${c.WD}" stroke="none"/><circle cx="150" cy="124" r="3" fill="${c.WD}" stroke="none"/>
    <circle cx="248" cy="108" r="3" fill="${c.WD}" stroke="none"/><circle cx="262" cy="122" r="3" fill="${c.WD}" stroke="none"/>
    ${num(c, 200, 225, 30)}`,
};

// year prefix -> palette key
const years = {
  l:  { pal: 'leather', labels: ['wallet','bracelet','keychain','pendant','strap','earrings','album','coasters','wallart','journal','apron','opener','mat','bookmark','portrait','letter','map','heart'] },
  br: { pal: 'bronze',  labels: ['cuff','pendant','earrings','ring','keychain','watch','vase','candlesticks','wallart','frame','stopper','opener','coasters','compass','bookmark','plaque','starmap','heart'] },
  al: { pal: 'alum',    labels: ['cuff','pendant','earrings','keychain','ring','dogtag','frame','wallart','windchime','tray','stopper','coasters','shaker','compass','bookmark','plaque','starmap','heart'] },
  st: { pal: 'steel',   labels: ['cuff','pendant','watch','earrings','ring','keychain','frame','wallart','windchime','letterOpener','stopper','opener','coasters','compass','bookmark','plaque','starmap','heart'] },
  p:  { pal: 'paper',   labels: ['pendant','earrings','bracelet','wallet','bookmark','keychain','portrait','starmap','wallart','frame','coasters','mat','wineLabel','journal','photoBook','newspaper','letter','plaque'] },
  c:  { pal: 'cotton',  labels: ['pendant','earrings','bracelet','scarf','letter','tote','throw','pillow','wallart','basket','mat','quilt','album','frame','photoBook','apron','towel','coasters'] },
  ln: { pal: 'linen',   labels: ['pendant','earrings','bracelet','scarf','handkerchief','tote','runner','napkins','mat','pillow','throw','wallart','album','journal','photoBook','apron','towel','coasters'] },
  ir: { pal: 'iron',    labels: ['pendant','earrings','bracelet','ring','keychain','cufflinks','wallart','candlesticks','bookends','windchime','frame','plantstand','plaque','starmap','memorybox','skillet','coasters','opener'] },
  pt: { pal: 'pottery', labels: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','bowl','candlesticks','wallart','planter','figurine','plaque','ornament','frame','mug','teapot','dinnerPlate'] },
  sl:  { pal: 'silk',     labels: ['scarf','pillowcase','tie','pocketSquare','blouse','sleepMask','duvet','robe','scrunchie','camisole','wallart','album','journal','jewelryPouch','runner','napkins','teaTowel','coasters'] },
  lc:  { pal: 'lace',     labels: ['pendant','earrings','bracelet','scarf','handkerchief','choker','tablecloth','curtains','pillow','runner','wallart','doily','album','journal','photoBook','apron','towel','coasters'] },
  iv:  { pal: 'ivory',    labels: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','candleHolder','figurine','frame','wallart','plaque','album','journal','ornament','mug','dinnerPlate','teaSet'] },
  cr:  { pal: 'crystal',  labels: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','candlesticks','frame','wallart','figurine','plaque','album','journal','ornament','decanter','wineGlasses','coasters'] },
  wx:  { pal: 'wax',      labels: ['pendant','keychain','bracelet','brooch','earrings','sealStamp','candleSet','candleHolder','waxWarmer','wallart','beeswaxWraps','waxSculpture','sealKit','photoBook','journal','teaLights','taperCandles','floatingCandles'] },
  fr:  { pal: 'furniture', labels: ['armchair','sideTable','coffeeTable','bookshelf','floorLamp','ottoman','bedsideTable','dresser','mirror','bench','wardrobe','bedFrame','frame','plaque','memorybox','diningChair','diningTable','barStool'] },
  po:  { pal: 'porcelain', labels: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','bowl','figurine','frame','wallart','candleHolder','plaque','ornament','album','mug','teaSet','dinnerPlate'] },
  b19: { pal: 'bronze19', labels: ['pendant','earrings','bracelet','ring','keychain','brooch','figurine','candlesticks','vase','plaque','wallart','bookends','dinnerPlate','starmap','memorybox','coasters','opener','tray'] },
  ch:  { pal: 'china',    labels: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','plateSet','bowl','teapot','figurine','frame','plaque','ornament','album','dinnerSet','teaSet','mug'] },
  b21:  { pal: 'brass',    labels: ['pendant','earrings','bracelet','ring','keychain','cufflinks','wallart','candleHolder','bookends','windchime','frame','plaque','dinnerPlate','starmap','memorybox','coasters','opener','tray'] },
  c22:  { pal: 'copper22', labels: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','candleHolder','wallart','frame','plaque','starmap','memorybox','bookends','coasters','opener','tray','windchime'] },
  co35: { pal: 'coral',    labels: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','wallart','candleHolder','figurine','frame','plaque','ornament','photoBook','journal','mug','teaSet','memorybox'] },
  s45:  { pal: 'sapphire', labels: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','wallart','candleHolder','frame','figurine','plaque','ornament','photoBook','journal','coasters','tray','memorybox'] },
  g55:  { pal: 'gold55',   labels: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','wallart','candleHolder','frame','plaque','starmap','ornament','photoBook','journal','coasters','tray','memorybox'] },
  s25:  { pal: 'silver25', labels: ['pendant','earrings','bracelet','ring','watch','cufflinks','frame','mirror','tray','candlesticks','vase','jewelryBox','locket','starmap','keepsakeBox','champagneFlutes','decanter','coasters'] },
};

// File names per year (must match the id list in each giftsN.ts)
const names = {
  l: ['wallet','bracelet','keychain','pendant','watch-strap','earrings','photo-album','coasters','wall-art','journal','apron','bottle-opener','bar-mat','bookmark','portrait','love-letter','map','heart'],
  br: ['cuff','pendant','earrings','ring','keychain','watch','vase','candlesticks','wall-art','photo-frame','wine-stopper','bottle-opener','coasters','compass','bookmark','plaque','star-map','heart'],
  al: ['cuff','pendant','earrings','keychain','ring','dog-tag','photo-frame','wall-art','wind-chime','letter-tray','wine-stopper','coasters','cocktail-shaker','compass','bookmark','plaque','star-map','heart'],
  st: ['cuff','pendant','watch','earrings','ring','keychain','photo-frame','wall-art','wind-chime','letter-opener','wine-stopper','bottle-opener','coasters','compass','bookmark','plaque','star-map','heart'],
  p:  ['pendant','earrings','bracelet','wallet','bookmark','keychain','art-print','star-map','wall-art','frame','coasters','mat','wine-label','journal','photo-book','newspaper','love-letter','plaque'],
  c:  ['pendant','earrings','bracelet','scarf','handkerchief','tote','throw','pillow','tapestry','basket','placemats','quilt','photo-album','anniversary-print','memory-book','apron','towel','coasters'],
  ln: ['pendant','earrings','bracelet','scarf','handkerchief','tote','table-runner','napkins','placemats','pillow','throw','wall-art','photo-album','journal','memory-book','apron','towel','coasters'],
  ir: ['pendant','earrings','bracelet','ring','keychain','cufflinks','wall-art','candle-holder','bookends','wind-chime','photo-frame','plant-stand','engraved-plaque','star-map','memory-box','skillet','coasters','bottle-opener'],
  pt: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','bowl','candle-holder','wall-art','planter','figurine','plaque','ornament','photo-frame','mug','tea-set','plate'],
  sl: ['scarf','pillowcase','tie','pocket-square','blouse','sleep-mask','duvet','robe','scrunchie','camisole','wall-art','photo-album','journal','jewelry-pouch','table-runner','napkins','tea-towel','coasters'],
  lc: ['pendant','earrings','bracelet','scarf','handkerchief','choker','tablecloth','curtains','pillow','runner','wall-art','doily','photo-album','journal','memory-book','apron','tea-towel','coasters'],
  iv: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','candle-holder','figurine','frame','wall-art','plaque','photo-album','journal','ornament','mug','plate','tea-set'],
  cr: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','candlesticks','frame','wall-art','figurine','plaque','photo-album','journal','ornament','decanter','wine-glasses','coasters'],
  wx: ['seal-pendant','seal-keychain','bracelet','brooch','earrings','seal-stamp','candle-set','candle-holder','wax-warmer','wall-art','beeswax-wraps','sculpture','seal-kit','memory-book','journal','tea-lights','taper-candles','floating-candles'],
  fr: ['armchair','side-table','coffee-table','bookshelf','floor-lamp','ottoman','bedside-table','dresser','mirror','bench','wardrobe','bed-frame','photo-frame','plaque','memory-box','dining-chair','dining-table','bar-stool'],
  po: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','bowl','figurine','frame','wall-art','candle-holder','plaque','ornament','photo-album','mug','tea-set','plate'],
  b19: ['necklace','earrings','bracelet','ring','keychain','brooch','sculpture','candlesticks','vase','plaque','wall-art','bookends','engraved-plate','star-map','memory-box','coasters','bottle-opener','tray'],
  ch: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','plate-set','bowl','teapot','figurine','frame','plaque','ornament','photo-album','dinner-set','tea-set','mug'],
  b21: ['pendant','earrings','bracelet','ring','keychain','cufflinks','wall-art','candle-holder','bookends','wind-chime','photo-frame','plaque','engraved-plate','star-map','memory-box','coasters','bottle-opener','tray'],
  c22: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','candle-holder','wall-art','photo-frame','plaque','star-map','memory-box','bookends','coasters','bottle-opener','tray','wind-chime'],
  co35: ['pendant','earrings','bracelet','ring','brooch','keychain','vase','wall-art','candle-holder','figurine','photo-frame','plaque','ornament','photo-album','journal','mug','tea-set','memory-box'],
  s45: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','wall-art','candle-holder','photo-frame','figurine','plaque','ornament','photo-album','journal','coasters','tray','memory-box'],
  g55: ['pendant','earrings','bracelet','ring','keychain','brooch','vase','wall-art','candle-holder','photo-frame','plaque','star-map','ornament','photo-album','journal','coasters','tray','memory-box'],
  s25: ['pendant','earrings','bracelet','ring','watch','cufflinks','photo-frame','mirror','tray','candlesticks','vase','jewelry-box','locket','star-map','keepsake-box','champagne-flutes','decanter','coasters'],
};

let count = 0;
for (const [prefix, cfg] of Object.entries(years)) {
  const c = palettes[cfg.pal];
  cfg.labels.forEach((shape, i) => {
    const draw = shapes[shape] || shapes.plaque;
    const svg = wrap(draw(c), c, `${cfg.pal} anniversary gift illustration`);
    const file = `${prefix}-${names[prefix][i]}.svg`;
    writeFileSync(new URL(file, OUT), svg, 'utf8');
    count++;
  });
}
console.log(`Generated ${count} material anniversary images.`);
