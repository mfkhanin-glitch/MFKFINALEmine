import React from 'react';

export interface TailoringIllustrationProps {
  type: string;
  category?: 'lapel' | 'button' | 'pocket' | 'vent' | 'trouser' | 'collar' | 'closure' | 'waistcoat' | 'length' | 'embellishment' | 'slit';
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
  'peak-satin': '/images/tailoring/lapel-peak.jpg',
  'satin peak lapel': '/images/tailoring/lapel-peak.jpg',
  'satin-peak': '/images/tailoring/lapel-peak.jpg',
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
  'shawl-satin': '/images/tailoring/lapel-shawl.jpg',
  'satin-shawl': '/images/tailoring/lapel-shawl.jpg',
  'satin shawl lapel': '/images/tailoring/lapel-shawl.jpg',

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
  '6x2': '/images/tailoring/button-db-satin.jpg',
  '6 × 2 button': '/images/tailoring/button-db-satin.jpg',
  '6x1': '/images/tailoring/button-db-satin.jpg',
  '6 × 1 button': '/images/tailoring/button-db-satin.jpg',
  '4x2': '/images/tailoring/button-db-satin.jpg',
  '4 × 2 button': '/images/tailoring/button-db-satin.jpg',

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
  'single': '/images/tailoring/vent-single.jpg',
  'single vent': '/images/tailoring/vent-single.jpg',
  'no-vent': '/images/tailoring/vent-no-vent.jpg',
  'no vent': '/images/tailoring/vent-no-vent.jpg',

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

  // Trousers & Breeches
  'tailored-slim': '/images/tailoring/trouser-flat-front.jpg',
  'tailored slim trouser': '/images/tailoring/trouser-flat-front.jpg',
  'tailored slim trousers': '/images/tailoring/trouser-flat-front.jpg',
  'jodhpuri-breech': '/images/tailoring/trouser-breeches.jpg',
  'classic jodhpuri breeches': '/images/tailoring/trouser-breeches.jpg',
  'jodhpuri breeches': '/images/tailoring/trouser-breeches.jpg',
  'single-pleat-formal': '/images/tailoring/trouser-single-pleat.jpg',
  'pleated heritage trousers': '/images/tailoring/trouser-single-pleat.jpg',
  'flat-front': '/images/tailoring/trouser-flat-front.jpg',
  'flat front': '/images/tailoring/trouser-flat-front.jpg',
  'clean-edge': '/images/tailoring/trouser-flat-front.jpg',
  'clean edge': '/images/tailoring/trouser-flat-front.jpg',
  'clean edge flat front': '/images/tailoring/trouser-flat-front.jpg',
  'clean-edge-flat-front': '/images/tailoring/trouser-flat-front.jpg',
  'satin-braid': '/images/tailoring/trouser-satin-braid.jpg',
  'side satin braid (galon)': '/images/tailoring/trouser-satin-braid.jpg',
  'single-pleat': '/images/tailoring/trouser-single-pleat.jpg',
  'single pleat': '/images/tailoring/trouser-single-pleat.jpg',
  'single pleat tuxedo': '/images/tailoring/trouser-single-pleat.jpg',
  'double-pleat': '/images/tailoring/trouser-double-pleat.jpg',
  'double pleat': '/images/tailoring/trouser-double-pleat.jpg',
};

const GOLD_LINE = '#D4AF37';
const GOLD_HIGHLIGHT = '#F3D98B';
const GOLD_MUTED = 'rgba(212, 175, 55, 0.45)';

export function TailoringIllustration({
  type,
  className = 'w-full h-full',
  isHighlighted = false,
}: TailoringIllustrationProps) {
  const normType = (type || '').toLowerCase().trim();

  // 1. Direct Realistic Reference Image from uploaded infographic
  const imageSrc = REALISTIC_IMAGE_MAP[normType];
  if (imageSrc) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center overflow-hidden rounded-lg bg-[#050505] ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={type}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isHighlighted ? 'scale-[1.03]' : ''
          }`}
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

  // A. Front Placket: Traditional Exposed Buttons
  if (normType.includes('buttoned') || normType.includes('exposed button')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Stand Collar */}
        <path d="M 72 42 C 72 26, 84 22, 100 22 C 116 22, 128 26, 128 42 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" fill="#0d0d0d" />
        {/* Shoulder Lines */}
        <path d="M 72 42 L 20 62 L 24 190 M 128 42 L 180 62 L 176 190" stroke={GOLD_MUTED} strokeWidth="1.3" />
        {/* Chest Darts */}
        <path d="M 58 75 L 64 165 M 142 75 L 136 165" stroke={GOLD_MUTED} strokeWidth="1" strokeDasharray="2 2" />
        {/* Welt Breast Pocket with Gold Pocket Square */}
        <rect x="42" y="78" width="28" height="6" stroke={GOLD_LINE} strokeWidth="1.2" fill="#0c0c0c" />
        <path d="M 46 78 L 56 68 L 66 78 Z" stroke={GOLD_HIGHLIGHT} strokeWidth="1.2" fill="#15120a" />
        {/* Center Placket Frame */}
        <rect x="94" y="42" width="12" height="154" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#0a0a0a" />
        {/* 7 Royal Crest Buttons */}
        {[52, 70, 88, 106, 124, 142, 160].map((cy, idx) => (
          <g key={idx}>
            <circle cx="100" cy={cy} r="4.5" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.5" fill="#141108" />
            <circle cx="100" cy={cy} r="2" fill={GOLD_HIGHLIGHT} />
          </g>
        ))}
      </svg>
    );
  }

  // B. Front Placket: Concealed Fly Placket with Jeweled Hook
  if (normType.includes('concealed') || normType.includes('hidden')) {
    return (
      <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="200" fill="#050505" rx="12" />
        <rect x="2" y="2" width="196" height="196" stroke={GOLD_LINE} strokeWidth="1.5" strokeOpacity="0.4" fill="none" rx="10" />
        {/* Stand Collar */}
        <path d="M 72 42 C 72 26, 84 22, 100 22 C 116 22, 128 26, 128 42 Z" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="2" fill="#0d0d0d" />
        {/* Shoulders */}
        <path d="M 72 42 L 20 62 L 24 190 M 128 42 L 180 62 L 176 190" stroke={GOLD_MUTED} strokeWidth="1.3" />
        {/* Ultra-Clean Center Seam (Invisible Fly) */}
        <line x1="100" y1="42" x2="100" y2="196" stroke={isHighlighted ? GOLD_HIGHLIGHT : GOLD_LINE} strokeWidth="1.8" />
        <line x1="97" y1="42" x2="97" y2="196" stroke={GOLD_MUTED} strokeWidth="0.8" strokeDasharray="3 3" />
        {/* Single Jeweled Royal Neck Brooch / Fastener */}
        <g transform="translate(100, 52)">
          <polygon points="0,-7 6,-3 7,4 2,8 -6,6 -8,-1" stroke={GOLD_HIGHLIGHT} strokeWidth="1.5" fill="#1c180e" />
          <circle cx="0" cy="0" r="3" fill={GOLD_HIGHLIGHT} />
          <circle cx="0" cy="11" r="1.5" fill={GOLD_HIGHLIGHT} />
        </g>
        {/* Chest Welt Pocket */}
        <rect x="42" y="80" width="28" height="5" stroke={GOLD_LINE} strokeWidth="1.2" fill="#0c0c0c" />
        <text x="100" y="180" fill={GOLD_MUTED} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="1.5">SEAMLESS CONCEALED</text>
      </svg>
    );
  }

  // C. Front Placket: Angrakha Diagonal Crossover Wrap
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
