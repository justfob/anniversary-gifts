import type { Anniversary } from './types';

function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

type Row = [number, string[], string[], string, string, string?, string?, string?];

// [year, traditional, modern, alias, meaning, gemstone, flower, color]
const rows: Row[] = [
  [1, ['Paper'], ['Cotton'], 'Paper Anniversary', 'A blank page for the story you are writing together. Paper is fragile on its own but carries the first promises you made.', 'Peridot', 'Carnation', '#F5F0E6'],
  [2, ['Cotton'], ['China'], 'Cotton Anniversary', 'Cotton is soft, strong and woven thread by thread — much like a marriage finding its rhythm in year two.', 'Peridot', 'Cosmos', '#EFE9DC'],
  [3, ['Leather'], ['Crystal'], 'Leather Anniversary', 'Leather grows softer and more beautiful with age, protecting what matters most as your bond deepens.', 'Jade', 'Sunflower', '#7A4B2A'],
  [4, ['Fruit & Flowers', 'Linen'], ['Appliances'], 'Flower Anniversary', 'The first blooms of a life cultivated together. Fruit and flowers celebrate abundance and the patience of growth.', 'Topaz', 'Geranium', '#D9A05B'],
  [5, ['Wood'], ['Silverware'], 'Wood Anniversary', 'Five years of roots. Wood represents strength, reliability and a home built from shared decisions.', 'Rose Quartz', 'Daisy', '#6B4423'],
  [6, ['Iron', 'Candy'], ['Wood'], 'Iron Anniversary', 'Iron is the backbone of a household — durable, dependable and strengthened by fire, just like your commitment.', 'Amethyst', 'Calla Lily', '#6E6E6E'],
  [7, ['Copper', 'Wool'], ['Desk Sets', 'Brass'], 'Copper Anniversary', 'Copper conducts warmth and beauty; like a seven-year marriage, it develops a richer character with time and care.', 'Onyx', 'Freesia', '#B87333'],
  [8, ['Bronze', 'Pottery'], ['Linen', 'Lace'], 'Bronze Anniversary', 'Bronze combines the strength of copper with the endurance of tin — a partnership tempered by eight years of shared life.', 'Tourmaline', 'Clematis', '#8C7853'],
  [9, ['Pottery', 'Willow'], ['Leather'], 'Pottery Anniversary', 'Pottery is shaped by patient hands and fired into something lasting. Willow bends without breaking — both lessons of year nine.', 'Topaz', 'Chrysanthemum', '#A78B6B'],
  [10, ['Tin', 'Aluminum'], ['Diamond'], 'Tin Anniversary', 'Tin is pliable yet protective, a decade of adapting to one another while shielding what you have built.', 'Diamond', 'Daffodil', '#9BA7A8'],
  [11, ['Steel'], ['Fashion Jewelry'], 'Steel Anniversary', 'Steel is forged under pressure and emerges stronger — an apt emblem for eleven years of weathering life together.', 'Turquoise', 'Tulip', '#7C8792'],
  [12, ['Silk', 'Linen'], ['Pearls'], 'Silk Anniversary', 'Silk is woven from threads finer than any single strand yet stronger when joined — the quiet luxury of a lasting union.', 'Peridot', 'Peony', '#D8C7A0'],
  [13, ['Lace'], ['Textiles', 'Furs'], 'Lace Anniversary', 'Lace turns simple thread into something intricate and lovely, a tribute to the details you have woven into thirteen years.', 'Citrine', 'Hollyhock', '#E8DFD0'],
  [14, ['Ivory'], ['Glass'], 'Ivory Anniversary', 'Ivory has long symbolized purity and endurance. Today we celebrate with ethically sourced alternatives that honor the same ideal.', 'Opal', 'Dahlia', '#EDE4D3'],
  [15, ['Crystal'], ['Watches'], 'Crystal Anniversary', 'Crystal forms under immense pressure and time, refracting light into color — a fitting image for fifteen years together.', 'Amethyst', 'Rose', '#C9D6DF'],
  [16, ['Wax', 'Silver'], ['Silver'], 'Wax Anniversary', 'Wax seals letters and candles mark celebrations — small, warm gestures that hold memory for sixteen years.', 'Peridot', 'Sweet Pea', '#E5C07B'],
  [17, ['Furniture'], ['Furniture'], 'Furniture Anniversary', 'Seventeen years of shared meals, late conversations and worn-in comfort. Furniture becomes part of a family story.', 'Amethyst', 'Pot Marigold', '#8B5A2B'],
  [18, ['Porcelain'], ['Crystal'], 'Porcelain Anniversary', 'Porcelain is fired to a luminous finish yet stays delicate — a reminder that tenderness is a form of strength.', 'Tourmaline', 'Gold Rose', '#F0E9E3'],
  [19, ['Bronze'], ['Gold'], 'Bronze Anniversary', 'Nineteen years of patina and polish. Bronze deepens in color the longer it is lived with, like a well-loved partnership.', 'Garnet', 'Chrysanthemum', '#8C7853'],
  [20, ['China'], ['Platinum'], 'China Anniversary', 'China has graced the tables of celebration for twenty years. Delicate, treasured and made to be passed down.', 'Emerald', 'Astilbe', '#E6E1D8'],
  [21, ['Brass', 'Nickel'], ['Nickel'], 'Brass Anniversary', 'Brass brightens with touch and use. Twenty-one years of handling life together has polished something enduring.', 'Iolite', 'Ranunculus', '#B5A642'],
  [22, ['Copper'], ['Bronze'], 'Copper Anniversary', 'Copper returns on the twenty-second year — warmth, conductivity and a surface that tells the story of your shared home.', 'Turquoise', 'Lily', '#B87333'],
  [23, ['Silver'], ['Silver'], 'Silver Anniversary', 'Silver reflects the light of two decades and more. A cool, clear metal that only grows more luminous with care.', 'Alexandrite', 'Water Lily', '#C0C0C0'],
  [24, ['Musical Instruments'], ['Iron'], 'Musical Anniversary', 'Twenty-four years of shared rhythms and harmonies. Music gives the milestones a soundtrack all their own.', 'Topaz', 'Hydrangea', '#B08D57'],
  [25, ['Silver'], ['Silver'], 'Silver Jubilee', 'A quarter century. Silver marks twenty-five years of reflecting the best in one another and polishing the years ahead.', 'Silver', 'Lily of the Valley', '#C0C0C0'],
  [26, ['Wood'], ['Original Jokes'], 'Wood Anniversary', 'Wood returns as a reminder of deep roots and steady growth — a quarter century of building something that lasts.', 'Star Sapphire', 'Sweet William', '#6B4423'],
  [27, ['Grain', 'Straw'], ['Sculpture'], 'Grain Anniversary', 'Grain and straw speak of harvest, sustenance and the simple abundance of a life shared across seasons.', 'Amethyst', 'Primrose', '#D2B77C'],
  [28, ['Orchid', 'Pottery'], ['Jewelry'], 'Orchid Anniversary', 'Orchids bloom with quiet precision and exotic grace. Twenty-eight years of rare beauty cultivated with patience.', 'Diamond', 'Orchid', '#C8A2C8'],
  [29, ['Velvet', 'Cotton'], ['Leather'], 'Velvet Anniversary', 'Velvet carries a soft richness that only deepens with age — twenty-nine years of comfort in one another.', 'Amethyst', 'Broom', '#6A3D5A'],
  [30, ['Pearl', 'Diamond'], ['Diamond'], 'Pearl Anniversary', 'Pearls form layer by layer around a small beginning. Thirty years of small moments becoming something luminous.', 'Pearl', 'Lily', '#E8E4DE'],
  [31, ['Time'], ['Timepieces'], 'Time Anniversary', 'Thirty-one years cannot be bought back — only spent well. Time itself becomes the most meaningful gift.', 'Amethyst', 'Narcissus', '#8C8C8C'],
  [32, ['Textiles'], ['Furniture'], 'Textiles Anniversary', 'Textiles wrap a home in softness and pattern. Thirty-two years of weaving comfort into everyday life.', 'Amethyst', 'Sweet Pea', '#B9A9C9'],
  [33, ['Amethyst'], ['Amethyst'], 'Amethyst Anniversary', 'Amethyst has been treasured for centuries as a stone of clarity and calm — a wish for thirty-three more clear years.', 'Amethyst', 'Clematis', '#9A7BAA'],
  [34, ['Opal'], ['Opal'], 'Opal Anniversary', 'Opals hold a play of colors within a single stone — a fitting emblem for a marriage full of changing, beautiful light.', 'Opal', 'Dahlia', '#B8C9C9'],
  [35, ['Coral'], ['Coral'], 'Coral Anniversary', 'Coral reefs are living structures built slowly over time. Thirty-five years of building something vibrant and enduring.', 'Coral', 'Honeysuckle', '#E07A5F'],
  [36, ['Slate'], ['Slate'], 'Slate Anniversary', 'Slate splits into strong, elegant layers — thirty-six years of standing firm while remaining open and reflective.', 'Slate', 'Carnation', '#708090'],
  [37, ['Alabaster'], ['Alabaster'], 'Alabaster Anniversary', 'Alabaster is soft enough to carve yet lasting enough to preserve. A tribute to the art of shaping a life together.', 'Alabaster', 'Primrose', '#EFEBE4'],
  [38, ['Beryl'], ['Beryl'], 'Beryl Anniversary', 'Beryl comes in many colors, each treasured. Thirty-eight years of appreciating the many shades of a shared life.', 'Beryl', 'Persian Violet', '#8FB4A5'],
  [39, ['Crepe'], ['Crepe'], 'Crepe Anniversary', 'Crepe is light, textured and deceptively strong — celebrating thirty-nine years of resilience wrapped in grace.', 'Amethyst', 'Narcissus', '#E8DCC8'],
  [40, ['Ruby'], ['Ruby'], 'Ruby Anniversary', 'Forty years and a ruby red as enduring as the love it represents. A rare, fiery celebration of a rare, fiery bond.', 'Ruby', 'Nasturtium', '#9B111E'],
  [41, ['Land'], ['Travel'], 'Land Anniversary', 'Forty-one years of standing on shared ground. Land represents the inheritance of a life built together.', 'Amethyst', 'Tulip', '#8B7D5B'],
  [42, ['Stable', 'Furniture'], ['Furniture'], 'Stable Anniversary', 'A stable is a place of shelter and sustenance — forty-two years of providing one another a place to rest.', 'Amethyst', 'Chrysanthemum', '#8B5A2B'],
  [43, ['Ebony'], ['Ebony'], 'Ebony Anniversary', 'Ebony is dense, dark and polished to a mirror finish — forty-three years of depth and enduring beauty.', 'Amethyst', 'Broom', '#2E2A29'],
  [44, ['Jet', 'Lumber'], ['Gold'], 'Jet Anniversary', 'Jet is polished to a deep shine, a reminder that forty-four years can make even the ordinary extraordinary.', 'Amethyst', 'Primrose', '#34312F'],
  [45, ['Sapphire'], ['Sapphire'], 'Sapphire Anniversary', 'Sapphire has symbolized wisdom and fidelity for centuries. Forty-five years of loyalty worn like a blue flame.', 'Sapphire', 'Hippophae', '#0F52BA'],
  [46, ['Linen'], ['Linen'], 'Linen Anniversary', 'Linen softens with every wash and lasts for generations — forty-six years of everyday luxury made better by time.', 'Amethyst', 'Carnation', '#E5DECC'],
  [47, ['Synthetic Gems'], ['Synthetic Gems'], 'Synthetic Gem Anniversary', 'Synthetic gems are made with intention and skill — a celebration of a love that is deliberately, beautifully made.', 'Amethyst', 'Primrose', '#A6B8C3'],
  [48, ['Orchid'], ['Orchid'], 'Orchid Anniversary', 'The orchid returns, rarer and more radiant. Forty-eight years of tending something extraordinary together.', 'Amethyst', 'Orchid', '#C8A2C8'],
  [49, ['Caesium'], ['Caesium'], 'Caesium Anniversary', 'Caesium keeps precise time in atomic clocks — forty-nine years of showing up for one another, moment by moment.', 'Amethyst', 'Sage', '#9BA7A8'],
  [50, ['Gold'], ['Gold'], 'Golden Jubilee', 'Fifty years. Gold does not tarnish; it simply becomes more precious. A half-century of love, refined and radiant.', 'Gold', 'Daylily', '#D4AF37'],
  [51, ['Iron'], ['Iron'], 'Iron Anniversary', 'Iron returns — stronger now, tempered by fifty-one years of shared heat and hammering.', 'Amethyst', 'Rhododendron', '#6E6E6E'],
  [52, ['Lace'], ['Lace'], 'Lace Anniversary', 'Lace is patience made visible, thread by delicate thread. Fifty-two years of intricate, quiet devotion.', 'Amethyst', 'Lily', '#E8DFD0'],
  [53, ['Tailor'], ['Tailor'], 'Tailor Anniversary', 'A tailor fits a garment to the person, not the other way around. Fifty-three years of adapting to one another.', 'Amethyst', 'Primrose', '#8B7B5B'],
  [54, ['Metal'], ['Metal'], 'Metal Anniversary', 'Metal in all its forms — forged, shaped and finished — stands for fifty-four years of strength and flexibility.', 'Amethyst', 'Nasturtium', '#7C8792'],
  [55, ['Gold'], ['Gold'], 'Golden Anniversary', 'Gold again, warm and imperishable. Fifty-five years of a bond the years have only made richer.', 'Gold', 'Rose', '#D4AF37'],
  [56, ['Platinum'], ['Platinum'], 'Platinum Anniversary', 'Platinum is rarer than gold and utterly resistant to time. Fifty-six years of rare, steady devotion.', 'Platinum', 'Dahlia', '#B7B9B8'],
  [57, ['Enamel'], ['Enamel'], 'Enamel Anniversary', 'Enamel fuses color to metal in fire, producing a brilliant, lasting surface — fifty-seven years of fired beauty.', 'Amethyst', 'Primrose', '#7BA7B5'],
  [58, ['Apatite'], ['Apatite'], 'Apatite Anniversary', 'Apatite comes in many colors and is said to inspire creativity. Fifty-eight years of reinventing life together.', 'Apatite', 'Orchid', '#4EA8B0'],
  [59, ['Silver'], ['Silver'], 'Silver Anniversary', 'Silver for the fifty-ninth — a bright, reflective pause before the golden milestone ahead.', 'Silver', 'Chrysanthemum', '#C0C0C0'],
  [60, ['Diamond'], ['Diamond'], 'Diamond Jubilee', 'Sixty years. Diamond, the hardest and most brilliant of stones, for a love that has endured and still shines.', 'Diamond', 'Rose', '#B9D5E8'],
];

export const anniversaries: Anniversary[] = rows.map(([year, traditional, modern, alias, meaning, gemstone, flower, color]) => ({
  year,
  ordinal: ordinal(year),
  slug: ordinal(year).toLowerCase(),
  traditional,
  modern,
  alias,
  meaning,
  gemstone,
  flower,
  color,
  tagline: `${ordinal(year)} anniversary · ${traditional.join(' & ')}`,
  featured: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 25, 30, 35, 40, 45, 50, 55, 60].includes(year),
}));

export function getAnniversary(year: number): Anniversary | undefined {
  return anniversaries.find((a) => a.year === year);
}
