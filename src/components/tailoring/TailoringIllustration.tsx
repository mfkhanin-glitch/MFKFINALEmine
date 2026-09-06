import React from 'react';

export interface TailoringIllustrationProps {
  type: string;
  category?: 'lapel' | 'button' | 'pocket' | 'vent' | 'trouser' | 'collar' | 'closure' | 'waistcoat' | 'length' | 'embellishment' | 'slit' | 'trouserWaist' | 'jodhpuriStyle';
  className?: string;
  isHighlighted?: boolean;
}

// Master reference images cropped directly from the uploaded reference infographic
const REALISTIC_IMAGE_MAP: Record<string, string> = {
  // Waistcoats
  'waistcoat-vneck': '/images/tailoring/waistcoat-vneck.jpg',
  '5-button v-neck waistcoat': '/images/tailoring/waistcoat-vneck.jpg',
  '5-button-vneck-waistcoat': '/images/tailoring/waistcoat-vneck.jpg',
  'v-neck waistcoat': '/images/tailoring/waistcoat-vneck.jpg',
  'v neck waistcoat': '/images/tailoring/waistcoat-vneck.jpg',
  'sb-vneck': '/images/tailoring/waistcoat-vneck.jpg',
  'waistcoat-db': '/images/tailoring/waistcoat-db.jpg',
  '6 × 3 double breasted waistcoat': '/images/tailoring/waistcoat-db.jpg',
  '6x3 double breasted waistcoat': '/images/tailoring/waistcoat-db.jpg',
  '6x3-double-breasted-waistcoat': '/images/tailoring/waistcoat-db.jpg',
  'double breasted waistcoat': '/images/tailoring/waistcoat-db.jpg',
  'double-breasted waistcoat': '/images/tailoring/waistcoat-db.jpg',
  'db waistcoat': '/images/tailoring/waistcoat-db.jpg',
  'waistcoat-horseshoe': '/images/tailoring/waistcoat-horseshoe.jpg',
  'horseshoe scoop waistcoat': '/images/tailoring/waistcoat-horseshoe.jpg',
  'horseshoe-scoop-waistcoat': '/images/tailoring/waistcoat-horseshoe.jpg',
  'horseshoe waistcoat': '/images/tailoring/waistcoat-horseshoe.jpg',
  'scoop waistcoat': '/images/tailoring/waistcoat-horseshoe.jpg',
  'u-neck waistcoat': '/images/tailoring/waistcoat-horseshoe.jpg',

  // Lapels
  'notch': '/images/tailoring/lapel-notch.jpg',
  'notch lapel': '/images/tailoring/lapel-notch.jpg',
  'peak': '/images/tailoring/lapel-peak.jpg',
  'peak lapel': '/images/tailoring/lapel-peak.jpg',
  'peak-satin': '/images/tailoring/lapel-peak-satin.jpg',
  'satin peak lapel': '/images/tailoring/lapel-peak-satin.jpg',
  'satin-peak': '/images/tailoring/lapel-peak-satin.jpg',
  'satin peak': '/images/tailoring/lapel-peak-satin.jpg',
  'tuxedo-peak': '/images/tailoring/lapel-peak-satin.jpg',
  'tuxedo peak': '/images/tailoring/lapel-peak-satin.jpg',
  'wide-peak': '/images/tailoring/lapel-wide-peak.jpg',
  'wide peak': '/images/tailoring/lapel-wide-peak.jpg',
  'wide-peak-satin': '/images/tailoring/lapel-wide-peak.jpg',
  'wide peak lapel': '/images/tailoring/lapel-wide-peak.jpg',
  'wide satin peak': '/images/tailoring/lapel-wide-peak.jpg',
  'standard-peak': '/images/tailoring/lapel-peak.jpg',
  'standard peak': '/images/tailoring/lapel-peak.jpg',
  'standard peak lapel': '/images/tailoring/lapel-peak.jpg',
  'shawl': '/images/tailoring/lapel-shawl.jpg',
  'shawl collar': '/images/tailoring/lapel-shawl.jpg',
  'shawl-collar': '/images/tailoring/lapel-shawl.jpg',
  'shawl-satin': '/images/tailoring/lapel-shawl-satin.jpg',
  'satin-shawl': '/images/tailoring/lapel-shawl-satin.jpg',
  'satin shawl lapel': '/images/tailoring/lapel-shawl-satin.jpg',
  'satin shawl': '/images/tailoring/lapel-shawl-satin.jpg',
  'tuxedo-shawl': '/images/tailoring/lapel-shawl-satin.jpg',
  'tuxedo shawl': '/images/tailoring/lapel-shawl-satin.jpg',

  // Three Piece Suit Lapels (Jacket with Waistcoat visible)
  'notch-3pc': '/images/tailoring/lapel-notch-3pc.jpg',
  'notch lapel 3pc': '/images/tailoring/lapel-notch-3pc.jpg',
  'peak-3pc': '/images/tailoring/lapel-peak-3pc.jpg',
  'peak lapel 3pc': '/images/tailoring/lapel-peak-3pc.jpg',
  'wide-peak-3pc': '/images/tailoring/lapel-wide-peak-3pc.jpg',
  'wide peak lapel 3pc': '/images/tailoring/lapel-wide-peak-3pc.jpg',
  'wide peak 3pc': '/images/tailoring/lapel-wide-peak-3pc.jpg',
  'shawl-3pc': '/images/tailoring/lapel-shawl-3pc.jpg',
  'shawl lapel 3pc': '/images/tailoring/lapel-shawl-3pc.jpg',
  'shawl 3pc': '/images/tailoring/lapel-shawl-3pc.jpg',

  // Double Breasted Lapels
  'db-peak': '/images/tailoring/lapel-db-peak.jpg',
  'peak-db': '/images/tailoring/lapel-db-peak.jpg',
  'db peak': '/images/tailoring/lapel-db-peak.jpg',
  'double-breasted-peak': '/images/tailoring/lapel-db-peak.jpg',
  'double breasted peak': '/images/tailoring/lapel-db-peak.jpg',
  'db-shawl': '/images/tailoring/lapel-db-shawl.jpg',
  'shawl-db': '/images/tailoring/lapel-db-shawl.jpg',
  'db shawl': '/images/tailoring/lapel-db-shawl.jpg',
  'double-breasted-shawl': '/images/tailoring/lapel-db-shawl.jpg',
  'double breasted shawl': '/images/tailoring/lapel-db-shawl.jpg',

  // Jodhpuri / Bandhgala Silhouette Styles
  'classic-bandhgala': '/images/tailoring/jodhpuri-classic.jpg',
  'the-classic-bandhgala': '/images/tailoring/jodhpuri-classic.jpg',
  'the classic bandhgala': '/images/tailoring/jodhpuri-classic.jpg',
  'classic bandhgala': '/images/tailoring/jodhpuri-classic.jpg',
  '1. the classic bandhgala': '/images/tailoring/jodhpuri-classic.jpg',
  'asymmetric-jodhpuri': '/images/tailoring/jodhpuri-asymmetric.jpg',
  'asymmetric jodhpuri': '/images/tailoring/jodhpuri-asymmetric.jpg',
  '2. asymmetric jodhpuri': '/images/tailoring/jodhpuri-asymmetric.jpg',
  'closed-button-bandhgala': '/images/tailoring/jodhpuri-closed.jpg',
  'closed button bandhgala': '/images/tailoring/jodhpuri-closed.jpg',
  'closed-bandhgala': '/images/tailoring/jodhpuri-closed.jpg',
  'closed bandhgala': '/images/tailoring/jodhpuri-closed.jpg',
  'open-coat-jodhpuri': '/images/tailoring/jodhpuri-open.jpg',
  'open coat jodhpuri': '/images/tailoring/jodhpuri-open.jpg',
  'open-jodhpuri': '/images/tailoring/jodhpuri-open.jpg',
  'open jodhpuri': '/images/tailoring/jodhpuri-open.jpg',

  // Buttons
  '2-button': '/images/tailoring/button-2.jpg',
  '2 button': '/images/tailoring/button-2.jpg',
  '2-button-satin': '/images/tailoring/button-2.jpg',
  '2 button satin': '/images/tailoring/button-2.jpg',
  '2-button satin': '/images/tailoring/button-2.jpg',
  '1-button': '/images/tailoring/button-1.jpg',
  '1 button': '/images/tailoring/button-1.jpg',
  '1-button-satin': '/images/tailoring/button-1.jpg',
  'double-breasted-satin': '/images/tailoring/button-db-satin.jpg',
  '4 × 1 db satin': '/images/tailoring/button-db-satin.jpg',
  '4x1 db satin': '/images/tailoring/button-db-satin.jpg',
  '4x1-db-satin': '/images/tailoring/button-db-satin.jpg',
  '2-button-vest': '/images/tailoring/button-2.jpg',
  '2 button jacket + 5 button vest': '/images/tailoring/button-2.jpg',
  '1-button-db-vest': '/images/tailoring/button-db-satin.jpg',
  '1 button jacket + db vest': '/images/tailoring/button-db-satin.jpg',
  '6x2': '/images/tailoring/button-db-6x2.jpg',
  '6 × 2 button': '/images/tailoring/button-db-6x2.jpg',
  '6x2 button': '/images/tailoring/button-db-6x2.jpg',
  '6x2 configuration': '/images/tailoring/button-db-6x2.jpg',
  '6 × 2 configuration': '/images/tailoring/button-db-6x2.jpg',
  '6x2-configuration': '/images/tailoring/button-db-6x2.jpg',
  '1. 6x2 configuration (formal standard)': '/images/tailoring/button-db-6x2.jpg',
  '6x1': '/images/tailoring/button-db-satin.jpg',
  '6 × 1 button': '/images/tailoring/button-db-satin.jpg',
  '4x2': '/images/tailoring/button-db-4x2.jpg',
  '4 × 2 button': '/images/tailoring/button-db-4x2.jpg',
  '4x2 button': '/images/tailoring/button-db-4x2.jpg',
  '4x2 configuration': '/images/tailoring/button-db-4x2.jpg',
  '4 × 2 configuration': '/images/tailoring/button-db-4x2.jpg',
  '4x2-configuration': '/images/tailoring/button-db-4x2.jpg',
  '3. 4x2 configuration (vintage/reduced)': '/images/tailoring/button-db-4x2.jpg',

  // Pockets
  'flap': '/images/tailoring/pocket-flap.jpg',
  'flap pockets': '/images/tailoring/pocket-flap.jpg',
  'traditional structured british flap pockets': '/images/tailoring/pocket-flap.jpg',
  'traditional structured pocketing': '/images/tailoring/pocket-flap.jpg',
  'satin-flap': '/images/tailoring/pocket-flap.jpg',
  'satin flap': '/images/tailoring/pocket-flap.jpg',
  'satin flap pockets': '/images/tailoring/pocket-flap.jpg',
  'jetted': '/images/tailoring/pocket-jetted.jpg',
  'jetted pockets': '/images/tailoring/pocket-jetted.jpg',
  'clean formal lines': '/images/tailoring/pocket-jetted.jpg',
  'ultra-clean formal finish': '/images/tailoring/pocket-jetted.jpg',
  'satin-jetted': '/images/tailoring/pocket-jetted.jpg',
  'satin jetted': '/images/tailoring/pocket-jetted.jpg',
  'satin jetted pockets': '/images/tailoring/pocket-jetted.jpg',
  'patch': '/images/tailoring/pocket-patch.jpg',
  'patch pockets': '/images/tailoring/pocket-patch.jpg',
  'satin patch': '/images/tailoring/pocket-patch.jpg',
  'satin patch pockets': '/images/tailoring/pocket-patch.jpg',
  'neapolitan casual sprezzatura': '/images/tailoring/pocket-patch.jpg',
  'tactile heritage country aesthetic': '/images/tailoring/pocket-patch.jpg',

  // Vents
  'double': '/images/tailoring/vent-double.jpg',
  'double vent': '/images/tailoring/vent-double.jpg',
  'double vents': '/images/tailoring/vent-double.jpg',
  'double side vents': '/images/tailoring/vent-double.jpg',
  'side vents': '/images/tailoring/vent-double.jpg',
  'double vents (side vents)': '/images/tailoring/vent-double.jpg',
  '2. double vents (side vents)': '/images/tailoring/vent-double.jpg',
  'single': '/images/tailoring/vent-single.jpg',
  'single vent': '/images/tailoring/vent-single.jpg',
  'single vents': '/images/tailoring/vent-single.jpg',
  'single center vent': '/images/tailoring/vent-single.jpg',
  'single central vent': '/images/tailoring/vent-single.jpg',
  'central vent': '/images/tailoring/vent-single.jpg',
  'single vent (central vent)': '/images/tailoring/vent-single.jpg',
  '1. single vent (central vent)': '/images/tailoring/vent-single.jpg',
  'no-vent': '/images/tailoring/vent-no-vent.jpg',
  'no vent': '/images/tailoring/vent-no-vent.jpg',
  'no vents': '/images/tailoring/vent-no-vent.jpg',
  'no-vent (closed back)': '/images/tailoring/vent-no-vent.jpg',
  'no vent (closed back)': '/images/tailoring/vent-no-vent.jpg',
  'no vent closed back': '/images/tailoring/vent-no-vent.jpg',
  'closed back': '/images/tailoring/vent-no-vent.jpg',
  '3. no vent (closed back)': '/images/tailoring/vent-no-vent.jpg',

  // Collars
  'classic-mandarin': '/images/tailoring/collar-mandarin.jpg',
  'mandarin collar': '/images/tailoring/collar-mandarin.jpg',
  'classic mandarin collar': '/images/tailoring/collar-mandarin.jpg',
  'classic closed mandarin collar': '/images/tailoring/collar-mandarin.jpg',
  'mandarin': '/images/tailoring/collar-mandarin.jpg',
  'curved-mandarin': '/images/tailoring/collar-curved.jpg',
  'curved italian stand collar': '/images/tailoring/collar-curved.jpg',
  'curved stand collar': '/images/tailoring/collar-curved.jpg',
  'high-regal-collar': '/images/tailoring/collar-high.jpg',
  'imperial high collar': '/images/tailoring/collar-high.jpg',
  'royal high stand collar': '/images/tailoring/collar-high.jpg',
  'imperial high bandhgala collar': '/images/tailoring/collar-high.jpg',
  'royal-high': '/images/tailoring/collar-high.jpg',

  // Bandhgala Buttons
  '5-button': '/images/tailoring/button-5-bandhgala.jpg',
  '5 button front': '/images/tailoring/button-5-bandhgala.jpg',
  '5 button front closure': '/images/tailoring/button-5-bandhgala.jpg',
  '5-button-bandhgala': '/images/tailoring/button-5-bandhgala.jpg',
  '6-button-high': '/images/tailoring/button-6-bandhgala.jpg',
  '6 button high fastening': '/images/tailoring/button-6-bandhgala.jpg',

  // Pockets
  'chest-flaps': '/images/tailoring/pocket-flap.jpg',
  'chest pocket with inset flaps': '/images/tailoring/pocket-flap.jpg',
  'flap pockets + welt chest': '/images/tailoring/pocket-flap.jpg',
  'jetted-double': '/images/tailoring/pocket-jetted.jpg',
  'jetted double pockets': '/images/tailoring/pocket-jetted.jpg',
  'double jetted pockets': '/images/tailoring/pocket-jetted.jpg',
  'slanted-flaps': '/images/tailoring/pocket-patch.jpg',
  'slanted flap pockets': '/images/tailoring/pocket-patch.jpg',
  'sartorial patch pockets': '/images/tailoring/pocket-patch.jpg',

  // Trousers & Breeches (Trouser Style)
  'tailored-slim': '/images/tailoring/trouser-flat-front.jpg',
  'tailored slim trouser': '/images/tailoring/trouser-flat-front.jpg',
  'tailored slim trousers': '/images/tailoring/trouser-flat-front.jpg',
  'jodhpuri-breech': '/images/tailoring/trouser-breeches.jpg',
  'classic jodhpuri breeches': '/images/tailoring/trouser-breeches.jpg',
  'jodhpuri breeches': '/images/tailoring/trouser-breeches.jpg',
  'single-pleat-formal': '/images/tailoring/trouser-single-pleat.jpg',
  'pleated heritage trousers': '/images/tailoring/trouser-single-pleat.jpg',
  'pleated heritage trouser': '/images/tailoring/trouser-single-pleat.jpg',
  'single pleat formal': '/images/tailoring/trouser-single-pleat.jpg',
  'single-pleat': '/images/tailoring/trouser-single-pleat.jpg',
  'single pleat': '/images/tailoring/trouser-single-pleat.jpg',
  'single pleat trouser': '/images/tailoring/trouser-single-pleat.jpg',
  'single pleat trousers': '/images/tailoring/trouser-single-pleat.jpg',
  'single-pleat-trouser': '/images/tailoring/trouser-single-pleat.jpg',
  'single-pleat-trousers': '/images/tailoring/trouser-single-pleat.jpg',
  'single pleat tuxedo': '/images/tailoring/trouser-single-pleat.jpg',
  'flat-front': '/images/tailoring/trouser-flat-front.jpg',
  'flat front': '/images/tailoring/trouser-flat-front.jpg',
  'clean-edge': '/images/tailoring/trouser-flat-front.jpg',
  'clean edge': '/images/tailoring/trouser-flat-front.jpg',
  'clean edge flat front': '/images/tailoring/trouser-flat-front.jpg',
  'clean-edge-flat-front': '/images/tailoring/trouser-flat-front.jpg',
  'satin-braid': '/images/tailoring/trouser-satin-braid.jpg',
  'side satin braid (galon)': '/images/tailoring/trouser-satin-braid.jpg',
  'double-pleat': '/images/tailoring/trouser-double-pleat.jpg',
  'double pleat': '/images/tailoring/trouser-double-pleat.jpg',

  // Trouser Waistbands
  'belt-loops': '/images/tailoring/trouser-waist-belt-loops.jpg',
  'belt loops': '/images/tailoring/trouser-waist-belt-loops.jpg',
  'belt-loop': '/images/tailoring/trouser-waist-belt-loops.jpg',
  'side-adjusters': '/images/tailoring/trouser-waist-side-adjusters.jpg',
  'side adjusters': '/images/tailoring/trouser-waist-side-adjusters.jpg',
  'side-adjuster': '/images/tailoring/trouser-waist-side-adjusters.jpg',
  'extended-waistband': '/images/tailoring/trouser-waist-extended.jpg',
  'extended waistband': '/images/tailoring/trouser-waist-extended.jpg',
  'extended-waist': '/images/tailoring/trouser-waist-extended.jpg',

  // Sherwani Front / Closure (Cropped directly from Master Reference Image)
  'concealed-buttons': '/images/tailoring/sherwani-concealed-buttons.jpg',
  'concealed buttons': '/images/tailoring/sherwani-concealed-buttons.jpg',
  'visible-buttons': '/images/tailoring/sherwani-visible-buttons.jpg',
  'visible buttons': '/images/tailoring/sherwani-visible-buttons.jpg',
  'front-open': '/images/tailoring/sherwani-front-open.jpg',
  'front open': '/images/tailoring/sherwani-front-open.jpg',

  // Sherwani Button Styles (Cropped directly from Master Reference Image)
  'matching-fabric': '/images/tailoring/sherwani-button-matching-fabric.jpg',
  'matching fabric': '/images/tailoring/sherwani-button-matching-fabric.jpg',
  'metal': '/images/tailoring/sherwani-button-metal.jpg',
  'premium metal': '/images/tailoring/sherwani-button-metal.jpg',
  'embroidered': '/images/tailoring/sherwani-button-embroidered.jpg',
  'handcrafted embroidered': '/images/tailoring/sherwani-button-embroidered.jpg',

  // Indo-Western Front / Closure (Cropped directly from Master Reference Image)
  'centre-button-closure': '/images/tailoring/indo-western-centre-button.jpg',
  'centre button closure': '/images/tailoring/indo-western-centre-button.jpg',
  'center-button-closure': '/images/tailoring/indo-western-centre-button.jpg',
  'center button closure': '/images/tailoring/indo-western-centre-button.jpg',
  'concealed-closure': '/images/tailoring/indo-western-concealed-closure.jpg',
  'concealed closure': '/images/tailoring/indo-western-concealed-closure.jpg',
  'asymmetric-offset-closure': '/images/tailoring/indo-western-asymmetric-closure.jpg',
  'asymmetric / offset closure': '/images/tailoring/indo-western-asymmetric-closure.jpg',
  'asymmetric offset closure': '/images/tailoring/indo-western-asymmetric-closure.jpg',
  'asymmetric closure': '/images/tailoring/indo-western-asymmetric-closure.jpg',
  'asymmetric-diagonal': '/images/tailoring/indo-western-asymmetric-closure.jpg',
  'front-open-indowestern': '/images/tailoring/indo-western-open-front.jpg',
  'front open indowestern': '/images/tailoring/indo-western-open-front.jpg',
  'open-front-layered': '/images/tailoring/indo-western-open-front.jpg',
  'open front / layered': '/images/tailoring/indo-western-open-front.jpg',
  'open front layered': '/images/tailoring/indo-western-open-front.jpg',
  '03 — front open': '/images/tailoring/indo-western-open-front.jpg',
  '03 - front open': '/images/tailoring/indo-western-open-front.jpg',

  // Indo-Western Collar (Cropped directly from Master Reference Image)
  'band-collar': '/images/tailoring/indo-western-band-collar.jpg',
  'band collar': '/images/tailoring/indo-western-band-collar.jpg',
  'high-band-collar': '/images/tailoring/indo-western-high-band-collar.jpg',
  'high band collar': '/images/tailoring/indo-western-high-band-collar.jpg',
  'band-collar-subtle-embroidery': '/images/tailoring/indo-western-band-collar-embroidered.jpg',
  'band collar with subtle embroidery': '/images/tailoring/indo-western-band-collar-embroidered.jpg',

  // Indo-Western Embellishment (Cropped directly from Master Reference Image)
  'no-embellishment': '/images/tailoring/indo-western-no-embellishment.jpg',
  'no embellishment': '/images/tailoring/indo-western-no-embellishment.jpg',
  'collar-embroidery': '/images/tailoring/indo-western-collar-embroidery.jpg',
  'collar embroidery': '/images/tailoring/indo-western-collar-embroidery.jpg',
  'cuff-embroidery': '/images/tailoring/indo-western-cuff-embroidery.jpg',
  'cuff embroidery': '/images/tailoring/indo-western-cuff-embroidery.jpg',
  'tonal-embroidery': '/images/tailoring/indo-western-tonal-embroidery.jpg',
  'tonal embroidery': '/images/tailoring/indo-western-tonal-embroidery.jpg',
  'minimal-front-embroidery': '/images/tailoring/indo-western-minimal-front-embroidery.jpg',
  'minimal front embroidery': '/images/tailoring/indo-western-minimal-front-embroidery.jpg',
  'statement-embroidery': '/images/tailoring/indo-western-statement-embroidery.jpg',
  'statement embroidery': '/images/tailoring/indo-western-statement-embroidery.jpg',
};

const GOLD_LINE = '#D4AF37';
const GOLD_HIGHLIGHT = '#F3D98B';
const GOLD_MUTED = 'rgba(212, 175, 55, 0.45)';

export function TailoringIllustration({
  type,
  category,
  className = 'w-full h-full',
  isHighlighted = false,
}: TailoringIllustrationProps) {
  const normType = (type || '').toLowerCase().trim();

  // 1. Direct Realistic Reference Image from uploaded infographic
  const imageSrc = REALISTIC_IMAGE_MAP[normType];
  if (imageSrc) {
    const isWaistcoat = category === 'waistcoat';
    const isInfographicCard = category === 'vent' || (category === 'button' && (normType.includes('6x2') || normType.includes('4x2')));
    const isTrouserStyle = category === 'trouser' || normType.includes('pleat') || normType.includes('flat') || normType.includes('breech');
    const isTrouserWaist = category === 'trouserWaist' || normType.includes('loop') || normType.includes('adjuster') || normType.includes('extended') || normType.includes('waist');

    const getScaleClass = () => {
      if (isTrouserWaist) {
        return isHighlighted ? 'scale-[1.03]' : 'scale-[1.0]';
      }
      if (isTrouserStyle) {
        return isHighlighted ? 'scale-[1.28]' : 'scale-[1.2]';
      }
      return isHighlighted ? 'scale-[1.03]' : '';
    };

    const getObjectFit = () => {
      if (isTrouserWaist) return 'object-cover';
      if (isInfographicCard) return 'object-contain';
      if (isWaistcoat) return 'object-cover object-top';
      return 'object-cover';
    };

    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden rounded-lg bg-[#050505] ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${imageSrc}?v=2`}
          alt={type}
          className={`w-full h-full ${getObjectFit()} ${getScaleClass()} transition-transform duration-300`}
          loading="eager"
        />
        {/* Subtle Gold Shimmer Overlay when selected */}
        {isHighlighted && (
          <div className="absolute inset-0 bg-[#D4AF37]/5 pointer-events-none" />
        )}
      </div>
    );
  }

  // 2. Specialized Vector Technical Schematics for Sherwani & Ethnic Specifications

  // A. Front / Closure: Concealed Buttons (Clean, seamless front with hidden placket - 0 visible buttons)
  if (normType.includes('concealed') || normType.includes('hidden')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Structured Stand Mandarin Collar */}
        <path d="M 72 38 C 72 24, 84 20, 100 20 C 116 20, 128 24, 128 38 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" fill="#0d0d0d" />
        <path d="M 78 38 C 78 28, 88 24, 100 24 C 112 24, 122 28, 122 38" stroke={GOLD_MUTED} strokeWidth="1" />
        {/* Tailored Shoulders & Elongated Body */}
        <path d="M 72 38 L 22 58 L 26 192 M 128 38 L 178 58 L 174 192" stroke={GOLD_MUTED} strokeWidth="1.3" />
        {/* Subtle Chest Seam Lines */}
        <path d="M 72 38 L 44 64 L 46 192 M 128 38 L 156 64 L 154 192" stroke={GOLD_MUTED} strokeWidth="0.8" opacity="0.4" />
        {/* Pure Uninterrupted Concealed Center Placket - Zero Visible Buttons */}
        <line x1="100" y1="38" x2="100" y2="194" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" />
        {/* Hidden Under-Placket Stitch Guide */}
        <line x1="96" y1="38" x2="96" y2="194" stroke={GOLD_MUTED} strokeWidth="0.8" strokeDasharray="3 3" />
        {/* Tailored Breast Pocket */}
        <rect x="42" y="74" width="28" height="5" stroke={GOLD_LINE} strokeWidth="1.2" fill="#0c0c0c" />
        <line x1="42" y1="74" x2="70" y2="74" stroke={GOLD_HIGHLIGHT} strokeWidth="1.2" />
        <text x="100" y="184" fill={GOLD_MUTED} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.5">CONCEALED PLACKET</text>
      </svg>
    );
  }

  // B. Front / Closure: Visible Buttons (Traditional straight row of exposed gold buttons)
  if (normType.includes('visible') || (category === 'closure' && (normType.includes('button') || normType.includes('exposed')))) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Structured Stand Mandarin Collar */}
        <path d="M 72 38 C 72 24, 84 20, 100 20 C 116 20, 128 24, 128 38 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" fill="#0d0d0d" />
        {/* Tailored Shoulders & Torso */}
        <path d="M 72 38 L 22 58 L 26 192 M 128 38 L 178 58 L 174 192" stroke={GOLD_MUTED} strokeWidth="1.3" />
        {/* Chest Welt Pocket with Gold Pocket Square */}
        <rect x="42" y="74" width="28" height="6" stroke={GOLD_LINE} strokeWidth="1.2" fill="#0c0c0c" />
        <path d="M 46 74 L 56 64 L 66 74 Z" stroke={GOLD_HIGHLIGHT} strokeWidth="1.2" fill="#15120a" />
        {/* Center Placket Column */}
        <rect x="94" y="38" width="12" height="156" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.4" fill="#0a0a0a" />
        {/* Traditional Straight Row of 7 Refined Exposed Gold Buttons */}
        {[48, 66, 84, 102, 120, 138, 156].map((cy, idx) => (
          <g key={idx}>
            <circle cx="100" cy={cy} r="4.5" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#141108" />
            <circle cx="100" cy={cy} r="2.2" stroke={GOLD_MUTED} strokeWidth="0.8" fill="none" />
            <circle cx="100" cy={cy} r="1" fill={GOLD_HIGHLIGHT} />
          </g>
        ))}
        <text x="100" y="184" fill={GOLD_MUTED} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.5">VISIBLE BUTTONS</text>
      </svg>
    );
  }

  // C. Front / Closure: Front Open (Structured Open-Coat Sherwani Layered with Visible Inner Kurta Underneath)
  if (normType.includes('open') || normType.includes('front-open') || normType.includes('front open')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />

        {/* ── LAYER 1 (INNER GARMENT): INNER KURTA VISIBLE UNDERNEATH ── */}
        {/* Inner Kurta Collar: High Closed Mandarin Stand Collar */}
        <path d="M 86 30 C 86 20, 114 20, 114 30 Z" stroke={GOLD_HIGHLIGHT} strokeWidth="1.8" fill="#14120c" />
        <path d="M 90 30 C 90 24, 110 24, 110 30" stroke={GOLD_MUTED} strokeWidth="0.8" />
        {/* Inner Kurta Center Torso Panel behind open coat */}
        <path d="M 86 30 L 64 90 L 56 194 L 144 194 L 136 90 L 114 30 Z" fill="#0b0a07" />
        {/* Inner Kurta Center Placket */}
        <line x1="100" y1="30" x2="100" y2="194" stroke={GOLD_LINE} strokeWidth="1" strokeOpacity="0.75" />
        {/* Kurta Pintuck Textile Lines running down inner layer */}
        <line x1="94" y1="34" x2="94" y2="194" stroke={GOLD_MUTED} strokeWidth="0.6" strokeDasharray="3 2" />
        <line x1="106" y1="34" x2="106" y2="194" stroke={GOLD_MUTED} strokeWidth="0.6" strokeDasharray="3 2" />
        {/* Delicate button loop knots on inner kurta */}
        {[42, 56, 70, 84].map((cy, idx) => (
          <circle key={idx} cx="100" cy={cy} r="1.5" fill={GOLD_HIGHLIGHT} />
        ))}

        {/* ── LAYER 2 (OUTER GARMENT): STRUCTURED OPEN SHERWANI COAT ── */}
        {/* Left Open Sherwani Panel */}
        <path
          d="M 86 30 L 68 34 L 18 56 L 22 194 L 62 194 L 72 130 L 74 88 L 84 36 Z"
          stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE}
          strokeWidth="1.8"
          fill="#060606"
        />
        {/* Left Coat Structured Facing / Royal Border Trim along open edge */}
        <path
          d="M 84 36 L 74 88 L 72 130 L 62 194"
          stroke={GOLD_HIGHLIGHT}
          strokeWidth="2.2"
        />
        <path
          d="M 81 36 L 71 88 L 69 130 L 59 194"
          stroke={GOLD_MUTED}
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
        {/* Left Chest Welt Pocket on outer coat */}
        <rect x="36" y="74" width="22" height="4.5" stroke={GOLD_LINE} strokeWidth="1.1" fill="#0d0d0d" />

        {/* Right Open Sherwani Panel */}
        <path
          d="M 114 30 L 132 34 L 182 56 L 178 194 L 138 194 L 128 130 L 126 88 L 116 36 Z"
          stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE}
          strokeWidth="1.8"
          fill="#060606"
        />
        {/* Right Coat Structured Facing / Royal Border Trim along open edge */}
        <path
          d="M 116 36 L 126 88 L 128 130 L 138 194"
          stroke={GOLD_HIGHLIGHT}
          strokeWidth="2.2"
        />
        <path
          d="M 119 36 L 129 88 L 131 130 L 141 194"
          stroke={GOLD_MUTED}
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />

        {/* Collar Lapel Notch Indicator where coat stands open around neck */}
        <path d="M 68 34 L 84 36 M 132 34 L 116 36" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" />

        {/* Outer Elongated Hem Break */}
        <line x1="22" y1="194" x2="62" y2="194" stroke={GOLD_LINE} strokeWidth="1.5" />
        <line x1="138" y1="194" x2="178" y2="194" stroke={GOLD_LINE} strokeWidth="1.5" />

        {/* Clear Occasionwear Indicator Badge */}
        <text x="100" y="174" fill={GOLD_HIGHLIGHT} fontSize="7" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">OPEN SHERWANI COAT</text>
        <text x="100" y="186" fill={GOLD_MUTED} fontSize="6.5" fontFamily="serif" textAnchor="middle" letterSpacing="1">INNER KURTA LAYER</text>
      </svg>
    );
  }

  // D. Button Style: Matching Fabric (Covered button in matching Sherwani fabric weave)
  if (normType.includes('matching-fabric') || normType.includes('matching fabric') || (category === 'button' && normType.includes('fabric'))) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />

        {/* Outer Covered Button Circular Border */}
        <circle cx="100" cy="92" r="48" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2.2" fill="#0e0d0a" />
        {/* Soft Beveled Fabric Dome Contour */}
        <circle cx="100" cy="92" r="42" stroke={GOLD_MUTED} strokeWidth="1" strokeDasharray="3 2" fill="#12100b" />

        {/* Fine Textile Weave Texture (Twill/Brocade Crosshatch) */}
        <g stroke={GOLD_MUTED} strokeWidth="0.8" opacity="0.6">
          <line x1="72" y1="92" x2="100" y2="64" />
          <line x1="68" y1="106" x2="114" y2="60" />
          <line x1="72" y1="120" x2="128" y2="64" />
          <line x1="86" y1="124" x2="132" y2="78" />
          <line x1="100" y1="120" x2="128" y2="92" />
          <line x1="100" y1="64" x2="128" y2="92" />
          <line x1="86" y1="60" x2="132" y2="106" />
          <line x1="72" y1="64" x2="128" y2="120" />
          <line x1="68" y1="78" x2="114" y2="124" />
          <line x1="72" y1="92" x2="100" y2="120" />
        </g>

        {/* Center Fabric Tuft / Covered Dimple */}
        <circle cx="100" cy="92" r="7" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#1a160e" />
        <circle cx="100" cy="92" r="2.5" fill={GOLD_HIGHLIGHT} />

        {/* Label */}
        <text x="100" y="165" fill={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.3">MATCHING FABRIC</text>
        <text x="100" y="178" fill={GOLD_MUTED} fontSize="7" fontFamily="serif" textAnchor="middle" letterSpacing="1">HAND-COVERED DOME</text>
      </svg>
    );
  }

  // E. Button Style: Metal (Refined antique metallic buttons for formal Sherwani)
  if (normType === 'metal' || (category === 'button' && normType.includes('metal'))) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />

        {/* Outer Beaded / Milled Coin Rim */}
        <circle cx="100" cy="92" r="48" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" fill="#0c0a06" />
        {/* Concentric Metallic Grooves */}
        <circle cx="100" cy="92" r="43" stroke={GOLD_LINE} strokeWidth="1.2" />
        <circle cx="100" cy="92" r="37" stroke={GOLD_MUTED} strokeWidth="0.8" fill="#16130b" />

        {/* Regal Sunburst / Radial Crest Engraving */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="92"
            x2={100 + 35 * Math.cos((deg * Math.PI) / 180)}
            y2={92 + 35 * Math.sin((deg * Math.PI) / 180)}
            stroke={GOLD_MUTED}
            strokeWidth="0.8"
            opacity="0.5"
          />
        ))}

        {/* Center Imperial Crest / Shield Medallion */}
        <circle cx="100" cy="92" r="18" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#1f1a0e" />
        {/* Crown Motif */}
        <path d="M 91 96 L 94 86 L 100 90 L 106 86 L 109 96 Z" stroke={GOLD_HIGHLIGHT} strokeWidth="1.2" fill={GOLD_HIGHLIGHT} fillOpacity="0.3" />
        <circle cx="100" cy="92" r="2" fill={GOLD_HIGHLIGHT} />

        {/* Polished Metallic Specular Arcs */}
        <path d="M 64 68 A 45 45 0 0 1 100 47" stroke={GOLD_HIGHLIGHT} strokeWidth="1.8" strokeLinecap="round" />

        {/* Label */}
        <text x="100" y="165" fill={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.3">REFINED METAL</text>
        <text x="100" y="178" fill={GOLD_MUTED} fontSize="7" fontFamily="serif" textAnchor="middle" letterSpacing="1">ROYAL CREST ENGRAVED</text>
      </svg>
    );
  }

  // F. Button Style: Embroidered (Decorative handcrafted Indian occasionwear button)
  if (normType.includes('embroidered') || (category === 'button' && normType.includes('zardozi'))) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />

        {/* Base Dome */}
        <circle cx="100" cy="92" r="48" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" fill="#0d0c08" />

        {/* Scalloped Zardozi Outer Rim (12 Petal Loops) */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const cx = 100 + 44 * Math.cos((deg * Math.PI) / 180);
          const cy = 92 + 44 * Math.sin((deg * Math.PI) / 180);
          return (
            <circle key={deg} cx={cx} cy={cy} r="3.5" stroke={GOLD_HIGHLIGHT} strokeWidth="0.9" fill="#18140c" />
          );
        })}

        {/* Handcrafted Bullion Petal Radiations (8 Floral Leaves) */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 100 + 16 * Math.cos(rad);
          const y1 = 92 + 16 * Math.sin(rad);
          const x2 = 100 + 38 * Math.cos(rad);
          const y2 = 92 + 38 * Math.sin(rad);
          return (
            <g key={deg}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" />
              <circle cx={x2} cy={y2} r="2" fill={GOLD_HIGHLIGHT} />
            </g>
          );
        })}

        {/* Center Faceted Royal Potli Jewel Core */}
        <circle cx="100" cy="92" r="14" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.8" fill="#1e190e" />
        <circle cx="100" cy="92" r="8" stroke={GOLD_MUTED} strokeWidth="1" strokeDasharray="2 1" />
        <circle cx="100" cy="92" r="3.5" fill={GOLD_HIGHLIGHT} />

        {/* Label */}
        <text x="100" y="165" fill={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.3">HAND-EMBROIDERED</text>
        <text x="100" y="178" fill={GOLD_MUTED} fontSize="7" fontFamily="serif" textAnchor="middle" letterSpacing="1">ZARDOZI THREADWORK</text>
      </svg>
    );
  }

  // G. Front Placket: Angrakha Diagonal Crossover Wrap (Indo-Western)
  if (normType.includes('asymmetric') || normType.includes('angrakha') || normType.includes('wrap') || normType.includes('diagonal')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Stand Collar */}
        <path d="M 72 42 C 72 26, 84 22, 100 22 C 116 22, 128 26, 128 42 Z" stroke={GOLD_LINE} strokeWidth="2" fill="#0d0d0d" />
        {/* Shoulders */}
        <path d="M 72 42 L 20 62 L 24 190 M 128 42 L 180 62 L 176 190" stroke={GOLD_MUTED} strokeWidth="1.3" />
        {/* Dramatic Curved Diagonal Crossover Line from Right Shoulder to Left Flank */}
        <path
          d="M 116 42 Q 95 85, 52 145 L 52 196"
          stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE}
          strokeWidth="2.2"
          fill="none"
        />
        {/* Zari Piping Along the Crossover Line */}
        <path
          d="M 119 42 Q 98 85, 55 145 L 55 196"
          stroke={GOLD_MUTED}
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        {/* 3 Ceremonial Side Fastener Latkan / Royal Buttons along ribcage */}
        {[88, 114, 140].map((cy, idx) => (
          <g key={idx} transform={`translate(${cy === 88 ? 92 : cy === 114 ? 76 : 58}, ${cy})`}>
            <circle cx="0" cy="0" r="4.5" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#1a160d" />
            <circle cx="0" cy="0" r="2" fill={GOLD_HIGHLIGHT} />
            <path d="M 0 4.5 Q 4 10, 2 14" stroke={GOLD_HIGHLIGHT} strokeWidth="1" />
          </g>
        ))}
        <text x="100" y="184" fill={GOLD_MUTED} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.5">ANGRAKHA CROSSOVER</text>
      </svg>
    );
  }

  // D. Length: Below-Knee Long Cut
  if (normType.includes('below-knee') || normType.includes('below knee') || normType.includes('long')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Full Long Sherwani Outline */}
        <path d="M 76 22 L 52 42 L 48 178 L 152 178 L 148 42 L 124 22 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.6" fill="#080808" />
        <path d="M 84 22 C 84 14, 116 14, 116 22 Z" stroke={GOLD_LINE} strokeWidth="1.5" fill="#12100b" />
        <line x1="100" y1="22" x2="100" y2="178" stroke={GOLD_LINE} strokeWidth="1.3" />
        {/* Knee Benchmark Line */}
        <line x1="28" y1="140" x2="172" y2="140" stroke={GOLD_MUTED} strokeWidth="1" strokeDasharray="3 3" />
        <text x="100" y="136" fill={GOLD_MUTED} fontSize="7.5" fontFamily="serif" textAnchor="middle" letterSpacing="1">KNEE LEVEL</text>
        {/* Below Knee Extension Annotation */}
        <path d="M 160 140 L 160 178" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" />
        <polygon points="160,178 157,172 163,172" fill={GOLD_HIGHLIGHT} />
        <text x="100" y="190" fill={GOLD_HIGHLIGHT} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">BELOW KNEE (+2.5")</text>
      </svg>
    );
  }

  // E. Length: Knee-Length Achkan Cut
  if (normType.includes('knee-length') || normType.includes('knee length') || normType.includes('achkan')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Achkan Silhouette ending precisely at Knee */}
        <path d="M 76 24 L 54 44 L 52 142 L 148 142 L 146 44 L 124 24 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.6" fill="#080808" />
        <path d="M 84 24 C 84 16, 116 16, 116 24 Z" stroke={GOLD_LINE} strokeWidth="1.5" fill="#12100b" />
        <line x1="100" y1="24" x2="100" y2="142" stroke={GOLD_LINE} strokeWidth="1.3" />
        {/* Legs preview below hem */}
        <line x1="82" y1="142" x2="82" y2="182" stroke={GOLD_MUTED} strokeWidth="1.2" />
        <line x1="118" y1="142" x2="118" y2="182" stroke={GOLD_MUTED} strokeWidth="1.2" />
        <line x1="28" y1="142" x2="172" y2="142" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="100" y="160" fill={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">KNEE-LENGTH LEVEL</text>
        <text x="100" y="174" fill={GOLD_MUTED} fontSize="7" fontFamily="serif" textAnchor="middle" letterSpacing="0.8">CRISP SARTORIAL BREAK</text>
      </svg>
    );
  }

  // F. Length: Anarkali Flared Gher Hem
  if (normType.includes('flared') || normType.includes('gher') || normType.includes('anarkali')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Fitted Upper Body Flaring to Wide Majestic Hem */}
        <path d="M 76 22 L 56 42 L 64 90 L 32 178 Q 100 188 168 178 L 136 90 L 144 42 L 124 22 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.6" fill="#080808" />
        <path d="M 84 22 C 84 14, 116 14, 116 22 Z" stroke={GOLD_LINE} strokeWidth="1.5" fill="#12100b" />
        <line x1="100" y1="22" x2="100" y2="184" stroke={GOLD_LINE} strokeWidth="1.3" />
        {/* Mughal Kali / Flared Pleat Lines */}
        <path d="M 64 90 Q 75 135 68 181 M 136 90 Q 125 135 132 181" stroke={GOLD_MUTED} strokeWidth="1" />
        <path d="M 78 90 Q 86 135 84 183 M 122 90 Q 114 135 116 183" stroke={GOLD_MUTED} strokeWidth="1" />
        <text x="100" y="165" fill={GOLD_HIGHLIGHT} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">VOLUMINOUS GHER</text>
      </svg>
    );
  }

  // G. Ceremonial Slits: Front & Side Slits
  if (normType.includes('front & side') || normType.includes('slit-front-side')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Sherwani Lower Coat Section */}
        <path d="M 50 30 L 46 170 L 88 170 L 92 80 L 108 80 L 112 170 L 154 170 L 150 30 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.6" fill="#0a0a0a" />
        {/* Center Walking Slit Gap */}
        <path d="M 92 80 L 88 170 M 108 80 L 112 170" stroke={GOLD_HIGHLIGHT} strokeWidth="1.8" />
        {/* Side Slits */}
        <path d="M 46 95 L 46 170 M 154 95 L 154 170" stroke={GOLD_HIGHLIGHT} strokeWidth="2.2" />
        <polygon points="46,95 42,103 50,103" fill={GOLD_HIGHLIGHT} />
        <polygon points="154,95 150,103 158,103" fill={GOLD_HIGHLIGHT} />
        <text x="100" y="185" fill={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">3-SLIT ROYAL STRIDE</text>
      </svg>
    );
  }

  // H. Ceremonial Slits: Side Slits Only
  if (normType.includes('side slits only') || normType.includes('slit-side-only')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Unbroken Center Front Panel with Side Slits */}
        <path d="M 50 30 L 46 170 L 154 170 L 150 30 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.6" fill="#0a0a0a" />
        <line x1="100" y1="30" x2="100" y2="170" stroke={GOLD_LINE} strokeWidth="1.2" />
        {/* Side Slits with indicators */}
        <path d="M 46 95 L 46 170 M 154 95 L 154 170" stroke={GOLD_HIGHLIGHT} strokeWidth="2.2" />
        <polygon points="46,95 42,103 50,103" fill={GOLD_HIGHLIGHT} />
        <polygon points="154,95 150,103 158,103" fill={GOLD_HIGHLIGHT} />
        <text x="100" y="185" fill={GOLD_MUTED} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">CLOSED FRONT + SIDE VENTS</text>
      </svg>
    );
  }

  // I. Lower Attire: Royal Silk Churidars
  if (normType.includes('churidar')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Waistband */}
        <rect x="44" y="20" width="112" height="14" stroke={GOLD_LINE} strokeWidth="1.3" fill="#0c0c0c" />
        {/* Churidar Legs tapering snugly */}
        <path d="M 52 34 Q 60 85, 76 130 L 76 182 L 94 182 L 96 130 Q 100 85, 100 65 Q 100 85, 104 130 L 106 182 L 124 182 L 124 130 Q 140 85, 148 34" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#090909" />
        {/* Stacked Accordion Ankle Folds (Churis) */}
        {[136, 144, 152, 160, 168, 176].map((y, idx) => (
          <g key={idx}>
            <path d={`M 75 ${y} Q 85 ${y + 3}, 95 ${y}`} stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.2" />
            <path d={`M 105 ${y} Q 115 ${y + 3}, 125 ${y}`} stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.2" />
          </g>
        ))}
        <text x="100" y="194" fill={GOLD_HIGHLIGHT} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">CHURI ANKLE GATHERS</text>
      </svg>
    );
  }

  // J. Lower Attire: Pleated Cowl Dhoti Pants
  if (normType.includes('dhoti')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Waistband */}
        <rect x="46" y="20" width="108" height="14" stroke={GOLD_LINE} strokeWidth="1.3" fill="#0c0c0c" />
        {/* Dhoti Voluminous Cowl Curves */}
        <path d="M 48 34 Q 30 95, 78 182 L 96 182 Q 100 120, 100 70 Q 100 120, 104 182 L 122 182 Q 170 95, 152 34 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.6" fill="#090909" />
        {/* Cascading Cowl Pleat Drapes */}
        <path d="M 52 55 Q 38 105, 80 155 M 148 55 Q 162 105, 120 155" stroke={GOLD_MUTED} strokeWidth="1.2" />
        <path d="M 60 75 Q 48 115, 82 165 M 140 75 Q 152 115, 118 165" stroke={GOLD_MUTED} strokeWidth="1.2" />
        {/* Center Pleated Fan */}
        <path d="M 96 34 L 96 120 L 104 120 L 104 34" stroke={GOLD_HIGHLIGHT} strokeWidth="1.3" fill="#141108" />
        <text x="100" y="194" fill={GOLD_HIGHLIGHT} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">COWL PLEATED DHOTI</text>
      </svg>
    );
  }

  // K. Embellishments: All-Over Zardozi Jaal
  if (normType.includes('jaal') || normType.includes('statement-jaal')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Intricate Diamond Trellis Grid Pattern */}
        <g stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="0.9" opacity="0.65">
          <line x1="20" y1="20" x2="180" y2="180" />
          <line x1="60" y1="20" x2="180" y2="140" />
          <line x1="100" y1="20" x2="180" y2="100" />
          <line x1="20" y1="60" x2="140" y2="180" />
          <line x1="20" y1="100" x2="100" y2="180" />
          <line x1="180" y1="20" x2="20" y2="180" />
          <line x1="140" y1="20" x2="20" y2="140" />
          <line x1="100" y1="20" x2="20" y2="100" />
          <line x1="180" y1="60" x2="60" y2="180" />
          <line x1="180" y1="100" x2="100" y2="180" />
        </g>
        {/* Botanical Gold Florets at Intersections */}
        {[
          [100, 60], [60, 100], [100, 100], [140, 100], [100, 140]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3" stroke={GOLD_HIGHLIGHT} strokeWidth="1.2" fill="#1b170c" />
        ))}
        <text x="100" y="176" fill={GOLD_HIGHLIGHT} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">ALL-OVER ZARDOZI JAAL</text>
      </svg>
    );
  }

  // L. Embellishments: Neckline, Cuff & Hem Borders
  if (normType.includes('border') || normType.includes('minimal-zari')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Clean Sherwani Silhouette with Highlighted Rich Borders */}
        <path d="M 76 26 L 56 46 L 52 165 L 148 165 L 144 46 L 124 26 Z" stroke={GOLD_MUTED} strokeWidth="1.2" fill="#080808" />
        {/* Ornate Gold Collar Border */}
        <path d="M 76 26 C 76 18, 124 18, 124 26" stroke={GOLD_HIGHLIGHT} strokeWidth="3" fill="none" />
        {/* Ornate Gold Placket Border */}
        <rect x="96" y="26" width="8" height="139" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" fill="#141108" />
        {/* Ornate Hem Border */}
        <rect x="52" y="157" width="96" height="8" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" fill="#141108" />
        {/* Ornate Cuff Borders */}
        <rect x="30" y="105" width="10" height="16" stroke={GOLD_HIGHLIGHT} strokeWidth="1.2" fill="#141108" />
        <rect x="160" y="105" width="10" height="16" stroke={GOLD_HIGHLIGHT} strokeWidth="1.2" fill="#141108" />
        <text x="100" y="185" fill={GOLD_HIGHLIGHT} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">ZARI BORDER ACCENTS</text>
      </svg>
    );
  }

  // M. Embellishments: Pure Woven Silk Brocade
  if (normType.includes('brocade') || normType.includes('pure fabric') || normType.includes('none')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Subtle Silk Weave Texture */}
        <g stroke={GOLD_MUTED} strokeWidth="0.8" opacity="0.45">
          {[30, 50, 70, 90, 110, 130, 150, 170].map((y) => (
            <path key={y} d={`M 25 ${y} Q 100 ${y - 8}, 175 ${y}`} />
          ))}
        </g>
        {/* Centered Brocade Medallion */}
        <g transform="translate(100, 95)" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#12100a">
          <circle cx="0" cy="0" r="28" />
          <circle cx="0" cy="0" r="18" strokeDasharray="3 3" />
          <circle cx="0" cy="0" r="6" fill={GOLD_HIGHLIGHT} />
        </g>
        <text x="100" y="170" fill={GOLD_HIGHLIGHT} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.2">PURE WOVEN BROCADE</text>
      </svg>
    );
  }

  // Generic Architectural Fallback (Stand Collar)
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#060606" rx="12" />
      <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" fill="none" rx="10" />
      <path d="M 68 46 L 26 66 L 28 186 M 132 46 L 174 66 L 172 186" stroke={GOLD_MUTED} strokeWidth="1.2" />
      <line x1="100" y1="46" x2="100" y2="186" stroke={GOLD_LINE} strokeWidth="1.3" />
      <path d="M 72 46 C 72 26, 84 22, 100 22 C 116 22, 128 26, 128 46 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" fill="#0c0c0c" />
      <circle cx="100" cy="70" r="4" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" fill="#060606" />
      <circle cx="100" cy="96" r="4" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" fill="#060606" />
      <circle cx="100" cy="122" r="4" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" fill="#060606" />
    </svg>
  );
}
