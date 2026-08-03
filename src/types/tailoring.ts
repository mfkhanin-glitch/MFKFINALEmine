export type OccasionType = 
  | 'Wedding'
  | 'Reception'
  | 'Engagement'
  | 'Sangeet'
  | 'Cocktail'
  | 'Business'
  | 'Corporate'
  | 'Daily Wear'
  | 'Special Occasion';

export type GarmentType = 
  | 'Tuxedo Suit'
  | 'Three Piece Suit'
  | 'Jodhpuri Suit'
  | 'Sherwani'
  | 'Indo Western'
  | 'Bandhgala'
  | 'Blazer'
  | 'Double Breasted Suit'
  | 'Custom Trouser'
  | 'Custom Shirt';

export interface GarmentCollectionCard {
  id: string;
  name: GarmentType;
  category: 'Wedding Collection' | 'Ethnic Collection' | 'Formal Collection' | 'Trouser Collection' | 'Shirting Collection';
  image: string;
  shortDesc: string;
  timeline?: string;
  occasions: OccasionType[];
  slug: string;
}

export interface FabricItem {
  id: string;
  name: string;
  category: 'Wedding Suit Fabrics' | 'Formal Suit Fabrics' | 'Sherwani Fabrics' | 'Indo Western Fabrics' | 'Bandhgala Fabrics' | 'Trouser Fabrics' | 'Shirting Fabrics';
  image: string;
  zoomImages?: string[];
  description: string;
  composition: string;
  weight: string;
  season: 'All-Season' | 'Winter' | 'Summer' | 'Spring/Autumn' | 'Autumn/Winter';
  recommendedGarments: GarmentType[];
  color: string;
  pattern: 'Solid' | 'Herringbone' | 'Check' | 'Striped' | 'Textured' | 'Jacquard' | 'Embroidered';
  fabricType: string;
  availability: 'In Stock' | 'Limited Edition' | 'Made to Order';
  priceRange?: 'Essential' | 'Premium' | 'Master' | 'Exclusive Reserve';
  origin: string;
  suitableOccasions: OccasionType[];
}

export interface SuitCustomizationOptions {
  fit: 'Slim' | 'Tailored' | 'Classic';
  jacketStyle: 'Single Breasted' | 'Double Breasted';
  lapelStyle: 'Peak' | 'Notch' | 'Shawl';
  ventStyle: 'Single' | 'Double' | 'None';
  buttons: '1 Button' | '2 Button' | '3 Button' | '4 Button (DB)' | '6 Button (DB)';
  pocketStyle: 'Flap' | 'Jetted' | 'Patch' | 'Ticket Pocket';
  sleeveButtons: '3 Buttons' | '4 Buttons (Kissing)' | '4 Buttons (Functional)';
  liningColor: 'Matching Neutral' | 'Contrast Gold' | 'Burgundy Silk' | 'Patterned Jacquard';
  monogram?: string;
  trouserFit: 'Slim' | 'Tailored' | 'Classic';
  trouserPleats: 'Flat Front' | 'Single Pleat' | 'Double Pleat';
  trouserAdjusters: 'Side Adjusters' | 'Belt Loops' | 'Side Adjusters + Belt Loops';
  trouserHem: 'Clean Finish' | 'Turn Ups (Cuffs)';
}

export interface SherwaniCustomizationOptions {
  collarStyle: 'Mandarin Collar' | 'Royal High Collar' | 'Overlap Bandhgala Collar';
  length: 'Knee Length' | 'Below Knee' | 'Asymmetric Cut';
  embroidery: 'Minimalist Threadwork' | 'Heavy Zardozi' | 'Tone-on-Tone Hand Embroidery' | 'None';
  buttons: 'Gold Metallic' | 'Antique Brass' | 'Fabric Covered' | 'Jeweled Buttons';
  stole: 'Matching Stole' | 'Contrast Silk Stole' | 'Velvet Stole' | 'None';
  dupatta: 'Zari Border Dupatta' | 'Organza Stole' | 'None';
  safa: 'Matching Turban Safa' | 'Contrast Silk Safa' | 'None';
  footwear: 'Matching Mojris Required' | 'Not Required';
}

export interface IndoWesternCustomizationOptions {
  collar: 'Mandarin' | 'Asymmetric Collar' | 'Open Lapel';
  length: 'Mid-Thigh' | 'Knee Length' | 'Short Jacket Cut';
  embroidery: 'Chest Crest' | 'Sleeve Detailing' | 'Tone-on-Tone' | 'None';
  layering: 'Draped Inner Shirt' | 'Kurta Layer' | 'Standard Vest Layer';
  buttons: 'Asymmetric Button Line' | 'Center Placket' | 'Concealed Zip & Metallic Buttons';
  accessories: 'Pocket Square' | 'Brooch Pin' | 'None';
}

export interface ShirtCustomizationOptions {
  fit: 'Slim Fit' | 'Tailored Fit' | 'Classic Comfort';
  collar: 'Cutaway' | 'Spread' | 'Button Down' | 'Mandarin / Bandhgala' | 'Tuxedo Wingtip';
  cuff: 'Single Button' | 'Double Button' | 'French Cuff (Cufflinks)';
  pocket: 'No Pocket' | 'Single Left Pocket';
  monogram?: string;
  contrastDetails: 'White Collar & Cuff' | 'Contrast Inner Placket' | 'None';
}

export interface TrouserCustomizationOptions {
  fit: 'Slim' | 'Tailored' | 'Relaxed Classic';
  pleats: 'Flat Front' | 'Single Pleat' | 'Double Pleat';
  sideAdjusters: 'Side Adjusters (No Belt Loops)' | 'Belt Loops Only' | 'Elasticated Comfort Back';
  hemFinish: 'Plain Hem' | '1.5" Turn Up Cuffs';
}

export type CustomizationData = 
  | { type: 'Suit'; options: SuitCustomizationOptions }
  | { type: 'Sherwani'; options: SherwaniCustomizationOptions }
  | { type: 'IndoWestern'; options: IndoWesternCustomizationOptions }
  | { type: 'Shirt'; options: ShirtCustomizationOptions }
  | { type: 'Trouser'; options: TrouserCustomizationOptions };

export interface MeasurementOptionChoice {
  type: 'showroom' | 'existing' | 'assistance';
  manualDetails?: {
    chest?: string;
    waist?: string;
    hips?: string;
    shoulder?: string;
    sleeveLength?: string;
    jacketLength?: string;
    trouserWaist?: string;
    trouserLength?: string;
    neck?: string;
    height?: string;
    weight?: string;
  };
  fileUrl?: string;
  fileName?: string;
  notes?: string;
}

export interface TailoringEnquirySubmission {
  id?: string;
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  eventDate?: string;
  occasion: OccasionType;
  preferredContactMethod: 'WhatsApp' | 'Phone Call' | 'Email';
  preferredAppointmentDate?: string;
  additionalNotes?: string;
  referenceFiles?: string[];
  
  // Funnel steps selections
  selectedCollection?: GarmentCollectionCard;
  selectedFabric?: FabricItem;
  customization?: CustomizationData;
  inspirationImages?: string[];
  specialRequests?: string;
  measurementChoice?: MeasurementOptionChoice;
  
  submissionDate?: string;
  leadStatus?: 'New Enquiry' | 'Consultant Assigned' | 'Fitting Scheduled' | 'In Production' | 'Completed';
}
