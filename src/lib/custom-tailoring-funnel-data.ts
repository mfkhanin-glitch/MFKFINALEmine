export type TailoringCollectionCategory = 'suiting' | 'ethnic';
export type SuitingOccasionChoice = 'formal' | 'party' | 'all';

export interface FunnelFabric {
  id: string;
  refCode: string;
  name: string;
  collection: TailoringCollectionCategory;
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
    pockets?: { id: string; name: string; desc: string }[];
    vents?: { id: string; name: string; desc: string }[];
    trousers?: { id: string; name: string; desc: string }[];
    collars?: { id: string; name: string; desc: string }[];
    frontClosures?: { id: string; name: string; desc: string }[];
    lengths?: { id: string; name: string; desc: string }[];
    embellishments?: { id: string; name: string; desc: string }[];
    buttons?: { id: string; name: string; desc: string }[];
  };
}

/* ─────────────────────────────────────────────────────────────
    1. FABRICS DATABASE
─────────────────────────────────────────────────────────────── */
export const FUNNEL_FABRICS: FunnelFabric[] = [
  // ── Suiting: Formal Wear Fabrics ──
  {
    id: 'fab-suit-01',
    refCode: 'ST-101',
    name: 'NAVY TEXTURE',
    collection: 'suiting',
    suitingOccasion: 'formal',
    image: '/images/fabric-wool.jpg',
    macroImage: '/images/handwork-lapel2.jpg',
    description: 'A refined micro-textured super 130s merino wool with high crease recovery and modern drape.',
    composition: '100% Super 130s Merino Wool',
    origin: 'Biella, Italy',
    weight: '275 GSM (All Season)',
    pattern: 'Micro Texture',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'three-piece', 'double-breasted', 'tuxedo', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-suit-02',
    refCode: 'ST-102',
    name: 'CHARCOAL PINSTRIPE',
    collection: 'suiting',
    suitingOccasion: 'formal',
    image: '/images/formals-suit.jpg',
    macroImage: '/images/handwork-notch.jpg',
    description: 'Classic British chalk stripe with an authoritative structured shoulder and natural stretch.',
    composition: '98% Wool, 2% Natural Stretch Elastane',
    origin: 'Huddersfield, England',
    weight: '310 GSM (Autumn/Winter)',
    pattern: 'Pinstripe',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'three-piece', 'double-breasted', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-suit-03',
    refCode: 'ST-103',
    name: 'ROYAL BLUE TWILL',
    collection: 'suiting',
    suitingOccasion: 'formal',
    image: '/images/blue-blazer.jpeg',
    macroImage: '/images/handwork-notch.jpg',
    description: 'Crisp diagonal twill weave offering natural elasticity and sharp lapel roll.',
    composition: '100% Super 120s Fine Wool',
    origin: 'Biella, Italy',
    weight: '265 GSM (All Climate)',
    pattern: 'Diagonal Twill',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'three-piece', 'double-breasted', 'bandhgala-jodhpuri']
  },

  // ── Suiting: Party Wear Fabrics ──
  {
    id: 'fab-suit-04',
    refCode: 'ST-104',
    name: 'MIDNIGHT BARATHEA TUXEDO',
    collection: 'suiting',
    suitingOccasion: 'party',
    image: '/images/fitting-slim.jpg',
    macroImage: '/images/fabric-wool.jpg',
    description: 'Dense, ultra-matte formal barathea weave designed specifically for black-tie galas and evening tuxedos.',
    composition: '100% Fine Worsted Wool with Silk Trim',
    origin: 'Yorkshire, England',
    weight: '340 GSM (Formal Evening)',
    pattern: 'Matte Barathea',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['tuxedo', 'double-breasted', 'three-piece', 'suit', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-suit-05',
    refCode: 'ST-105',
    name: 'ROYAL EMERALD VELVET',
    collection: 'suiting',
    suitingOccasion: 'party',
    image: '/images/fabric-velvet.jpg',
    macroImage: '/images/handwork-lapel1.jpg',
    description: 'Lustrous micro-cotton velvet with a plush pile for cocktail jackets, evening tuxedos, and party blazers.',
    composition: '100% Fine Cotton Velvet',
    origin: 'Como, Italy',
    weight: '360 GSM',
    pattern: 'Plush Velvet',
    availability: 'Reserve',
    compatibleSilhouettes: ['tuxedo', 'double-breasted', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-suit-06',
    refCode: 'ST-106',
    name: 'ITALIAN HOUNDSTOOTH FLANNEL',
    collection: 'suiting',
    suitingOccasion: 'both',
    image: '/images/executive-charcoal.png',
    macroImage: '/images/fabric-wool.jpg',
    description: 'Micro houndstooth flannel with rich depth of color, tailored for winter soirees, receptions, and executive blazers.',
    composition: '100% Pure Wool Flannel',
    origin: 'Biella, Italy',
    weight: '320 GSM',
    pattern: 'Micro Houndstooth',
    availability: 'In Stock',
    compatibleSilhouettes: ['suit', 'double-breasted', 'three-piece', 'bandhgala-jodhpuri']
  },

  // ── Ethnic Fabrics ──
  {
    id: 'fab-eth-01',
    refCode: 'ETH-201',
    name: 'RAW SILK BROCADE',
    collection: 'ethnic',
    image: '/images/sherwani-collections.jpg',
    macroImage: '/images/wedding-embroidery.jpg',
    description: 'Handwoven raw tussar silk with raised gold zari jaal patterns, creating majestic presence for grand weddings.',
    composition: '100% Handloom Tussar Silk with Zari',
    origin: 'Varanasi, India',
    weight: '380 GSM (Ceremonial Heavy)',
    pattern: 'Gold Zari Brocade',
    availability: 'In Stock',
    compatibleSilhouettes: ['sherwani', 'indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-eth-02',
    refCode: 'ETH-202',
    name: 'IVORY ZARDOZI VELVET',
    collection: 'ethnic',
    image: '/images/festive-sherwani.jpeg',
    macroImage: '/images/handwork-lapel1.jpg',
    description: 'Micro-velvet base adorned with hand-beaded metallic zardozi and dabka embroidery on cuffs and collar.',
    composition: 'Silk Velvet with Metallic Dabka Work',
    origin: 'Kashmir Atelier',
    weight: '420 GSM (Royal Wedding)',
    pattern: 'Embroidered Velvet',
    availability: 'Limited Edition',
    compatibleSilhouettes: ['sherwani', 'indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-eth-03',
    refCode: 'ETH-203',
    name: 'ROYAL JAMDANI JACQUARD',
    collection: 'ethnic',
    image: '/images/207 01.jpg',
    macroImage: '/images/wedding-embroidery.jpg',
    description: 'Textured matte jacquard weave with self-embossed floral geometry, designed for Indo-Western and Bandhgala silhouettes.',
    composition: 'Silk-Cotton Blend Jacquard',
    origin: 'Bengal Handlooms',
    weight: '290 GSM',
    pattern: 'Embossed Jacquard',
    availability: 'In Stock',
    compatibleSilhouettes: ['indo-western-3pc', 'indo-western-classic', 'sherwani', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-eth-04',
    refCode: 'ETH-204',
    name: 'BANARASI GOLD WEAVE',
    collection: 'ethnic',
    image: '/images/pattu-dhoti-2.png',
    macroImage: '/images/wedding-embroidery.jpg',
    description: 'Heritage pure mulberry silk with real gold and silver border weft, ideal for ceremonial South Indian & North Indian weddings.',
    composition: '100% Pure Mulberry Silk',
    origin: 'Kanchipuram & Banaras',
    weight: '340 GSM',
    pattern: 'Traditional Zari Weave',
    availability: 'In Stock',
    compatibleSilhouettes: ['sherwani', 'bandhgala-jodhpuri']
  },
  {
    id: 'fab-eth-05',
    refCode: 'ETH-205',
    name: 'MATTE CHARCOAL SILK LINEN',
    collection: 'ethnic',
    image: '/images/Arkive17june-1559 copy.jpg',
    macroImage: '/images/fabric-silk.jpg',
    description: 'Understated organic silk-linen hybrid with subtle slub texture, ideal for minimalist sherwanis, bandhgalas, and Indo-Western.',
    composition: '65% Silk, 35% Belgian Linen',
    origin: 'Bhagalpur, India',
    weight: '260 GSM',
    pattern: 'Slub Texture',
    availability: 'In Stock',
    compatibleSilhouettes: ['sherwani', 'indo-western-3pc', 'indo-western-classic', 'bandhgala-jodhpuri']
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
    title: 'Royal Sherwani',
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
        { id: 'peak-satin', name: 'Satin Peak Lapel', desc: 'Sharp, dramatic upward points.' },
      ],
      buttonConfigs: [
        { id: '1-button-satin', name: '1 Button Satin', desc: 'Classic black-tie standard.' },
        { id: 'double-breasted-satin', name: '4 × 1 DB Satin', desc: 'Formal evening grandeur.' },
      ],
      pockets: [
        { id: 'satin-jetted', name: 'Satin Jetted Pockets', desc: 'No flaps, pure silk jettings.' },
      ],
      vents: [
        { id: 'no-vent', name: 'No Vent', desc: 'Unbroken rear drape.' },
        { id: 'double', name: 'Double Vent', desc: 'Ease of movement.' },
      ],
      trousers: [
        { id: 'satin-braid', name: 'Side Satin Braid (Galon)', desc: 'Silk stripe along outer seam.' },
        { id: 'clean-edge', name: 'Clean Edge', desc: 'Understated matte finish.' },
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
      ],
      buttonConfigs: [
        { id: '2-button-vest', name: '2 Button Jacket + 5 Button Vest', desc: 'Balanced waistcoat exposure.' },
        { id: '1-button-db-vest', name: '1 Button Jacket + DB Vest', desc: 'Royal ceremonial depth.' },
      ],
      pockets: [
        { id: 'flap', name: 'Flap Pockets', desc: 'Structured.' },
        { id: 'jetted', name: 'Jetted Pockets', desc: 'Clean formal.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vent', desc: 'Side vents.' },
      ],
      trousers: [
        { id: 'flat-front', name: 'Flat Front', desc: 'Modern line.' },
        { id: 'single-pleat', name: 'Single Pleat', desc: 'Tailored drape.' },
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
        { id: 'standard-peak', name: 'Standard Peak', desc: 'Proportional modern peak.' },
      ],
      buttonConfigs: [
        { id: '6x2', name: '6 × 2 Button', desc: 'Classic authoritative double-breasted stance.' },
        { id: '6x1', name: '6 × 1 Button', desc: 'Low-fastening elongated silhouette.' },
        { id: '4x2', name: '4 × 2 Button', desc: 'Compact formal proportions.' },
      ],
      pockets: [
        { id: 'flap', name: 'Flap Pockets', desc: 'Traditional structure.' },
        { id: 'jetted', name: 'Jetted Pockets', desc: 'Ultra-clean formal finish.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vent', desc: 'Essential for double-breasted drape.' },
      ],
      trousers: [
        { id: 'double-pleat', name: 'Double Pleat', desc: 'Classic high-rise drape.' },
        { id: 'flat-front', name: 'Flat Front', desc: 'Modern tapered look.' },
      ]
    }
  },

  // ── Sherwani (Direct) ──
  {
    id: 'sherwani',
    name: 'ROYAL SHERWANI',
    category: 'ethnic',
    image: '/images/sherwani-collections.jpg',
    shortDesc: 'Traditional, structured and majestic ceremonial wedding groom attire.',
    timeline: '16 - 21 Days',
    availableOptions: {
      collars: [
        { id: 'mandarin', name: 'Mandarin Collar', desc: 'Traditional structured stand.' },
        { id: 'royal-high', name: 'Royal High Stand Collar', desc: 'Imperial height.' },
      ],
      frontClosures: [
        { id: 'buttoned', name: 'Exposed Button Placket', desc: 'Traditional brass/metallic buttons.' },
        { id: 'concealed', name: 'Concealed Placket', desc: 'Smooth front with jeweled hook.' },
        { id: 'asymmetric', name: 'Asymmetric Diagonal Wrap', desc: 'Cross-chest closure.' },
      ],
      lengths: [
        { id: 'knee', name: 'Knee Length', desc: 'Balanced traditional proportions.' },
        { id: 'long', name: 'Below Knee (Long)', desc: 'Dramatic regal length.' },
      ],
      embellishments: [
        { id: 'minimal-zari', name: 'Minimal Zari Collar & Cuffs', desc: 'Subtle elegance.' },
        { id: 'statement-jaal', name: 'All-Over Zardozi Jaal', desc: 'Intricate royal embroidery.' },
        { id: 'none', name: 'Pure Fabric Drape', desc: 'Focus on textile richness.' },
      ],
      buttons: [
        { id: 'brass-gold', name: 'Antique Brass & Gold', desc: 'Engraved crest buttons.' },
        { id: 'fabric-covered', name: 'Fabric Covered', desc: 'Tone-on-tone buttons.' },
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
        { id: 'classic-bandhgala', name: 'Classic Closed Mandarin Collar', desc: 'Seamless neck fitting.' },
      ],
      buttonConfigs: [
        { id: '5-button', name: '5 Button Front', desc: 'Traditional aristocratic stance.' },
      ],
      pockets: [
        { id: 'chest-flaps', name: 'Chest Pocket with Inset Flaps', desc: 'Symmetrical military precision.' },
        { id: 'jetted', name: 'Jetted Double Pockets', desc: 'Clean formal line.' },
      ],
      vents: [
        { id: 'double', name: 'Double Vent', desc: 'Clean drape over trousers.' },
        { id: 'single', name: 'Single Vent', desc: 'Center drape.' },
      ],
      trousers: [
        { id: 'tailored-slim', name: 'Tailored Slim Trouser', desc: 'Clean tapered fit.' },
        { id: 'jodhpuri-breech', name: 'Classic Jodhpuri Breeches', desc: 'Flared thigh with snug calf.' },
      ]
    }
  },
];
