import { readFileSync, writeFileSync } from 'node:fs';

const TPL = new URL('./page-template.txt', import.meta.url);
const template = readFileSync(TPL, 'utf8');

const configs = [
  {
    year: 25, pageSlug: '25th', giftsVar: 'gifts25', dataFile: 'gifts25',
    title: '25th Anniversary Gifts: 18 Silver Gift Ideas (2026 Guide)',
    description: 'Celebrate twenty-five years with 18 silver anniversary gifts — jewellery, home pieces, keepsakes and barware. Each pick includes honest advice, specs and who it suits.',
    headline: '25th Anniversary Gifts: 18 Silver Gift Ideas',
    schemaDesc: 'A complete guide to the twenty-fifth silver anniversary with 18 curated gift ideas.',
    itemName: '18 silver anniversary gifts',
    eyebrow: 'The silver anniversary · year twenty-five',
    h1: 'Twenty-five years, reflected in silver.',
    lead: 'Silver is the traditional gift for a twenty-fifth wedding anniversary — bright, reflective and made more beautiful with care. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What twenty-five years means',
    meaningH2: 'Why silver fits the twenty-fifth anniversary',
    meaningBody: `<p>Twenty-five years is a silver jubilee: a quarter century of ordinary mornings, difficult seasons and shared celebrations. Silver is a fitting emblem because it reflects light rather than producing it. After decades together, many couples recognise the same quality in one another — steady, clear and quietly luminous.</p>
      <p>Traditions list silver for both the traditional and modern twenty-fifth anniversary, with the silver jubilee name used in many countries. This guide focuses on silver objects that are useful as well as symbolic: jewellery, frames, mirrors, trays, keepsakes and barware that can be engraved or simply enjoyed for their finish.</p>`,
    listH2: '18 silver anniversary gifts',
    bgH2: 'How to choose the right silver gift',
    bgBody: `<h3>Start with the person, not the metal</h3>
      <p>The best silver anniversary gift fits a life already in progress. A partner who wears jewellery daily will appreciate a simple pair of earrings or a bracelet; someone who hosts will use a tray, decanter or set of flutes for years. Match the object to a real habit and it becomes part of the routine.</p>
      <h3>Know your silver</h3>
      <p>Sterling silver is 92.5 percent silver mixed with another metal for strength, and it is marked 925. Silver plate is a base metal with a thin silver coating. Both can look beautiful, but sterling lasts longer, holds engraving better and is usually the better choice for jewellery.</p>
      <h3>Check weight and finish</h3>
      <p>Good silver has a reassuring weight and a smooth, even finish. Look at edges, joins and engraving before buying. A high-polish finish feels dressy but shows fingerprints; brushed or hammered surfaces hide everyday marks and suit pieces that will be used often.</p>
      <h3>Keep personalization simple</h3>
      <p>Engraving turns silver into a keepsake, but short messages usually age best. A date, initials or a few words are enough. Always request a proof, confirm the exact item can be engraved and check the maker's policy on personalised pieces before ordering.</p>
      <h3>Care and longevity</h3>
      <p>Silver tarnishes naturally when it reacts with sulphur in the air. A soft polishing cloth is enough for routine care, while a dedicated silver cleaner can restore pieces that have darkened. Store silver dry and separate from harsh chemicals, and it will stay bright for decades.</p>`,
    faqH2: '25th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 25th wedding anniversary?', a: 'Silver is the traditional and modern gift for the twenty-fifth wedding anniversary. It is often called the silver jubilee and symbolises a quarter century of clarity, reflection and enduring care.' },
      { q: 'Why is silver associated with twenty-five years of marriage?', a: 'Silver reflects light and grows more luminous with care. That makes it a natural emblem for a marriage after twenty-five years — established, polished by experience and still capable of shining.' },
      { q: 'What is the difference between sterling silver and silver plate?', a: 'Sterling silver is 92.5 percent pure silver and is usually stamped 925. Silver plate is a base metal covered with a thin layer of silver. Sterling is more durable and valuable, while plated pieces can be a practical choice for larger decorative items.' },
      { q: 'Will a silver gift tarnish?', a: 'Yes. Silver tarnishes naturally when exposed to air and certain chemicals. It is easy to clean with a soft cloth or silver polish, and regular use often slows the buildup of tarnish.' },
      { q: 'Is silver a good gift for someone who does not wear jewellery?', a: 'Absolutely. Silver frames, trays, candlesticks, mirrors, decanters and keepsake boxes carry the same meaning without relying on jewellery. Choose an object that suits the recipients home and daily routines.' },
      { q: 'What is a reasonable budget for a 25th anniversary gift?', a: 'There is no fixed amount. Thoughtful silver gifts start around $20 for coasters or a small keepsake and rise to $200 or more for sterling jewellery, a quality engraved piece or a substantial home object.' },
    ],
    prev: { slug: '24th', num: '24', suf: 'th', alias: 'Instruments' },
    next: { slug: '26th', num: '26', suf: 'th', alias: 'Wood' },
    material: { slug: 'silver', label: 'All silver' },
  },
  {
    year: 35, pageSlug: '35th', giftsVar: 'gifts35', dataFile: 'gifts35',
    title: '35th Anniversary Gifts: 18 Coral Gift Ideas (2026 Guide)',
    description: 'Celebrate thirty-five years with 18 coral anniversary gifts — jewellery, home pieces, keepsakes and ethical coral-inspired designs. Each pick includes honest advice, specs and who it suits.',
    headline: '35th Anniversary Gifts: 18 Coral Gift Ideas',
    schemaDesc: 'A complete guide to the thirty-fifth coral anniversary with 18 curated gift ideas.',
    itemName: '18 coral anniversary gifts',
    eyebrow: 'The coral anniversary · year thirty-five',
    h1: 'Thirty-five years, vibrant and enduring.',
    lead: 'Coral is the traditional gift for a thirty-fifth wedding anniversary — a living structure built slowly into something beautiful. Here are 18 ethical, coral-inspired ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What thirty-five years means',
    meaningH2: 'Why coral fits the thirty-fifth anniversary',
    meaningBody: `<p>Thirty-five years is a testament to patient growth. A coral reef is built by tiny organisms over immense spans of time, layer upon layer, until it becomes a vibrant structure sheltering countless lives. That is a powerful image for a marriage that has been built carefully over three and a half decades and become a foundation for everyone around it.</p>
      <p>Coral, paired with honeysuckle, is both the traditional and modern thirty-fifth-anniversary material. Because genuine coral is harvested from endangered reefs and its trade is illegal or heavily restricted, this guide focuses entirely on ethical alternatives — coral-toned ceramics, reef-inspired art, simulated coral and plant-based materials that carry the meaning without the harm.</p>`,
    listH2: '18 coral anniversary gifts',
    bgH2: 'How to choose the right coral gift',
    bgBody: `<h3>Choose ethical, reef-safe alternatives</h3>
      <p>Genuine coral is taken from fragile reefs and its trade is illegal or heavily restricted in most countries. Look for coral-inspired alternatives instead: coral-tone glazes on ceramics, resin or simulated coral, reef-motif prints and hand-carved forms in sustainable materials. A reputable seller will state the material clearly; if a listing is vague, ask before buying.</p>
      <h3>Start with the person, not the material</h3>
      <p>The best thirty-fifth-anniversary gift fits a life already in progress. A partner who loves the coast will display reef-inspired art for years; someone who enjoys a warm table will use coral-tone ceramics often. Match the piece to a real habit and it becomes part of daily life.</p>
      <h3>Colour and material matter</h3>
      <p>Coral tones range from soft blush to vivid orange-pink. Choose a shade that suits the recipient's home rather than the brightest option. Glazed ceramic has a lasting, cleanable finish; resin takes fine detail but can fade in sunlight; textile prints bring the motif without fragility. Check the material and how it should be cleaned.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>An engraved date on a keepsake, a printed reef motif drawn from a favourite place or a monogram on ceramic turns a coral gift personal. Because glazes and resins vary, request a photo of the finished item before it ships. Keep any wording short — thirty-five years, a wedding date or two initials reads best.</p>
      <h3>Care and longevity</h3>
      <p>Wash coral-tone ceramics in warm soapy water and wipe resin with a soft damp cloth. Keep alternatives out of prolonged direct sunlight, which can fade some finishes, and store them away from harder materials that could scratch the surface. With gentle care, a coral-inspired gift keeps its colour for years.</p>`,
    faqH2: '35th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 35th wedding anniversary?', a: 'Coral, often paired with honeysuckle, is both the traditional and modern thirty-fifth-anniversary gift. Because genuine coral is harvested from endangered reefs and its trade is heavily restricted, couples today choose ethical coral-inspired alternatives such as coral-tone ceramics, reef art and simulated coral.' },
      { q: 'Why is coral associated with thirty-five years of marriage?', a: 'A coral reef grows slowly, layer by layer, into a vibrant and enduring structure that shelters other life. It is a fitting emblem for a marriage built patiently over thirty-five years into something beautiful and supportive.' },
      { q: 'Is it acceptable to give real coral?', a: 'No. Genuine coral is taken from fragile, endangered reefs and its trade is illegal or heavily restricted in most countries. Ethical alternatives — coral-tone ceramics, reef-inspired art and simulated coral — give the same warmth and meaning without harm.' },
      { q: 'What is a good coral alternative for a gift?', a: 'Coral-glazed ceramics, resin or simulated coral, reef-motif prints and hand-carved forms in sustainable materials all work well. Choose an alternative that clearly names its material, and consider how the recipient will use and care for it.' },
      { q: 'What is a good budget for a 35th anniversary gift?', a: 'There is no fixed rule. Thoughtful coral-inspired gifts start around $15 for an ornament or small ceramic piece and rise to $200 or more for a quality vase, a handmade piece or a personalised keepsake. Thought usually matters more than the amount spent.' },
      { q: 'How do I care for a coral-inspired gift?', a: 'Wash ceramic pieces in warm soapy water and wipe resin or simulated coral with a soft damp cloth. Keep them out of strong sunlight, which can fade some finishes, and store them away from harder objects that might scratch the surface.' },
    ],
    prev: { slug: '34th', num: '34', suf: 'th', alias: 'Opal' },
    next: { slug: '36th', num: '36', suf: 'th', alias: 'Slate' },
    material: { slug: 'coral', label: 'All coral' },
  },
  {
    year: 45, pageSlug: '45th', giftsVar: 'gifts45', dataFile: 'gifts45',
    title: '45th Anniversary Gifts: 18 Sapphire Gift Ideas (2026 Guide)',
    description: 'Celebrate forty-five years with 18 sapphire anniversary gifts — jewellery, home pieces, keepsakes and blue-toned designs. Each pick includes honest advice, specs and who it suits.',
    headline: '45th Anniversary Gifts: 18 Sapphire Gift Ideas',
    schemaDesc: 'A complete guide to the forty-fifth sapphire anniversary with 18 curated gift ideas.',
    itemName: '18 sapphire anniversary gifts',
    eyebrow: 'The sapphire anniversary · year forty-five',
    h1: 'Forty-five years, a blue flame.',
    lead: 'Sapphire is the traditional gift for a forty-fifth wedding anniversary — a stone long associated with wisdom, loyalty and fidelity. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What forty-five years means',
    meaningH2: 'Why sapphire fits the forty-fifth anniversary',
    meaningBody: `<p>Forty-five years is a milestone of deep, steady loyalty. The flash of early romance has become something cooler and more enduring — a devotion that has held its colour through every season. Sapphire has symbolized wisdom and fidelity for centuries, and its deep blue has been called a flame that does not flicker. It is an apt emblem for a marriage of such length and depth.</p>
      <p>Sapphire, paired with the hippophae flower, is both the traditional and modern forty-fifth-anniversary material. This guide focuses on sapphire for its range — from fine gemstone jewellery and sapphire-toned glass to keepsakes marked with the date — with an eye to both genuine stones and ethical lab-created options.</p>`,
    listH2: '18 sapphire anniversary gifts',
    bgH2: 'How to choose the right sapphire gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best forty-fifth-anniversary gift fits a life already in progress. A partner who wears jewellery daily will treasure a pendant that catches the light; someone who loves a calm home will place a sapphire-tone vase where it can be admired. Match the piece to a real habit and it becomes part of the routine.</p>
      <h3>Know your sapphire</h3>
      <p>Sapphire is corundum, nine on the Mohs hardness scale and second only to diamond for everyday durability. Blue sapphires range from deep royal blue to lighter ceylon tones; lab-created sapphires have the same physical properties at a lower cost and with fewer sourcing concerns. Ask whether a stone is natural or created, and whether it has been treated.</p>
      <h3>Setting and colour matter</h3>
      <p>Prong settings let light into a stone and suit classic pendants and rings; bezel settings protect the edges and suit an active life. For home pieces, sapphire-toned glass and enamel give the colour without the cost. Pair deep blue with white gold, silver or cool neutrals for a refined look.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>An engraved reverse on a pendant, a printed date on a keepsake or a small inscription on a plaque makes a sapphire gift personal. Request a proof and keep the wording short — forty-five years, a wedding date or two initials says enough. Confirm the maker can engrave the exact piece you have chosen.</p>
      <h3>Care and longevity</h3>
      <p>Clean sapphire jewellery with mild soap, warm water and a soft brush, and avoid ultrasonic cleaners on treated stones. Store pieces separately so harder gems do not scratch other jewellery. Wipe sapphire-toned glass and enamel with a soft damp cloth. With simple care, sapphire keeps its brilliance for generations.</p>`,
    faqH2: '45th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 45th wedding anniversary?', a: 'Sapphire, paired with the hippophae flower, is both the traditional and modern forty-fifth-anniversary gift. Sapphire has long symbolized wisdom, loyalty and fidelity, making it a natural choice for a milestone of such length.' },
      { q: 'Why is sapphire associated with forty-five years of marriage?', a: 'Sapphire has symbolized wisdom and fidelity for centuries, and its steady deep blue has been likened to a flame that never flickers. It is a fitting emblem for a marriage that has kept its colour and commitment through forty-five years.' },
      { q: 'Is a lab-created sapphire a meaningful gift?', a: 'Yes. Lab-created sapphires have the same physical and optical properties as natural stones, often with fewer sourcing concerns and a lower cost. Many couples prefer them for ethical reasons, and the sentiment is carried by the gift and its meaning rather than the stone’s origin.' },
      { q: 'How durable is sapphire for everyday jewellery?', a: 'Sapphire is corundum and rates nine on the Mohs hardness scale, second only to diamond. It stands up well to daily wear, though a hard blow can still chip it. A bezel setting offers extra protection for rings worn constantly.' },
      { q: 'What is a good budget for a 45th anniversary gift?', a: 'There is no fixed rule. Sapphire-toned keepsakes and home pieces start around $20, while genuine gemstone jewellery often runs from $100 to several hundred dollars. Meaning and personalisation usually matter more than the amount spent.' },
      { q: 'How should I care for sapphire jewellery?', a: 'Clean with mild soap, warm water and a soft brush, then dry with a lint-free cloth. Avoid ultrasonic cleaners on treated stones and store sapphire separately from softer jewellery. Wipe sapphire-toned glass and enamel with a soft damp cloth.' },
    ],
    prev: { slug: '44th', num: '44', suf: 'th', alias: 'Jet' },
    next: { slug: '46th', num: '46', suf: 'th', alias: 'Linen' },
    material: { slug: 'sapphire', label: 'All sapphire' },
  },
  {
    year: 55, pageSlug: '55th', giftsVar: 'gifts55', dataFile: 'gifts55',
    title: '55th Anniversary Gifts: 18 Gold Gift Ideas (2026 Guide)',
    description: 'Celebrate fifty-five years with 18 gold anniversary gifts — jewellery, home pieces, keepsakes and gold-toned designs. Each pick includes honest advice, specs and who it suits.',
    headline: '55th Anniversary Gifts: 18 Gold Gift Ideas',
    schemaDesc: 'A complete guide to the fifty-fifth gold anniversary with 18 curated gift ideas.',
    itemName: '18 gold anniversary gifts',
    eyebrow: 'The gold anniversary · year fifty-five',
    h1: 'Fifty-five years, imperishable and warm.',
    lead: 'Gold is the traditional gift for a fifty-fifth wedding anniversary — a metal that does not tarnish but only becomes more precious. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What fifty-five years means',
    meaningH2: 'Why gold fits the fifty-fifth anniversary',
    meaningBody: `<p>Fifty-five years is a rare and generous span of shared life. Gold has symbolized enduring love for millennia precisely because it does not rust, corrode or lose its lustre — it remains as warm and valuable as the day it was made. That is a fitting emblem for a bond the years have only enriched.</p>
      <p>Gold, paired with the rose, is both the traditional and modern fifty-fifth-anniversary material. This guide focuses on gold for its range — from fine jewellery in solid gold to gold-toned home pieces, keepsakes and personalised gifts — with clear guidance on karat, plating and how to care for each type.</p>`,
    listH2: '18 gold anniversary gifts',
    bgH2: 'How to choose the right gold gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best fifty-fifth-anniversary gift fits a life already in progress. A partner who has worn the same wedding band for decades will appreciate a fine gold piece; someone who loves a warm, elegant home will treasure a gold-toned frame or tray. Match the object to a real habit and it becomes part of daily life.</p>
      <h3>Understand karat and plating</h3>
      <p>Karat describes purity: 24k is pure gold, while 18k and 14k mix gold with other metals for strength and are the usual choices for wearable jewellery. Gold-filled pieces have a thick bonded layer of gold and last far longer than thin gold plating, which can wear through at edges and points of contact. Check the hallmark before paying a premium.</p>
      <h3>Solid gold, gold-filled or gold-tone?</h3>
      <p>Solid gold keeps its value and never tarnishes, making it the most lasting choice for jewellery. Gold-filled offers much of the look at a lower cost. Gold-tone homeware uses a finish over base metal — beautiful and affordable, but it should be treated gently. Choose the tier that suits the recipient and the way the piece will be used.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Engraving on gold and gold-tone pieces suits dates, initials or a short phrase. Laser engraving is crisp and permanent; hand-engraving has a softer character. Request a proof, keep the wording short and confirm the maker can engrave the exact item you have chosen.</p>
      <h3>Care and longevity</h3>
      <p>Clean gold jewellery with mild soap, warm water and a soft cloth; it does not tarnish, though soap buildup can dull its shine. Store soft gold separately from harder gems to prevent scratches. Wipe gold-tone homeware with a soft dry cloth and avoid abrasive cleaners that can wear the finish.</p>`,
    faqH2: '55th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 55th wedding anniversary?', a: 'Gold, paired with the rose, is both the traditional and modern fifty-fifth-anniversary gift. Gold has symbolized enduring, imperishable love for centuries and is a natural choice for a milestone of fifty-five years.' },
      { q: 'Why is gold associated with the fifty-fifth anniversary?', a: 'Gold does not tarnish, rust or lose its lustre — it stays warm and precious however long it is kept. That makes it a fitting emblem for a marriage that has grown richer through fifty-five years rather than diminished.' },
      { q: 'What is the difference between solid gold, gold-filled and gold-plated?', a: 'Solid gold is gold throughout and keeps its value; karat describes its purity. Gold-filled has a thick bonded gold layer over a base metal and is very durable. Gold-plated has a much thinner layer that can wear off with regular use. Check the hallmark to know what you are buying.' },
      { q: 'Does gold tarnish?', a: 'Solid gold does not tarnish, rust or corrode, though it can collect soap or lotion that dulls its shine and can be gently washed off. Gold-tone finishes over base metal can wear or discolour over time, so they need gentler care.' },
      { q: 'What is a good budget for a 55th anniversary gift?', a: 'There is no fixed rule. Gold-tone keepsakes and home pieces start around $20, gold-filled jewellery is often $50 to $150, and solid gold pieces run from $150 to well into the hundreds. Meaning usually matters more than the amount spent.' },
      { q: 'How should I care for a gold gift?', a: 'Wash gold jewellery in mild soap and warm water and dry with a soft cloth. Store it separately from harder stones to avoid scratches. For gold-tone homeware, use a soft dry cloth and avoid abrasive cleaners that can damage the finish.' },
    ],
    prev: { slug: '54th', num: '54', suf: 'th', alias: 'Metal' },
    next: { slug: '56th', num: '56', suf: 'th', alias: 'Platinum' },
    material: { slug: 'gold', label: 'All gold' },
  },
  {
    year: 21, pageSlug: '21st', giftsVar: 'gifts21', dataFile: 'gifts21',
    title: '21st Anniversary Gifts: 18 Brass Gift Ideas (2026 Guide)',
    description: 'Celebrate twenty-one years with 18 brass anniversary gifts — jewellery, home pieces, keepsakes and barware. Each pick includes honest advice, specs and who it suits.',
    headline: '21st Anniversary Gifts: 18 Brass Gift Ideas',
    schemaDesc: 'A complete guide to the twenty-first brass anniversary with 18 curated gift ideas.',
    itemName: '18 brass anniversary gifts',
    eyebrow: 'The brass anniversary · year twenty-one',
    h1: 'Twenty-one years, polished by touch.',
    lead: 'Brass is the traditional gift for a twenty-first wedding anniversary — warm, bright and made more handsome by handling. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What twenty-one years means',
    meaningH2: 'Why brass fits the twenty-first anniversary',
    meaningBody: `<p>Twenty-one years is a milestone of arrival. What began as a promise has become a fully lived-in life, with habits, memories and a home that clearly belongs to two people. Brass suits the moment. An alloy of copper and zinc, it has a warm golden brightness and, unlike silver, it grows richer with touch rather than dull — a metal that rewards being lived with.</p>
      <p>Traditions vary: brass and nickel are the classic twenty-first-anniversary materials in the US, with nickel often listed as the modern alternative. Iolite and ranunculus are also associated with the year. This guide focuses on brass for its range — from jewellery and engraved plates to wind chimes, bookends and serving pieces.</p>`,
    listH2: '18 brass anniversary gifts',
    bgH2: 'How to choose the right brass gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best twenty-first-anniversary gift fits a life already in progress. A partner who reads will notice brass bookends every day; someone who loves a tidy desk will use an engraved plate or tray for years. Match the object to a real habit and it becomes part of the routine.</p>
      <h3>Understand brass</h3>
      <p>Brass is primarily copper and zinc, with a warmer, more golden tone than bronze and a brighter shine. Solid brass feels heavy and lasts indefinitely; brass-plated items are lighter and cheaper but the coating can wear at edges and touch points. Look for a clear material description so you know what you are buying.</p>
      <h3>Patina and finish</h3>
      <p>Left unlacquered, brass gradually darkens and develops a softer, antique character that many people prefer. Lacquered brass keeps its bright showroom shine and needs only dusting. Decide which look the recipient wants — a living finish that changes with time or a stable polished surface — before you choose.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Laser engraving, etching and hand-stamping all suit brass well. A crisp date, two initials or a short phrase on a plate, keychain or plaque makes the gift personal. Request a proof before engraving, keep the wording short and confirm the maker can engrave the exact item you have chosen.</p>
      <h3>Care and longevity</h3>
      <p>Polish lacquered brass with a soft dry cloth and avoid abrasive cleaners that can scratch the coating. Unlacquered pieces can be left to age naturally or refreshed with a brass cleaner or a gentle lemon-and-salt paste. Keep brass dry and away from harsh chemicals, and it will stay handsome for decades.</p>`,
    faqH2: '21st anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 21st wedding anniversary?', a: 'Brass and nickel are the traditional twenty-first-anniversary materials in the United States, with nickel often listed as the modern alternative. Iolite and ranunculus are also associated with the year. Brass is the warmer and more versatile choice, with gifts ranging from jewellery to home and bar pieces.' },
      { q: 'Why is brass associated with twenty-one years of marriage?', a: 'Brass is warm, bright and made more handsome by handling rather than diminished by it. That is a fitting emblem for a marriage in its twenty-first year — established, well-loved and growing richer with everyday use.' },
      { q: 'What is the difference between brass and bronze?', a: 'Brass is mainly copper and zinc, giving it a brighter golden tone; bronze is mainly copper and tin and is darker and heavier. Both take engraving well, but brass is the traditional twenty-first-anniversary material while bronze belongs to the eighth and nineteenth years.' },
      { q: 'Will a brass gift tarnish?', a: 'Unlacquered brass gradually darkens and develops a softer antique patina, which many people value. Lacquered brass keeps its bright finish and needs only gentle dusting. If you prefer the piece to stay shiny, choose a lacquered finish or plan to polish it occasionally.' },
      { q: 'What is a good budget for a 21st anniversary gift?', a: 'There is no fixed rule. Thoughtful brass gifts start around $18 for a keychain, coasters or small tray and rise to $200 or more for a quality piece, a personalised plaque or a decorative sculpture. Meaning usually matters more than the amount spent.' },
      { q: 'How do I clean and care for brass?', a: 'Dust lacquered brass with a soft dry cloth and avoid abrasive cleaners. For unlacquered pieces, use a dedicated brass polish or a gentle lemon-and-salt paste, then rinse and dry thoroughly. Keep brass away from moisture and harsh chemicals to preserve its finish.' },
    ],
    prev: { slug: '20th', num: '20', suf: 'th', alias: 'China' },
    next: { slug: '22nd', num: '22', suf: 'nd', alias: 'Copper' },
    material: { slug: 'brass', label: 'All brass' },
  },
  {
    year: 22, pageSlug: '22nd', giftsVar: 'gifts22', dataFile: 'gifts22',
    title: '22nd Anniversary Gifts: 18 Copper Gift Ideas (2026 Guide)',
    description: 'Celebrate twenty-two years with 18 copper anniversary gifts — jewellery, home pieces, keepsakes and barware. Each pick includes honest advice, specs and who it suits.',
    headline: '22nd Anniversary Gifts: 18 Copper Gift Ideas',
    schemaDesc: 'A complete guide to the twenty-second copper anniversary with 18 curated gift ideas.',
    itemName: '18 copper anniversary gifts',
    eyebrow: 'The copper anniversary · year twenty-two',
    h1: 'Twenty-two years, warm and conductive.',
    lead: 'Copper is the traditional gift for a twenty-second wedding anniversary — warm, conductive and developed into something richer by the years. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What twenty-two years means',
    meaningH2: 'Why copper fits the twenty-second anniversary',
    meaningBody: `<p>Copper returns at twenty-two years, and it returns changed. Like a marriage that has conducted warmth and energy through two decades, copper carries heat beautifully and develops a surface that tells the story of where it has been. It is practical and decorative at once — a fitting emblem for a partnership that is both useful and deeply loved.</p>
      <p>The traditional twenty-second-anniversary material is copper, with bronze listed as the modern alternative in many lists. Turquoise and lilies are also associated with the year. This guide focuses on copper for its range — from jewellery and vases to bookends, wind chimes and pieces engraved with the date.</p>`,
    listH2: '18 copper anniversary gifts',
    bgH2: 'How to choose the right copper gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best twenty-second-anniversary gift fits a life already in progress. A partner who loves a warm, lived-in home will place a copper vase where the light catches it; someone who enjoys a well-set desk will use a copper plaque daily. Match the object to a real habit and it becomes part of the routine.</p>
      <h3>Know your copper</h3>
      <p>Solid copper is heavy, warm to the touch and an excellent conductor; copper-plated items are lighter and cheaper but can wear through at edges. Hammered and hand-raised pieces carry small variations that signal real craft. Look for a clear material description and check whether the piece is lacquered or left to develop a natural patina.</p>
      <h3>Patina: feature or flaw?</h3>
      <p>Unlacquered copper darkens and can develop green verdigris over time, a living finish that many people prize for its character. Lacquered copper keeps its bright rose-gold shine and needs only gentle dusting. Decide which look the recipient prefers before buying, and remember that food-contact pieces should have a safe lining.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Engraving and etching both work well on copper. A wedding date, two initials or a short phrase on a plaque, keychain or keepsake box makes the gift personal. Request a proof, keep the wording short and confirm the maker can engrave the exact piece you have chosen rather than a similar one.</p>
      <h3>Care and longevity</h3>
      <p>Dust lacquered pieces with a soft cloth and avoid abrasive cleaners. Unlacquered copper can be left to age or polished with a copper cleaner or lemon-and-salt paste, then dried thoroughly. Keep it away from prolonged moisture and harsh chemicals, and the warm surface will last for years.</p>`,
    faqH2: '22nd anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 22nd wedding anniversary?', a: 'Copper is the traditional twenty-second-anniversary gift in most lists, with bronze offered as the modern alternative. Turquoise and lilies are also associated with the year. Copper offers warm, lasting gifts from jewellery and vases to home and bar pieces.' },
      { q: 'Why is copper associated with twenty-two years of marriage?', a: 'Copper conducts warmth and develops a rich surface that records how it has been used. That is a fitting image for a marriage in its twenty-second year — dependable, generous with warmth and more characterful with time.' },
      { q: 'Is copper the same as the 7th-anniversary copper gift?', a: 'The material is the same, but copper returns at twenty-two with a different emphasis: less on newness and more on the patina and character that two decades of use bring. The gift ideas in this guide are chosen to suit a later stage of marriage.' },
      { q: 'Will a copper gift tarnish or turn green?', a: 'Unlacquered copper gradually darkens and can develop green verdigris, which many people value as a protective, characterful patina. Lacquered copper keeps its bright finish. If you prefer a shine, choose lacquered or plan to polish the piece occasionally with a copper cleaner.' },
      { q: 'What is a good budget for a 22nd anniversary gift?', a: 'There is no fixed rule. Thoughtful copper gifts start around $18 for a keychain, coasters or small tray and rise to $200 or more for a quality vase, a handmade piece or a personalised keepsake. Meaning usually matters more than the amount spent.' },
      { q: 'How do I care for a copper gift?', a: 'Dust lacquered copper with a soft dry cloth; for unlacquered pieces, polish with a copper cleaner or a lemon-and-salt paste and dry thoroughly. Keep copper away from prolonged moisture and harsh chemicals, and ensure any food-contact piece has a safe lining.' },
    ],
    prev: { slug: '21st', num: '21', suf: 'st', alias: 'Brass' },
    next: { slug: '23rd', num: '23', suf: 'rd', alias: 'Silver' },
    material: { slug: 'copper', label: 'All copper' },
  },
  {
    year: 18, pageSlug: '18th', giftsVar: 'gifts18', dataFile: 'gifts18',
    title: '18th Anniversary Gifts: 18 Porcelain Gift Ideas (2026 Guide)',
    description: 'Celebrate eighteen years with 18 porcelain anniversary gifts — tableware, vases, jewellery, home pieces and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '18th Anniversary Gifts: 18 Porcelain Gift Ideas',
    schemaDesc: 'A complete guide to the eighteenth porcelain anniversary with 18 curated gift ideas.',
    itemName: '18 porcelain anniversary gifts',
    eyebrow: 'The porcelain anniversary · year eighteen',
    h1: 'Eighteen years, fired to a luminous finish.',
    lead: 'Porcelain is the traditional gift for an eighteenth wedding anniversary — delicate to look at, remarkably strong in practice. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What eighteen years means',
    meaningH2: 'Why porcelain fits the eighteenth anniversary',
    meaningBody: `<p>Eighteen years is a milestone of quiet confidence. A couple has learned that tenderness and strength are not opposites but companions — that the things which last are often those handled with care. Porcelain tells that story beautifully. Fired at high temperature into a luminous, almost translucent finish, it looks fragile yet stands up to decades of daily use when treated well.</p>
      <p>Porcelain is the traditional eighteenth-anniversary material, with crystal listed as a modern alternative in some lists; tourmaline and gold roses are also associated with the year. This guide focuses on porcelain for its range — from a dinner service and a vase to porcelain jewellery and a personalised ornament marked with the date.</p>`,
    listH2: '18 porcelain anniversary gifts',
    bgH2: 'How to choose the right porcelain gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best eighteenth-anniversary gift fits a life already in progress. A partner who cooks and hosts will use porcelain bowls and plates constantly; someone who loves small beautiful objects will treasure a pendant or figurine. Match the piece to a real habit and it becomes part of daily life.</p>
      <h3>Know your ceramic</h3>
      <p>Porcelain is fired at the highest temperature, making it dense, pale, strong and often slightly translucent. Bone china adds bone ash for warmth and translucency, while stoneware is heavier and more casual. Check whether a piece is oven, microwave and dishwasher safe, since handmade and metallic-decorated items often are not.</p>
      <h3>Glaze and finish matter</h3>
      <p>A smooth, even glaze with a clean foot ring signals good workmanship. Hand-painted designs carry slight variation that makes each piece unique; transferred prints are more uniform. Look for food-safe, lead-free and cadmium-free glazes on anything that will hold food or drink, and ask the maker if the listing is unclear.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Hand-painted initials, an impressed date or a custom motif make porcelain personal. Because each piece is fired, request a photograph of the finished item before it ships and confirm that the lettering will be legible at the chosen size. Short text — eighteen years, a wedding date or two initials — reads best.</p>
      <h3>Care and longevity</h3>
      <p>Hand-wash handmade and gold-rimmed porcelain even when a piece is labelled dishwasher-safe, and avoid sudden temperature changes that cause thermal shock. Use gentle cleaners on decorated surfaces. With care, porcelain keeps its luminous finish and can become a treasured heirloom.</p>`,
    faqH2: '18th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for an 18th wedding anniversary?', a: 'Porcelain is the traditional eighteenth-anniversary gift, with crystal listed as a modern alternative in some lists. Tourmaline and gold roses are also associated with the year. Porcelain is the more versatile choice, with gifts ranging from everyday tableware to jewellery and keepsakes.' },
      { q: 'Why is porcelain associated with eighteen years of marriage?', a: 'Porcelain is fired at high heat into a finish that is beautiful, delicate-looking and surprisingly strong. It suggests a marriage in its eighteenth year: tender, luminous and resilient, made lasting through care and time.' },
      { q: 'What is the difference between porcelain, bone china and stoneware?', a: 'Porcelain is fired hot, dense and slightly translucent. Bone china adds bone ash for extra warmth and translucency and is strong despite its delicacy. Stoneware fires cooler, is heavier and more casual, and suits everyday use. Check the material and care instructions before buying.' },
      { q: 'Is porcelain safe for everyday use?', a: 'Most modern porcelain is food-safe and durable enough for daily use, but check that glazes are lead-free and cadmium-free and that metallic rims are not microwave-safe. Handmade pieces and anything with gold detail are best hand-washed and kept away from sudden temperature changes.' },
      { q: 'What is a good budget for an 18th anniversary gift?', a: 'There is no fixed rule. Thoughtful porcelain gifts start around $18 for an ornament or mug and rise to $200 or more for a quality dinner service, a statement vase or a personalised piece. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How should I care for a porcelain gift?', a: 'Hand-wash handmade or gold-decorated pieces in warm soapy water and avoid the microwave and dishwasher for anything with metal detail. Prevent sudden temperature changes that can cause cracking, and store pieces so rims do not knock together.' },
    ],
    prev: { slug: '17th', num: '17', suf: 'th', alias: 'Furniture' },
    next: { slug: '19th', num: '19', suf: 'th', alias: 'Bronze' },
    material: { slug: 'porcelain', label: 'All porcelain' },
  },
  {
    year: 19, pageSlug: '19th', giftsVar: 'gifts19', dataFile: 'gifts19',
    title: '19th Anniversary Gifts: 18 Bronze Gift Ideas (2026 Guide)',
    description: 'Celebrate nineteen years with 18 bronze anniversary gifts — jewellery, sculptures, home pieces, barware and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '19th Anniversary Gifts: 18 Bronze Gift Ideas',
    schemaDesc: 'A complete guide to the nineteenth bronze anniversary with 18 curated gift ideas.',
    itemName: '18 bronze anniversary gifts',
    eyebrow: 'The bronze anniversary · year nineteen',
    h1: 'Nineteen years, deepened by time.',
    lead: 'Bronze is the traditional gift for a nineteenth wedding anniversary — warm, substantial and made richer by the years. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What nineteen years means',
    meaningH2: 'Why bronze fits the nineteenth anniversary',
    meaningBody: `<p>Nineteen years is a year of patina. The shine of the early decades has given way to something deeper and more characterful — a relationship that has been handled, tested and quietly polished by time. Bronze mirrors that exactly. An alloy of copper and tin, it begins warm and bright and gradually develops a rich surface that many people come to prefer over the original finish.</p>
      <p>Bronze is the traditional nineteenth-anniversary material, with gold listed as a modern alternative in some lists. Garnets and chrysanthemums are also associated with the year. This guide focuses on bronze for its range — from jewellery and sculpture to bookends, barware and pieces engraved with the date.</p>`,
    listH2: '18 bronze anniversary gifts',
    bgH2: 'How to choose the right bronze gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best nineteenth-anniversary gift fits a life already in progress. A partner who loves books will notice bronze bookends every day; someone who enjoys a well-made home will place a sculptural piece where it can be admired. Match the object to a real habit and it becomes part of the routine.</p>
      <h3>Know what bronze is</h3>
      <p>Bronze is mainly copper and tin, valued for its warmth, weight and corrosion resistance. Solid bronze feels substantial and lasts indefinitely; bronze-plated items are lighter and cheaper but the coating can wear at edges and points of contact. Look for a clear material description and a finish suited to how the piece will be used.</p>
      <h3>Patina: feature or flaw?</h3>
      <p>Left unlacquered, bronze develops a brown-green patina that many people value for its character and protection. Lacquered pieces keep a bright metallic shine and need only gentle dusting. Decide which look the recipient prefers — a living finish that changes with time, or a stable polished surface.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Laser engraving and hand-stamping both suit bronze. A crisp date, two initials or a short phrase on a plaque or plate makes the gift personal. Request a proof before engraving, keep the wording short, and confirm the maker can engrave the exact item you have chosen rather than a similar one.</p>
      <h3>Weight and care</h3>
      <p>Bronze is noticeably heavy, which adds a sense of quality but matters for wall pieces and shelves — check the fixings. Dust regularly with a soft cloth, polish lacquered pieces only with non-abrasive products and keep unlacquered pieces dry if you want to slow patina. With minimal care, bronze holds its appearance for decades.</p>`,
    faqH2: '19th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 19th wedding anniversary?', a: 'Bronze is the traditional nineteenth-anniversary gift in most lists, with gold sometimes offered as a modern alternative. Garnets and chrysanthemums are also associated with the year. Bronze offers warm, lasting gifts from jewellery and sculpture to home and bar pieces.' },
      { q: 'Why is bronze associated with nineteen years of marriage?', a: 'Bronze deepens in colour and character the longer it is lived with, developing a patina rather than simply wearing out. That is a fitting image for a marriage in its nineteenth year — warm, substantial and more interesting with time.' },
      { q: 'What is the difference between bronze and brass?', a: 'Bronze is mainly copper and tin; brass is mainly copper and zinc. Bronze is generally darker, heavier and more corrosion-resistant, while brass is brighter and more golden. Both take engraving well, but bronze is the traditional nineteenth-anniversary material.' },
      { q: 'Will a bronze gift develop a patina?', a: 'Unlacquered bronze gradually develops a brown or green surface patina that many people value for its beauty and protection. Lacquered bronze keeps its shine and needs only gentle dusting. If you prefer a bright finish, choose a lacquered piece or one that can be polished.' },
      { q: 'What is a good budget for a 19th anniversary gift?', a: 'There is no fixed rule. Thoughtful bronze gifts start around $20 for a bookmark, keychain or small plate and rise to $200 or more for a sculpture, a quality piece of barware or a personalised plaque. Meaning usually matters more than the amount spent.' },
      { q: 'Is solid bronze better than bronze-plated?', a: 'Solid bronze lasts indefinitely, can be polished or refinished and feels substantial. Plated items are lighter and cheaper but the thin coating can wear through at edges and touch points. For jewellery or items handled often, solid bronze is the better long-term choice.' },
    ],
    prev: { slug: '18th', num: '18', suf: 'th', alias: 'Porcelain' },
    next: { slug: '20th', num: '20', suf: 'th', alias: 'China' },
    material: { slug: 'bronze', label: 'All bronze' },
  },
  {
    year: 20, pageSlug: '20th', giftsVar: 'gifts20', dataFile: 'gifts20',
    title: '20th Anniversary Gifts: 18 China Gift Ideas (2026 Guide)',
    description: 'Celebrate twenty years with 18 china anniversary gifts — fine tableware, vases, keepsakes, jewellery and personalised pieces. Each pick includes honest advice, specs and who it suits.',
    headline: '20th Anniversary Gifts: 18 China Gift Ideas',
    schemaDesc: 'A complete guide to the twentieth china anniversary with 18 curated gift ideas.',
    itemName: '18 china anniversary gifts',
    eyebrow: 'The china anniversary · year twenty',
    h1: 'Twenty years, treasured and passed down.',
    lead: 'China is the traditional gift for a twentieth wedding anniversary — fine, treasured and made to be part of a family story. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What twenty years means',
    meaningH2: 'Why china fits the twentieth anniversary',
    meaningBody: `<p>Twenty years is a genuine milestone. Two decades of shared meals and celebrations have built a home whose rituals are worth honouring, and fine china has graced the table for many of them. Delicate, beautiful and often passed between generations, it stands for a marriage that is both treasured now and meant to last well beyond the day.</p>
      <p>China is the traditional twentieth-anniversary material, with platinum listed as the modern alternative in many lists. Emeralds and astilbes are also associated with the year. This guide focuses on china for its range — from a dinner service and a teapot to china jewellery and keepsakes that can be marked with the date.</p>`,
    listH2: '18 china anniversary gifts',
    bgH2: 'How to choose the right china gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best twentieth-anniversary gift fits a life already in progress. A couple who entertains will use a china serving set for years; someone who loves a quiet ritual will appreciate a fine teapot and cups. Match the piece to a real habit and it becomes part of the routine rather than a display cabinet.</p>
      <h3>Know your china</h3>
      <p>Bone china contains bone ash, giving it warmth, translucency and surprising strength. Fine porcelain is slightly cooler and more uniform, while earthenware is heavier and more casual. Check the pattern and care instructions: hand-painted designs are individual, while transfers are uniform. Confirm whether a piece is dishwasher, oven and microwave safe.</p>
      <h3>Pattern and scale matter</h3>
      <p>Choose a pattern that fits what the recipient already owns or a design distinctive enough to start a new collection. Consider how the piece will be used — a subtle rim suits everyday layering, while an elaborate centrepiece belongs on special occasions. Check that plates and cups are a practical size for the way they eat and drink.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>A hand-painted date on the base of a vase, a monogram on a plate or a custom backstamp turns china into a personal gift. Because pieces are fired, request a proof and a photo of the finished item. Keep any inscription short — twenty years, a wedding date or two initials is plenty.</p>
      <h3>Care and longevity</h3>
      <p>Hand-wash fine china with gold or platinum detail and avoid the microwave for anything with metal decoration. Use gentle detergents, avoid sudden temperature changes and store pieces with soft separators so rims do not chip. With care, china stays beautiful and can be handed down as a family heirloom.</p>`,
    faqH2: '20th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 20th wedding anniversary?', a: 'China is the traditional twentieth-anniversary gift in both the United States and the United Kingdom, with platinum listed as the modern alternative in many lists. Emeralds and astilbes are also associated with the year. China is the more versatile choice, with gifts from tableware to jewellery and keepsakes.' },
      { q: 'Why is china associated with twenty years of marriage?', a: 'Fine china has graced the tables of celebration for generations and is often treasured and passed down. Delicate yet surprisingly strong, it stands for a marriage that is beautiful, worth caring for and built to outlast the day.' },
      { q: 'Can I give both china and platinum for the twentieth anniversary?', a: 'Yes. Many couples combine the traditional and modern lists — a china dinner service paired with platinum jewellery, or a china vase beside a platinum keepsake. Mixing the two is a thoughtful way to honour both materials.' },
      { q: 'What is the difference between bone china and fine porcelain?', a: 'Bone china contains bone ash, which gives it a warm ivory tone, translucency and excellent strength for its thinness. Fine porcelain is made from kaolin and feldspar, firing to a cool white, uniform finish. Both are durable; the choice is mostly about warmth, weight and the pattern you love.' },
      { q: 'What is a good budget for a 20th anniversary gift?', a: 'There is no fixed rule. Meaningful china gifts start around $20 for a mug, ornament or small piece and rise to $200 or more for a dinner service, a statement vase or a hand-painted personalised item. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How should I care for fine china?', a: 'Hand-wash pieces with gold or platinum detail in warm soapy water, and avoid the microwave and dishwasher for anything with metal decoration. Prevent sudden temperature changes, use gentle cleaners and store pieces with soft separators so edges do not chip.' },
    ],
    prev: { slug: '19th', num: '19', suf: 'th', alias: 'Bronze' },
    next: { slug: '21st', num: '21', suf: 'st', alias: 'Brass' },
    material: { slug: 'china', label: 'All china' },
  },
  {
    year: 15, pageSlug: '15th', giftsVar: 'gifts15', dataFile: 'gifts15',
    title: '15th Anniversary Gifts: 18 Crystal Gift Ideas (2026 Guide)',
    description: 'Celebrate fifteen years with 18 crystal anniversary gifts — jewellery, vases, glassware, home pieces and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '15th Anniversary Gifts: 18 Crystal Gift Ideas',
    schemaDesc: 'A complete guide to the fifteenth crystal anniversary with 18 curated gift ideas.',
    itemName: '18 crystal anniversary gifts',
    eyebrow: 'The crystal anniversary · year fifteen',
    h1: 'Fifteen years, refracted into light.',
    lead: 'Crystal is the traditional gift for a fifteenth wedding anniversary — formed under pressure and time, and prized for the way it turns light into colour. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What fifteen years means',
    meaningH2: 'Why crystal fits the fifteenth anniversary',
    meaningBody: `<p>Fifteen years is a milestone that shines. A couple has weathered pressure, built something solid and learned to see the same familiar life in new colours. Crystal is made in much the same way: formed slowly under immense pressure and time, then cut and polished until it refracts light. It is both strong and brilliant, hard-won and lovely — an apt image for a marriage that has deepened and still sparkles.</p>
      <p>Traditions are consistent: crystal is the standard fifteenth-anniversary material, with watches listed as a modern alternative in some lists. Amethyst and roses are also associated with the year. This guide focuses on crystal for its range — from jewellery and a vase to glassware and personalised pieces marked with the date.</p>`,
    listH2: '18 crystal anniversary gifts',
    bgH2: 'How to choose the right crystal gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best fifteenth-anniversary gift fits a life already in progress. A partner who loves to entertain will use a crystal vase or decanter for years; someone who wears jewellery daily will appreciate a pendant that catches the light. Match the object to a real habit and it becomes part of the routine.</p>
      <h3>Know your crystal</h3>
      <p>Lead crystal, still made in parts of Europe, is heavy, brilliant and rings clearly when tapped. Lead-free crystal and high-quality glass are lighter but can be cut to a similar sparkle. Swarovski and other crystal brands offer precise faceting, while hand-cut pieces carry subtle variations. Check the maker's description so you know what you are buying and how to care for it.</p>
      <h3>Cut, clarity and weight matter</h3>
      <p>Facets are what turn clear material into flashes of colour, so look for clean, even cutting and sharp edges rather than moulded imitations. Hold a piece up to the light: good crystal shows brightness and firing rather than a flat transparency. Weight signals density and quality in glassware, but consider practicality for large vases and wall pieces.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Deep engraving, etching or sandblasting suits crystal beautifully and suits dates, initials or a short phrase. Laser engraving is clean and permanent; hand-engraved script has a softer, personal feel. Request a proof and keep the text short — fifteen years, a wedding date or two initials often say enough.</p>
      <h3>Care and longevity</h3>
      <p>Hand-wash crystal in warm water with a little mild detergent and dry with a soft, lint-free cloth to avoid water spots. Avoid sudden temperature changes and dishwasher heat, which can cloud the surface or crack delicate pieces. Store stemware upside down or on a rim-protecting shelf, and keep crystal separate from harder metals.</p>`,
    faqH2: '15th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 15th wedding anniversary?', a: 'Crystal is the traditional fifteenth-anniversary gift in both the United States and the United Kingdom, with watches sometimes listed as a modern alternative. Amethyst and roses are also associated with the year. Crystal is the more versatile choice, with gifts ranging from jewellery to glassware and keepsakes.' },
      { q: 'Why is crystal associated with fifteen years of marriage?', a: 'Crystal forms slowly under immense pressure and then refracts light into colour. It is a natural emblem for a marriage that has grown stronger through time and pressure while still finding brightness and beauty in ordinary days.' },
      { q: 'What is the difference between crystal and glass?', a: 'Crystal has a higher refractive index than ordinary glass, so it sparkles more and often feels heavier. Traditional lead crystal contains lead oxide for brilliance; lead-free crystal uses other minerals to achieve a similar effect. Hand-cut crystal shows slight individual variation that moulded glass lacks.' },
      { q: 'Is lead crystal safe to use?', a: 'Lead crystal is safe for decorative use and occasional serving, but it is not recommended for storing acidic drinks or for everyday drinking vessels, especially where children are present. Lead-free crystal is a practical choice for glassware you plan to use regularly.' },
      { q: 'What is a good budget for a 15th anniversary gift?', a: 'There is no fixed rule. Thoughtful crystal gifts start around $20 for a small ornament or pendant and rise to $200 or more for a quality vase, a decanter set or a personalised piece. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How should I care for crystal?', a: 'Hand-wash in warm water with mild detergent and dry with a soft lint-free cloth to prevent spots. Avoid the dishwasher, sudden temperature changes and abrasive cleaners, all of which can cloud or damage the surface. Store it away from harder materials that could scratch the finish.' },
    ],
    prev: { slug: '14th', num: '14', suf: 'th', alias: 'Ivory' },
    next: { slug: '16th', num: '16', suf: 'th', alias: 'Wax' },
    material: { slug: 'crystal', label: 'All crystal' },
  },
  {
    year: 16, pageSlug: '16th', giftsVar: 'gifts16', dataFile: 'gifts16',
    title: '16th Anniversary Gifts: 18 Wax Gift Ideas (2026 Guide)',
    description: 'Celebrate sixteen years with 18 wax anniversary gifts — candles, seals, melts, wraps and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '16th Anniversary Gifts: 18 Wax Gift Ideas',
    schemaDesc: 'A complete guide to the sixteenth wax anniversary with 18 curated gift ideas.',
    itemName: '18 wax anniversary gifts',
    eyebrow: 'The wax anniversary · year sixteen',
    h1: 'Sixteen years, kept warm.',
    lead: 'Wax is a traditional gift for a sixteenth wedding anniversary — the material of seals, candles and small warm gestures. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What sixteen years means',
    meaningH2: 'Why wax fits the sixteenth anniversary',
    meaningBody: `<p>Sixteen years is marked by warmth rather than spectacle. The relationship is established, the home is lived-in, and the gestures that matter are often small: a lit candle at dinner, a letter sealed by hand, a thoughtful note left on a desk. Wax is the material of exactly those rituals. Soft when warmed, lasting when set, it carries memory in a notably human way.</p>
      <p>Traditions vary by country: wax, often paired with silver, is the classic sixteenth-anniversary material, while silver is the modern alternative in many lists. Peridot and sweet peas are also associated with the year. This guide focuses on wax for its range — from scented candles and seal kits to beeswax wraps and personalised keepsakes.</p>`,
    listH2: '18 wax anniversary gifts',
    bgH2: 'How to choose the right wax gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best sixteenth-anniversary gift fits a life already in progress. A partner who loves a calm evening will use scented candles again and again; someone who writes letters by hand will treasure a wax seal kit. Match the object to a real habit and it becomes a small ceremony rather than a shelf ornament.</p>
      <h3>Know your wax</h3>
      <p>Soy and coconut waxes burn cleanly and hold fragrance well; beeswax gives a natural honey scent and a warm flame; paraffin is inexpensive but can produce more soot. Check the wick material — cotton or wood wicks are preferable to those with metal cores. For seal kits, look for sealing wax that melts at a manageable temperature and a stamp with a comfortable handle.</p>
      <h3>Scent and setting matter</h3>
      <p>Fragrance is personal, so choose a scent the recipient already enjoys rather than a bold new trend. Subtle notes of cedar, lavender, citrus or vanilla suit most homes. Consider where the candle will burn: a wide jar is safer on a coffee table, while tapers suit a dinner setting. Always pair candles with a stable, heat-resistant holder.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>A custom wax seal with initials, a monogrammed candle label or a printed date on a gift set turns wax into something personal. For seals, choose a design that reads clearly at small size — two initials and a date usually work best. Ask for a proof before the die is cut, since custom stamps are rarely returnable.</p>
      <h3>Care and safety</h3>
      <p>Trim candle wicks to about a quarter inch before lighting, burn on a heat-resistant surface and never leave a flame unattended. Keep wax away from direct sunlight and heat, which can soften or discolour it. Store seal sticks in a cool drawer. With simple care, a wax gift brings warmth to many anniversaries.</p>`,
    faqH2: '16th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 16th wedding anniversary?', a: 'Wax, often paired with silver, is the traditional sixteenth-anniversary gift in many lists, and silver is the modern alternative in others. Peridot and sweet peas are also associated with the year. Wax is the more unusual choice, with gifts ranging from candles and seal kits to beeswax wraps.' },
      { q: 'Why is wax associated with sixteen years of marriage?', a: 'Wax seals letters, candles mark celebrations and melts hold fragrance — all small, warm gestures that carry memory. It is soft when warmed and lasting once set, a fitting image for a marriage built on countless small acts of care over sixteen years.' },
      { q: 'Can I give both wax and silver for the sixteenth anniversary?', a: 'Yes. Many couples combine the two — a wax seal kit paired with a silver letter opener, or scented candles beside a silver candle holder. Mixing the traditional and modern materials is a thoughtful way to mark the year.' },
      { q: 'Which wax is best for candles?', a: 'Soy and coconut waxes burn cleanly and hold fragrance well, beeswax gives a natural honey scent and a steady flame, and paraffin is the cheapest option but may produce more soot. Look for a cotton or wood wick and a clear statement of what the wax is made from.' },
      { q: 'What is a good budget for a 16th anniversary gift?', a: 'There is no fixed rule. Thoughtful wax gifts start around $12 for a beeswax wrap set or a small candle and rise to $150 or more for a personalised seal kit, a large candle collection or a premium holder. Thought usually matters more than the amount spent.' },
      { q: 'How do I use and care for a wax seal kit?', a: 'Melt the sealing wax gently over a flame or in a glue-gun style melter, pour onto the envelope or card, and press the stamp firmly for a few seconds. Store wax sticks in a cool place away from sunlight, and wipe the stamp head after use to keep the design crisp for years.' },
    ],
    prev: { slug: '15th', num: '15', suf: 'th', alias: 'Crystal' },
    next: { slug: '17th', num: '17', suf: 'th', alias: 'Furniture' },
    material: { slug: 'wax', label: 'All wax' },
  },
  {
    year: 17, pageSlug: '17th', giftsVar: 'gifts17', dataFile: 'gifts17',
    title: '17th Anniversary Gifts: 18 Furniture Gift Ideas (2026 Guide)',
    description: 'Celebrate seventeen years with 18 furniture anniversary gifts — chairs, tables, lighting, storage and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '17th Anniversary Gifts: 18 Furniture Gift Ideas',
    schemaDesc: 'A complete guide to the seventeenth furniture anniversary with 18 curated gift ideas.',
    itemName: '18 furniture anniversary gifts',
    eyebrow: 'The furniture anniversary · year seventeen',
    h1: 'Seventeen years, built into the home.',
    lead: 'Furniture is the traditional gift for a seventeenth wedding anniversary — the pieces that gather a family story around them. Here are 18 different ways to give it, chosen for different budgets, spaces and lives.',
    meaningEyebrow: 'What seventeen years means',
    meaningH2: 'Why furniture fits the seventeenth anniversary',
    meaningBody: `<p>Seventeen years is the anniversary of the home as it has actually become. The flat-pack beginnings are long gone; what remains is a collection of pieces chosen together, worn in by daily life and quietly holding a family history. Furniture is a natural emblem. It is useful, substantial and gradually marked by the meals, conversations and late nights that happen around it.</p>
      <p>Furniture is both the traditional and modern seventeenth-anniversary material in most lists, and amethyst and pot marigolds are also associated with the year. This guide focuses on pieces that fit real homes — from an armchair and a bookshelf to a small personalised keepsake that carries the meaning of the year without demanding a whole room.</p>`,
    listH2: '18 furniture anniversary gifts',
    bgH2: 'How to choose the right furniture gift',
    bgBody: `<h3>Start with the room, not the material</h3>
      <p>The best seventeenth-anniversary gift fits a space that already exists. Measure the intended spot before buying, note doorways and stairwells for delivery, and consider what the piece replaces. A well-chosen side table used every day means more than an impressive item that does not fit the room.</p>
      <h3>Know your materials and build</h3>
      <p>Solid hardwood such as oak, walnut or ash lasts for decades and can be refinished; veneer over engineered board looks similar but is less forgiving of damage. Check joinery: dovetail and mortise-and-tenon joints outlast staples and glue. For metal pieces, powder-coated or sealed finishes resist rust and wear far better than bare surfaces.</p>
      <h3>Scale, comfort and function</h3>
      <p>For seating, sit in it if you can and check seat height, depth and back support. For tables, allow comfortable clearance around each side. Consider how the piece will be used daily rather than how it looks in a showroom. Multi-functional furniture such as an ottoman with storage earns its place in a smaller home.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>An engraved plaque on a bench, a custom stain on a bookshelf or a hand-painted date on a small keepsake box turns furniture into a personal gift. Keep lettering discreet and suited to the piece. For larger items, ask about lead time and whether the maker can accommodate a short inscription before ordering.</p>
      <h3>Delivery and longevity</h3>
      <p>Check delivery costs, assembly requirements and return terms before buying, especially for large items. Dust and polish wood with products suited to its finish, tighten joints occasionally and keep furniture out of prolonged direct sunlight. With sensible care, a furniture gift becomes part of the home for many anniversaries to come.</p>`,
    faqH2: '17th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 17th wedding anniversary?', a: 'Furniture is both the traditional and modern seventeenth-anniversary gift in most lists. Amethyst and pot marigolds are also associated with the year. The range is wide, from a statement armchair or dining table to a small personalised keepsake for the home.' },
      { q: 'Why is furniture associated with seventeen years of marriage?', a: 'Furniture gathers the story of a home — shared meals, long conversations and years of everyday use. It is built to last and becomes more meaningful as it is lived with, a fitting emblem for a marriage that has settled deeply into a shared life.' },
      { q: 'Is solid wood better than veneer?', a: 'Solid hardwood lasts for decades, can be refinished and handles damage better, but costs more and can move with humidity. Veneer over engineered board offers a similar look at lower cost and greater dimensional stability, though it cannot be refinished many times. Choose based on budget, use and how long you expect to keep the piece.' },
      { q: 'What should I measure before buying furniture as a gift?', a: 'Measure the intended space, including width, depth and height, plus doorways, hallways and stairwells along the delivery route. Note nearby radiators, sockets and windows. For seating, also consider the recipient’s height and the room’s existing scale so the piece fits comfortably.' },
      { q: 'What is a good budget for a 17th anniversary gift?', a: 'There is no fixed rule. Meaningful furniture gifts start around $30 for a small stool, frame or keepsake box and rise well into the hundreds for a quality chair, table or bookshelf. Personalisation and fit to the home matter more than the amount spent.' },
      { q: 'How do I look after a furniture gift?', a: 'Dust regularly with a soft cloth, use cleaners suited to the specific finish and tighten joints occasionally. Keep wood and fabric out of prolonged direct sunlight to prevent fading, and use coasters and pads to protect surfaces. With sensible care, furniture improves with age.' },
    ],
    prev: { slug: '16th', num: '16', suf: 'th', alias: 'Wax' },
    next: { slug: '18th', num: '18', suf: 'th', alias: 'Porcelain' },
    material: { slug: 'furniture', label: 'All furniture' },
  },
  {
    year: 12, pageSlug: '12th', giftsVar: 'gifts12', dataFile: 'gifts12',
    title: '12th Anniversary Gifts: 18 Silk Gift Ideas (2026 Guide)',
    description: 'Celebrate twelve years with 18 silk anniversary gifts — scarves, bedding, accessories and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '12th Anniversary Gifts: 18 Silk Gift Ideas',
    schemaDesc: 'A complete guide to the twelfth silk anniversary with 18 curated gift ideas.',
    itemName: '18 silk anniversary gifts',
    eyebrow: 'The silk anniversary · year twelve',
    h1: 'Twelve years, quietly lustrous.',
    lead: 'Silk is a traditional gift for a twelfth wedding anniversary — fine, strong and surprisingly resilient for something so soft. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What twelve years means',
    meaningH2: 'Why silk fits the twelfth anniversary',
    meaningBody: `<p>Twelve years is a milestone of quiet luxury. The urgency of the early decade has given way to refinement: a shared home, an established rhythm and an appreciation for the small, beautiful things. Silk captures that mood perfectly. Spun from filaments finer than a human hair and woven with patience, it is light against the skin yet remarkably strong for its weight — understated, never loud, and all the better for being lived with.</p>
      <p>Traditions vary: silk and linen are the classic twelfth-anniversary materials in many lists, with pearls offered as the modern alternative. Peridot and peonies are also associated with the year. This guide focuses on silk for its range — from a scarf worn every day to bedding that turns an ordinary night into something a little special.</p>`,
    listH2: '18 silk anniversary gifts',
    bgH2: 'How to choose the right silk gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best twelfth-anniversary gift fits a life already in progress. A partner who travels will use a silk sleep mask and pillowcase on every trip; someone who loves dressing well will reach for a scarf or pocket square for years. Match the piece to a real habit and it becomes part of the routine rather than a drawer ornament.</p>
      <h3>Understand silk quality</h3>
      <p>Momme (mm) measures silk weight: 8–12 mm is light and fluid for scarves, 16–22 mm suits bedding and shirts, and 25 mm or more feels substantial and luxurious. Mulberry silk is the most common high-grade option, prized for long, even filaments. Look for 100 percent silk rather than a blend, and check that seams are finely finished — cheap silk frays and snags quickly.</p>
      <h3>Weave and finish matter</h3>
      <p>Charmeuse has a glossy face and matte reverse, ideal for bedding and lingerie. Crepe is slightly textured and drapes beautifully, while twill is durable and shows less creasing. A hand-rolled hem on a scarf is a sign of quality. Printed silk should be crisp on one side and gently muted on the reverse, which distinguishes a good print from a cheap transfer.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Embroidered initials, a printed date or a pattern drawn from a shared memory turn silk into something personal. Choose a motif that suits the recipient rather than an obvious monogram. Request a proof before printing, check the spelling carefully, and keep text short — twelve years, a wedding date or two initials is plenty.</p>
      <h3>Care and longevity</h3>
      <p>Hand-wash silk in cool water with a gentle detergent, or use a silk-specific laundry bag on a delicate cycle. Avoid wringing; press water out in a towel and dry away from direct sunlight. Store it loosely, out of rough Velcro and sharp jewellery. With careful handling, silk keeps its sheen and drape for many years.</p>`,
    faqH2: '12th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 12th wedding anniversary?', a: 'Silk and linen are the traditional twelfth-anniversary materials in many lists, with pearls offered as the modern alternative. Peridot and peonies are also associated with the year. Silk is the more luxurious choice, with gifts ranging from everyday accessories to bedding and personalised keepsakes.' },
      { q: 'Why is silk associated with twelve years of marriage?', a: 'Silk is spun from filaments finer than a single hair yet woven into fabric of surprising strength. It is smooth, light and quietly lustrous — a fitting image for a marriage that has matured into refined, dependable beauty after twelve years together.' },
      { q: 'Can I give both silk and pearls for the twelfth anniversary?', a: 'Yes. Many couples combine the traditional and modern lists — a silk scarf paired with pearl earrings, or a silk pillowcase beside a pearl keepsake. Mixing the two is a thoughtful way to honour both materials.' },
      { q: 'What does momme mean when buying silk?', a: 'Momme (mm) is the weight and density measure for silk fabric. Around 8–12 mm suits light scarves, 16–22 mm is ideal for bedding and shirts, and 25 mm or more feels especially substantial. Higher momme generally means a heavier, more durable and more opaque fabric.' },
      { q: 'What is a good budget for a 12th anniversary gift?', a: 'There is no fixed rule. Meaningful silk gifts start around $20 for a scrunchie, handkerchief or sleep mask and rise to $200 or more for a quality duvet set or a personalised piece. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How should I wash and care for silk?', a: 'Hand-wash in cool water with a gentle, silk-safe detergent, or use a mesh bag on the delicate cycle. Never wring the fabric; press water out in a towel and dry away from sunlight. Store loosely and keep it clear of rough fasteners and sharp jewellery to prevent snags.' },
    ],
    prev: { slug: '11th', num: '11', suf: 'th', alias: 'Steel' },
    next: { slug: '13th', num: '13', suf: 'th', alias: 'Lace' },
    material: { slug: 'silk', label: 'All silk' },
  },
  {
    year: 13, pageSlug: '13th', giftsVar: 'gifts13', dataFile: 'gifts13',
    title: '13th Anniversary Gifts: 18 Lace Gift Ideas (2026 Guide)',
    description: 'Celebrate thirteen years with 18 lace anniversary gifts — jewellery, home linens, keepsakes and personalised pieces. Each pick includes honest advice, specs and who it suits.',
    headline: '13th Anniversary Gifts: 18 Lace Gift Ideas',
    schemaDesc: 'A complete guide to the thirteenth lace anniversary with 18 curated gift ideas.',
    itemName: '18 lace anniversary gifts',
    eyebrow: 'The lace anniversary · year thirteen',
    h1: 'Thirteen years, woven with detail.',
    lead: 'Lace is the traditional gift for a thirteenth wedding anniversary — delicate, intricate and made one thread at a time. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What thirteen years means',
    meaningH2: 'Why lace fits the thirteenth anniversary',
    meaningBody: `<p>Thirteen years is the anniversary of details. By now the big milestones are familiar, and what stands out is the accumulated texture of a shared life — the small gestures, the private jokes, the careful work of knowing another person. Lace is an apt emblem. It turns a single thread into something elaborate and lovely through patience and repetition, each knot and loop contributing to a delicate whole.</p>
      <p>Traditions are consistent: lace is the standard thirteenth-anniversary material, with textiles and furs listed as modern alternatives in some countries. Citrine and hollyhocks are also associated with the year. This guide focuses on lace for its range — from jewellery and table linens to personalised keepsakes that carry the meaning of the year.</p>`,
    listH2: '18 lace anniversary gifts',
    bgH2: 'How to choose the right lace gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best thirteenth-anniversary gift fits a life already in progress. A partner who loves to host will use a lace tablecloth for years; someone who appreciates delicate jewellery will wear a lace-inspired piece often. Choose around a real habit and the gift becomes part of daily life rather than a cupboard ornament.</p>
      <h3>Know your lace</h3>
      <p>Handmade lace such as bobbin, needle or crochet lace carries slight irregularities that signal real craft. Machine lace is more uniform and affordable, and modern laser-cut versions can be very fine. Cotton lace is soft and washable; silk lace has a subtle sheen; synthetic lace is the most durable but feels less natural. Look for a clear fibre content and a fabric label that explains how to care for it.</p>
      <h3>Scale and detail matter</h3>
      <p>A fine lace on a small collar reads differently from the same pattern across a tablecloth. Consider where the piece will be used and choose a scale that suits the setting. Check the edge finish — a neatly scalloped or hand-finished border lasts far longer than a loose machine edge that unravels.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>An embroidered date on a lace handkerchief, a monogram on a lace-trimmed album or a custom motif drawn from a wedding invitation turns a beautiful object into a personal one. Keep lettering small enough to suit the delicate fabric, and request a proof before the maker stitches or prints.</p>
      <h3>Care and longevity</h3>
      <p>Lace rewards gentle handling. Hand-wash in cool water, support the fabric while wet and dry flat to preserve its shape. Keep it away from rough Velcro, zips and sharp jewellery, which can catch the threads. Store it folded with acid-free tissue rather than hanging under its own weight. With care, lace stays intricate and lovely for decades.</p>`,
    faqH2: '13th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 13th wedding anniversary?', a: 'Lace is the traditional thirteenth-anniversary gift in both the United States and the United Kingdom. Textiles and furs are sometimes listed as modern alternatives, and citrine and hollyhocks are also associated with the year. Lace is the most distinctive choice, with gifts ranging from jewellery to table linens.' },
      { q: 'Why is lace associated with thirteen years of marriage?', a: 'Lace is made one thread at a time, each knot and loop adding to a delicate, intricate whole. That mirrors a marriage in its thirteenth year: the beauty is in the accumulated details and the patient work of weaving two lives closely together.' },
      { q: 'Is handmade lace better than machine lace?', a: 'Handmade lace has slight irregularities and a softness that many people value, and it can become a treasured heirloom. Machine lace is more uniform and far more affordable, and high-quality versions can look beautiful. Choose based on the recipient and how the piece will be used rather than the label alone.' },
      { q: 'How do I choose good quality lace?', a: 'Check the fibre content, the evenness of the work and the edge finish. Handmade lace shows small, charming variations; machine lace should be consistent without loose threads. A scalloped, neatly secured border lasts longer than a raw cut edge, and cotton or silk generally ages more gracefully than synthetic fibres.' },
      { q: 'What is a good budget for a 13th anniversary gift?', a: 'There is no fixed rule. Thoughtful lace gifts start around $15 for a handkerchief or trim detail and rise to $200 or more for a quality tablecloth, a handmade piece or a personalised keepsake. Thought and personalisation usually matter more than price.' },
      { q: 'How should I care for a lace gift?', a: 'Hand-wash in cool water with a mild detergent, support the fabric while wet and lay it flat to dry. Keep lace away from rough fasteners and sharp jewellery that can snag the threads, and store it folded with acid-free tissue rather than hanging it for long periods.' },
    ],
    prev: { slug: '12th', num: '12', suf: 'th', alias: 'Silk' },
    next: { slug: '14th', num: '14', suf: 'th', alias: 'Ivory' },
    material: { slug: 'lace', label: 'All lace' },
  },
  {
    year: 14, pageSlug: '14th', giftsVar: 'gifts14', dataFile: 'gifts14',
    title: '14th Anniversary Gifts: 18 Ivory Gift Ideas (2026 Guide)',
    description: 'Celebrate fourteen years with 18 ivory anniversary gifts — warm-toned jewellery, home pieces, tableware and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '14th Anniversary Gifts: 18 Ivory Gift Ideas',
    schemaDesc: 'A complete guide to the fourteenth ivory anniversary with 18 curated gift ideas.',
    itemName: '18 ivory anniversary gifts',
    eyebrow: 'The ivory anniversary · year fourteen',
    h1: 'Fourteen years, warm and enduring.',
    lead: 'Ivory is the traditional gift for a fourteenth wedding anniversary — a warm, luminous tone long associated with purity and strength. Here are 18 modern, ethically minded ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What fourteen years means',
    meaningH2: 'Why ivory fits the fourteenth anniversary',
    meaningBody: `<p>Fourteen years carries a particular kind of confidence. A couple knows what works, what lasts and what is worth keeping. Ivory suits that stage: warm rather than stark, classic without being old-fashioned, and enduring in the way that a well-chosen thing endures. Its soft cream tone flatters almost every setting and pairs easily with both bold and neutral palettes.</p>
      <p>The traditional fourteenth-anniversary material is ivory, with glass offered as the modern alternative; opals and dahlias are also associated with the year. Because genuine ivory is not ethically acceptable, this guide focuses on responsible alternatives — plant-based, resin and bone-free materials with the same warm finish — alongside ivory-toned ceramics, textiles and keepsakes that carry the symbolism without the harm.</p>`,
    listH2: '18 ivory anniversary gifts',
    bgH2: 'How to choose the right ivory gift',
    bgBody: `<h3>Choose ethical alternatives</h3>
      <p>Genuine ivory is illegal or heavily restricted in most countries and is deeply harmful to elephant populations. Look instead for plant-based ivory alternatives such as tagua nut, or for resin, ceramic, bone china and cream-toned natural materials that echo the look. A reputable seller will state the material clearly — if a listing is vague, ask before buying.</p>
      <h3>Start with the person, not the material</h3>
      <p>The best fourteenth-anniversary gift fits a life already in progress. A partner who hosts will use an ivory-toned serving bowl for years; someone who loves jewellery will wear a warm cream pendant often. Match the object to a real habit and it becomes part of daily life rather than a shelf ornament.</p>
      <h3>Understand the material</h3>
      <p>Tagua nut, also called vegetable ivory, is a sustainable plant seed that takes a fine polish and ages beautifully. Bone china is translucent and strong, while cream glazes on stoneware give a relaxed, everyday warmth. Resin alternatives are affordable and consistent but can yellow in sunlight. Check what the piece is actually made from before you pay a premium.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Engraved initials, a printed wedding date or a small hand-painted motif make an ivory-toned gift personal. On ceramics, a maker's glaze choice is part of the character; on jewellery, a short engraving on the reverse keeps the front clean. Ask for a proof and keep the wording short and specific.</p>
      <h3>Care and longevity</h3>
      <p>Cream and ivory tones show marks, so choose finishes that can be cleaned gently. Wash ceramics in warm soapy water, wipe resin with a soft damp cloth and keep plant-based pieces away from prolonged direct sunlight, which can darken them. With modest care, an ivory-toned gift keeps its warm, luminous finish for years.</p>`,
    faqH2: '14th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 14th wedding anniversary?', a: 'Ivory is the traditional fourteenth-anniversary gift, with glass often listed as the modern alternative. Opals and dahlias are also associated with the year. Because genuine ivory is unethical and widely restricted, couples today almost always choose responsible alternatives or ivory-toned gifts.' },
      { q: 'Is it acceptable to give real ivory?', a: 'No. Genuine ivory trade is illegal or heavily restricted in most countries and drives the killing of elephants. Ethical alternatives such as tagua nut, resin, bone china and cream-toned ceramics give the same warm look without the harm. A reputable seller will name the material clearly.' },
      { q: 'Why is ivory associated with fourteen years of marriage?', a: 'Ivory has long symbolized purity, endurance and quiet strength — qualities that deepen over fourteen years together. Its warm, luminous finish suggests something treasured and kept, which is a fitting emblem for a marriage that has settled into lasting confidence.' },
      { q: 'What is a good ivory alternative for a gift?', a: 'Tagua nut, or vegetable ivory, is a sustainable plant material that takes a fine polish. Bone china, cream-glazed stoneware and high-quality resin also echo the look. Choose an alternative that clearly states its material, and consider how the recipient will use and care for it.' },
      { q: 'What is a good budget for a 14th anniversary gift?', a: 'There is no fixed rule. Thoughtful ivory-toned gifts start around $18 for a small keepsake or ornament and rise to $200 or more for quality tableware, a handmade piece or a personalised keepsake. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How do I care for an ivory-toned gift?', a: 'Wash ceramics in warm soapy water and wipe resin or plant-based pieces with a soft damp cloth. Keep cream-toned items out of strong direct sunlight, which can darken some materials, and store them away from anything that might scratch or stain the surface.' },
    ],
    prev: { slug: '13th', num: '13', suf: 'th', alias: 'Lace' },
    next: { slug: '15th', num: '15', suf: 'th', alias: 'Crystal' },
    material: { slug: 'ivory', label: 'All ivory' },
  },
  {
    year: 4, pageSlug: '4th', giftsVar: 'gifts4', dataFile: 'gifts4',
    title: '4th Anniversary Gifts: 18 Linen Gift Ideas (2026 Guide)',
    description: 'Celebrate four years with 18 linen anniversary gifts — table linens, soft furnishings, accessories and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '4th Anniversary Gifts: 18 Linen Gift Ideas',
    schemaDesc: 'A complete guide to the fourth linen anniversary with 18 curated gift ideas.',
    itemName: '18 linen anniversary gifts',
    eyebrow: 'The linen anniversary · year four',
    h1: 'Four years, softened by time.',
    lead: 'Linen is a traditional gift for a fourth wedding anniversary — cool, breathable and made softer by every wash. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What four years means',
    meaningH2: 'Why linen fits the fourth anniversary',
    meaningBody: `<p>Four years is the year of easy rituals. The novelty has settled into a rhythm, and the home you share now has its own table habits, favourite corners and small weekly ceremonies. Linen suits this stage beautifully. Woven from the flax plant, it begins crisp and slightly formal, then softens and relaxes with every wash until it feels entirely your own. Few materials improve so visibly through ordinary use.</p>
      <p>Traditions vary by country: fruit and flowers are the classic fourth-anniversary gift in the United States, with linen also listed as a traditional choice; appliances are the modern alternative. Topaz and geraniums are also associated with the year. This guide focuses on linen for its range — from a table runner used at every dinner to a personalised throw that grows softer with each passing season.</p>`,
    listH2: '18 linen anniversary gifts',
    bgH2: 'How to choose the right linen gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best fourth-anniversary gift fits a life already in progress. A couple who eats together every night will use a linen runner and napkins constantly; someone who loves slow mornings will appreciate a soft linen robe or towel set. Match the object to a real habit and it becomes part of the routine rather than a shelf ornament.</p>
      <h3>Understand linen quality</h3>
      <p>Look for European flax and a clear weight in GSM: around 140–180 for light scarves and handkerchiefs, 200–260 for table linens and bedding. Slubs and slight irregularities are natural features of linen, not faults. Stonewashed linen arrives soft and relaxed; unwashed linen feels crisp and will soften over time. OEKO-TEX certification is a useful sign that the fabric was tested against harmful substances.</p>
      <h3>Weave and finish matter</h3>
      <p>Plain weave is cool and breathable, herringbone adds subtle texture, and a loose open weave drapes beautifully for throws and scarves. A well-hemmed edge and even stitching say more about quality than a decorative label. Preshrunk fabric avoids unwelcome surprises after the first wash, which is worth checking on anything sized to fit a table or a bed.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Embroidery survives laundering far better than printing, so choose stitched initials, a wedding date or a short private message for napkins, handkerchiefs and towels. Ask for a digital proof, check every letter, and keep the wording short. On a photo album or journal, a stitched monogram on the cover is a quiet detail that lasts for decades.</p>
      <h3>Let it wrinkle</h3>
      <p>Linen creases easily, and that relaxed wrinkling is part of its character rather than a defect. Wash in cold or warm water, line dry where possible and skip high dryer heat, which can weaken the fibres and shrink the fabric. Store it loosely rather than compressing it. With simple care, linen grows softer and more beautiful every year.</p>`,
    faqH2: '4th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 4th wedding anniversary?', a: 'In the United States the traditional fourth-anniversary gifts are fruit and flowers, with linen also widely listed as a traditional material. Appliances are the modern alternative, and topaz and geraniums are also associated with the year. Linen is the more lasting choice, with gifts ranging from table linens to personalised keepsakes.' },
      { q: 'Why is linen associated with four years of marriage?', a: 'Linen is woven from flax, a strong fibre that starts crisp and grows softer with every wash and every year of use. That is a natural emblem for a marriage in its fourth year: established, dependable and becoming more comfortable and beautiful as time passes.' },
      { q: 'Can I give both linen and flowers for the fourth anniversary?', a: 'Yes. Many couples combine the traditional and modern lists — a linen table runner paired with a bouquet, or embroidered napkins alongside a new appliance. Mixing materials is a thoughtful way to mark the year without limiting yourself to one idea.' },
      { q: 'How do I choose good quality linen?', a: 'Look for European flax, a stated fabric weight in GSM and a tight, even weave. Natural slubs are normal. Stonewashed linen feels soft immediately, while unwashed linen starts crisp and softens with use. OEKO-TEX certification indicates the fabric has been tested for harmful substances.' },
      { q: 'What is a good budget for a 4th anniversary gift?', a: 'There is no fixed rule. Meaningful linen gifts start around $15 for a handkerchief set or tea towels and rise to $150 or more for quality bedding, a large throw or a personalised album. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How should I wash and care for linen?', a: 'Wash in cold or warm water on a gentle cycle and avoid high dryer heat, which can shrink the fabric and weaken fibres. Line dry where possible and store linen loosely rather than under pressure. Wrinkling is natural to linen and is part of its relaxed charm, so there is no need to iron it perfectly.' },
    ],
    prev: { slug: '3rd', num: '3', suf: 'rd', alias: 'Leather' },
    next: { slug: '5th', num: '5', suf: 'th', alias: 'Wood' },
    material: { slug: 'linen', label: 'All linen' },
  },
  {
    year: 6, pageSlug: '6th', giftsVar: 'gifts6', dataFile: 'gifts6',
    title: '6th Anniversary Gifts: 18 Iron Gift Ideas (2026 Guide)',
    description: 'Celebrate six years with 18 iron anniversary gifts — jewellery, home pieces, kitchen tools and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '6th Anniversary Gifts: 18 Iron Gift Ideas',
    schemaDesc: 'A complete guide to the sixth iron anniversary with 18 curated gift ideas.',
    itemName: '18 iron anniversary gifts',
    eyebrow: 'The iron anniversary · year six',
    h1: 'Six years, forged and dependable.',
    lead: 'Iron is the traditional gift for a sixth wedding anniversary — shaped by fire, strengthened by hammering and built to last. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What six years means',
    meaningH2: 'Why iron fits the sixth anniversary',
    meaningBody: `<p>Six years in, a marriage has been tested often enough to know its own strength. The early adjustments are behind you, and what remains is something dependable that has been tempered rather than broken. Iron tells that story well. It is formed in intense heat, worked by hand and made stronger for the process — the backbone of a household in every sense.</p>
      <p>Traditions are fairly consistent: iron, sometimes paired with candy, is the standard sixth-anniversary material in both the US and the UK, while modern lists suggest wood. Amethyst and calla lilies are also associated with the year. This guide focuses on iron for its range — from hand-forged jewellery and a cast-iron skillet to engraved plaques and practical pieces for the home.</p>`,
    listH2: '18 iron anniversary gifts',
    bgH2: 'How to choose the right iron gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best sixth-anniversary gift fits a life already in progress. A partner who cooks every week will reach for a seasoned cast-iron skillet far more often than a decorative object; someone who loves books will notice an engraved bookmark daily. Choose around a real habit and the gift becomes part of the routine.</p>
      <h3>Know your iron</h3>
      <p>Cast iron is poured into a mould and holds heat exceptionally well, which makes it ideal for cookware. Wrought iron is worked by hand and is valued for its fibrous, low-carbon strength in decorative pieces. Blackened or powder-coated steel offers a darker, low-maintenance finish. Avoid confusing solid iron with thin plating; weight and a slightly uneven surface often signal the real thing.</p>
      <h3>Finish and rust protection</h3>
      <p>Iron can rust, so ask how the piece is protected. A seasoned oil layer suits cookware, while wax, oils or a baked-on coating protect decorative items. Hand-forged pieces often keep a dark mill scale that many people love for its character. For outdoor use, galvanized or weather-resistant finishes are worth the extra cost.</p>
      <h3>Weight and fixing matter</h3>
      <p>Iron is dense and heavy, which gives it presence but matters for wall art, shelves and plant stands. Check the fixing hardware and use proper wall anchors for anything mounted. For jewellery, a lighter gauge and a smooth inner surface keep a cuff comfortable through a full day of wear.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Laser engraving, etching and hand-stamping all work well on iron. Deep engraving reads clearly and lasts; a dark-filled mark stands out against a blackened surface. Provide short, specific text — six years, a wedding date or two initials — and request a proof before the maker commits.</p>
      <h3>Care and longevity</h3>
      <p>Dry iron promptly after contact with water and oil cookware after washing to build a natural seasoning. Avoid soaking and harsh scouring pads, which strip protective layers. With modest care, an iron gift resists wear and quietly gains character year after year.</p>`,
    faqH2: '6th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 6th wedding anniversary?', a: 'Iron, sometimes paired with candy, is the traditional sixth-anniversary gift in both the United States and the United Kingdom. Modern lists suggest wood, and amethyst and calla lilies are also associated with the year. Iron offers durable gifts that suit everyday use as well as display.' },
      { q: 'Why is iron associated with six years of marriage?', a: 'Iron is shaped by intense heat and hammering, emerging stronger and more reliable than before. It is a natural symbol for a marriage that has been tested by time and grown steadier — protective, dependable and unbroken after six years together.' },
      { q: 'What is the difference between cast iron and wrought iron?', a: 'Cast iron is melted and poured into a mould, making it excellent at retaining heat and ideal for cookware. Wrought iron is heated and worked by hand, giving it a fibrous strength prized in decorative pieces. Cast iron can be heavy and brittle if dropped; wrought iron is more resistant to impact.' },
      { q: 'Will an iron gift rust?', a: 'Unprotected iron will rust when exposed to moisture. Cookware is seasoned with oil to create a natural barrier, while decorative pieces rely on wax, oil, blackening or powder coating. Dry iron promptly and avoid prolonged contact with water to keep it in good condition.' },
      { q: 'What is a good budget for a 6th anniversary gift?', a: 'There is no fixed rule. Thoughtful iron gifts start around $15 for a bookmark or keychain and rise to $150 or more for a quality skillet, a hand-forged piece or a personalised plaque. Meaning and personalisation usually matter more than the amount spent.' },
      { q: 'How do I care for a cast-iron gift?', a: 'Wash it with warm water and a little mild soap, dry it immediately, then wipe a thin layer of neutral oil over the surface. Avoid soaking, dishwasher cycles and abrasive scourers, all of which damage the seasoning. Over time the surface becomes darker, smoother and more naturally non-stick.' },
    ],
    prev: { slug: '5th', num: '5', suf: 'th', alias: 'Wood' },
    next: { slug: '7th', num: '7', suf: 'th', alias: 'Copper' },
    material: { slug: 'iron', label: 'All iron' },
  },
  {
    year: 9, pageSlug: '9th', giftsVar: 'gifts9', dataFile: 'gifts9',
    title: '9th Anniversary Gifts: 18 Pottery Gift Ideas (2026 Guide)',
    description: 'Celebrate nine years with 18 pottery anniversary gifts — vases, tableware, ceramics, jewellery and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '9th Anniversary Gifts: 18 Pottery Gift Ideas',
    schemaDesc: 'A complete guide to the ninth pottery anniversary with 18 curated gift ideas.',
    itemName: '18 pottery anniversary gifts',
    eyebrow: 'The pottery anniversary · year nine',
    h1: 'Nine years, shaped by patient hands.',
    lead: 'Pottery is the traditional gift for a ninth wedding anniversary — formed slowly, fired to last and made more beautiful by the marks of the hand. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What nine years means',
    meaningH2: 'Why pottery fits the ninth anniversary',
    meaningBody: `<p>Nine years is a milestone of patience. A couple has learned that lasting things are shaped slowly, with attention and a willingness to be remade when necessary. Pottery captures that better than almost any material: a lump of clay is centred on a wheel, coaxed into form by patient hands and fired until it holds its shape for generations.</p>
      <p>Traditions are consistent: pottery, often paired with willow, is the standard ninth-anniversary material in both the US and the UK, while modern lists suggest leather. Topaz and chrysanthemums are also associated with the year. This guide focuses on pottery for its range — from a hand-thrown vase and a dinner service to ceramic jewellery and a personalised ornament marked with the date.</p>`,
    listH2: '18 pottery anniversary gifts',
    bgH2: 'How to choose the right pottery gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best ninth-anniversary gift fits a life already in progress. A partner who cooks daily will use a stoneware bowl or mug constantly; someone who loves flowers will display a vase for years. Choose around a real habit and the piece becomes part of the home rather than a cupboard ornament.</p>
      <h3>Know your clay</h3>
      <p>Stoneware fires at high temperature and is dense, durable and usually oven-safe. Earthenware fires lower, stays porous and often has a warmer rustic look, but it chips more easily. Porcelain is fine, pale and strong, with a translucent quality that suits elegant tableware. Ask what the piece is made from and whether it is food-safe.</p>
      <h3>Glazes and safety</h3>
      <p>A food-safe glaze should be free of lead and cadmium and properly fired so it does not leach into food or drink. Fine hairline cracks in the glaze, known as crazing, are a normal feature of some handmade work but can harbour stains. If the piece will hold hot drinks or go in the oven, confirm it is rated for that use.</p>
      <h3>Handmade variation is the point</h3>
      <p>Hand-thrown ceramics carry slight differences in shape, glaze pooling and texture. These are signs of a genuine handmade object rather than defects. If the recipient prefers perfect uniformity, slip-cast porcelain may suit better. Look for a smooth foot ring, an even glaze and a maker who describes their process honestly.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Hand-painted initials, an impressed date, a stamped message on the base or a custom glaze colour turn a ceramic piece into a personal one. Ask for a photograph of the finished item before it ships, since handwork varies. Short text reads best: nine years, a wedding date or two initials is plenty.</p>
      <h3>Care and longevity</h3>
      <p>Hand-wash handmade ceramics even when a piece is labelled dishwasher-safe, and avoid sudden temperature changes that cause thermal shock. Ceramic can be repaired with a food-safe epoxy if it breaks, though a visible mend is often part of the story. With gentle care, a pottery gift stays in daily use for decades.</p>`,
    faqH2: '9th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 9th wedding anniversary?', a: 'Pottery, often paired with willow, is the traditional ninth-anniversary gift in both the United States and the United Kingdom. Modern lists suggest leather, and topaz and chrysanthemums are also associated with the year. Pottery is the more versatile choice, with gifts ranging from everyday tableware to personalised ceramic keepsakes.' },
      { q: 'Why is pottery associated with nine years of marriage?', a: 'Pottery is shaped slowly by patient hands and fired until it lasts. Willow, the other traditional material, bends without breaking. Together they symbolise a marriage that has learned to be both strong and flexible — formed with care over nine years and made to endure.' },
      { q: 'Can I give both pottery and leather for the ninth anniversary?', a: 'Yes. Many couples combine the traditional and modern materials — a hand-thrown vase paired with a leather journal, or a ceramic mug beside a leather bookmark. Mixing the two is a thoughtful way to honour both lists.' },
      { q: 'What is the difference between stoneware, earthenware and porcelain?', a: 'Stoneware fires at high heat and is dense, strong and often oven-safe. Earthenware fires lower, is more porous and has a warm rustic feel but chips more easily. Porcelain is fine, pale and slightly translucent, ideal for elegant tableware. Check the material before buying anything intended for daily use.' },
      { q: 'What is a good budget for a 9th anniversary gift?', a: 'There is no fixed rule. Meaningful pottery gifts start around $15 for a mug or ornament and rise to $150 or more for a hand-thrown dinner service, a statement vase or a personalised piece. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How should I care for a handmade ceramic gift?', a: 'Hand-wash handmade pieces even when they are labelled dishwasher-safe, and avoid sudden temperature changes that can cause cracking. Do not use abrasive cleaners on glazed surfaces. If a piece breaks, a food-safe epoxy can repair it, and a visible mend is often embraced as part of its history.' },
    ],
    prev: { slug: '8th', num: '8', suf: 'th', alias: 'Bronze' },
    next: { slug: '10th', num: '10', suf: 'th', alias: 'Tin' },
    material: { slug: 'pottery', label: 'All pottery' },
  },
  {
    year: 2, pageSlug: '2nd', giftsVar: 'gifts2', dataFile: 'gifts2',
    title: '2nd Anniversary Gifts: 18 Cotton Gift Ideas (2026 Guide)',
    description: 'Celebrate two years with 18 cotton anniversary gifts — soft throws, everyday accessories, home pieces and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '2nd Anniversary Gifts: 18 Cotton Gift Ideas',
    schemaDesc: 'A complete guide to the second cotton anniversary with 18 curated gift ideas.',
    itemName: '18 cotton anniversary gifts',
    eyebrow: 'The cotton anniversary · year two',
    h1: 'Two years, woven stronger together.',
    lead: 'Cotton is the traditional gift for a second wedding anniversary — soft, absorbent and far stronger than it looks. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What two years means',
    meaningH2: 'Why cotton fits the second anniversary',
    meaningBody: `<p>Two years is when the first rush of novelty settles into something steadier and more tactile. You have a shared routine, a home that looks like both of you, and a handful of small traditions that belong only to your marriage. Cotton is a fitting emblem for that change. A single thread is easy to snap, but spun and woven with patience it becomes cloth that is soft against the skin and surprisingly hard to tear. The second anniversary celebrates exactly that kind of quiet strength.</p>
      <p>Traditions are consistent: cotton is the standard second-anniversary material in both the US and the UK, with china offered as the modern alternative. Peridot and cosmos are also associated with the year. This guide focuses on cotton because it covers such a wide, useful range — a throw for the sofa, a robe for slow mornings, embroidered linens, a canvas tote or a personalised keepsake that will be used for years rather than admired from a shelf.</p>`,
    listH2: '18 cotton anniversary gifts',
    bgH2: 'How to choose the right cotton gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best second-anniversary gift fits a life already in progress. A partner who is always cold will use a cotton throw every evening; someone who loves a tidy kitchen will appreciate embroidered tea towels or a linen apron. Choose around a real habit and the gift becomes part of the daily routine instead of an ornament.</p>
      <h3>Understand cotton quality</h3>
      <p>Look for long-staple or extra-long-staple fibres, which spin into smoother, stronger yarn than short staples. Combed cotton removes short fibres for a cleaner finish, while ring-spun yarn feels softer than open-end spun. For bedding and towels, GSM (grams per square metre) is a useful guide: 300–400 for light layers, 400–600 for plush towels and heavy throws. Organic cotton and GOTS certification are worth seeking if sustainability matters to the recipient.</p>
      <h3>Weave changes everything</h3>
      <p>Waffle weave is light, textured and quick to dry; percale is crisp and cool; muslin is airy and relaxes beautifully after washing; canvas and denim are dense and structured; terry is absorbent and plush. A cotton rope basket or coaster set uses the same fibre in an entirely different form. Match the weave to the way the gift will actually be used.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Embroidery survives washing far better than a printed motif, so choose stitched initials, a wedding date or a short private message for anything that will be laundered. Ask for a digital proof, check every letter, and keep the wording short — two initials and a year often say enough. For quilts and photo albums, the arrangement of images matters as much as the text.</p>
      <h3>Expect a little shrinkage</h3>
      <p>Untreated cotton can shrink around three to five percent in the first hot wash. Pre-washed or preshrunk fabric avoids surprises. Wash in cold water, skip high heat in the dryer and pull items into shape while damp. With simple care, a cotton gift stays soft, bright and useful for many anniversaries to come.</p>`,
    faqH2: '2nd anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 2nd wedding anniversary?', a: 'Cotton is the traditional second-anniversary gift in both the United States and the United Kingdom. China is the modern alternative, and peridot and cosmos are also associated with the year. Cotton is the more practical choice, with gifts ranging from soft throws and robes to personalised linens and keepsakes.' },
      { q: 'Why is cotton associated with two years of marriage?', a: 'A single cotton thread is fragile, but spun and woven together it becomes soft, absorbent and remarkably strong. That is a natural image for a marriage in its second year: individual lives woven into a shared fabric that is gentler and more resilient than either thread alone.' },
      { q: 'Can I give both cotton and china for the second anniversary?', a: 'Yes. Many couples combine the traditional and modern lists — a cotton throw paired with a china vase, or embroidered cotton napkins set alongside a china dinner service. Mixing the two is a thoughtful way to honour both traditions.' },
      { q: 'How do I choose good quality cotton?', a: 'Look for long-staple or extra-long-staple fibres, combed and ring-spun yarn, and a clear GSM or thread count. Organic cotton with GOTS certification is a good choice if sustainability matters. For towels and throws, a weight around 400–600 GSM feels substantial without being bulky.' },
      { q: 'What is a good budget for a 2nd anniversary gift?', a: 'There is no fixed rule. Meaningful cotton gifts start around $12 for a handkerchief set or tea towels and rise to $150 or more for a personalised quilt, a quality robe or a large throw. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How should I wash and care for a cotton gift?', a: 'Wash in cold water with a gentle cycle and avoid high dryer heat, which causes shrinkage and can weaken embroidery. Pre-washed or preshrunk items are safest. Pull fabric into shape while damp, dry flat where possible, and store it away from direct sunlight to keep colours fresh.' },
    ],
    prev: { slug: '1st', num: '1', suf: 'st', alias: 'Paper' },
    next: { slug: '3rd', num: '3', suf: 'rd', alias: 'Leather' },
    material: { slug: 'cotton', label: 'All cotton' },
  },
  {
    year: 1, pageSlug: '1st', giftsVar: 'gifts1', dataFile: 'gifts1',
    title: '1st Anniversary Gifts: 18 Paper Gift Ideas (2026 Guide)',
    description: 'Celebrate one year with 18 paper anniversary gifts — art prints, keepsakes, stationery and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '1st Anniversary Gifts: 18 Paper Gift Ideas',
    schemaDesc: 'A complete guide to the first paper anniversary with 18 curated gift ideas.',
    itemName: '18 paper anniversary gifts',
    eyebrow: 'The paper anniversary · year one',
    h1: 'One year, a blank page ahead.',
    lead: 'Paper is the traditional gift for a first wedding anniversary — light, flexible and ready to hold whatever story you write next. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What one year means',
    meaningH2: 'Why paper fits the first anniversary',
    meaningBody: `<p>One year is a beginning, not a finish line. The first twelve months turn two separate lives into a shared one, full of firsts you will want to remember. Paper is the perfect emblem: a blank page that can become anything, fragile on its own yet strong enough to carry a promise, a photograph or a whole story. It is the lightest of materials and the most full of possibility.</p>
      <p>Traditions are consistent: paper is the standard first-anniversary material in both the US and the UK, with cotton offered as the modern alternative. Peridot and carnations are also associated with the year. This guide focuses on paper for its range — from a heartfelt card or print to a personalised book that will keep the memory of year one for decades.</p>`,
    listH2: '18 paper anniversary gifts',
    bgH2: 'How to choose the right paper gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best first-anniversary gift fits a life already in progress. A partner who loves words will treasure a personalised print of your vows or a love-letter set; someone who reads constantly will use a quality bookmark for years. Match the object to a real habit and it becomes part of daily life rather than a shelf ornament.</p>
      <h3>Understand paper quality</h3>
      <p>Paper weight is measured in grams per square metre (gsm): lighter 120–160 gsm suits letters and cards, while 300 gsm or heavier is better for prints and keepsakes. Acid-free, archival paper resists yellowing for decades. Cotton rag paper feels luxurious and takes letterpress beautifully; coated stock gives sharper colour for photographic prints.</p>
      <h3>Print methods matter</h3>
      <p>Giclée (inkjet) printing reproduces colour and detail beautifully for art prints. Letterpress presses the design into thick paper for a tactile, timeless look; foil stamping adds a metallic sheen that catches the light. Lithographic printing is crisp and economical for cards and stationery. Choose the method that suits the message.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Wedding date, vows, song lyrics, coordinates of where you met or the name you gave your first year together — paper is the easiest material to make deeply personal. Always request a digital proof before printing, check spelling carefully and keep the text short. A few well-chosen words beat a paragraph that says nothing.</p>
      <h3>Protect and preserve</h3>
      <p>Paper dislikes moisture, direct sunlight and handling without care. Frame prints behind UV-blocking glass, store letters in an archival sleeve and keep books away from damp. With simple protection, a paper gift will stay crisp for decades — a fitting start to a lifetime of chapters.</p>`,
    faqH2: '1st anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 1st wedding anniversary?', a: 'Paper is the traditional first-anniversary gift in both the United States and the United Kingdom. The modern alternative is cotton, and peridot and carnations are also associated with the year. Paper is the more versatile choice, ranging from a simple card to a framed piece of personalised art.' },
      { q: 'Why is paper associated with one year of marriage?', a: 'Paper is light, flexible and blank — a page on which any story can be written. It is fragile on its own but strong enough to carry promises, photographs and memories. That combination of possibility and meaning makes it a natural symbol of a marriage in its first year.' },
      { q: 'Can I give both paper and cotton for the first anniversary?', a: 'Yes. Many couples combine the two — a personalised paper print paired with a soft cotton throw, or a paper keepsake presented with cotton bedding. Mixing traditional and modern materials is a thoughtful way to honour both lists.' },
      { q: 'How do I choose a good quality paper gift?', a: 'Look for a clear paper weight in gsm and ask whether the stock is acid-free or archival, which prevents yellowing. For prints, giclée on cotton rag gives excellent colour and longevity; for cards and letters, a heavier 300 gsm stock feels substantial and writes well.' },
      { q: 'What is a good budget for a 1st anniversary gift?', a: 'There is no fixed rule. Meaningful paper gifts start around $10 for a handwritten card or bookmark and rise to $150 or more for a framed personalised print or a custom photo book. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'How do I keep a paper gift in good condition?', a: 'Keep paper away from moisture, direct sunlight and frequent bare-hand handling. Frame prints behind UV-blocking glass, store letters and certificates in archival sleeves, and keep books on a dry shelf. With simple care, a paper gift stays crisp for many years.' },
    ],
    prev: { slug: 'materials', num: '', suf: '', alias: '' },
    next: { slug: '2nd', num: '2', suf: 'nd', alias: 'Cotton' },
    material: { slug: 'paper', label: 'All paper' },
  },
  {
    year: 3, pageSlug: '3rd', giftsVar: 'gifts3', dataFile: 'gifts3',
    title: '3rd Anniversary Gifts: 18 Leather Gift Ideas (2026 Guide)',
    description: 'Celebrate three years with 18 leather anniversary gifts — wallets, jewellery, home pieces and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '3rd Anniversary Gifts: 18 Leather Gift Ideas',
    schemaDesc: 'A complete guide to the third leather anniversary with 18 curated gift ideas.',
    itemName: '18 leather anniversary gifts',
    eyebrow: 'The leather anniversary · year three',
    h1: 'Three years, growing stronger together.',
    lead: 'Leather is the traditional gift for a third wedding anniversary — supple, protective and made more beautiful by use. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What three years means',
    meaningH2: 'Why leather fits the third anniversary',
    meaningBody: `<p>Three years is when a marriage stops feeling new and starts feeling real. The early intensity gives way to something quieter and more durable — a shared rhythm, a home, a set of habits that belong to two people. Leather mirrors that change remarkably well. It begins firm and structured, then softens and develops a rich patina as it is handled, exactly the way a relationship settles into confidence.</p>
      <p>Traditions are consistent: leather is the standard third-anniversary material in both the US and the UK, with crystal offered as the modern alternative. Jade and sunflowers are also associated with the year. This guide focuses on leather because it offers the widest range of genuinely useful, personal gifts — from a wallet carried every day to a keepsake that marks the date.</p>`,
    listH2: '18 leather anniversary gifts',
    bgH2: 'How to choose the right leather gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best third-anniversary gift fits a life already in progress. If your partner carries a wallet everywhere, an engraved leather wallet is used daily and noticed constantly. If they enjoy reading, a personalised journal or bookmark becomes part of a weekly ritual. Matching the gift to an existing habit matters more than the price tag.</p>
      <h3>Know your leather grades</h3>
      <p>Full-grain leather keeps the natural surface and develops the best patina; top-grain is sanded and finished for a smoother look; genuine leather is a broad term that can cover lower grades. For a gift meant to last decades, full-grain or high-quality top-grain is worth the extra cost. Ask the maker which grade they use rather than trusting the word genuine.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Embossed initials, a laser-etched date, a short message or the coordinates of a meaningful place turn a good leather object into a personal one. Debossing presses the design into the grain and lasts longest; foil stamping looks sharp but can wear. Request a proof before the maker commits, and keep the text short and specific.</p>
      <h3>Colour and finish matter</h3>
      <p>Brown and tan leather ages warmly and hides scuffs; black is formal and sleek but shows wear more readily; natural undyed leather will darken noticeably over time. A smooth finish suits a work wallet, while a pebbled grain stands up better to daily handling. Choose a tone that fits what the recipient already carries.</p>
      <h3>Think about care</h3>
      <p>Leather dislikes prolonged soaking and direct heat. Wipe it with a soft dry cloth and condition it every few months with a quality leather balm. Stored away from sunlight and kept supple, a leather gift will outlast the occasion and grow more character with each passing year.</p>`,
    faqH2: '3rd anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 3rd wedding anniversary?', a: 'Leather is the traditional third-anniversary gift in both the United States and the United Kingdom. The modern alternative is crystal, and some lists also suggest jade or sunflowers. Leather is the more versatile choice, with gifts ranging from everyday accessories to personalised home décor.' },
      { q: 'Why is leather associated with three years of marriage?', a: 'Leather starts firm and softens with use, developing a richer colour and character over time. That mirrors a marriage settling into its rhythm: less about novelty, more about strength and comfort. It is protective, long-lasting and improves the more it is lived with.' },
      { q: 'Can I give both leather and crystal for the third anniversary?', a: 'Yes. Many couples combine the two — a leather keepsake with a crystal vase, or a personalised wallet paired with a crystal ornament. Mixing traditional and modern materials is a thoughtful way to honour both lists.' },
      { q: 'How do I look after a leather gift?', a: 'Keep leather away from long soaks and direct heat. Wipe it with a soft dry cloth and apply a leather conditioner every few months to keep it supple. Store it out of strong sunlight and stuff bags or journals loosely when not in use to help them hold their shape.' },
      { q: 'What is a good budget for a 3rd anniversary gift?', a: 'There is no fixed rule. Meaningful leather gifts start around $15 for a bookmark or keychain and rise to $150 or more for a quality wallet, bag or personalised portrait. Thought and personalisation usually matter more than the amount spent.' },
      { q: 'What is the difference between full-grain and genuine leather?', a: 'Full-grain leather keeps its natural surface and develops the best patina, making it the most durable choice. Genuine leather is a broad label that can include lower grades with a corrected surface. For a gift meant to last, choose full-grain or a reputable top-grain product.' },
    ],
    prev: { slug: '2nd', num: '2', suf: 'nd', alias: 'Cotton' },
    next: { slug: '4th', num: '4', suf: 'th', alias: 'Flower' },
    material: { slug: 'leather', label: 'All leather' },
  },
  {
    year: 8, giftsVar: 'gifts8', dataFile: 'gifts8',
    title: '8th Anniversary Gifts: 18 Bronze Gift Ideas (2026 Guide)',
    description: 'Celebrate eight years with 18 bronze anniversary gifts — jewellery, home décor, kitchen pieces and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '8th Anniversary Gifts: 18 Bronze Gift Ideas',
    schemaDesc: 'A complete guide to the eighth bronze anniversary with 18 curated gift ideas.',
    itemName: '18 bronze anniversary gifts',
    eyebrow: 'The bronze anniversary · year eight',
    h1: 'Eight years, tempered and enduring.',
    lead: 'Bronze is the traditional gift for an eighth wedding anniversary — the warmth of copper hardened by tin, strengthened by eight years of shared life. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What eight years means',
    meaningH2: 'Why bronze fits the eighth anniversary',
    meaningBody: `<p>Eight years is a milestone of quiet confidence. A couple has weathered change, built routines and learned exactly how to work together. Bronze is a fitting emblem: an alloy that takes the warmth and colour of copper and adds the hardness of tin, becoming stronger than either metal alone. It does not shine as brightly as gold, but it lasts and deepens with age.</p>
      <p>Traditions vary slightly by country. In the US the eighth anniversary is bronze or pottery, while modern lists suggest linen and lace; tourmaline and clematis are also associated with the year. This guide focuses on bronze for its range — from sculptural home pieces to jewellery that can be engraved and worn for decades.</p>`,
    listH2: '18 bronze anniversary gifts',
    bgH2: 'How to choose the right bronze gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best eighth-anniversary gift fits a life already in progress. A partner who loves jewellery will treasure a hammered cuff or cast ring; someone who hosts will use a bronze vase or candlesticks for years. Match the object to an existing habit and it will be noticed far more often than something chosen purely for the material.</p>
      <h3>Understand what bronze is</h3>
      <p>Bronze is primarily copper and tin, sometimes with small additions of other metals. The mix gives it warmth, weight and corrosion resistance that plain copper lacks. Solid bronze feels substantial and can be polished or left to develop a patina; bronze-plated items are lighter and cheaper but the coating can wear through with handling.</p>
      <h3>Patina: feature or flaw?</h3>
      <p>Left outdoors or handled over time, bronze develops a brown-green patina that many people find beautiful and protective. Indoor pieces are usually lacquered to preserve a warm metallic shine. Decide which look the recipient prefers: a lacquered piece stays bright with little effort, while an unlacquered one is meant to change and needs occasional polishing if shine is wanted.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Engraved dates, initials, a short message or the coordinates of a meaningful place turn a bronze object into a personal one. Laser engraving is crisp and permanent; hand-stamping is softer and more rustic. Always request a proof first and keep the wording short — eight years, a wedding date or two initials often say enough.</p>
      <h3>Weight and care</h3>
      <p>Bronze is noticeably heavier than aluminium or plastic, which is part of its feeling of quality but matters for wall pieces and wearable items. Dust with a soft cloth and polish lacquered pieces only with a non-abrasive cleaner. With minimal care, bronze gifts hold their appearance for decades.</p>`,
    faqH2: '8th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for an 8th wedding anniversary?', a: 'Bronze (often paired with pottery) is the traditional eighth-anniversary gift in the United States. Modern lists suggest linen or lace, and tourmaline and clematis are also associated with the year. Bronze offers the widest range of lasting, personal gifts.' },
      { q: 'Why is bronze associated with eight years of marriage?', a: 'Bronze combines the warmth of copper with the endurance of tin, becoming harder and more resilient than either metal alone. It is a natural symbol of a partnership strengthened by years of shared life — warm, substantial and made to last.' },
      { q: 'What is the difference between bronze and brass?', a: 'Bronze is mainly copper and tin; brass is mainly copper and zinc. Bronze is generally darker, heavier and more corrosion-resistant, while brass is brighter and more golden. Both take engraving well, but bronze is the traditional eighth-anniversary material.' },
      { q: 'Will a bronze gift tarnish?', a: 'Over time, unlacquered bronze develops a patina — a brown or green surface layer that many people value for its character and protection. Lacquered bronze keeps its shine and needs only gentle dusting. If you prefer a bright finish, look for a lacquered piece or one that can be polished.' },
      { q: 'What is a good budget for an 8th anniversary gift?', a: 'There is no fixed rule. Thoughtful bronze gifts start around $20 for a bookmark, stopper or keychain and rise to $200 or more for a sculptural piece, a quality watch or a personalised plaque. Personalisation usually matters more than price.' },
      { q: 'Is solid bronze better than bronze-plated?', a: 'Solid bronze lasts indefinitely, can be polished or refinished and feels substantial. Bronze-plated items are lighter and cheaper, but the thin coating can wear off at edges and points of contact. For everyday jewellery or items handled often, solid bronze is the better long-term choice.' },
    ],
    prev: { slug: '7th', num: '7', suf: 'th', alias: 'Copper' },
    next: { slug: '9th', num: '9', suf: 'th', alias: 'Pottery' },
    material: { slug: 'bronze', label: 'All bronze' },
  },
  {
    year: 10, giftsVar: 'gifts10', dataFile: 'gifts10',
    title: '10th Anniversary Gifts: 18 Aluminum Gift Ideas (2026 Guide)',
    description: 'Celebrate ten years with 18 aluminium anniversary gifts — jewellery, home décor, kitchen pieces and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '10th Anniversary Gifts: 18 Aluminum Gift Ideas',
    schemaDesc: 'A complete guide to the tenth aluminum anniversary with 18 curated gift ideas.',
    itemName: '18 aluminum anniversary gifts',
    eyebrow: 'The aluminum anniversary · year ten',
    h1: 'Ten years, light and unbreakable.',
    lead: 'Aluminium is a modern favourite for a tenth wedding anniversary — light, strong and protective, shaped by a decade of adapting to one another. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What ten years means',
    meaningH2: 'Why aluminium fits the tenth anniversary',
    meaningBody: `<p>Ten years is a genuine milestone. A decade of shared decisions has shaped two people into a team that bends without breaking. Aluminium is an unusually good match: it is light yet strong, pliable enough to be formed into fine jewellery yet protective enough to shield what it wraps. It does not rust, and it takes an engraving beautifully — a fitting metaphor for a marriage that has adapted and endured.</p>
      <p>The traditional tenth-anniversary material is tin, with aluminium widely used as a practical modern alternative; diamond is the modern list's luxury choice, and the diamond is also the year's gemstone. Daffodils are its flower. This guide focuses on aluminium for its versatility, from everyday accessories to personalised wall art and barware.</p>`,
    listH2: '18 aluminum anniversary gifts',
    bgH2: 'How to choose the right aluminium gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best tenth-anniversary gift fits a life already in progress. A partner who dresses simply will wear a brushed cuff or pendant for years; someone who entertains will use a cocktail shaker or coaster set every time guests visit. Choose around a real habit and the gift becomes part of the routine rather than a shelf ornament.</p>
      <h3>Know the finish</h3>
      <p>Brushed aluminium has a soft, matte grain that hides fingerprints and small scratches, making it ideal for everyday jewellery and barware. Polished or mirror finishes look striking but show marks more readily. Anodised aluminium has a coloured surface layer that is hard-wearing and available in several tones — a good choice if the recipient likes a bit of colour.</p>
      <h3>Lightweight is the point</h3>
      <p>Aluminium is roughly a third of the weight of steel, which makes it comfortable for large cuffs, long necklaces and items that would feel heavy in other metals. That lightness is also why it is popular for travel pieces and wind chimes. If the recipient dislikes heavy jewellery, aluminium is an excellent choice.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Laser engraving works especially well on aluminium, producing a crisp, permanent mark for dates, initials, coordinates or a short message. Anodised pieces can be etched to reveal a contrasting colour. Request a proof before engraving and keep the text short — ten years, a wedding date or a phrase that belongs to the two of you.</p>
      <h3>Care and longevity</h3>
      <p>Aluminium does not rust, but it can scratch and its anodised layer can wear at sharp edges. Wash with mild soap and water, dry promptly and avoid abrasive cleaners. Hand-wash barware rather than using a dishwasher to preserve the finish. With simple care, an aluminium gift stays attractive for years.</p>`,
    faqH2: '10th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for a 10th wedding anniversary?', a: 'Tin is the traditional tenth-anniversary gift in both the United States and the United Kingdom, with aluminium widely treated as its modern practical equivalent. Diamond is the modern luxury choice and is also the gemstone of the year; the daffodil is its flower.' },
      { q: 'Why is aluminium associated with ten years of marriage?', a: 'Aluminium is light, strong, pliable and resistant to rust. It can be shaped into delicate forms yet protects what it covers — a natural emblem of a decade of adapting to one another while shielding what a couple has built together.' },
      { q: 'Is aluminium the same as tin for the tenth anniversary?', a: 'They are different metals, but both are associated with year ten. Tin is the older traditional material; aluminium is lighter, more corrosion-resistant and now far more common in gifts. Either is a legitimate way to mark the anniversary.' },
      { q: 'Will aluminium jewellery tarnish or turn skin green?', a: 'Aluminium does not tarnish or rust the way copper or brass can, and it is a popular choice for people with sensitive skin. It can develop surface scratches over time, and an anodised colour layer may wear at edges, but the metal itself stays stable.' },
      { q: 'What is a good budget for a 10th anniversary gift?', a: 'There is no fixed rule. Meaningful aluminium gifts start around $15 for a bookmark or keychain and rise to $150 or more for personalised wall art, a quality watch or a barware set. Thought and personalisation usually count for more than the amount spent.' },
      { q: 'How should I care for an aluminium gift?', a: 'Wash with mild soap and water and dry promptly. Avoid abrasive cleaners and harsh scouring pads, which can dull brushed finishes and damage anodised layers. Hand-wash barware rather than using a dishwasher, and store jewellery separately to prevent scratches.' },
    ],
    prev: { slug: '9th', num: '9', suf: 'th', alias: 'Pottery' },
    next: { slug: '11th', num: '11', suf: 'th', alias: 'Steel' },
    material: { slug: 'tin', label: 'All tin' },
  },
  {
    year: 11, giftsVar: 'gifts11', dataFile: 'gifts11',
    title: '11th Anniversary Gifts: 18 Steel Gift Ideas (2026 Guide)',
    description: 'Celebrate eleven years with 18 steel anniversary gifts — jewellery, home décor, kitchen pieces and personalised keepsakes. Each pick includes honest advice, specs and who it suits.',
    headline: '11th Anniversary Gifts: 18 Steel Gift Ideas',
    schemaDesc: 'A complete guide to the eleventh steel anniversary with 18 curated gift ideas.',
    itemName: '18 steel anniversary gifts',
    eyebrow: 'The steel anniversary · year eleven',
    h1: 'Eleven years, forged and unshaken.',
    lead: 'Steel is the traditional gift for an eleventh wedding anniversary — forged under pressure and stronger for it. Here are 18 different ways to give it, chosen for different budgets, tastes and lives.',
    meaningEyebrow: 'What eleven years means',
    meaningH2: 'Why steel fits the eleventh anniversary',
    meaningBody: `<p>Eleven years is the quiet strength years. The excitement of the first decade has settled into something steadier: a partnership that has been tested and held. Steel is made in much the same way — formed under intense heat and pressure, then tempered until it is harder and more reliable than before. It is an apt emblem for weathering life together and coming out stronger.</p>
      <p>Traditions are fairly consistent: steel is the traditional eleventh-anniversary material in both the US and the UK, while modern lists suggest fashion jewellery. Turquoise and tulips are also associated with the year. This guide focuses on steel for its durability and range, from everyday watches and cuffs to engraved plaques and barware.</p>`,
    listH2: '18 steel anniversary gifts',
    bgH2: 'How to choose the right steel gift',
    bgBody: `<h3>Start with the person, not the material</h3>
      <p>The best eleventh-anniversary gift fits a life already in progress. A partner who wears the same watch every day will value a steel upgrade; someone who keeps a tidy desk will use a letter opener or engraved tray. Match the object to a real routine and it will be appreciated long after the occasion.</p>
      <h3>Know your steel</h3>
      <p>Stainless steel is alloyed with chromium and often nickel, which gives it corrosion resistance and a bright finish. Grades 304 and 316 are common in jewellery and kitchenware, with 316 offering slightly better resistance to salt and sweat. For everyday wear and food contact, look for stainless steel rather than plated base metal.</p>
      <h3>Weight and finish</h3>
      <p>Steel is dense and feels substantial — part of its quality, but worth considering for large pieces and jewellery. Brushed finishes hide fingerprints and fine scratches, while mirror-polished steel looks sharp but shows marks. If the recipient dislikes heavy accessories, choose a slimmer cuff or a lightweight pendant.</p>
      <h3>Personalisation is where the meaning lives</h3>
      <p>Laser engraving is crisp and permanent on steel and suits dates, initials, coordinates or a short phrase. Etching on a polished surface gives a subtle contrast; a dark-filled engraving reads more clearly. Always request a proof before the maker engraves, and keep the wording short and specific.</p>
      <h3>Care and longevity</h3>
      <p>Stainless steel is easy to maintain: wipe with a soft cloth and wash with mild soap when needed. Avoid harsh abrasives that can dull a brushed finish. Keep steel jewellery separate from softer metals to prevent scratches, and hand-wash barware to preserve its appearance for years.</p>`,
    faqH2: '11th anniversary FAQ',
    faqs: [
      { q: 'What is the traditional gift for an 11th wedding anniversary?', a: 'Steel is the traditional eleventh-anniversary gift in both the United States and the United Kingdom. Modern lists suggest fashion jewellery, and turquoise and tulips are also associated with the year. Steel offers durable gifts that suit everyday use.' },
      { q: 'Why is steel associated with eleven years of marriage?', a: 'Steel is formed under intense heat and pressure and emerges harder and more reliable. It symbolises a relationship that has been tested by time and grown stronger — steadfast, protective and unbroken after eleven years together.' },
      { q: 'Will stainless steel rust or tarnish?', a: 'Stainless steel is highly resistant to rust and tarnish because of its chromium content. It can still develop surface scratches or water spots, and low-grade plated items may wear through. Choose a reputable stainless product for the best long-term appearance.' },
      { q: 'Is stainless steel good for sensitive skin?', a: 'Stainless steel is a popular choice for sensitive skin, especially grades labelled 316 or nickel-free. It is non-reactive for most people and does not cause the green discoloration sometimes associated with copper or brass.' },
      { q: 'What is a good budget for an 11th anniversary gift?', a: 'There is no fixed rule. Thoughtful steel gifts start around $15 for a bookmark or keychain and rise to $200 or more for a quality watch or a personalised piece. Meaning and personalisation usually matter more than the amount spent.' },
      { q: 'How do I engrave a steel gift?', a: 'Laser engraving is the most common and durable method, producing a crisp permanent mark. Deep etching gives a subtle tone-on-tone effect, while a filled engraving reads more clearly. Provide short, specific text, request a proof and confirm the maker can engrave the exact item you have chosen.' },
    ],
    prev: { slug: '10th', num: '10', suf: 'th', alias: 'Tin' },
    next: { slug: '12th', num: '12', suf: 'th', alias: 'Silk' },
    material: { slug: 'steel', label: 'All steel' },
  },
];

function tsArray(faqs) {
  return '[\n' + faqs.map((f) => {
    const q = f.q.replace(/'/g, "\\'");
    const a = f.a.replace(/'/g, "\\'");
    return `  { q: '${q}', a: '${a}' },`;
  }).join('\n') + '\n]';
}

for (const c of configs) {
  const map = {
    GIFTS_VAR: c.giftsVar, DATA_FILE: c.dataFile, YEAR: String(c.year),
    FAQS_TS: tsArray(c.faqs), TITLE: c.title, DESCRIPTION: c.description,
    HEADLINE: c.headline, SCHEMA_DESC: c.schemaDesc, ITEM_NAME: c.itemName,
    EYEBROW: c.eyebrow, H1: c.h1, LEAD: c.lead,
    MEANING_EYEBROW: c.meaningEyebrow, MEANING_H2: c.meaningH2, MEANING_BODY: c.meaningBody,
    LIST_H2: c.listH2, BG_H2: c.bgH2, BG_BODY: c.bgBody, FAQ_H2: c.faqH2,
    PREV_CARD: c.prev.slug === 'materials'
      ? `<a href="/materials/" class="card year-card"><div class="alias">Browse all materials →</div><div class="material">Start here</div></a>`
      : `<a href="/anniversaries/${c.prev.slug}/" class="card year-card"><div class="num">${c.prev.num}<span class="serif" style="font-size:1.1rem;vertical-align:top">${c.prev.suf}</span></div><div class="alias">${c.prev.alias} anniversary</div></a>`,
    NEXT_SLUG: c.next.slug, NEXT_NUM: c.next.num, NEXT_SUF: c.next.suf, NEXT_ALIAS: c.next.alias,
    MATERIAL_SLUG: c.material.slug, MATERIAL_LABEL: c.material.label,
  };
  let out = template;
  for (const [k, v] of Object.entries(map)) {
    out = out.split(`{{${k}}}`).join(v);
  }
  const slug = c.pageSlug ?? `${c.year}th`;
  const dest = new URL(`../src/pages/anniversaries/${slug}.astro`, import.meta.url);
  writeFileSync(dest, out, 'utf8');
  console.log(`Built ${slug}.astro`);
}
