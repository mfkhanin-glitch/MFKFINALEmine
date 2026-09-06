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
  {
    "id": "fab-mfk-fb-01",
    "refCode": "MFK-FB-01",
    "name": "Sovereign White & Brown Pinstripe Pure Linen",
    "collection": "suiting",
    "subCategory": "Executive Patterns",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-sovereign-white-and-brown-pinstripe-pure-linen-mfk-fb-01-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-sovereign-white-and-brown-pinstripe-pure-linen-mfk-fb-01-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Brown Pinstripe on Pure White. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "100% Pure European Linen",
    "origin": "Normandy, France",
    "weight": "265 GSM (Warm Season)",
    "pattern": "Brown Pinstripe on Pure White",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-02",
    "refCode": "MFK-FB-02",
    "name": "Classic Obsidian & White Fine Stripe Luxury Cotton",
    "collection": "suiting",
    "subCategory": "Executive Patterns",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-classic-obsidian-and-white-fine-stripe-luxury-cotton-mfk-fb-02-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-classic-obsidian-and-white-fine-stripe-luxury-cotton-mfk-fb-02-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Fine White Pin-Stripe on Obsidian Black. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "100% Giza Long-Staple Luxury Cotton",
    "origin": "Alexandria Mills",
    "weight": "260 GSM (All Season)",
    "pattern": "Fine White Pin-Stripe on Obsidian Black",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-03",
    "refCode": "MFK-FB-03",
    "name": "Midnight Navy & White Bengal Stripe Cotton",
    "collection": "suiting",
    "subCategory": "Executive Patterns",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-midnight-navy-and-white-bengal-stripe-cotton-mfk-fb-03-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-midnight-navy-and-white-bengal-stripe-cotton-mfk-fb-03-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Bengal Stripe on Deep Navy. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "100% Giza Long-Staple Luxury Cotton",
    "origin": "Alexandria Mills",
    "weight": "260 GSM (All Season)",
    "pattern": "Bengal Stripe on Deep Navy",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-04",
    "refCode": "MFK-FB-04",
    "name": "Anthracite Charcoal Shadow Pinstripe Worsted Wool",
    "collection": "suiting",
    "subCategory": "Chalkstripes & Flannels",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-anthracite-charcoal-shadow-pinstripe-worsted-wool-mfk-fb-04-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-anthracite-charcoal-shadow-pinstripe-worsted-wool-mfk-fb-04-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Shadow Pinstripe on Charcoal. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 140s Pure English Worsted Wool",
    "origin": "Yorkshire, England",
    "weight": "260 GSM (All Season)",
    "pattern": "Shadow Pinstripe on Charcoal",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "tuxedo",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-05",
    "refCode": "MFK-FB-05",
    "name": "Deep Midnight Navy & Black Glen Check Worsted",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-deep-midnight-navy-and-black-glen-check-worsted-mfk-fb-05-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-deep-midnight-navy-and-black-glen-check-worsted-mfk-fb-05-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Micro Glen Check on Deep Navy. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 140s Worsted Wool Blend",
    "origin": "Biella, Italy",
    "weight": "270 GSM (All Season)",
    "pattern": "Micro Glen Check on Deep Navy",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-06",
    "refCode": "MFK-FB-06",
    "name": "Imperial Royal Plum Dobby Textured Weave",
    "collection": "suiting",
    "subCategory": "Barathea Evening Weaves",
    "suitingOccasion": "party",
    "image": "/images/custom-tailoring/fabrics/mf-khan-imperial-royal-plum-dobby-textured-weave-mfk-fb-06-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-imperial-royal-plum-dobby-textured-weave-mfk-fb-06-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Micro-Dobby Geometric Weave. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Fine Wool & Mulberry Silk Dobby",
    "origin": "Como, Italy",
    "weight": "350 GSM (Evening Weight)",
    "pattern": "Micro-Dobby Geometric Weave",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "tuxedo",
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-07",
    "refCode": "MFK-FB-07",
    "name": "Classic Light Bronze Dobby Textured Suiting",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-classic-light-bronze-dobby-textured-suiting-mfk-fb-07-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-classic-light-bronze-dobby-textured-suiting-mfk-fb-07-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Textured Dobby Structure. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 130s Structured Wool & Cotton Blend",
    "origin": "Biella, Italy",
    "weight": "330 GSM (Structured Drape)",
    "pattern": "Textured Dobby Structure",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-08",
    "refCode": "MFK-FB-08",
    "name": "Signature Black & Chalk Stripe Super 130s Wool",
    "collection": "suiting",
    "subCategory": "Chalkstripes & Flannels",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-signature-black-and-chalk-stripe-super-130s-wool-mfk-fb-08-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-signature-black-and-chalk-stripe-super-130s-wool-mfk-fb-08-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Classic Banker Chalk Stripe. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 130s Pure Worsted Wool",
    "origin": "Huddersfield, England",
    "weight": "280 GSM (All Season)",
    "pattern": "Classic Banker Chalk Stripe",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-09",
    "refCode": "MFK-FB-09",
    "name": "Irish Coffee Brown Self-Check Super 130s Wool",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-irish-coffee-brown-self-check-super-130s-wool-mfk-fb-09-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-irish-coffee-brown-self-check-super-130s-wool-mfk-fb-09-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Tone-on-Tone Self Check. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 130s Pure Worsted Wool",
    "origin": "Huddersfield, England",
    "weight": "300 GSM (Structured Drape)",
    "pattern": "Tone-on-Tone Self Check",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-10",
    "refCode": "MFK-FB-10",
    "name": "Light Caramel Herringbone Super 140s Worsted Wool",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-light-caramel-herringbone-super-140s-worsted-wool-mfk-fb-10-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-light-caramel-herringbone-super-140s-worsted-wool-mfk-fb-10-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Subtle Herringbone Weave. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 140s Pure Worsted Wool",
    "origin": "Yorkshire, England",
    "weight": "300 GSM (All Season)",
    "pattern": "Subtle Herringbone Weave",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-11",
    "refCode": "MFK-FB-11",
    "name": "Light Worsted Grey Herringbone Weave Super 140s",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-light-worsted-grey-herringbone-weave-super-140s-mfk-fb-11-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-light-worsted-grey-herringbone-weave-super-140s-mfk-fb-11-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Micro Herringbone on Slate Grey. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 140s Pure Worsted Wool",
    "origin": "Yorkshire, England",
    "weight": "310 GSM (All Season)",
    "pattern": "Micro Herringbone on Slate Grey",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-12",
    "refCode": "MFK-FB-12",
    "name": "Dark Copper Brown Stretch Twill Super 140s",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-dark-copper-brown-stretch-twill-super-140s-mfk-fb-12-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-dark-copper-brown-stretch-twill-super-140s-mfk-fb-12-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Solid Diagonal Twill. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 140s Natural Stretch Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "330 GSM (Comfort Fit)",
    "pattern": "Solid Diagonal Twill",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-13",
    "refCode": "MFK-FB-13",
    "name": "Heritage Cream Solid Worsted Wool Super 150s",
    "collection": "suiting",
    "subCategory": "Super 150s Luxury Worsted",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-heritage-cream-solid-worsted-wool-super-150s-mfk-fb-13-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-heritage-cream-solid-worsted-wool-super-150s-mfk-fb-13-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Solid Pristine Cream Weave. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 150s Extra-Fine Australian Merino Wool",
    "origin": "Biella, Italy",
    "weight": "335 GSM (Dignitary Drape)",
    "pattern": "Solid Pristine Cream Weave",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "tuxedo",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-14",
    "refCode": "MFK-FB-14",
    "name": "Midnight Obsidian Black Micro-Jacquard Evening Weave",
    "collection": "suiting",
    "subCategory": "Barathea Evening Weaves",
    "suitingOccasion": "party",
    "image": "/images/custom-tailoring/fabrics/mf-khan-midnight-obsidian-black-micro-jacquard-evening-weave-mfk-fb-14-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-midnight-obsidian-black-micro-jacquard-evening-weave-mfk-fb-14-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Micro-Jacquard Diamond Relief. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 150s Wool & Mulberry Silk Jacquard",
    "origin": "Como, Italy",
    "weight": "300 GSM (Evening Gala)",
    "pattern": "Micro-Jacquard Diamond Relief",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "tuxedo",
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-15",
    "refCode": "MFK-FB-15",
    "name": "Aegean Navy Blue Self-Check Suiting",
    "collection": "suiting",
    "subCategory": "Executive Patterns",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-aegean-navy-blue-self-check-suiting-mfk-fb-15-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-aegean-navy-blue-self-check-suiting-mfk-fb-15-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Self Check on Aegean Blue. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Fine Worsted Blend with Silk Sheen",
    "origin": "Master Mills",
    "weight": "285 GSM (All Season)",
    "pattern": "Self Check on Aegean Blue",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-16",
    "refCode": "MFK-FB-16",
    "name": "Sandstone Desert Beige Textured Weave Suiting",
    "collection": "suiting",
    "subCategory": "Executive Patterns",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-sandstone-desert-beige-textured-weave-suiting-mfk-fb-16-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-sandstone-desert-beige-textured-weave-suiting-mfk-fb-16-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Micro Texture on Sand Beige. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Fine Textured All-Season Suiting Blend",
    "origin": "Master Mills",
    "weight": "275 GSM (Lightweight)",
    "pattern": "Micro Texture on Sand Beige",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-17",
    "refCode": "MFK-FB-17",
    "name": "Deep Pine Green Micro-Structure Suiting",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-deep-pine-green-micro-structure-suiting-mfk-fb-17-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-deep-pine-green-micro-structure-suiting-mfk-fb-17-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Structured Weave on Pine Green. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Micro-Structured All-Weather Suiting Blend",
    "origin": "Biella, Italy",
    "weight": "290 GSM (Structured)",
    "pattern": "Structured Weave on Pine Green",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-18",
    "refCode": "MFK-FB-18",
    "name": "Royal Deep Wine Solid Satin Suiting",
    "collection": "suiting",
    "subCategory": "Barathea Evening Weaves",
    "suitingOccasion": "party",
    "image": "/images/custom-tailoring/fabrics/mf-khan-royal-deep-wine-solid-satin-suiting-mfk-fb-18-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-royal-deep-wine-solid-satin-suiting-mfk-fb-18-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Solid Deep Wine with Satin Luster. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Satin-Finish Evening Suiting Blend",
    "origin": "Como, Italy",
    "weight": "310 GSM (Satin Sheen)",
    "pattern": "Solid Deep Wine with Satin Luster",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "tuxedo",
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-19",
    "refCode": "MFK-FB-19",
    "name": "Midnight Obsidian Solid Twill Worsted Super 140s",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-midnight-obsidian-solid-twill-worsted-super-140s-mfk-fb-19-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-midnight-obsidian-solid-twill-worsted-super-140s-mfk-fb-19-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Solid Steep Diagonal Twill. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 140s High-Twist Twill Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "270 GSM (All Season)",
    "pattern": "Solid Steep Diagonal Twill",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "tuxedo",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-20",
    "refCode": "MFK-FB-20",
    "name": "Silver Grey Solid Twill Worsted Super 140s",
    "collection": "suiting",
    "subCategory": "Italian Structured Wools",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-silver-grey-solid-twill-worsted-super-140s-mfk-fb-20-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-silver-grey-solid-twill-worsted-super-140s-mfk-fb-20-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Solid Twill on Silver Grey. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 140s High-Twist Twill Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "270 GSM (All Season)",
    "pattern": "Solid Twill on Silver Grey",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-21",
    "refCode": "MFK-FB-21",
    "name": "Deep Wine Solid Worsted Wool Super 150s",
    "collection": "suiting",
    "subCategory": "Super 150s Luxury Worsted",
    "suitingOccasion": "party",
    "image": "/images/custom-tailoring/fabrics/mf-khan-deep-wine-solid-worsted-wool-super-150s-mfk-fb-21-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-deep-wine-solid-worsted-wool-super-150s-mfk-fb-21-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Solid Deep Wine Weave. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 150s Fine Merino Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "260 GSM (Lightweight Luxury)",
    "pattern": "Solid Deep Wine Weave",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "tuxedo",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-22",
    "refCode": "MFK-FB-22",
    "name": "Deep Sea Green Solid Worsted Wool Super 150s",
    "collection": "suiting",
    "subCategory": "Super 150s Luxury Worsted",
    "suitingOccasion": "party",
    "image": "/images/custom-tailoring/fabrics/mf-khan-deep-sea-green-solid-worsted-wool-super-150s-mfk-fb-22-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-deep-sea-green-solid-worsted-wool-super-150s-mfk-fb-22-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Solid Emerald Sea Green. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 150s Fine Merino Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "270 GSM (All Season)",
    "pattern": "Solid Emerald Sea Green",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "tuxedo",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-23",
    "refCode": "MFK-FB-23",
    "name": "Irish Coffee Brown Self-Check Worsted Super 150s",
    "collection": "suiting",
    "subCategory": "Super 150s Luxury Worsted",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/fabrics/mf-khan-irish-coffee-brown-self-check-worsted-super-150s-mfk-fb-23-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-irish-coffee-brown-self-check-worsted-super-150s-mfk-fb-23-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Subtle Window Check on Coffee Brown. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 150s Fine Merino Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "270 GSM (All Season)",
    "pattern": "Subtle Window Check on Coffee Brown",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-24",
    "refCode": "MFK-FB-24",
    "name": "Warm Grey Self-Check Worsted Wool Super 150s",
    "collection": "suiting",
    "subCategory": "Super 150s Luxury Worsted",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-warm-grey-self-check-worsted-wool-super-150s-mfk-fb-24-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-warm-grey-self-check-worsted-wool-super-150s-mfk-fb-24-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Self Check on Warm Charcoal Grey. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 150s Fine Merino Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "270 GSM (All Season)",
    "pattern": "Self Check on Warm Charcoal Grey",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-mfk-fb-25",
    "refCode": "MFK-FB-25",
    "name": "Dark Sapphire Blue Self-Check Worsted Super 150s",
    "collection": "suiting",
    "subCategory": "Super 150s Luxury Worsted",
    "suitingOccasion": "formal",
    "image": "/images/custom-tailoring/fabrics/mf-khan-dark-sapphire-blue-self-check-worsted-super-150s-mfk-fb-25-vizag.jpg",
    "macroImage": "/images/custom-tailoring/fabrics/mf-khan-dark-sapphire-blue-self-check-worsted-super-150s-mfk-fb-25-vizag.jpg",
    "description": "Master-crafted bespoke suiting fabric featuring Self Check on Dark Sapphire Blue. Tailored with hand-canvassed chest piece, horsehair canvas, and precision hand finishing at the MF.Khan flagship atelier.",
    "composition": "Super 150s Fine Merino Worsted Wool",
    "origin": "Biella, Italy",
    "weight": "260 GSM (All Season)",
    "pattern": "Self Check on Dark Sapphire Blue",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "suit",
      "two-piece",
      "three-piece",
      "double-breasted",
      "bandhgala",
      "bandhgala-jodhpuri"
    ],
    "silhouetteSuitabilityNotes": {}
  },
  {
    "id": "fab-eth-01",
    "refCode": "ETH-201",
    "name": "RAW SILK BROCADE",
    "collection": "ethnic",
    "subCategory": "Varanasi Silk Brocades",
    "suitingOccasion": "both",
    "image": "/images/sherwani-collections.jpg",
    "macroImage": "/images/wedding-embroidery.jpg",
    "description": "Handwoven raw tussar silk with raised gold zari jaal patterns, creating majestic presence for grand weddings.",
    "composition": "100% Handloom Tussar Silk with Zari",
    "origin": "Varanasi, India",
    "weight": "380 GSM (Ceremonial Heavy)",
    "pattern": "Gold Zari Brocade",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "sherwani",
      "indo-western",
      "indo-western-3pc",
      "indo-western-classic"
    ],
    "silhouetteSuitabilityNotes": {
      "sherwani": "Traditional handloom gold zari jaal for regal groom wedding ceremonies.",
      "indo-western": "Rich brocade long coat paired with tailored fusion styling.",
      "indo-western-3pc": "Rich brocade long coat paired with solid inner silk kurta.",
      "indo-western-classic": "Imperial royal look for reception and sangeet night."
    }
  },
  {
    "id": "fab-eth-06",
    "refCode": "ETH-206",
    "name": "ANTIQUE CHAMPAGNE TISSUE BROCADE",
    "collection": "ethnic",
    "subCategory": "Varanasi Silk Brocades",
    "suitingOccasion": "both",
    "image": "/images/festive-sherwani.jpeg",
    "macroImage": "/images/wedding-embroidery.jpg",
    "description": "Subtle metallic champagne sheen that photographs magnificently in mandap and stage lighting.",
    "composition": "Pure Mulberry Silk with Metallic Weft",
    "origin": "Varanasi Looms",
    "weight": "350 GSM",
    "pattern": "Champagne Tissue Weave",
    "availability": "Limited Edition",
    "compatibleSilhouettes": [
      "sherwani"
    ],
    "silhouetteSuitabilityNotes": {
      "sherwani": "Subtle champagne gold tone tailored to photograph with radiant warmth under wedding illumination."
    }
  },
  {
    "id": "fab-eth-02",
    "refCode": "ETH-202",
    "name": "IVORY ZARDOZI VELVET",
    "collection": "ethnic",
    "subCategory": "Embroidered Micro-Velvets",
    "suitingOccasion": "both",
    "image": "/images/custom-tailoring/ethnic-fabrics-cover.jpg",
    "macroImage": "/images/handwork-lapel1.jpg",
    "description": "Micro-velvet base adorned with hand-beaded metallic zardozi and dabka embroidery on cuffs and collar.",
    "composition": "Silk Velvet with Metallic Dabka Work",
    "origin": "Kashmir Atelier",
    "weight": "420 GSM (Royal Wedding)",
    "pattern": "Embroidered Velvet",
    "availability": "Limited Edition",
    "compatibleSilhouettes": [
      "sherwani",
      "indo-western",
      "indo-western-3pc",
      "indo-western-classic"
    ],
    "silhouetteSuitabilityNotes": {
      "sherwani": "Silk velvet base with hand-beaded metallic dabka embroidery for royal groom attire.",
      "indo-western": "Velvet open jacket providing rich contrast over fine silk layers.",
      "indo-western-3pc": "Velvet open jacket providing rich contrast over fine silk layers.",
      "indo-western-classic": "Opulent ceremonial weight providing structured fall."
    }
  },
  {
    "id": "fab-eth-03",
    "refCode": "ETH-203",
    "name": "ROYAL JAMDANI JACQUARD",
    "collection": "ethnic",
    "subCategory": "Embossed Jacquards",
    "suitingOccasion": "both",
    "image": "/images/207 01.jpg",
    "macroImage": "/images/wedding-embroidery.jpg",
    "description": "Textured matte jacquard weave with self-embossed floral geometry, designed for Indo-Western and Bandhgala silhouettes.",
    "composition": "Silk-Cotton Blend Jacquard",
    "origin": "Bengal Handlooms",
    "weight": "290 GSM",
    "pattern": "Embossed Jacquard",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "indo-western",
      "indo-western-3pc",
      "indo-western-classic",
      "bandhgala-jodhpuri",
      "bandhgala"
    ],
    "silhouetteSuitabilityNotes": {
      "indo-western": "Matte floral geometry designed specifically for modern ceremonial fusion ensembles.",
      "indo-western-3pc": "Matte floral geometry designed specifically for open-coat layered silhouettes.",
      "indo-western-classic": "Breathable, structured fusion drape for groom and wedding attendees.",
      "bandhgala-jodhpuri": "Tone-on-tone matte embossing creates subtle regal elegance under chandelier lighting."
    }
  },
  {
    "id": "fab-eth-07",
    "refCode": "ETH-207",
    "name": "DEEP WINE EMBOSSED JACQUARD",
    "collection": "ethnic",
    "subCategory": "Embossed Jacquards",
    "suitingOccasion": "both",
    "image": "/images/wedding-embroidery.jpg",
    "macroImage": "/images/handwork-lapel1.jpg",
    "description": "Signature deep wine tone with intricate micro-damask relief, tailored for cocktail evenings and reception wear.",
    "composition": "Pure Silk & Fine Viscose Jacquard",
    "origin": "Artisanal Looms",
    "weight": "310 GSM",
    "pattern": "Micro Damask Relief",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "indo-western",
      "indo-western-3pc",
      "indo-western-classic",
      "bandhgala-jodhpuri",
      "bandhgala"
    ],
    "silhouetteSuitabilityNotes": {
      "indo-western": "Signature deep wine tone tailored to complement contrast inner layers and tailored trousers.",
      "indo-western-3pc": "Signature deep wine tone tailored to complement contrast inner kurtas and trousers.",
      "indo-western-classic": "Striking evening color for reception entrances.",
      "bandhgala-jodhpuri": "Custom closed-neck silhouette in deep celebratory wine."
    }
  },
  {
    "id": "fab-eth-04",
    "refCode": "ETH-204",
    "name": "BANARASI GOLD WEAVE",
    "collection": "ethnic",
    "subCategory": "Heritage Zari Weaves",
    "suitingOccasion": "both",
    "image": "/images/pattu-dhoti-2.png",
    "macroImage": "/images/wedding-embroidery.jpg",
    "description": "Heritage pure mulberry silk with real gold and silver border weft, ideal for ceremonial South Indian & North Indian weddings.",
    "composition": "100% Pure Mulberry Silk",
    "origin": "Kanchipuram & Banaras",
    "weight": "340 GSM",
    "pattern": "Traditional Zari Weave",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "sherwani"
    ],
    "silhouetteSuitabilityNotes": {
      "sherwani": "Pure mulberry silk with real gold border weft for timeless wedding grandeur."
    }
  },
  {
    "id": "fab-eth-05",
    "refCode": "ETH-205",
    "name": "MATTE CHARCOAL SILK LINEN",
    "collection": "ethnic",
    "subCategory": "Organic Silk-Linen Hybrids",
    "suitingOccasion": "both",
    "image": "/images/Arkive17june-1559 copy.jpg",
    "macroImage": "/images/fabric-silk.jpg",
    "description": "Understated organic silk-linen hybrid with subtle slub texture, ideal for minimalist sherwanis, bandhgalas, and Indo-Western.",
    "composition": "65% Silk, 35% Belgian Linen",
    "origin": "Bhagalpur, India",
    "weight": "260 GSM",
    "pattern": "Slub Texture",
    "availability": "In Stock",
    "compatibleSilhouettes": [
      "indo-western",
      "indo-western-3pc",
      "indo-western-classic",
      "bandhgala-jodhpuri",
      "sherwani",
      "bandhgala"
    ],
    "silhouetteSuitabilityNotes": {
      "indo-western": "Lightweight slub drape ideal for effortless movement during wedding celebrations.",
      "indo-western-3pc": "Lightweight slub drape ideal for effortless movement during sangeet and reception dances.",
      "indo-western-classic": "Contemporary minimalist fusion aesthetic.",
      "bandhgala-jodhpuri": "Understated textured elegance for daytime celebrations.",
      "sherwani": "Organic slub texture for contemporary, understated groom or family ceremonies."
    }
  }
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
