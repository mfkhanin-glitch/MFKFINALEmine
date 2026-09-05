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
    collars?: { id: string; name: string; desc: string }[];
    frontClosures?: { id: string; name: string; desc: string }[];
    buttonStyles?: { id: string; name: string; desc: string }[];
    lengths?: { id: string; name: string; desc: string }[];
    embellishments?: { id: string; name: string; desc: string }[];
    buttons?: { id: string; name: string; desc: string }[];
    slits?: { id: string; name: string; desc: string }[];
  };
}

/* ─────────────────────────────────────────────────────────────
    1. FABRICS DATABASE (Strictly Curated per Silhouette)
─────────────────────────────────────────────────────────────── */
export const FUNNEL_FABRICS: FunnelFabric[] = [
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
    macroImage: '/images/handwork-canvas.jpg',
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
    macroImage: '/images/handwork-canvas.jpg',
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
    compatibleSilhouettes: ['sherwani', 'indo-western-3pc', 'indo-western-classic'],
    silhouetteSuitabilityNotes: {
      'sherwani': 'Traditional handloom gold zari jaal for regal groom wedding ceremonies.',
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
    compatibleSilhouettes: ['sherwani', 'indo-western-3pc', 'indo-western-classic'],
    silhouetteSuitabilityNotes: {
      'sherwani': 'Silk velvet base with hand-beaded metallic dabka embroidery for royal groom attire.',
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
    compatibleSilhouettes: ['indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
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
    compatibleSilhouettes: ['indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri'],
    silhouetteSuitabilityNotes: {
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
    compatibleSilhouettes: ['indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri', 'sherwani'],
    silhouetteSuitabilityNotes: {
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
    subtitle: 'Three-Piece Open Coat or Classic Fusion',
    image: '/images/indo-western-cover.jpg',
    hasSubCategories: true,
    subCategoryIds: ['indo-western-3pc', 'indo-western-classic'],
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
        { id: 'shawl-satin', name: 'Satin Shawl Lapel', desc: 'Smooth, unbroken curve of pure silk satin.' },
        { id: 'peak-satin', name: 'Satin Peak Lapel', desc: 'Sharp, dramatic upward points with silk facing.' },
        { id: 'wide-peak-satin', name: 'Wide Satin Peak', desc: 'Dramatic vintage Hollywood black-tie proportions.' },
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
        { id: 'no-vent', name: 'No Vent', desc: 'Unbroken rear drape for purist black-tie.' },
        { id: 'double', name: 'Double Vent', desc: 'Ease of movement with formal drape.' },
      ],
      trousers: [
        { id: 'satin-braid', name: 'Side Satin Braid (Galon)', desc: 'Silk satin stripe along outer side seam.' },
        { id: 'single-pleat', name: 'Single Pleat Tuxedo', desc: 'Tailored drape with tapered hem.' },
        { id: 'clean-edge', name: 'Clean Edge Flat Front', desc: 'Understated matte finish without braid.' },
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
        { id: 'double', name: 'Double Vent', desc: 'British elegance with superior mobility.' },
        { id: 'single', name: 'Single Vent', desc: 'Clean center back drape.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Slim, clean modern silhouette.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Comfortable drape with tapered hem.' },
        { id: 'double-pleat', name: 'Double Pleat', desc: 'High-waisted sartorial statement.' },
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
        { id: 'peak', name: 'Peak Lapel', desc: 'Commanding formal power.' },
        { id: 'notch', name: 'Notch Lapel', desc: 'Subtle, timeless balance.' },
        { id: 'wide-peak', name: 'Wide Peak', desc: 'Dramatic vintage British proportions.' },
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
        { id: 'double', name: 'Double Vent', desc: 'British elegance with superior mobility.' },
        { id: 'single', name: 'Single Vent', desc: 'Clean center back drape.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Slim clean modern silhouette.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Tailored drape with tapered hem.' },
        { id: 'double-pleat', name: 'Double Pleat', desc: 'High-waisted sartorial statement.' },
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
        { id: 'wide-peak', name: 'Wide Peak Lapel', desc: 'Broad, majestic sweeping lapel.' },
        { id: 'standard-peak', name: 'Standard Peak Lapel', desc: 'Proportional modern peak.' },
        { id: 'shawl', name: 'Shawl Collar', desc: 'Distinctive evening crossover character.' },
      ],
      buttonConfigs: [
        { id: '6x2', name: '6 × 2 Button', desc: 'Classic authoritative double-breasted stance.' },
        { id: '4x2', name: '4 × 2 Button', desc: 'Compact modern formal proportions.' },
      ],
      pockets: [
        { id: 'flap', name: 'Flap Pockets', desc: 'Traditional structured pocketing.' },
        { id: 'jetted', name: 'Jetted Pockets', desc: 'Ultra-clean formal finish.' },
        { id: 'patch', name: 'Patch Pockets', desc: 'Neapolitan casual sprezzatura.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vent', desc: 'Essential for double-breasted drape.' },
        { id: 'no-vent', name: 'No Vent', desc: 'Clean unbroken rear drape.' },
      ],
      trousers: [
        { id: 'double-pleat', name: 'Double Pleat', desc: 'Classic high-rise drape.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Balanced sartorial drape.' },
        { id: 'flat-front', name: 'Flat Front', desc: 'Modern tapered silhouette.' },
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
      collars: [
        { id: 'mandarin', name: 'Mandarin Stand Collar', desc: 'Traditional 1.25" structured upright collar for regal posture.' },
        { id: 'curved-mandarin', name: 'Curved Royal Collar', desc: 'Soft rounded front collar edges with refined zari border contour.' },
        { id: 'royal-high', name: 'Imperial High Stand Collar', desc: '1.75" majestic bandhgala neck commanding imperial presence.' },
      ],
      frontClosures: [
        { id: 'concealed-buttons', name: 'Concealed Buttons', desc: 'Clean, seamless front placket with hidden buttons.' },
        { id: 'visible-buttons', name: 'Visible Buttons', desc: 'Traditional straight row of refined exposed buttons.' },
        { id: 'front-open', name: 'Front Open', desc: 'Structured open-coat silhouette revealing a layered inner kurta.' },
      ],
      buttonStyles: [
        { id: 'matching-fabric', name: 'Matching Fabric', desc: 'Covered buttons finished in identical sherwani fabric.' },
        { id: 'metal', name: 'Metal', desc: 'Refined metallic buttons suitable for formal occasions.' },
        { id: 'embroidered', name: 'Embroidered', desc: 'Handcrafted ceremonial thread-embroidery buttons.' },
      ],
      lengths: [
        { id: 'length-below-knee', name: 'Classic Below-Knee Cut', desc: 'Traditional royal proportion falling 2" below knee for elongated stature.' },
        { id: 'length-knee', name: 'Knee-Length Achkan Cut', desc: 'Modern contemporary length tailored for crisp ceremonial movement.' },
        { id: 'length-flared', name: 'Anarkali Flared Gher Hem', desc: 'Regal Mughal flare from waist down for grand wedding groom presence.' },
      ],
      slits: [
        { id: 'slit-front-side', name: 'Front & Side Slits', desc: 'Traditional 3-slit architecture for fluid ceremonial strides.' },
        { id: 'slit-side-only', name: 'Side Slits Only', desc: 'Clean unbroken front drape with side vents for a sleek modern achkan line.' },
      ],
      trousers: [
        { id: 'churidar', name: 'Royal Silk Churidars', desc: 'Traditional gathered silk churidar with graceful stacked ankle pleats.' },
        { id: 'tailored-slim', name: 'Tailored Slim Trousers', desc: 'Modern straight-fit trousers with clean break for crossover elegance.' },
        { id: 'dhoti', name: 'Pleated Cowl Dhoti Pants', desc: 'Pre-stitched traditional dhoti drape offering majestic royal volume.' },
      ],
      embellishments: [
        { id: 'statement-jaal', name: 'All-Over Zardozi Jaal', desc: 'Rich hand-embroidered bullion and dabka work across the entire coat.' },
        { id: 'border-zari', name: 'Neckline, Cuff & Hem Borders', desc: 'Targeted royal border embroidery accentuating posture and frame.' },
        { id: 'pure-brocade', name: 'Pure Woven Silk Brocade', desc: 'Unembroidered luxury celebrating rich Banarasi / Raw Silk weave.' },
      ]
    }
  },

  // ── Indo-Western Sub-Categories ──
  {
    id: 'indo-western-3pc',
    name: '3-PIECE OPEN COAT INDO-WESTERN',
    category: 'ethnic',
    image: '/uploads/indo-western-1101.jpg',
    shortDesc: 'Layered ensemble with structured open long jacket, inner kurta/vest, and tailored trousers.',
    timeline: '14 - 18 Days',
    availableOptions: {
      collars: [
        { id: 'mandarin-open', name: 'Structured Open Mandarin', desc: 'Framed lapel stand.' },
        { id: 'shawl-mandarin', name: 'Shawl Mandarin Fusion', desc: 'Sleek curve.' },
      ],
      frontClosures: [
        { id: 'open-front', name: 'Open Front with Inner Vest', desc: 'Classic 3-piece layered model.' },
        { id: 'single-hook', name: 'Single Jeweled Fastener', desc: 'Understated closure.' },
      ],
      lengths: [
        { id: 'knee', name: 'Knee Length Coat', desc: 'Balanced royal height.' },
        { id: 'mid-thigh', name: 'Mid-Thigh Cut', desc: 'Modern compact posture.' },
      ],
      embellishments: [
        { id: 'collar-cuff', name: 'Embroidered Border & Cuffs', desc: 'Subtle zari accents.' },
        { id: 'textured-self', name: 'Rich Jacquard Self-Pattern', desc: 'Pure fabric luxury.' },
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
      collars: [
        { id: 'mandarin', name: 'Mandarin Stand', desc: 'Clean collar.' },
        { id: 'asymmetric-wrap', name: 'Asymmetric Cross Collar', desc: 'Modern geometric line.' },
      ],
      frontClosures: [
        { id: 'asymmetric-slit', name: 'Asymmetric Diagonal Fastening', desc: 'Modern cross closure.' },
        { id: 'center-concealed', name: 'Concealed Front + Studs', desc: 'Minimalist front.' },
      ],
      lengths: [
        { id: 'mid-thigh', name: 'Mid-Thigh Cut', desc: 'Contemporary posture.' },
        { id: 'knee', name: 'Knee Length', desc: 'Elongated silhouette.' },
      ],
      embellishments: [
        { id: 'chest-crest', name: 'Hand-Embroidered Pocket Crest', desc: 'Single pocket heraldry.' },
        { id: 'subtle-thread', name: 'Tone-on-Tone Piping', desc: 'Contrast satin piping.' },
      ]
    }
  },

  // ── Bandhgala / Jodhpuri Suit (Direct) ──
  {
    id: 'bandhgala-jodhpuri',
    name: 'BANDHGALA / JODHPURI SUIT',
    category: 'ethnic',
    image: '/images/wedding-jodhpuri.jpg',
    shortDesc: 'Aristocratic closed-neck structured jacket with tailored slim trousers or classic Jodhpuri breeches.',
    timeline: '14 - 18 Days',
    availableOptions: {
      collars: [
        { id: 'classic-mandarin', name: 'Classic Mandarin Collar', desc: 'Standard 1.25" upright stand collar for seamless royal poise.' },
        { id: 'curved-mandarin', name: 'Curved Italian Stand Collar', desc: 'Soft rounded front collar edges offering relaxed neck comfort.' },
        { id: 'high-regal-collar', name: 'Imperial High Collar', desc: '1.5" structured aristocratic stand collar commanding authority.' },
      ],
      buttonConfigs: [
        { id: '5-button-bandhgala', name: '5 Button Front Closure', desc: 'Traditional aristocratic Jodhpuri standard with crest buttons.' },
        { id: '6-button-high', name: '6 Button High Fastening', desc: 'Military-inspired closed stance for elongated upright posture.' },
      ],
      pockets: [
        { id: 'chest-flaps', name: 'Flap Pockets + Welt Chest', desc: 'Traditional structured Jodhpuri pocketing with clean welt chest pocket.' },
        { id: 'jetted-double', name: 'Double Jetted Pockets', desc: 'Ultra-clean formal minimalist lines with zero pocket flap bulk.' },
        { id: 'patch', name: 'Sartorial Patch Pockets', desc: 'Tactile heritage Royal Club aesthetic.' },
      ],
      vents: [
        { id: 'double', name: 'Double Side Vents', desc: 'British-Indian bespoke standard providing fluid mobility.' },
        { id: 'single', name: 'Single Center Vent', desc: 'Clean uninterrupted back drape.' },
      ],
      trousers: [
        { id: 'tailored-slim', name: 'Tailored Slim Trousers', desc: 'Contemporary straight cut with crisp crease and clean break.' },
        { id: 'jodhpuri-breech', name: 'Classic Jodhpuri Breeches', desc: 'Authentic flared upper thigh with snug calf buttoned closure.' },
        { id: 'single-pleat-formal', name: 'Pleated Heritage Trousers', desc: 'Comfortable high-rise drape tailored for ceremonial poise.' },
      ]
    }
  },
];
