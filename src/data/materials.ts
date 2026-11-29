import type { Material } from './types';
import { anniversaries } from './years';

const definitions: Omit<Material, 'years'>[] = [
  { slug: 'paper', name: 'Paper', color: '#F5F0E6', symbol: 'A fresh beginning', description: 'Paper is the traditional gift of the first anniversary: fragile on its own, but capable of holding the first words of a life together.' },
  { slug: 'cotton', name: 'Cotton', color: '#EFE9DC', symbol: 'Soft strength', description: 'Woven thread by thread, cotton is soft, absorbent and surprisingly strong — a fitting emblem of a marriage finding its rhythm.' },
  { slug: 'leather', name: 'Leather', color: '#7A4B2A', symbol: 'Enduring protection', description: 'Leather grows softer and richer with age, shielding what matters most while becoming more beautiful through use.' },
  { slug: 'wood', name: 'Wood', color: '#6B4423', symbol: 'Deep roots', description: 'Wood speaks of strength, reliability and a home grown from shared decisions across many seasons.' },
  { slug: 'iron', name: 'Iron', color: '#6E6E6E', symbol: 'Forged resilience', description: 'Iron is the backbone of a household — shaped by fire, dependable under pressure and stronger for it.' },
  { slug: 'copper', name: 'Copper', color: '#B87333', symbol: 'Warm conduction', description: 'Copper carries warmth, conducts energy and develops a richer patina with time, just like a seven-year marriage.' },
  { slug: 'bronze', name: 'Bronze', color: '#8C7853', symbol: 'Tempered partnership', description: 'Bronze blends the warmth of copper with the endurance of tin — a union strengthened by years of shared life.' },
  { slug: 'silver', name: 'Silver', color: '#C0C0C0', symbol: 'Clear reflection', description: 'Silver reflects the light and only grows more luminous with care. It marks a quarter century and the years beyond.' },
  { slug: 'gold', name: 'Gold', color: '#D4AF37', symbol: 'Imperishable love', description: 'Gold does not tarnish. The golden jubilee celebrates a love refined and made more precious by fifty years.' },
  { slug: 'diamond', name: 'Diamond', color: '#B9D5E8', symbol: 'Unbreakable brilliance', description: 'Formed under immense pressure, diamond is the hardest and most brilliant stone — an emblem of enduring love.' },
  { slug: 'crystal', name: 'Crystal', color: '#C9D6DF', symbol: 'Clarity under pressure', description: 'Crystal refracts light into color after long formation — a testimony to patience and pressure lived through together.' },
  { slug: 'pearl', name: 'Pearl', color: '#E8E4DE', symbol: 'Layered beauty', description: 'A pearl forms layer by layer around a small beginning, transforming irritation into something luminous.' },
  { slug: 'china', name: 'China', color: '#E6E1D8', symbol: 'Treasured celebration', description: 'Fine china graces the tables of celebration and is often passed down as a family heirloom.' },
  { slug: 'linen', name: 'Linen', color: '#E5DECC', symbol: 'Everyday luxury', description: 'Linen softens with every wash and lasts for generations — comfort improved by time rather than diminished.' },
  { slug: 'silk', name: 'Silk', color: '#D8C7A0', symbol: 'Interwoven strength', description: 'Silk is spun from threads finer than any single strand, yet stronger when woven together.' },
  { slug: 'ivory', name: 'Ivory', color: '#EDE4D3', symbol: 'Enduring purity', description: 'Ivory has long stood for purity and endurance; modern gifts favour ethical, plant-based alternatives with the same warm finish.' },
  { slug: 'wax', name: 'Wax', color: '#E5C07B', symbol: 'Warm remembrance', description: 'Wax seals letters and candles mark celebrations — small, warm gestures that hold memory for sixteen years.' },
  { slug: 'furniture', name: 'Furniture', color: '#8B5A2B', symbol: 'Worn-in comfort', description: 'Furniture gathers the story of a home — shared meals, late conversations and years of well-used comfort.' },
  { slug: 'porcelain', name: 'Porcelain', color: '#F0E9E3', symbol: 'Luminous strength', description: 'Porcelain is fired to a luminous finish yet stays delicate — a reminder that tenderness can be a form of strength.' },
  { slug: 'wool', name: 'Wool', color: '#D9C9B0', symbol: 'Warmth and shelter', description: 'Wool insulates, comforts and endures — the traditional seventh-year gift in the United Kingdom.' },
  { slug: 'tin', name: 'Tin', color: '#9BA7A8', symbol: 'Flexible protection', description: 'Tin is pliable yet protective, marking a decade of adapting to one another while guarding what you have built.' },
  { slug: 'steel', name: 'Steel', color: '#7C8792', symbol: 'Strength through pressure', description: 'Steel is forged under intense heat and emerges harder — an apt emblem for a marriage that weathers difficulty.' },
  { slug: 'brass', name: 'Brass', color: '#B5A642', symbol: 'Polished by touch', description: 'Brass brightens with handling and use, gathering character as the years pass.' },
  { slug: 'pottery', name: 'Pottery', color: '#A78B6B', symbol: 'Patiently shaped', description: 'Pottery is shaped by patient hands and fired into something lasting — a lesson in the art of growing together.' },
  { slug: 'lace', name: 'Lace', color: '#E8DFD0', symbol: 'Intricate devotion', description: 'Lace turns simple thread into something delicate and elaborate, a tribute to the details of a shared life.' },
  { slug: 'coral', name: 'Coral', color: '#E07A5F', symbol: 'Living abundance', description: 'Coral reefs grow slowly into vibrant, enduring structures — a tribute to thirty-five years of shared life. Modern gifts favour ethical, reef-safe alternatives.' },
  { slug: 'ruby', name: 'Ruby', color: '#9B111E', symbol: 'Fiery devotion', description: 'A ruby burns with a deep red fire and has symbolized love and courage for centuries.' },
  { slug: 'sapphire', name: 'Sapphire', color: '#0F52BA', symbol: 'Wisdom and fidelity', description: 'Sapphire has long stood for loyalty and truth — a blue flame carried through forty-five years.' },
  { slug: 'emerald', name: 'Emerald', color: '#2E8B57', symbol: 'Rebirth and vision', description: 'Emerald is a stone of renewal, a green promise that a marriage can keep growing at every milestone.' },
  { slug: 'platinum', name: 'Platinum', color: '#B7B9B8', symbol: 'Rare endurance', description: 'Rarer than gold and highly resistant to time, platinum stands for devotion that does not diminish.' },
  { slug: 'onyx', name: 'Onyx', color: '#3B3A39', symbol: 'Grounded strength', description: 'Onyx is a stone of grounding and resilience, associated with the seventh anniversary gemstone.' },
  { slug: 'opal', name: 'Opal', color: '#B8C9C9', symbol: 'Many-colored light', description: 'Opals hold a play of color within a single stone — a fitting emblem for a life full of shifting, beautiful light.' },
  { slug: 'amethyst', name: 'Amethyst', color: '#9A7BAA', symbol: 'Clarity and calm', description: 'Amethyst has been treasured for centuries as a stone of clear thinking and peaceful strength.' },
];

export const materials: Material[] = definitions.map((m) => ({
  ...m,
  years: anniversaries
    .filter((a) => [...a.traditional, ...a.modern].some((name) => name.toLowerCase().includes(m.name.toLowerCase())))
    .map((a) => a.year),
}));

export function getMaterial(slug: string): Material | undefined {
  return materials.find((m) => m.slug === slug);
}
