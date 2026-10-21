// The complete biography's subjects, condensed from the existing heritage page.
export const heritageBiography = [
  {
    label: 'The founder', name: 'Mohammed Faizulla Khan', image: '/images/archive/faizulla-khan.jpg',
    alt: 'Mohammed Faizulla Khan, founder of MF.Khan',
    paragraphs: [
      'Mohammed Faizulla Khan came from a family rooted in Panja and the Visakhapatnam region. The family history records an imperial Eenaam land grant of 2,400 acres in Yendada.',
      'He chose to build a life beyond inherited land. In Kakinada, he managed textile operations, vendor networks, and fabric quality—learning that a lasting garment begins at the loom.',
      'In 1940 he opened MFKHAN & Co. at Kurupam Market. He was its chief consultant, quality controller, and head of accounts. Nothing left the shop without his personal approval.',
    ],
  },
  {
    label: 'Generation II', name: 'Mohammed Ahmed Ali Khan.', image: '/images/archive/ahmed-ali-khan.jpg',
    alt: 'Chairman Mohammed Ahmed Ali Khan',
    paragraphs: [
      'His father’s standard remained. What changed was the reach: global sourcing, a larger house, and an enduring place in the life of Visakhapatnam.',
      'Relationships with textile houses including Loro Piana, Ermenegildo Zegna, and Scabal brought an international fabric library to the city.',
      'He still led from the counter, personally guiding clients through weave, drape, and cut. The 9,000-square-foot Rednam Gardens flagship gave that vision a home.',
    ],
  },
  {
    label: 'Education and cricket', name: '', image: '/images/archive/kapil-dev-chairman-ahmed-ali-khan.jpg',
    alt: 'Chairman Ahmed Ali Khan with cricketer Kapil Dev in the MF.Khan family archive',
    paragraphs: [
      'The family’s contribution reached beyond clothing. In 1991, Mohammed Ahmed Ali Khan founded the Mirza Institute of Science and Technology—MIST College.',
      'The MF Khan Cricket Club became a launchpad for players representing Andhra Pradesh, connecting the house to the city’s sporting life.',
      'The archive preserves those relationships: sporting legends, cinema personalities, public leaders, and generations of clients who made MF.Khan part of their lives.',
    ],
  },
  {
    label: 'Generation III', name: 'Mohammed Akbar Ali Khan.', image: '/images/archive/gen-3-akbar.jpg',
    alt: 'Mohammed Akbar Ali Khan, the third generation of MF.Khan',
    paragraphs: [
      'He entered the house his grandfather founded by choice, with the understanding that a legacy requires active stewardship.',
      'Today’s Rednam Gardens flagship brings wedding styling, fine international fabrics, and custom tailoring together across 9,000 square feet.',
      'The scale has changed. The fabrics and clientele span a wider world. The promise remains personal: the right cloth, the right fit, and the wearer’s final approval.',
    ],
  },
] as const;

export const BIOGRAPHY_START = 720;
export const BIOGRAPHY_CHAPTER_FRAMES = 360;
export const IDENTITY_DURATION = BIOGRAPHY_START + heritageBiography.length * BIOGRAPHY_CHAPTER_FRAMES;
