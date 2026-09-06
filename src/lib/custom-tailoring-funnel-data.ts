export type TailoringCollectionCategory = 'suiting' | 'ethnic';
export type SuitingOccasionChoice = 'formal' | 'party' | 'all';

export interface FunnelFabric {
  id: string;
  refCode: string;
  name: string;
  collection: TailoringCollectionCategory;
  subCategory: string;
  suitingOccasion?: 'formal' | 'party' | 'both';
  image: string;
  macroImage?: string;
  description: string;
  composition: string;
  origin: string;
  weight: string;
  pattern: string;
  availability: 'In Stock' | 'Limited Edition' | 'Reserve';
  compatibleSilhouettes: string[];
  silhouetteSuitabilityNotes?: Record<string, string>;
}

export interface FunnelSilhouette {
  id: string;
  name: string;
  category: 'suiting' | 'ethnic';
  image: string;
  shortDesc: string;
  timeline: string;
  availableOptions: {
    lapels?: { id: string; name: string; desc: string }[];
    buttonConfigs?: { id: string; name: string; desc: string }[];
    waistcoats?: { id: string; name: string; desc: string }[];
    pockets?: { id: string; name: string; desc: string }[];
    vents?: { id: string; name: string; desc: string }[];
    trousers?: { id: string; name: string; desc: string }[];
    trouserWaists?: { id: string; name: string; desc: string }[];
    collars?: { id: string; name: string; desc: string }[];
    frontClosures?: { id: string; name: string; desc: string }[];
    buttonStyles?: { id: string; name: string; desc: string }[];
    lengths?: { id: string; name: string; desc: string }[];
    embellishments?: { id: string; name: string; desc: string }[];
    buttons?: { id: string; name: string; desc: string }[];
    slits?: { id: string; name: string; desc: string }[];
    jodhpuriStyles?: { id: string; name: string; desc: string }[];
  };
}

/* ─────────────────────────────────────────────────────────────
    1. FABRICS DATABASE (Strictly Curated per Silhouette)
─────────────────────────────────────────────────────────────── */
export const FUNNEL_FABRICS: FunnelFabric[] = [
  // ── New Curated Luxury Suiting & Tuxedo Collection (SEO Optimized) ──
  {
    id: 'fab-suit-cavalero-check',
    refCode: 'ST-CAV-140',
    name: 'CAVALERO ITALY SUPER 140s GLEN CHECK',
    collection: 'suiting',
    subCategory: 'Italian Structured Wools',
    suitingOccasion: 'both',
    image: '/images/custom-tailoring/mf-khan-vizag-cavalero-italy-navy-check-wool-fabric.jpg',
    macroImage: '/images/custom-tailoring/mf-khan-vizag-cavalero-italy-navy-check-wool-fabric.jpg',
    description: 'Exquisite Italian Super 140s worsted wool featuring a subtle deep midnight windowpane glen check with a smooth, luxurious hand feel.',
    composition: '100% Super 140s Extra Fine Australian Wool by Cavalero Italy',
    origin: 'Biella, Italy',
    weight: '290 GSM (All Season)',
    pattern: 'Midnight Glen Check',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'tuxedo', 'three-piece', 'double-breasted'],
    silhouetteSuitabilityNotes: {
      'suit': 'Sophisticated modern executive suit with subtle architectural grid lines.',
      'tuxedo': 'Contemporary fashion-forward evening dinner suit with dark tonal check depth.',
      'three-piece': 'Impeccable 3-piece structure with matching patterned vest.',
      'double-breasted': 'Commands authority with horizontal and vertical check alignment across the crossover front.'
    }
  },
  {
    id: 'fab-suit-canetti-pinstripe',
    refCode: 'ST-CAN-150',
    name: 'CANETTI ITALY SUPER 150s NAVY PINSTRIPE',
    collection: 'suiting',
    subCategory: 'Chalkstripes & Flannels',
    suitingOccasion: 'formal',
    image: '/images/custom-tailoring/mf-khan-visakhapatnam-canetti-italy-navy-pinstripe-suit-fabric.jpg',
    macroImage: '/images/custom-tailoring/mf-khan-visakhapatnam-canetti-italy-navy-pinstripe-suit-fabric.jpg',
    description: 'Pure Italian luxury worsted cloth woven with razor-sharp micro chalk pinstripes on deep navy wool for commanding presence.',
    composition: '100% Super 150s Pure Wool by Canetti Italy',
    origin: 'Biella, Italy',
    weight: '295 GSM (All Season)',
    pattern: 'Fine Chalk Pinstripe',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'tuxedo', 'three-piece', 'double-breasted'],
    silhouetteSuitabilityNotes: {
      'suit': 'The classic boardroom power suit with elongating vertical pinstripes.',
      'double-breasted': 'Unrivalled sartorial power for double-breasted 6×2 tailoring.',
      'three-piece': 'Sharp bespoke British-Italian hybrid formalwear.',
      'tuxedo': 'Statement pinstriped dinner jacket with satin silk peak lapels.'
    }
  },
  {
    id: 'fab-suit-jhampstead-herringbone',
    refCode: 'ST-JH-130',
    name: 'J.HAMPSTEAD ITALY SUPER TAILORED HERRINGBONE',
    collection: 'suiting',
    subCategory: 'Italian Structured Wools',
    suitingOccasion: 'both',
    image: '/images/custom-tailoring/mf-khan-vizag-j-hampstead-italy-taupe-herringbone-suit-fabric.jpg',
    macroImage: '/images/custom-tailoring/mf-khan-vizag-j-hampstead-italy-taupe-herringbone-suit-fabric.jpg',
    description: 'Subtle micro-herringbone twill weave in distinguished earthy olive-taupe wool, delivering exceptional fluid drape and wrinkle recovery.',
    composition: 'Superfine Pure Wool by J.Hampstead Italy',
    origin: 'Italy / England',
    weight: '285 GSM (All Climate)',
    pattern: 'Micro Herringbone Twill',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'tuxedo', 'three-piece', 'double-breasted'],
    silhouetteSuitabilityNotes: {
      'suit': 'Sophisticated earthy neutral that transitions effortlessly from day meetings to evening receptions.',
      'three-piece': 'Rich textural depth across jacket, trousers, and 5-button waistcoat.',
      'double-breasted': 'Soft, fluid drape that falls cleanly across broader silhouettes.',
      'tuxedo': 'Earthy cocktail smoking jacket alternative paired with contrasting black satin lapels.'
    }
  },
  {
    id: 'fab-suit-como-jacquard',
    refCode: 'ST-CMO-200',
    name: 'COMO MICRO-GEOMETRIC DIAMOND JACQUARD',
    collection: 'suiting',
    subCategory: 'Barathea Evening Weaves',
    suitingOccasion: 'party',
    image: '/images/custom-tailoring/mf-khan-visakhapatnam-micro-geometric-jacquard-tuxedo-fabric.jpg',
    macroImage: '/images/custom-tailoring/mf-khan-visakhapatnam-micro-geometric-jacquard-tuxedo-fabric.jpg',
    description: 'Luminous micro-diamond geometric brocade woven with silk-rich yarn, reflecting light gracefully for gala tuxedos and celebratory dinner jackets.',
    composition: '70% Fine Merino Wool, 30% Mulberry Silk Brocade',
    origin: 'Como, Italy',
    weight: '320 GSM (Formal Evening)',
    pattern: 'Micro Diamond Brocade',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['tuxedo', 'suit', 'three-piece', 'double-breasted'],
    silhouetteSuitabilityNotes: {
      'tuxedo': 'Red-carpet gala statement jacket paired with jet-black satin shawl or peak lapels.',
      'double-breasted': 'Dramatic evening crossover jacket for grand receptions.',
      'suit': 'Luxury cocktail reception suit with refined textured luster.',
      'three-piece': 'Opulent 3-piece formal ensemble with statement texture.'
    }
  },
  {
    id: 'fab-suit-raymond-green',
    refCode: 'ST-RAY-120',
    name: 'RAYMOND INSTYLO ALL WEATHER FOREST GREEN',
    collection: 'suiting',
    subCategory: 'Italian Structured Wools',
    suitingOccasion: 'both',
    image: '/images/custom-tailoring/mf-khan-vizag-raymond-instylo-forest-green-suit-fabric.jpg',
    macroImage: '/images/custom-tailoring/mf-khan-vizag-raymond-instylo-forest-green-suit-fabric.jpg',
    description: 'Deep bottle green / forest green micro-textured all-weather worsted cloth with superior crease resistance and smooth breathable drape.',
    composition: 'Poly-Wool All Weather Performance Blend by Raymond',
    origin: 'Raymond Mills',
    weight: '270 GSM (All Weather)',
    pattern: 'Micro Textured Weave',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'tuxedo', 'three-piece', 'double-breasted'],
    silhouetteSuitabilityNotes: {
      'suit': 'Contemporary bottle green corporate and cocktail suit.',
      'tuxedo': 'Rich jewel-tone forest green tuxedo with black satin silk contrast trim.',
      'three-piece': 'Striking 3-piece wedding suit with distinguished color authority.',
      'double-breasted': 'Bold, modern sartorial statement with peaked lapels and horn buttons.'
    }
  },

  // ── Suiting: Chalkstripes & Flannels ──
  {
    id: 'fab-suit-02',
    refCode: 'ST-102',
    name: 'CHARCOAL CHALKSTRIPE FLANNEL',
    collection: 'suiting',
    subCategory: 'Chalkstripes & Flannels',
    suitingOccasion: 'formal',
    image: '/images/formals-suit.jpg',
    macroImage: '/images/handwork-notch.jpg',
    description: 'Classic British chalk stripe with an authoritative structured shoulder and natural drape.',
    composition: '98% Virgin Wool, 2% Natural Stretch',
    origin: 'Huddersfield, England',
    weight: '310 GSM (Autumn/Winter)',
    pattern: 'Chalkstripe',
    availability: 'In Stock',
    compatibleSilhouettes: ['double-breasted', 'three-piece', 'suit'],
    silhouetteSuitabilityNotes: {
      'double-breasted': 'The 310 GSM structured body provides the ideal heft for the 6×2 overlap, preventing corner curl.',
      'three-piece': 'Authoritative British chalkstripe that pairs majestically with a matching 5-button waistcoat.',
      'suit': 'Executive boardroom presence with razor-sharp crease retention.'
    }
  },
  {
    id: 'fab-suit-06',
    refCode: 'ST-106',
    name: 'ITALIAN HOUNDSTOOTH FLANNEL',
    collection: 'suiting',
    subCategory: 'Chalkstripes & Flannels',
    suitingOccasion: 'both',
    image: '/images/executive-charcoal.png',
    macroImage: '/images/fabric-wool.jpg',
    description: 'Micro houndstooth flannel with rich depth of color, tailored for winter soirees and executive crossovers.',
    composition: '100% Pure Wool Flannel',
    origin: 'Biella, Italy',
    weight: '320 GSM',
    pattern: 'Micro Houndstooth',
    availability: 'In Stock',
    compatibleSilhouettes: ['double-breasted', 'suit', 'three-piece', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
      'double-breasted': 'Dense micro-pattern creates rich British-Italian heritage depth across wide peak lapels.',
      'bandhgala-jodhpuri': 'Classic Anglo-Indian heritage aesthetic for winter wedding receptions and VIP gatherings.',
      'three-piece': 'Textured flannel with tactile warmth across jacket and vest.',
      'suit': 'Distinguished custom tailored cut setting you apart from ordinary solids.'
    }
  },

  // ── Suiting: Italian Structured Wools ──
  {
    id: 'fab-suit-01',
    refCode: 'ST-101',
    name: 'NAVY TEXTURE SUPER 130s',
    collection: 'suiting',
    subCategory: 'Italian Structured Wools',
    suitingOccasion: 'formal',
    image: '/images/fabric-wool.jpg',
    macroImage: '/images/handwork-lapel2.jpg',
    description: 'A refined micro-textured super 130s merino wool with high crease recovery and modern drape.',
    composition: '100% Super 130s Merino Wool',
    origin: 'Biella, Italy',
    weight: '285 GSM (All Season)',
    pattern: 'Micro Texture',
    availability: 'In Stock',
    compatibleSilhouettes: ['double-breasted', 'suit', 'three-piece', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
      'double-breasted': 'High crease-recovery micro-texture that maintains sharp lines across the buttoned stance.',
      'suit': 'Our most versatile flagship suiting cloth with all-season breathability.',
      'three-piece': 'Crisp finish ensuring the waistcoat sits flush beneath the jacket.',
      'bandhgala-jodhpuri': 'Firm high-twist wool maintains the sharp, erect stance of the closed Mandarin collar.'
    }
  },
  {
    id: 'fab-suit-03',
    refCode: 'ST-103',
    name: 'ROYAL BLUE TWILL SUPER 120s',
    collection: 'suiting',
    subCategory: 'Italian Structured Wools',
    suitingOccasion: 'formal',
    image: '/images/blue-blazer.jpeg',
    macroImage: '/images/handwork-notch.jpg',
    description: 'Crisp diagonal twill weave offering natural elasticity and sharp lapel roll.',
    composition: '100% Super 120s Fine Wool',
    origin: 'Biella, Italy',
    weight: '275 GSM (All Climate)',
    pattern: 'Diagonal Twill',
    availability: 'In Stock',
    compatibleSilhouettes: ['double-breasted', 'suit', 'three-piece'],
    silhouetteSuitabilityNotes: {
      'double-breasted': 'Diagonal twill drape accentuates an athletic V-taper when double-breasted buttons are fastened.',
      'suit': 'Luminous rich blue hue that radiates elegance in daylight and evening ceremonies.',
      'three-piece': 'Modern corporate power suit with exceptional flexibility.'
    }
  },
  {
    id: 'fab-suit-11',
    refCode: 'ST-111',
    name: 'CHARCOAL SHARKSKIN SUPER 130s',
    collection: 'suiting',
    subCategory: 'Italian Structured Wools',
    suitingOccasion: 'formal',
    image: '/images/fitting-tailored.jpg',
    macroImage: '/images/handwork-lapel1.jpg',
    description: 'Two-tone pick-and-pick weave offering a subtle luster and unmatched boardroom drape.',
    composition: '100% Super 130s Pure Wool',
    origin: 'Biella, Italy',
    weight: '280 GSM',
    pattern: 'Sharkskin Weave',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'three-piece'],
    silhouetteSuitabilityNotes: {
      'suit': 'The quintessential executive 2-piece cloth with subtle light reflection.',
      'three-piece': 'Impeccable tailored drape that pairs seamlessly with white and light blue shirting.'
    }
  },

  // ── Suiting: Executive Patterns ──
  {
    id: 'fab-suit-07',
    refCode: 'ST-107',
    name: 'OXFORD SHADOW WINDOWPANE',
    collection: 'suiting',
    subCategory: 'Executive Patterns',
    suitingOccasion: 'formal',
    image: '/images/Arkive17june-1377 copy.jpg',
    macroImage: '/images/handwork-notch.jpg',
    description: 'Understated dark charcoal windowpane pattern engineered for boardroom leadership and distinguished occasions.',
    composition: 'Super 140s Virgin Wool',
    origin: 'Huddersfield, England',
    weight: '300 GSM',
    pattern: 'Shadow Windowpane',
    availability: 'In Stock',
    compatibleSilhouettes: ['double-breasted', 'three-piece', 'suit'],
    silhouetteSuitabilityNotes: {
      'double-breasted': 'Sophisticated windowpane geometry engineered specifically for broad crossover panels.',
      'three-piece': 'Subtle grid pattern gives the 3-piece silhouette distinctive architectural depth.',
      'suit': 'Distinguished alternative to solid charcoal with contemporary flair.'
    }
  },

  // ── Suiting: Barathea Evening Weaves (Tuxedo & Dinner Jackets) ──
  {
    id: 'fab-suit-04',
    refCode: 'ST-104',
    name: 'MIDNIGHT BARATHEA TUXEDO',
    collection: 'suiting',
    subCategory: 'Barathea Evening Weaves',
    suitingOccasion: 'party',
    image: '/images/fitting-slim.jpg',
    macroImage: '/images/fabric-wool.jpg',
    description: 'Dense, ultra-matte formal barathea weave designed specifically for black-tie galas and evening tuxedos.',
    composition: '100% Fine Worsted Wool with Silk Trim Compatibility',
    origin: 'Yorkshire, England',
    weight: '340 GSM (Formal Evening)',
    pattern: 'Matte Barathea',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['tuxedo', 'double-breasted', 'three-piece'],
    silhouetteSuitabilityNotes: {
      'tuxedo': 'Traditional deep midnight-blue barathea that appears darker than black under banquet lighting.',
      'double-breasted': 'Ultra-matte black-tie drape designed for double-breasted dinner jackets with silk peak lapels.',
      'three-piece': 'Formal black-tie 3-piece with matching low-cut horseshoe vest.'
    }
  },
  {
    id: 'fab-suit-08',
    refCode: 'ST-108',
    name: 'OBSIDIAN JET-BLACK BARATHEA',
    collection: 'suiting',
    subCategory: 'Barathea Evening Weaves',
    suitingOccasion: 'party',
    image: '/images/custom-tailoring/suiting-fabrics-cover.jpg',
    macroImage: '/images/fabric-wool.jpg',
    description: 'Ultra-matte jet-black high-twist wool engineered to contrast brilliantly against silk satin lapels.',
    composition: '100% Pure Worsted Wool',
    origin: 'Huddersfield, England',
    weight: '330 GSM',
    pattern: 'Fine Barathea',
    availability: 'In Stock',
    compatibleSilhouettes: ['tuxedo'],
    silhouetteSuitabilityNotes: {
      'tuxedo': 'The quintessential black-tie standard. Zero light glare, pairing perfectly with silk satin shawl or peak lapels.'
    }
  },

  // ── Suiting: Plush Evening Velvets ──
  {
    id: 'fab-suit-05',
    refCode: 'ST-105',
    name: 'ROYAL EMERALD VELVET',
    collection: 'suiting',
    subCategory: 'Plush Evening Velvets',
    suitingOccasion: 'party',
    image: '/images/fabric-velvet.jpg',
    macroImage: '/images/handwork-lapel1.jpg',
    description: 'Lustrous micro-cotton velvet with a plush pile for cocktail jackets, evening tuxedos, and party smoking jackets.',
    composition: '100% Fine Cotton Velvet',
    origin: 'Como, Italy',
    weight: '360 GSM',
    pattern: 'Plush Velvet',
    availability: 'Reserve',
    compatibleSilhouettes: ['tuxedo', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
      'tuxedo': 'Opulent Italian velvet with rich light play for statement gala cocktail jackets.',
      'bandhgala-jodhpuri': 'Sumptuous velvet drape for prestigious state banquets and formal royal receptions.'
    }
  },
  {
    id: 'fab-suit-09',
    refCode: 'ST-109',
    name: 'MIDNIGHT NOIR VELVET',
    collection: 'suiting',
    subCategory: 'Plush Evening Velvets',
    suitingOccasion: 'party',
    image: '/images/fabric-velvet.jpg',
    macroImage: '/images/handwork-lapel2.jpg',
    description: 'Deep lustrous black velvet tailored for red-carpet tuxedos and regal formal jackets.',
    composition: '100% Fine Italian Cotton Velvet',
    origin: 'Como, Italy',
    weight: '365 GSM',
    pattern: 'Lustrous Black Velvet',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['tuxedo', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
      'tuxedo': 'Deep midnight-black velvet engineered for red-carpet tuxedos with satin silk trim.',
      'bandhgala-jodhpuri': 'Imperial closed-neck velvet silhouette with antique brass crest buttons.'
    }
  },

  // ── Suiting: Super 150s Luxury Worsted ──
  {
    id: 'fab-suit-10',
    refCode: 'ST-110',
    name: 'LORO PIANA SUPER 150s SILK-WOOL',
    collection: 'suiting',
    subCategory: 'Super 150s Luxury Worsted',
    suitingOccasion: 'party',
    image: '/images/fitting-classic.jpg',
    macroImage: '/images/handwork-button.jpg',
    description: 'Silky handfeel with natural stretch and subtle sheen, engineered for tropical black-tie galas and luxury receptions.',
    composition: '85% Super 150s Wool, 15% Mulberry Silk',
    origin: 'Biella, Italy',
    weight: '270 GSM',
    pattern: 'Micro Sheen Weave',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['tuxedo', 'suit', 'three-piece'],
    silhouetteSuitabilityNotes: {
      'tuxedo': 'Subtle natural silk luster and lightweight breathability for tropical climate formal receptions.',
      'suit': 'Ultra-luxurious evening suit drape with featherlight comfort.',
      'three-piece': 'Exclusive high-society 3-piece suiting with fluid movement.'
    }
  },

  // ── Ethnic: Varanasi Silk Brocades (Wedding & Ceremonial) ──
  {
    id: 'fab-eth-01',
    refCode: 'ETH-201',
    name: 'RAW SILK BROCADE',
    collection: 'ethnic',
    subCategory: 'Varanasi Silk Brocades',
    image: '/images/sherwani-collections.jpg',
    macroImage: '/images/wedding-embroidery.jpg',
    description: 'Handwoven raw tussar silk with raised gold zari jaal patterns, creating majestic presence for grand weddings.',
    composition: '100% Handloom Tussar Silk with Zari',
    origin: 'Varanasi, India',
    weight: '380 GSM (Ceremonial Heavy)',
    pattern: 'Gold Zari Brocade',
    availability: 'In Stock',
    compatibleSilhouettes: ['sherwani', 'indo-western', 'indo-western-3pc', 'indo-western-classic'],
    silhouetteSuitabilityNotes: {
      'sherwani': 'Traditional handloom gold zari jaal for regal groom wedding ceremonies.',
      'indo-western': 'Rich brocade long coat paired with tailored fusion styling.',
      'indo-western-3pc': 'Rich brocade long coat paired with solid inner silk kurta.',
      'indo-western-classic': 'Imperial royal look for reception and sangeet night.'
    }
  },
  {
    id: 'fab-eth-06',
    refCode: 'ETH-206',
    name: 'ANTIQUE CHAMPAGNE TISSUE BROCADE',
    collection: 'ethnic',
    subCategory: 'Varanasi Silk Brocades',
    image: '/images/festive-sherwani.jpeg',
    macroImage: '/images/wedding-embroidery.jpg',
    description: 'Subtle metallic champagne sheen that photographs magnificently in mandap and stage lighting.',
    composition: 'Pure Mulberry Silk with Metallic Weft',
    origin: 'Varanasi Looms',
    weight: '350 GSM',
    pattern: 'Champagne Tissue Weave',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['sherwani'],
    silhouetteSuitabilityNotes: {
      'sherwani': 'Subtle champagne gold tone tailored to photograph with radiant warmth under wedding illumination.'
    }
  },

  // ── Ethnic: Embroidered Micro-Velvets ──
  {
    id: 'fab-eth-02',
    refCode: 'ETH-202',
    name: 'IVORY ZARDOZI VELVET',
    collection: 'ethnic',
    subCategory: 'Embroidered Micro-Velvets',
    image: '/images/custom-tailoring/ethnic-fabrics-cover.jpg',
    macroImage: '/images/handwork-lapel1.jpg',
    description: 'Micro-velvet base adorned with hand-beaded metallic zardozi and dabka embroidery on cuffs and collar.',
    composition: 'Silk Velvet with Metallic Dabka Work',
    origin: 'Kashmir Atelier',
    weight: '420 GSM (Royal Wedding)',
    pattern: 'Embroidered Velvet',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['sherwani', 'indo-western', 'indo-western-3pc', 'indo-western-classic'],
    silhouetteSuitabilityNotes: {
      'sherwani': 'Silk velvet base with hand-beaded metallic dabka embroidery for royal groom attire.',
      'indo-western': 'Velvet open jacket providing rich contrast over fine silk layers.',
      'indo-western-3pc': 'Velvet open jacket providing rich contrast over fine silk layers.',
      'indo-western-classic': 'Opulent ceremonial weight providing structured fall.'
    }
  },

  // ── Ethnic: Embossed Jacquards ──
  {
    id: 'fab-eth-03',
    refCode: 'ETH-203',
    name: 'ROYAL JAMDANI JACQUARD',
    collection: 'ethnic',
    subCategory: 'Embossed Jacquards',
    image: '/images/207 01.jpg',
    macroImage: '/images/wedding-embroidery.jpg',
    description: 'Textured matte jacquard weave with self-embossed floral geometry, designed for Indo-Western and Bandhgala silhouettes.',
    composition: 'Silk-Cotton Blend Jacquard',
    origin: 'Bengal Handlooms',
    weight: '290 GSM',
    pattern: 'Embossed Jacquard',
    availability: 'In Stock',
    compatibleSilhouettes: ['indo-western', 'indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
      'indo-western': 'Matte floral geometry designed specifically for modern ceremonial fusion ensembles.',
      'indo-western-3pc': 'Matte floral geometry designed specifically for open-coat layered silhouettes.',
      'indo-western-classic': 'Breathable, structured fusion drape for groom and wedding attendees.',
      'bandhgala-jodhpuri': 'Tone-on-tone matte embossing creates subtle regal elegance under chandelier lighting.'
    }
  },
  {
    id: 'fab-eth-07',
    refCode: 'ETH-207',
    name: 'DEEP WINE EMBOSSED JACQUARD',
    collection: 'ethnic',
    subCategory: 'Embossed Jacquards',
    image: '/images/wedding-embroidery.jpg',
    macroImage: '/images/handwork-lapel1.jpg',
    description: 'Signature deep wine tone with intricate micro-damask relief, tailored for cocktail evenings and reception wear.',
    composition: 'Pure Silk & Fine Viscose Jacquard',
    origin: 'Artisanal Looms',
    weight: '310 GSM',
    pattern: 'Micro Damask Relief',
    availability: 'In Stock',
    compatibleSilhouettes: ['indo-western', 'indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
      'indo-western': 'Signature deep wine tone tailored to complement contrast inner layers and tailored trousers.',
      'indo-western-3pc': 'Signature deep wine tone tailored to complement contrast inner kurtas and trousers.',
      'indo-western-classic': 'Striking evening color for reception entrances.',
      'bandhgala-jodhpuri': 'Custom closed-neck silhouette in deep celebratory wine.'
    }
  },

  // ── Ethnic: Heritage Zari Weaves ──
  {
    id: 'fab-eth-04',
    refCode: 'ETH-204',
    name: 'BANARASI GOLD WEAVE',
    collection: 'ethnic',
    subCategory: 'Heritage Zari Weaves',
    image: '/images/pattu-dhoti-2.png',
    macroImage: '/images/wedding-embroidery.jpg',
    description: 'Heritage pure mulberry silk with real gold and silver border weft, ideal for ceremonial South Indian & North Indian weddings.',
    composition: '100% Pure Mulberry Silk',
    origin: 'Kanchipuram & Banaras',
    weight: '340 GSM',
    pattern: 'Traditional Zari Weave',
    availability: 'In Stock',
    compatibleSilhouettes: ['sherwani'],
    silhouetteSuitabilityNotes: {
      'sherwani': 'Pure mulberry silk with real gold border weft for timeless wedding grandeur.'
    }
  },

  // ── Ethnic: Organic Silk-Linen Hybrids ──
  {
    id: 'fab-eth-05',
    refCode: 'ETH-205',
    name: 'MATTE CHARCOAL SILK LINEN',
    collection: 'ethnic',
    subCategory: 'Organic Silk-Linen Hybrids',
    image: '/images/Arkive17june-1559 copy.jpg',
    macroImage: '/images/fabric-silk.jpg',
    description: 'Understated organic silk-linen hybrid with subtle slub texture, ideal for minimalist sherwanis, bandhgalas, and Indo-Western.',
    composition: '65% Silk, 35% Belgian Linen',
    origin: 'Bhagalpur, India',
    weight: '260 GSM',
    pattern: 'Slub Texture',
    availability: 'In Stock',
    compatibleSilhouettes: ['indo-western', 'indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri', 'sherwani'],
    silhouetteSuitabilityNotes: {
      'indo-western': 'Lightweight slub drape ideal for effortless movement during wedding celebrations.',
      'indo-western-3pc': 'Lightweight slub drape ideal for effortless movement during sangeet and reception dances.',
      'indo-western-classic': 'Contemporary minimalist fusion aesthetic.',
      'bandhgala-jodhpuri': 'Understated textured elegance for daytime celebrations.',
      'sherwani': 'Organic slub texture for contemporary, understated groom or family ceremonies.'
    }
  },
];

/* ─────────────────────────────────────────────────────────────
    2. SILHOUETTES DATABASE (Suiting & Ethnic)
─────────────────────────────────────────────────────────────── */
export interface PrimaryGarmentCategoryItem {
  id: 'suits' | 'sherwani' | 'indo-western' | 'bandhgala';
  title: string;
  subtitle: string;
  image: string;
  hasSubCategories: boolean;
  subCategoryIds?: string[];
  directSilhouetteId?: string;
}

export const PRIMARY_GARMENT_CHOICES: PrimaryGarmentCategoryItem[] = [
  {
    id: 'suits',
    title: 'Suits & Tuxedos',
    subtitle: 'Tuxedo, Two-Piece, Three-Piece & Double Breasted',
    image: '/images/formals-suit.jpg',
    hasSubCategories: true,
    subCategoryIds: ['tuxedo', 'suit', 'three-piece', 'double-breasted'],
  },
  {
    id: 'sherwani',
    title: 'Custom Sherwani',
    subtitle: 'Ceremonial Wedding & Groom Attire',
    image: '/images/sherwani-collections.jpg',
    hasSubCategories: false,
    directSilhouetteId: 'sherwani',
  },
  {
    id: 'indo-western',
    title: 'Indo-Western',
    subtitle: 'Contemporary Ceremonial Fusion Attire',
    image: '/images/indo-western-cover.jpg',
    hasSubCategories: false,
    directSilhouetteId: 'indo-western',
  },
  {
    id: 'bandhgala',
    title: 'Bandhgala / Jodhpuri Suit',
    subtitle: 'Royal Heritage Closed-Neck Attire',
    image: '/images/jodhpuri-suits-cover.jpg',
    hasSubCategories: false,
    directSilhouetteId: 'bandhgala-jodhpuri',
  },
];

/* ─────────────────────────────────────────────────────────────
    2. SILHOUETTES DATABASE
─────────────────────────────────────────────────────────────── */
export const FUNNEL_SILHOUETTES: FunnelSilhouette[] = [
  // ── Suits Sub-Categories ──
  {
    id: 'tuxedo',
    name: 'TUXEDO',
    category: 'suiting',
    image: '/images/fitting-slim.jpg',
    shortDesc: 'Designed for black-tie galas, receptions and evening occasions with satin silk lapels.',
    timeline: '14 - 18 Days',
    availableOptions: {
      lapels: [
        { id: 'peak-satin', name: 'Peak Lapel', desc: 'A sharp, powerful point pointing upwards towards the shoulders.' },
        { id: 'shawl-satin', name: 'Shawl Lapel', desc: 'Graceful, continuous curve for a sleek, classic look.' },
      ],
      buttonConfigs: [
        { id: '1-button-satin', name: '1 Button Satin', desc: 'Classic black-tie standard with satin covered button.' },
        { id: '2-button-satin', name: '2 Button Satin', desc: 'Contemporary black-tie silhouette with twin satin covered buttons.' },
        { id: 'double-breasted-satin', name: '4 × 1 DB Satin', desc: 'Formal evening grandeur with satin crossover.' },
      ],
      pockets: [
        { id: 'satin-jetted', name: 'Satin Jetted Pockets', desc: 'Clean, minimalist formal lines with silk jettings.' },
        { id: 'satin-flap', name: 'Satin Flap Pockets', desc: 'Structured silk-trimmed convertible flaps.' },
        { id: 'patch', name: 'Satin Patch Pockets', desc: 'Relaxed sartorial smoking jacket character.' },
      ],
      vents: [
        { id: 'no-vent', name: 'No Vent', desc: 'Unbroken sleek closed back — purist black-tie drape.' },
        { id: 'double', name: 'Double Vents', desc: 'Two side vents for ease of movement with formal drape.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Clean, flat front silhouette without pleats.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Single pleat for refined comfort and classic drape.' },
        { id: 'double-pleat', name: 'Double Pleat', desc: 'Double pleat offering generous comfort and classic style.' },
      ],
      trouserWaists: [
        { id: 'belt-loops', name: 'Belt Loops', desc: 'Classic waistband construction with traditional belt loops.' },
        { id: 'side-adjusters', name: 'Side Adjusters', desc: 'Tailored buckle side adjusters for a clean, beltless look.' },
        { id: 'extended-waistband', name: 'Extended Waistband', desc: 'Extended tab fastening for a sleek, contemporary front.' },
      ]
    }
  },
  {
    id: 'suit',
    name: 'TWO PIECE SUIT',
    category: 'suiting',
    image: '/images/formals-suit.jpg',
    shortDesc: 'Clean, versatile and timeless single-breasted 2-piece tailored suit.',
    timeline: '12 - 14 Days',
    availableOptions: {
      lapels: [
        { id: 'notch', name: 'Notch Lapel', desc: 'Classic, understated elegance.' },
        { id: 'peak', name: 'Peak Lapel', desc: 'Sharp upward angles for commanding presence.' },
        { id: 'wide-peak', name: 'Wide Peak', desc: 'Dramatic vintage proportions.' },
      ],
      buttonConfigs: [
        { id: '2-button', name: '2 Button', desc: 'The gold standard of modern tailoring.' },
        { id: '1-button', name: '1 Button', desc: 'Sleek, deep stance for formal occasions.' },
      ],
      pockets: [
        { id: 'flap', name: 'Flap Pockets', desc: 'Versatile and balanced.' },
        { id: 'jetted', name: 'Jetted Pockets', desc: 'Clean, minimalist formal lines.' },
        { id: 'patch', name: 'Patch Pockets', desc: 'Relaxed, sartorial charm.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vents', desc: 'Two side vents — British bespoke standard with superior mobility.' },
        { id: 'single', name: 'Single Vent', desc: 'One central split — clean unbroken center back drape.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Clean, flat front silhouette without pleats.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Single pleat for refined comfort and classic drape.' },
        { id: 'double-pleat', name: 'Double Pleat', desc: 'Double pleat offering generous comfort and classic style.' },
      ],
      trouserWaists: [
        { id: 'belt-loops', name: 'Belt Loops', desc: 'Classic waistband construction with traditional belt loops.' },
        { id: 'side-adjusters', name: 'Side Adjusters', desc: 'Tailored buckle side adjusters for a clean, beltless look.' },
        { id: 'extended-waistband', name: 'Extended Waistband', desc: 'Extended tab fastening for a sleek, contemporary front.' },
      ]
    }
  },
  {
    id: 'three-piece',
    name: 'THREE PIECE SUIT',
    category: 'suiting',
    image: '/images/Arkive17june-1377 copy.jpg',
    shortDesc: 'A complete formal silhouette with jacket, tailored waistcoat and trousers.',
    timeline: '14 - 18 Days',
    availableOptions: {
      lapels: [
        { id: 'notch-3pc', name: 'Notch Lapel', desc: 'Subtle, timeless balance revealing the tailored vest.' },
        { id: 'peak-3pc', name: 'Peak Lapel', desc: 'Sharp upward angles for commanding presence.' },
        { id: 'wide-peak-3pc', name: 'Wide Peak Lapel', desc: 'Dramatic vintage British proportions with structured authority.' },
        { id: 'shawl-3pc', name: 'Shawl Lapel', desc: 'Smooth, unbroken curve framing the waistcoat for formal occasions.' },
      ],
      buttonConfigs: [
        { id: '2-button', name: '2 Button Jacket', desc: 'The gold standard single-breasted jacket stance.' },
        { id: '1-button', name: '1 Button Jacket', desc: 'Deep stance providing expansive waistcoat reveal.' },
      ],
      waistcoats: [
        { id: 'waistcoat-vneck', name: '5-Button V-Neck Waistcoat', desc: 'Timeless sharp V-cut with horn buttons and twin front notches.' },
        { id: 'waistcoat-db', name: '6 × 3 Double Breasted Waistcoat', desc: 'Authoritative crossover front with peak lapels and straight hem.' },
        { id: 'waistcoat-horseshoe', name: 'Horseshoe Scoop Waistcoat', desc: 'Deep rounded British formal scoop highlighting tie and shirt.' },
      ],
      pockets: [
        { id: 'flap', name: 'Flap Pockets', desc: 'Traditional structured British flap pockets.' },
        { id: 'jetted', name: 'Jetted Pockets', desc: 'Clean formal minimalist lines.' },
        { id: 'patch', name: 'Patch Pockets', desc: 'Tactile heritage country aesthetic.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vents', desc: 'Two side vents — British bespoke standard with superior mobility.' },
        { id: 'single', name: 'Single Vent', desc: 'One central split — clean unbroken center back drape.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Clean, flat front silhouette without pleats.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Single pleat for refined comfort and classic drape.' },
        { id: 'double-pleat', name: 'Double Pleat', desc: 'Double pleat offering generous comfort and classic style.' },
      ],
      trouserWaists: [
        { id: 'belt-loops', name: 'Belt Loops', desc: 'Classic waistband construction with traditional belt loops.' },
        { id: 'side-adjusters', name: 'Side Adjusters', desc: 'Tailored buckle side adjusters for a clean, beltless look.' },
        { id: 'extended-waistband', name: 'Extended Waistband', desc: 'Extended tab fastening for a sleek, contemporary front.' },
      ]
    }
  },
  {
    id: 'double-breasted',
    name: 'DOUBLE BREASTED SUIT',
    category: 'suiting',
    image: '/images/executive-charcoal.png',
    shortDesc: 'Structured, masculine and distinctive crossover jacket.',
    timeline: '14 - 16 Days',
    availableOptions: {
      lapels: [
        { id: 'db-peak', name: 'Peak Lapel', desc: 'A sharp, powerful point on a classic double-breasted front closure.' },
        { id: 'db-shawl', name: 'Shawl Lapel', desc: 'Graceful, continuous curve on a modern, sleek double-breasted design.' },
      ],
      buttonConfigs: [
        { id: '6x2', name: '6 × 2 Configuration', desc: 'Formal standard commanding double-breasted stance.' },
        { id: '4x2', name: '4 × 2 Configuration', desc: 'Vintage / reduced compact double-breasted stance.' },
      ],
      pockets: [
        { id: 'flap', name: 'Flap Pockets', desc: 'Traditional structured pocketing.' },
        { id: 'jetted', name: 'Jetted Pockets', desc: 'Ultra-clean formal finish.' },
        { id: 'patch', name: 'Patch Pockets', desc: 'Neapolitan casual sprezzatura.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vents', desc: 'Two side vents — essential for double-breasted drape and mobility.' },
        { id: 'no-vent', name: 'No Vent', desc: 'Closed back — clean unbroken sleek rear drape.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Clean, flat front silhouette without pleats.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Single pleat for refined comfort and classic drape.' },
        { id: 'double-pleat', name: 'Double Pleat', desc: 'Double pleat offering generous comfort and classic style.' },
      ],
      trouserWaists: [
        { id: 'belt-loops', name: 'Belt Loops', desc: 'Classic waistband construction with traditional belt loops.' },
        { id: 'side-adjusters', name: 'Side Adjusters', desc: 'Tailored buckle side adjusters for a clean, beltless look.' },
        { id: 'extended-waistband', name: 'Extended Waistband', desc: 'Extended tab fastening for a sleek, contemporary front.' },
      ]
    }
  },

  // ── Sherwani (Direct) ──
  {
    id: 'sherwani',
    name: 'CUSTOM SHERWANI',
    category: 'ethnic',
    image: '/images/sherwani-collections.jpg',
    shortDesc: 'Traditional, structured and majestic ceremonial wedding groom attire.',
    timeline: '16 - 21 Days',
    availableOptions: {
      frontClosures: [
        { id: 'visible-buttons', name: 'Visible Buttons', desc: 'Traditional look with visible buttons running down the front.' },
        { id: 'front-open', name: 'Front Open', desc: 'Open coat style worn over an inner layer for a regal, multi-layered look.' },
        { id: 'concealed-buttons', name: 'Concealed Buttons', desc: 'Clean front with hidden buttons under a concealed placket.' },
      ],
      buttonStyles: [
        { id: 'matching-fabric', name: 'Matching Fabric', desc: 'Buttons in the same fabric as the Sherwani for a seamless look.' },
        { id: 'metal', name: 'Metal', desc: 'Premium metal buttons for a refined and traditional finish.' },
        { id: 'embroidered', name: 'Embroidered', desc: 'Handcrafted embroidered buttons for a rich and heritage look.' },
      ],
    }
  },

  // ── Indo-Western (Direct) ──
  {
    id: 'indo-western',
    name: 'INDO-WESTERN',
    category: 'ethnic',
    image: '/uploads/indo-western-1101.jpg',
    shortDesc: 'Contemporary ceremonial fusion attire blending Indian artistry with sharp suiting lines.',
    timeline: '14 - 18 Days',
    availableOptions: {
      frontClosures: [
        { id: 'centre-button-closure', name: 'Centre Button Closure', desc: 'A traditional single front closure running vertically down the centre.' },
        { id: 'concealed-closure', name: 'Concealed Closure', desc: 'Clean uninterrupted front with hidden buttons or fastening.' },
        { id: 'asymmetric-offset-closure', name: 'Asymmetric / Offset Closure', desc: 'The front overlaps slightly toward one side, creating a distinctly Indian structured silhouette.' },
        { id: 'front-open-indowestern', name: 'Front Open', desc: 'An open Indo Western coat worn over an inner kurta or waistcoat, clearly showing the multi layer construction.' },
      ],
      collars: [
        { id: 'band-collar', name: 'Band Collar', desc: 'Classic individual design band collar.' },
        { id: 'high-band-collar', name: 'High Band Collar', desc: 'Structured high band collar for Indo-Western.' },
        { id: 'band-collar-subtle-embroidery', name: 'Band Collar with subtle embroidery', desc: 'Refined band collar highlighted with subtle hand embroidery.' },
      ],
      embellishments: [
        { id: 'no-embellishment', name: 'No Embellishment', desc: 'Clean minimal silhouette with no additional embroidery.' },
        { id: 'collar-embroidery', name: 'Collar Embroidery', desc: 'Intricate hand embroidery detailed along the collar.' },
        { id: 'cuff-embroidery', name: 'Cuff Embroidery', desc: 'Handcrafted embroidery along the sleeve cuffs.' },
        { id: 'tonal-embroidery', name: 'Tonal Embroidery', desc: 'Subtle tone-on-tone embroidery across the fabric.' },
        { id: 'minimal-front-embroidery', name: 'Minimal Front Embroidery', desc: 'Understated embroidery on placket and chest.' },
        { id: 'statement-embroidery', name: 'Statement Embroidery', desc: 'Opulent regal embroidery across shoulders, chest, and front.' },
      ]
    }
  },

  // ── Indo-Western Sub-Categories (Aliases for legacy sessions) ──
  {
    id: 'indo-western-3pc',
    name: '3-PIECE OPEN COAT INDO-WESTERN',
    category: 'ethnic',
    image: '/uploads/indo-western-1101.jpg',
    shortDesc: 'Layered ensemble with structured open long jacket, inner kurta/vest, and tailored trousers.',
    timeline: '14 - 18 Days',
    availableOptions: {
      frontClosures: [
        { id: 'centre-button-closure', name: 'Centre Button Closure', desc: 'A traditional single front closure running vertically down the centre.' },
        { id: 'concealed-closure', name: 'Concealed Closure', desc: 'Clean uninterrupted front with hidden buttons or fastening.' },
        { id: 'asymmetric-offset-closure', name: 'Asymmetric / Offset Closure', desc: 'The front overlaps slightly toward one side, creating a distinctly Indian structured silhouette.' },
        { id: 'front-open-indowestern', name: 'Front Open', desc: 'An open Indo Western coat worn over an inner kurta or waistcoat, clearly showing the multi layer construction.' },
      ],
      collars: [
        { id: 'band-collar', name: 'Band Collar', desc: 'Classic individual design band collar.' },
        { id: 'high-band-collar', name: 'High Band Collar', desc: 'Structured high band collar for Indo-Western.' },
        { id: 'band-collar-subtle-embroidery', name: 'Band Collar with subtle embroidery', desc: 'Refined band collar highlighted with subtle hand embroidery.' },
      ],
      embellishments: [
        { id: 'no-embellishment', name: 'No Embellishment', desc: 'Clean minimal silhouette with no additional embroidery.' },
        { id: 'collar-embroidery', name: 'Collar Embroidery', desc: 'Intricate hand embroidery detailed along the collar.' },
        { id: 'cuff-embroidery', name: 'Cuff Embroidery', desc: 'Handcrafted embroidery along the sleeve cuffs.' },
        { id: 'tonal-embroidery', name: 'Tonal Embroidery', desc: 'Subtle tone-on-tone embroidery across the fabric.' },
        { id: 'minimal-front-embroidery', name: 'Minimal Front Embroidery', desc: 'Understated embroidery on placket and chest.' },
        { id: 'statement-embroidery', name: 'Statement Embroidery', desc: 'Opulent regal embroidery across shoulders, chest, and front.' },
      ]
    }
  },
  {
    id: 'indo-western-classic',
    name: 'CLASSIC INDO-WESTERN',
    category: 'ethnic',
    image: '/images/207 01.jpg',
    shortDesc: 'Contemporary single-piece asymmetric or buttoned Indo-Western achkan cut.',
    timeline: '14 - 18 Days',
    availableOptions: {
      frontClosures: [
        { id: 'centre-button-closure', name: 'Centre Button Closure', desc: 'A traditional single front closure running vertically down the centre.' },
        { id: 'concealed-closure', name: 'Concealed Closure', desc: 'Clean uninterrupted front with hidden buttons or fastening.' },
        { id: 'asymmetric-offset-closure', name: 'Asymmetric / Offset Closure', desc: 'The front overlaps slightly toward one side, creating a distinctly Indian structured silhouette.' },
        { id: 'front-open-indowestern', name: 'Front Open', desc: 'An open Indo Western coat worn over an inner kurta or waistcoat, clearly showing the multi layer construction.' },
      ],
      collars: [
        { id: 'band-collar', name: 'Band Collar', desc: 'Classic individual design band collar.' },
        { id: 'high-band-collar', name: 'High Band Collar', desc: 'Structured high band collar for Indo-Western.' },
        { id: 'band-collar-subtle-embroidery', name: 'Band Collar with subtle embroidery', desc: 'Refined band collar highlighted with subtle hand embroidery.' },
      ],
      embellishments: [
        { id: 'no-embellishment', name: 'No Embellishment', desc: 'Clean minimal silhouette with no additional embroidery.' },
        { id: 'collar-embroidery', name: 'Collar Embroidery', desc: 'Intricate hand embroidery detailed along the collar.' },
        { id: 'cuff-embroidery', name: 'Cuff Embroidery', desc: 'Handcrafted embroidery along the sleeve cuffs.' },
        { id: 'tonal-embroidery', name: 'Tonal Embroidery', desc: 'Subtle tone-on-tone embroidery across the fabric.' },
        { id: 'minimal-front-embroidery', name: 'Minimal Front Embroidery', desc: 'Understated embroidery on placket and chest.' },
        { id: 'statement-embroidery', name: 'Statement Embroidery', desc: 'Opulent regal embroidery across shoulders, chest, and front.' },
      ]
    }
  },

  // ── Bandhgala / Jodhpuri Suit (Direct) ──
  {
    id: 'bandhgala-jodhpuri',
    name: 'BANDHGALA / JODHPURI SUIT',
    category: 'ethnic',
    image: '/images/wedding-jodhpuri.jpg',
    shortDesc: 'Aristocratic closed-neck structured jacket with bespoke tailored trousers.',
    timeline: '14 - 18 Days',
    availableOptions: {
      jodhpuriStyles: [
        { id: 'classic-bandhgala', name: 'The Classic Bandhgala', desc: 'A timeless tailored jacket with a closed high collar, perfect for supreme formality.' },
        { id: 'asymmetric-jodhpuri', name: 'Asymmetric Jodhpuri', desc: 'A contemporary style with an overlapping, offset closure for a sleek, modern look.' },
        { id: 'closed-button-bandhgala', name: 'Closed Button Bandhgala', desc: 'A clean, seamless closed front with a standing collar, featuring a full hidden button placket with textured gold trim.' },
        { id: 'open-coat-jodhpuri', name: 'Open Coat Jodhpuri', desc: 'An open front variant, designed to be layered, showcasing an inner kurta and waistcoat with matching gold details.' },
      ],
      pockets: [
        { id: 'chest-flaps', name: 'Flap Pockets + Welt Chest', desc: 'Traditional structured Jodhpuri pocketing with clean welt chest pocket.' },
        { id: 'jetted-double', name: 'Double Jetted Pockets', desc: 'Ultra-clean formal minimalist lines with zero pocket flap bulk.' },
        { id: 'patch', name: 'Sartorial Patch Pockets', desc: 'Tactile heritage Royal Club aesthetic.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vents', desc: 'Two side vents — British-Indian bespoke standard providing fluid mobility.' },
        { id: 'single', name: 'Single Vent', desc: 'One central split — clean uninterrupted back drape.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Clean, flat front silhouette without pleats.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Single pleat for refined comfort and classic drape.' },
        { id: 'double-pleat', name: 'Double Pleat', desc: 'Double pleat offering generous comfort and classic style.' },
      ],
      trouserWaists: [
        { id: 'belt-loops', name: 'Belt Loops', desc: 'Classic waistband construction with traditional belt loops.' },
        { id: 'side-adjusters', name: 'Side Adjusters', desc: 'Tailored buckle side adjusters for a clean, beltless look.' },
        { id: 'extended-waistband', name: 'Extended Waistband', desc: 'Extended tab fastening for a sleek, contemporary front.' },
      ]
    }
  },
];
