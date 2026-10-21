import { BIOGRAPHY_START, IDENTITY_DURATION } from './heritage-biography';

// Dates and photographs come from HeritageMain and HeritageArchiveGallery.
// Circa dates stay approximate; portraits illustrate a life, not a dated event.
export const heritageChapters = [
  { year: '1935', label: 'The beginning', text: 'Mohammed Faizulla Khan left Panja for Kakinada with 100 rupees. Working in textiles, he learned the discipline of fabric quality that would become the foundation of the house.', image: '/images/archive/faizulla-khan.jpg', alt: 'Family archive portrait of founder Mohammed Faizulla Khan', caption: 'The founder · Family archive', secondary: '/images/archive/kurupam-store.jpg' },
  { year: '1940', label: 'Kurupam Market, Visakhapatnam', text: 'MFKHAN & Co. opened at Kurupam Market. The founder led from the shop floor, taking personal responsibility for the quality, fit, and finish of every garment.', image: '/images/archive/kurupam-store.jpg', alt: 'Original MF.Khan and Co. storefront at Kurupam Market', caption: 'The original Kurupam storefront', secondary: '/images/archive/faizulla-khan.jpg' },
  { year: 'c. 1960', label: 'The next generation', text: 'Mohammed Ahmed Ali Khan carried the family standard forward. His leadership began at the counter, with a personal understanding of cloth, cut, and the people who wore it.', image: '/images/archive/chairman-ahmed-ali-khan-scooter-khan-dresses-1960.jpg', alt: 'Chairman Ahmed Ali Khan on a scooter outside Khan Dresses, circa 1960', caption: 'Khan Dresses · Circa 1960', secondary: '/images/archive/ahmed-ali-khan.jpg' },
  { year: '1984', label: '12 September · Mahatma Gandhi Road', text: 'An invitation marks the reopening of MF.Khan & Co. and its expanded, air-conditioned Men’s Shop. The original card preserves a milestone in the house’s growing presence in Vizag.', image: '/images/archive/1984-mf-khan-mens-shop-reopening-invitation.jpg', alt: 'Original invitation for the MF.Khan Men’s Shop reopening on 12 September 1984', caption: 'The reopening invitation · 1984', secondary: '/images/archive/generation-2-counter.jpg' },
  { year: '1998', label: 'A wider world of cloth', text: 'The Digjam luxury textile launch in Visakhapatnam marked another chapter in the fabric story, bringing a broader world of fine cloth to the city’s discerning customers.', image: '/images/archive/digjam-luxury-textile-launch-vizag-1998.jpg', alt: 'Family archive photograph of the Digjam textile launch in Visakhapatnam in 1998', caption: 'The Digjam textile launch · 1998', secondary: '/images/archive/generation-2-counter.jpg' },
  { year: '2007', label: 'The fabric lounge', text: 'A modern fabric lounge and participation in the Reid & Taylor national fabric conference reflect the house’s commitment to sourcing, expertise, and a more personal showroom experience.', image: '/images/archive/gen-2-fabrics.jpg', alt: 'MF.Khan’s modern fabric and consultation lounge, documented in the 2007 archive', caption: 'The fabric lounge · 2007', secondary: '/images/archive/reid-taylor-national-fabric-conference-2007.jpg' },
  { year: 'Today', label: 'Three generations · Rednam Gardens', text: 'Mohammed Akbar Ali Khan continues the family’s stewardship. The 9,000 sq ft flagship at Rednam Gardens brings wedding styling, international fabrics, and custom tailoring together under one roof.', image: '/images/heritage-interior-1.png', alt: 'Original photograph of the MF.Khan International flagship showroom', caption: 'The flagship · Rednam Gardens', secondary: '/images/archive/gen-3-akbar.jpg' },
] as const;

export const HISTORY_CHAPTER_FRAMES = 120;
export const HISTORY_ARCHIVE_END = (heritageChapters.length - 1) * HISTORY_CHAPTER_FRAMES;
export const HISTORY_IDENTITY_START = HISTORY_ARCHIVE_END + 90;
export const HISTORY_DURATION = HISTORY_IDENTITY_START + IDENTITY_DURATION + 1;

export function historyFrameFromScroll(top: number, height: number, viewport: number) {
  const progress = Math.min(1, Math.max(0, -top / Math.max(1, height - viewport)));
  const biographyStart = HISTORY_IDENTITY_START + BIOGRAPHY_START;
  // Advance through the visual introduction faster, leaving most of the scroll
  // distance for reading. Each join is continuous and reverses with the wheel.
  if (progress <= .25) return Math.round(progress / .25 * HISTORY_IDENTITY_START);
  if (progress <= .4) return Math.round(HISTORY_IDENTITY_START + (progress - .25) / .15 * BIOGRAPHY_START);
  return Math.round(biographyStart + (progress - .4) / .6 * (HISTORY_DURATION - 1 - biographyStart));
}
