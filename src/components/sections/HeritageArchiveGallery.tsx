"use client";

import { useState, useMemo, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { FadeIn } from '@/components/animations/FadeIn';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';

export interface ArchiveItem {
  id: string;
  src: string;
  categoryLabel: string;
  era: string;
  title: string;
  description: string;
  significance: string;
}

export function HeritageArchiveGallery() {
  const [selectedImage, setSelectedImage] = useState<ArchiveItem | null>(null);

  // Complete Authoritative Archives with Keyword-Rich SEO Image Filenames:
  // 1. Foundational 3 Pillars (Founder, Chairman, Counter Leadership)
  // 2. Celebrity Patrons & Icons
  // 3. Historic Storefronts & Landmarks
  // 4. Global Textile Expeditions & Founders Atelier
  const archiveItems = useMemo<ArchiveItem[]>(() => [
    // ═══════════════════════════════════════════════════════════════════
    // 1. FOUNDATIONAL PILLARS (FIRST 3 PHOTOS)
    // ═══════════════════════════════════════════════════════════════════
    {
      id: 'faizulla-khan-1940',
      src: '/images/archive/faizulla-khan.jpg',
      categoryLabel: 'The Founder',
      era: 'Circa 1940',
      title: 'Mohammed Faizulla Khan',
      description: 'The visionary patriarch who founded M.F. KHAN & Co. in Kurupam Market, Visakhapatnam.',
      significance: 'Carried a standard of personal craftsmanship and uncompromising fabric quality from Kakinada to Vizag in 1940.'
    },
    {
      id: 'ahmed-ali-khan-portrait',
      src: '/images/archive/ahmed-ali-khan.jpg',
      categoryLabel: 'Generation II Chairman',
      era: '1970s - 1980s',
      title: 'Chairman Mohammed Ahmed Ali Khan',
      description: 'The architect of modern luxury who expanded global fabric sourcing and built the brand’s institutional presence.',
      significance: 'Transformed MF.Khan into coastal Andhra’s premier luxury menswear destination while preserving artisanal master tailoring.'
    },
    {
      id: 'master-tailor-counter',
      src: '/images/archive/generation-2-counter.jpg',
      categoryLabel: 'Hands-on Leadership',
      era: '1970s - 1980s',
      title: 'Chairman Ahmed Ali Khan at the Fabric Counter',
      description: 'Chairman Mohammed Ahmed Ali Khan personally conducting counter sales, consulting clients on fabric drape and custom tailored cut with genuine warmth and expertise.',
      significance: 'A master merchant who believed true leadership begins on the shop floor. His hands-on discipline, encyclopedic textile knowledge, and personal integrity defined the trust of MF.Khan.'
    },

    // ═══════════════════════════════════════════════════════════════════
    // 2. CELEBRITY PATRONS, DIGNITARIES & SPORTING ICONS
    // ═══════════════════════════════════════════════════════════════════
    {
      id: 'kapil-dev-world-cup',
      src: '/images/archive/kapil-dev-1983-world-cup-mf-khan.jpg',
      categoryLabel: 'Cricketing Legend',
      era: '1980s - 1990s',
      title: 'World Cup Memories: Kapil Dev',
      description: 'Chairman Ahmed Ali Khan with India’s 1983 World Cup winning captain Kapil Dev.',
      significance: 'A memorable visit cementing MF.Khan’s reputation as the preferred sartorial house for national icons.'
    },
    {
      id: 'kapil-dev-candid-moment',
      src: '/images/archive/kapil-dev-candid-afternoon-mf-khan.jpg',
      categoryLabel: 'Celebrity Patron',
      era: '1980s - 1990s',
      title: 'Candid Afternoon with Kapil Dev',
      description: 'Chairman Mohammed Ahmed Ali Khan in conversation with 1983 World Cup-winning cricket captain Kapil Dev and young admirers during his visit to Visakhapatnam.',
      significance: 'A treasured archival photograph celebrating the house’s longstanding tradition of hosting India’s sporting legends and national icons.'
    },
    {
      id: 'kapil-dev-formal-portrait',
      src: '/images/archive/kapil-dev-chairman-ahmed-ali-khan.jpg',
      categoryLabel: 'Celebrity Patron',
      era: '1980s - 1990s',
      title: 'Kapil Dev with Chairman Ahmed Ali Khan',
      description: 'Chairman Mohammed Ahmed Ali Khan alongside 1983 World Cup-winning captain Kapil Dev during a memorable reception in Visakhapatnam.',
      significance: 'A proud archival portrait celebrating MF.Khan’s deep sporting heritage and distinguished celebrity patronage.'
    },
    {
      id: 'azharuddin-encounter',
      src: '/images/archive/mohammad-azharuddin-cricket-captain-mf-khan.jpg',
      categoryLabel: 'Cricket Icon',
      era: '1990s',
      title: 'A Classy Encounter: Mohammad Azharuddin',
      description: 'Chairman Mohammed Ahmed Ali Khan hosting former Indian Cricket Captain Mohammad Azharuddin at MF.Khan.',
      significance: 'Celebrating decades of dressing sporting icons and national figures in custom tailored suits.'
    },
    {
      id: 'azharuddin-with-young-blood',
      src: '/images/archive/azharuddin-mf-khan-young-blood.jpg',
      categoryLabel: 'Cricket & Style Icon',
      era: '1990s',
      title: 'The Young Blood of MF.Khan with Mohammad Azharuddin',
      description: 'The next-generation youth of the MF.Khan family sharing a relaxed, candid conversation with former Indian Cricket Captain and style icon Mohammad Azharuddin.',
      significance: 'Honoring Azharuddin’s legendary stature — renowned for his wristy batting artistry, world-record 3 consecutive Test debut centuries against England (1984–85), captaining India in 3 World Cups, and his effortless sartorial flair with his trademark turned-up collar.'
    },
    {
      id: 'sir-clive-lloyd-world-cup-legend',
      src: '/images/archive/sir-clive-lloyd-west-indies-world-cup-mf-khan.jpg',
      categoryLabel: 'World Cup Legend',
      era: '1990s',
      title: 'World Cup Legend: Sir Clive Lloyd & Chairman Ahmed Ali Khan',
      description: 'Chairman Mohammed Ahmed Ali Khan hosting West Indies cricket icon Sir Clive Lloyd — who captained the West Indies to victory in the 1975 and 1979 ICC Cricket World Cups.',
      significance: 'A historic encounter with one of world cricket’s greatest leaders, celebrating MF.Khan’s international sporting ties and fine tailoring legacy.'
    },
    {
      id: 'jackie-shroff-frame',
      src: '/images/archive/jackie-shroff-cinema-icon-mf-khan.jpg',
      categoryLabel: 'Cinema Icon',
      era: '1990s',
      title: 'A Classic Frame: Jackie Shroff',
      description: 'Bollywood icon Jackie Shroff sharing a candid moment with Chairman Ahmed Ali Khan.',
      significance: 'Showcasing the cinematic style and distinguished fine tailoring commissioned by Indian cinema legends.'
    },
    {
      id: 'sunil-dutt-cancer-march',
      src: '/images/archive/sunil-dutt-cancer-march-mf-khan-vizag.jpg',
      categoryLabel: 'Public Leadership',
      era: '1990s',
      title: 'A Historic Trio: Sunil Dutt in Vizag',
      description: 'Sunil Dutt, N. Janardhana Reddy, and Ahmed Ali Khan leading a public initiative for cancer awareness.',
      significance: 'Reflecting MF.Khan’s active role in community leadership and humanitarian causes across Andhra Pradesh.'
    },
    {
      id: 'vice-admiral-nadkarni-reception',
      src: '/images/archive/vice-admiral-nadkarni-eastern-naval-command.jpg',
      categoryLabel: 'Naval Command Dignitary',
      era: '1980s',
      title: 'Welcoming Eastern Naval Command Chief: Vice Admiral J.G. Nadkarni',
      description: 'Chairman Mohammed Ahmed Ali Khan and the house welcoming Vice Admiral J.G. Nadkarni, Flag Officer Commanding-in-Chief of Eastern Naval Command, to MF.Khan in Visakhapatnam.',
      significance: 'Reflecting decades of prestigious patronage and dressing high-ranking Indian Naval and Armed Forces commanders with ceremonial precision.'
    },
    {
      id: 'parvathi-kumar-felicitation-8622',
      src: '/images/archive/dr-k-parvathi-kumar-garu-felicitation-mf-khan.jpg',
      categoryLabel: 'Dignitary Felicitation',
      era: '1990s',
      title: 'Felicitation of Dr. K. Parvathi Kumar Garu at Store Opening',
      description: 'Revered spiritual leader, philosopher, and international author Dr. K. Parvathi Kumar Garu being warmly felicitated with floral garlands during a grand new store opening in Visakhapatnam.',
      significance: 'A treasured moment reflecting the deep cultural roots, spiritual blessings, and high civic esteem bestowed upon MF.Khan by the city’s most respected elders.'
    },
    {
      id: 'van-heusen-sports-launch',
      src: '/images/archive/van-heusen-launch-sports-delegation-vizag.jpg',
      categoryLabel: 'Sports & Brand Landmark',
      era: '1990s',
      title: 'Van Heusen Launch & Visiting Sports Delegation',
      description: 'Grand opening and brand showcase featuring visiting international sports athletes and delegates in Visakhapatnam.',
      significance: 'Pioneering international apparel partnerships and sports tie-ups in coastal Andhra Pradesh.'
    },
    {
      id: 'mfkhan-stadium-championship-event',
      src: '/images/archive/mf-khan-stadium-championship-address.jpg',
      categoryLabel: 'Community & Sports',
      era: '1990s',
      title: 'Civic & Sports Championship Address',
      description: 'Chairman Mohammed Ahmed Ali Khan and visiting dignitaries presiding over a major stadium sports tournament under the MF.Khan banner in Visakhapatnam.',
      significance: 'Reflecting decades of community patronage, youth sports sponsorship, and civic leadership across coastal Andhra.'
    },
    {
      id: 'mfkhan-inter-school-trophy-ceremony',
      src: '/images/archive/mf-khan-inter-school-trophy-presentation.jpg',
      categoryLabel: 'Youth & Education',
      era: '1990s',
      title: 'Inter-School Championship Trophy Presentation',
      description: 'Student champions proudly presenting their winner’s shield with educators and Chairman Ahmed Ali Khan at the MF.Khan & Co. sponsored tournament.',
      significance: 'Demonstrating the house’s enduring commitment to student encouragement, athletic sponsorship, and educational empowerment in Visakhapatnam.'
    },
    {
      id: 'kotla-vijaya-bhaskara-reddy',
      src: '/images/archive/former-cm-kotla-vijaya-bhaskara-reddy-mf-khan.jpg',
      categoryLabel: 'Statesman Patron',
      era: '1990s',
      title: 'Audience with Former CM Kotla Vijaya Bhaskara Reddy',
      description: 'Chairman Ahmed Ali Khan in personal consultation with the former Chief Minister of Andhra Pradesh.',
      significance: 'Decades of crafting ceremonial bandhgalas and custom tailored suits for prominent political leadership.'
    },
    {
      id: 'distinguished-formal-reception',
      src: '/images/archive/distinguished-dignitaries-formal-reception.jpg',
      categoryLabel: 'Distinguished Dignitaries',
      era: '1990s',
      title: 'Formal Reception with Distinguished Dignitaries',
      description: 'A formal commemorative gathering with senior civic leaders, government dignitaries, and esteemed patrons in fine ceremonial attire.',
      significance: 'Celebrating the enduring relationships and respect garnered by the house across prominent leadership circles.'
    },
    {
      id: 'international-visitors-vizag-8615',
      src: '/images/archive/international-visitors-vizag-showroom.jpg',
      categoryLabel: 'International Patrons',
      era: '1990s',
      title: 'Hosting International Visitors at the Vizag Store',
      description: 'Chairman Mohammed Ahmed Ali Khan welcoming foreign delegates and international travelers to the Visakhapatnam showroom.',
      significance: 'MF.Khan’s reputation as the premier tailoring atelier in coastal Andhra, trusted by expatriates, tourists, and international maritime visitors.'
    },
    {
      id: 'foreign-patrons-shopping-8616',
      src: '/images/archive/foreign-patrons-shopping-mf-khan.jpg',
      categoryLabel: 'Global Clientele',
      era: '1990s',
      title: 'International Patrons Selecting Custom Attire',
      description: 'Foreign patrons and international visitors shopping for custom tailoring and handcrafted fabrics at MF.Khan Visakhapatnam.',
      significance: 'Decades of dedicated service catering to global clientele seeking authentic Indian craftsmanship and world-class suiting.'
    },

    // ═══════════════════════════════════════════════════════════════════
    // 3. HISTORIC STOREFRONTS, LANDMARKS & ARCHIVAL EPHEMERA
    // ═══════════════════════════════════════════════════════════════════
    {
      id: 'kurupam-store-1940',
      src: '/images/archive/kurupam-store.jpg',
      categoryLabel: 'Original Storefront',
      era: '1940 - 1950s',
      title: 'The Original Kurupam Market Store',
      description: 'The historic first home of M.F. KHAN & Co. in Visakhapatnam where the brand legacy took root.',
      significance: 'Vizag’s foundational luxury tailoring landmark that served coastal Andhra’s prominent families.'
    },
    {
      id: 'kotharoad-flagship-era',
      src: '/images/archive/iconic-kotharoad-flagship-storefront.jpg',
      categoryLabel: 'Historic Storefront',
      era: '1960s - 1970s',
      title: 'The Iconic Kotharoad Establishment',
      description: 'M.F. Khan & Co. storefront in the heart of Vizag’s historic commercial hub at Kotharoad.',
      significance: 'The landmark location where generations of Visakhapatnam families ordered their wedding attire.'
    },
    {
      id: 'chairman-on-scooter-1960',
      src: '/images/archive/chairman-ahmed-ali-khan-scooter-khan-dresses-1960.jpg',
      categoryLabel: 'Historic Storefront',
      era: 'Circa 1960',
      title: 'Chairman Ahmed Ali Khan on Scooter at Khan Dresses (1960)',
      description: 'A rare 1960 archival capture of Chairman Mohammed Ahmed Ali Khan on his scooter outside the historic "Clothiers & Tailors - Khan Dresses" storefront.',
      significance: 'An iconic vintage record capturing the hands-on daily energy and founding decade of luxury tailoring in early Visakhapatnam.'
    },
    {
      id: 'historic-1984-reopening-card',
      src: '/images/archive/1984-mf-khan-mens-shop-reopening-invitation.jpg',
      categoryLabel: 'Historic Invitation',
      era: '12th September 1984',
      title: 'Original 1984 Re-Opening & Men’s Shop Invitation',
      description: 'Original invitation card for the grand 1984 re-opening of MF.Khan & Co. and the launch of the expanded, air-conditioned Men’s Shop on Mahatma Gandhi Road (AVN College Down), Visakhapatnam.',
      significance: 'A verifiable historic artifact marking Vizag’s first luxury air-conditioned menswear destination with historic 5-digit phone number ☎ 62740.'
    },
    {
      id: 'festive-season-rush-mens-shop',
      src: '/images/archive/festive-season-rush-mf-khan-mens-shop.jpg',
      categoryLabel: 'Historic Streetscape',
      era: '1980s - 1990s',
      title: 'Peak Wedding & Festive Season Rush',
      description: 'A bustling street scene outside the iconic "MF.Khan Men’s Shop" and Anjali Pavilion storefront during the peak festive shopping and wedding season in Visakhapatnam.',
      significance: 'Capturing the vibrant energy and overwhelming trust of the city, with crowds of patrons lining up for festive tailoring and wedding attire.'
    },
    {
      id: 'festive-rush-kotharoad-8633',
      src: '/images/archive/festive-wedding-rush-kotharoad-vizag.jpg',
      categoryLabel: 'Festive Streetscape',
      era: '1980s',
      title: 'Festive & Wedding Season Rush at Kotharoad',
      description: 'Crowds of festive shoppers and wedding patrons bustling outside the iconic MF.Khan shopping precinct in Visakhapatnam.',
      significance: 'Illustrating the generational trust and commercial heartbeat surrounding MF.Khan during peak wedding and festival seasons.'
    },
    {
      id: 'chairman-showroom-opening-8632',
      src: '/images/archive/chairman-ahmed-ali-khan-showroom-opening.jpg',
      categoryLabel: 'Store Opening',
      era: '1980s',
      title: 'Chairman Ahmed Ali Khan at Showroom Opening',
      description: 'Chairman Mohammed Ahmed Ali Khan welcoming guests and well-wishers during a milestone showroom opening celebration in Visakhapatnam.',
      significance: 'A commemorative archival photograph marking the continuous expansion of MF.Khan’s retail footprint in the city.'
    },
    {
      id: 'new-store-opening-ceremony-8619',
      src: '/images/archive/grand-new-store-opening-ceremony.jpg',
      categoryLabel: 'Store Inauguration',
      era: '1990s',
      title: 'Grand New Store Opening Ceremony',
      description: 'Festive inaugural gathering with patrons, camera press, and traditional floral decor during the grand opening of a new MF.Khan establishment in Visakhapatnam.',
      significance: 'Milestone celebrations marking the continuous retail growth and community trust in MF.Khan.'
    },
    {
      id: 'ribbon-cutting-inauguration-8637',
      src: '/images/archive/ceremonial-ribbon-cutting-showroom-inauguration.jpg',
      categoryLabel: 'Ceremonial Inauguration',
      era: '1980s - 1990s',
      title: 'Ceremonial Ribbon-Cutting & Showroom Inauguration',
      description: 'Dignitary performing the ceremonial ribbon-cutting to inaugurate the expanded air-conditioned showroom alongside Chairman Ahmed Ali Khan.',
      significance: 'A historic milestone inaugurating modern luxury retail infrastructure in coastal Andhra Pradesh.'
    },
    {
      id: 'fabric-display-sales-ready-8636',
      src: '/images/archive/fabric-showroom-sales-consultants-ready.jpg',
      categoryLabel: 'Fabric Showroom',
      era: '1980s',
      title: 'Fabric Showroom & Sales Consultants at the Ready',
      description: 'Long wooden fabric display counters stocked with thousands of premium suiting bolts, with attentive sales staff ready to assist custom tailoring clients.',
      significance: 'Showcasing the expansive textile inventory and attentive personal service that defined the MF.Khan showroom experience.'
    },
    {
      id: 'historic-digjam-showroom',
      src: '/images/archive/generation-2-store.jpg',
      categoryLabel: 'Historic Showroom',
      era: '1990s',
      title: 'Inside the Exclusive Digjam Showroom',
      description: 'A vintage view inside the historic Digjam exclusive showroom established by MF.Khan in Visakhapatnam, featuring fine suiting racks and custom tailoring displays.',
      significance: 'A landmark showroom that brought high-grade worsted woolens and ready-to-stitch luxury suitings directly to coastal Andhra.'
    },
    {
      id: 'digjam-showroom-interior-8641',
      src: '/images/archive/digjam-exclusive-showroom-modern-interior.jpg',
      categoryLabel: 'Showroom Interior',
      era: '1990s',
      title: 'Modern Interior of the Exclusive Digjam Showroom',
      description: 'Interior view of the exclusive Digjam showroom established by MF.Khan in Visakhapatnam, featuring premium suiting stacks and modern consultation counters.',
      significance: 'Setting new interior design standards for luxury textile retail and fabric selection in coastal Andhra Pradesh.'
    },
    {
      id: 'reid-taylor-decorated-storefront-8621',
      src: '/images/archive/reid-taylor-flagship-storefront-opening.jpg',
      categoryLabel: 'Flagship Launch',
      era: '2000s',
      title: 'Reid & Taylor Flagship Storefront Decorated for Opening',
      description: 'The illuminated Reid & Taylor and Freelook luxury flagship storefront adorned with celebratory evening lights and garlands on its grand opening night.',
      significance: 'Bringing exclusive Scottish luxury woolen suiting brand Reid & Taylor directly to Visakhapatnam in a dedicated flagship format.'
    },
    {
      id: 'king-in-suitings-billboard-8638',
      src: '/images/archive/mf-khan-king-in-suitings-historic-billboard.jpg',
      categoryLabel: 'Vintage Billboard',
      era: '1980s',
      title: 'Historic Billboard: MF.Khan — "King in Suitings"',
      description: 'Iconic 1980s roadside billboard on M.G. Road featuring the slogan "King in Suitings", highlighting MF.Khan as authorized dealer for OCM Suitings (Phone 62740).',
      significance: 'Historic brand advertising cementing MF.Khan’s reputation as the undisputed king of luxury wedding suitings in Visakhapatnam.'
    },
    {
      id: 'historic-outdoor-billboard',
      src: '/images/archive/mf-khan-menswear-landmark-outdoor-billboard.jpg',
      categoryLabel: 'Vintage Advertising',
      era: '1980s',
      title: 'Landmark City Billboard for MF.Khan Menswear',
      description: 'Archival photograph of a prominent outdoor billboard advertisement in Visakhapatnam announcing premium suiting and shirt collections by MF.Khan.',
      significance: 'A pioneering visual advertising campaign that made MF.Khan a household name across coastal Andhra.'
    },
    {
      id: 'storefront-archive-8634',
      src: '/images/archive/architectural-heritage-kotharoad-storefront.jpg',
      categoryLabel: 'Historic Storefront',
      era: '1970s',
      title: 'The Architectural Heritage of Kotharoad',
      description: 'Detailed view of the storefront signage and architecture during the golden tailoring era.',
      significance: 'An iconic street presence that anchored menswear retail in early Visakhapatnam.'
    },

    // ═══════════════════════════════════════════════════════════════════
    // 4. GLOBAL EXPEDITIONS, SOURCING JOURNALS & ATELIER HERITAGE
    // ═══════════════════════════════════════════════════════════════════
    {
      id: 'fabric-vault-inspection',
      src: '/images/archive/gen-2-fabrics.jpg',
      categoryLabel: 'VIP Fabric Lounge',
      era: '2007',
      title: 'The Modern International Fabric Lounge (2007)',
      description: 'The modern VIP fabric consultation lounge established in 2007, showcasing premium imported woolen and silk suit lengths.',
      significance: 'Curating world-renowned European textile mills including Scabal, Loro Piana, and Zegna in an exclusive private consultation setting.'
    },
    {
      id: 'maak-bangkok-emerald-buddha',
      src: '/images/archive/chairman-maak-diary-bangkok-emerald-buddha.jpg',
      categoryLabel: 'Chairman’s Journal',
      era: 'Global Travelogue',
      title: 'From the Chairman’s Diary: M.A.A.K. in Bangkok',
      description: 'A personal archival entry from Chairman Mohammed Ahmed Ali Khan’s (M.A.A.K.) travel journal at the Temple of the Emerald Buddha in Bangkok, Thailand.',
      significance: 'Reflecting the Chairman’s global curiosity and international sourcing journeys that brought global menswear perspectives and textile innovations back to Visakhapatnam.'
    },
    {
      id: 'maak-in-london-expedition',
      src: '/images/archive/chairman-maak-diary-london-bespoke-expedition.jpg',
      categoryLabel: 'Global Travelogue',
      era: '1990s',
      title: 'From the Chairman’s Diary: M.A.A.K. in London',
      description: 'Chairman Mohammed Ahmed Ali Khan (M.A.A.K.) in London, United Kingdom during an international European textile sourcing and study expedition.',
      significance: 'Visiting the traditional home of British fine tailoring to study classic British cut, canvasing, and textile drape, bringing Savile Row-inspired standards to Visakhapatnam.'
    },
    {
      id: 'maak-singapore-hotel-taipan',
      src: '/images/archive/chairman-maak-diary-hotel-taipan-singapore.jpg',
      categoryLabel: 'Global Travelogue',
      era: 'Far East Expeditions',
      title: 'From the Chairman’s Diary: M.A.A.K. in Singapore',
      description: 'Chairman Mohammed Ahmed Ali Khan (M.A.A.K.) at Hotel Taipan in Singapore during an international Far East textile sourcing and trade expedition.',
      significance: 'Documenting international trade journeys that brought modern global fashion trends and imported fabric sourcing back to Visakhapatnam.'
    },
    {
      id: 'maak-sentosa-diary-entry',
      src: '/images/archive/chairman-maak-diary-sentosa-island.jpg',
      categoryLabel: 'Chairman’s Journal',
      era: 'Global Travelogue',
      title: 'From the Chairman’s Diary: M.A.A.K. in Sentosa',
      description: 'An authentic entry from Chairman Mohammed Ahmed Ali Khan’s (M.A.A.K.) travel diary exploring Sentosa Island during his international travels.',
      significance: 'Reflecting the Chairman’s broad global perspective and personal travelogues preserved in the family archives.'
    },
    {
      id: 'digjam-launch-1998',
      src: '/images/archive/digjam-luxury-textile-launch-vizag-1998.jpg',
      categoryLabel: 'Textile Landmark',
      era: '1998',
      title: 'Bringing Digjam Luxury to Vizag',
      description: 'Grand launch bringing the prestigious Digjam woolen textile collection to Visakhapatnam.',
      significance: 'Pioneered direct mill-to-atelier luxury textile partnerships in coastal Andhra Pradesh.'
    },
    {
      id: 'reid-taylor-2007',
      src: '/images/archive/reid-taylor-national-fabric-conference-2007.jpg',
      categoryLabel: 'Global Sourcing',
      era: '2007',
      title: 'Reid & Taylor National Conference',
      description: 'Chairman Ahmed Ali Khan representing MF.Khan at the international luxury fabric symposium.',
      significance: 'Secured exclusive regional distribution for high-twist Scottish and Italian suiting wools.'
    },
    {
      id: 'reid-taylor-fashion-show-8614',
      src: '/images/archive/reid-taylor-international-fashion-showcase.jpg',
      categoryLabel: 'Runway Showcase',
      era: '2000s',
      title: 'Reid & Taylor International Fashion Showcase',
      description: 'Fine luxury suiting silhouettes presented on the runway at the prestigious Reid & Taylor International Fashion Show.',
      significance: 'Showcasing global tailoring standards and high-twist worsted wool styling curated by MF.Khan.'
    },
    {
      id: 'akbar-khan-digjam-car-award-8618',
      src: '/images/archive/ceo-akbar-khan-digjam-car-award.jpg',
      categoryLabel: 'National Recognition',
      era: '1990s',
      title: 'CEO Akbar Khan Awarded New Car by Digjam Mill',
      description: 'CEO of MF.Khan International Mr. Akbar Khan winning and receiving a brand new car presented by Digjam Company leadership at the National Showroom Delegates Convention.',
      significance: 'A proud historic milestone honoring MF.Khan’s leading retail excellence and top suiting dealership across the Southern region.'
    },
    {
      id: 'akbar-khan-digjam-mill-inspection-8620',
      src: '/images/archive/ceo-akbar-khan-digjam-mill-inspection.jpg',
      categoryLabel: 'Mill Inspection',
      era: '2000s',
      title: 'CEO Akbar Khan on Technical Tour at Digjam Mill',
      description: 'CEO Mr. Akbar Khan inspecting woolen manufacturing looms, weave density, and yarn quality control directly on the factory floor at Digjam Mill.',
      significance: 'Hands-on technical mastery and direct mill relations ensuring that only flawless, high-grade suiting fabrics reached MF.Khan clients.'
    },
    {
      id: 'maak-personal-salesmanship-8617',
      src: '/images/archive/chairman-maak-personal-salesmanship-counter.jpg',
      categoryLabel: 'Hands-on Mastery',
      era: '2000s',
      title: 'Chairman M.A.A.K.’s Personal Salesmanship & Client Advisory',
      description: 'Chairman Mohammed Ahmed Ali Khan (M.A.A.K.) personally demonstrating suiting cuts, fabric drape, and fine tailoring at the counter.',
      significance: 'The hallmark of MF.Khan: hands-on leadership where the Chairman himself guided patrons with unmatched expertise and warmth.'
    },
    {
      id: 'chairman-workshop-inspection-8623',
      src: '/images/archive/chairman-workshop-inspection-avn-college-road.jpg',
      categoryLabel: 'Behind the Scenes',
      era: '1980s - 1990s',
      title: 'Chairman Overlooking the Master Tailoring Workshop',
      description: 'Chairman Mohammed Ahmed Ali Khan behind the scenes at the tailoring workshop on AVN College Down Road (Ph. 63125), personally inspecting machine stitching and garment assembly.',
      significance: 'Behind every refined suit was rigorous quality inspection — ensuring every seam, lining, and lapel met the highest tailoring standard.'
    },
    {
      id: 'chairman-cricket-passion',
      src: '/images/archive/chairman-ahmed-ali-khan-cricket-pitch.jpg',
      categoryLabel: 'Chairman’s Passion',
      era: '1980s - 1990s',
      title: 'Chairman Ahmed Ali Khan on the Cricket Pitch',
      description: 'Chairman Mohammed Ahmed Ali Khan geared up in full match whites on the pitch — celebrating his lifelong passion for the gentleman’s game.',
      significance: 'A dedicated sportsman who founded the MF Khan Cricket Club, actively fostering young sporting talent and promoting cricket across Visakhapatnam.'
    },
    {
      id: 'commemorative-house-gathering',
      src: '/images/archive/commemorative-house-gathering-associates.jpg',
      categoryLabel: 'House Fellowship',
      era: '1990s',
      title: 'Commemorative Gathering of the House & Associates',
      description: 'A commemorative gathering bringing together family members, senior associates, and well-wishers during a festive milestone celebration.',
      significance: 'Honoring the lifelong bonds, dedicated team members, and family culture that built the enduring 85-year legacy of MF.Khan.'
    },
    {
      id: 'family-archive-8595',
      src: '/images/archive/archival-moment-mf-khan-atelier.jpg',
      categoryLabel: 'Archival Moments',
      era: '1980s',
      title: 'Archival Moment at the Atelier',
      description: 'Candid archival capture from the inner sanctum of the historic establishment.',
      significance: 'Documenting the daily dedication to client satisfaction and sartorial perfection.'
    },
    {
      id: 'family-archive-8598',
      src: '/images/archive/client-consultations-mf-khan-shop-floor.jpg',
      categoryLabel: 'Atelier Archives',
      era: '1980s',
      title: 'Consultations on the Shop Floor',
      description: 'A snapshot of client advisory and master measurement consultations.',
      significance: 'Where tailoring guidance meets individual style.'
    },
    {
      id: 'family-archive-8599',
      src: '/images/archive/archival-meeting-with-dignitaries.jpg',
      categoryLabel: 'Heritage Meeting',
      era: '1980s',
      title: 'Archival Meeting with Dignitaries',
      description: 'Chairman Ahmed Ali Khan in private discussion with visiting guests.',
      significance: 'Representing the dignity and prestige of Visakhapatnam menswear.'
    },
    {
      id: 'family-archive-8602',
      src: '/images/archive/archival-fellowship-senior-associates-vizag.jpg',
      categoryLabel: 'Heritage Assembly',
      era: '1990s',
      title: 'Archival Fellowship in Vizag',
      description: 'Senior associates and family members during a city event.',
      significance: 'Deep community integration and public respect across coastal Andhra.'
    }
  ], []);

  // Modal navigation helpers
  const currentIndex = useMemo(() => {
    if (!selectedImage) return -1;
    return archiveItems.findIndex(item => item.id === selectedImage.id);
  }, [selectedImage, archiveItems]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setSelectedImage(archiveItems[currentIndex - 1]);
    } else {
      setSelectedImage(archiveItems[archiveItems.length - 1]);
    }
  }, [currentIndex, archiveItems]);

  const handleNext = useCallback(() => {
    if (currentIndex < archiveItems.length - 1) {
      setSelectedImage(archiveItems[currentIndex + 1]);
    } else {
      setSelectedImage(archiveItems[0]);
    }
  }, [currentIndex, archiveItems]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') setSelectedImage(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, handlePrev, handleNext]);

  return (
    <section className="py-24 md:py-32 px-4 md:px-12 bg-[#0a0303] border-t border-accent/20 relative">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <FadeIn className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/10 border border-accent/30 rounded-full">
            <Sparkles size={12} className="text-accent" />
            <span className="text-accent text-[10px] font-mono tracking-[0.3em] uppercase">The Complete Living Archives</span>
          </div>
          
          <h2 className="text-3xl md:text-6xl text-white font-light" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
            Historical Archives & Rare Photographs
          </h2>
          
          <p className="text-[#E8E0D0]/70 max-w-3xl mx-auto font-light text-sm md:text-lg leading-relaxed" style={{ fontFamily: '"Spectral", serif' }}>
            A museum-grade visual chronicle documenting all 85 years of <strong className="text-white font-medium">MF.Khan International</strong> — featuring founder Mohammed Faizulla Khan, celebrity patrons from Kapil Dev to Sunil Dutt, historic storefronts, and global textile expeditions.
          </p>
        </FadeIn>

        {/* Structured Data for Google Images & AI Knowledge Graph */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ImageGallery",
              "name": "MF.Khan International Complete Historical Photograph Archives",
              "description": "Historical photograph archive of MF.Khan International Visakhapatnam since 1940.",
              "url": "https://www.mfkhaninternational.com/heritage",
              "image": archiveItems.map((item) => ({
                "@type": "ImageObject",
                "contentUrl": `https://www.mfkhaninternational.com${item.src}`,
                "name": item.title,
                "caption": `${item.title} (${item.era}) - ${item.description}`,
                "description": item.significance,
                "keywords": "MF Khan, MF.Khan Heritage, Visakhapatnam 1940, Mohammed Faizulla Khan"
              }))
            })
          }}
        />

        {/* Gallery Cards Grid - 2x2 Format on Mobile, 3-4 Cols on Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {archiveItems.map((item, idx) => {
            const descriptiveAlt = `${item.title} (${item.era}) - ${item.description} | MF.Khan Heritage Archives Visakhapatnam`;
            return (
              <FadeIn key={item.id} delay={(idx % 6) * 40}>
                <div
                  onClick={() => setSelectedImage(item)}
                  className="group relative bg-[#140606] border border-white/10 hover:border-accent/60 rounded-sm overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-[0_10px_30px_rgba(196,163,101,0.15)] flex flex-col h-full"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
                    <Image
                      src={item.src}
                      alt={descriptiveAlt}
                      fill
                      className={`transition-all duration-700 opacity-95 group-hover:opacity-100 ${
                        ['faizulla-khan-1940', 'chairman-cricket-passion', 'historic-1984-reopening-card', 'chairman-on-scooter-1960'].includes(item.id) 
                          ? 'object-contain p-2 bg-[#0c0303] group-hover:scale-100' 
                          : 'object-cover group-hover:scale-105'
                      }`}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      loading="lazy"
                    />
                    
                    {/* Era Badge */}
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
                      <span className="px-1.5 py-0.5 sm:px-2.5 sm:py-1 bg-black/80 backdrop-blur-md border border-white/20 text-accent text-[8px] sm:text-[9px] font-mono tracking-wider uppercase rounded-sm">
                        {item.era}
                      </span>
                    </div>

                    {/* Expand Icon */}
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-black/70 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={10} className="text-accent sm:w-3 sm:h-3" />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-[#140606] via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  {/* Card Editorial Info */}
                  <div className="p-3 sm:p-4 md:p-5 flex flex-col justify-between flex-grow space-y-2 sm:space-y-3">
                    <div>
                      <span className="text-accent/80 text-[8px] sm:text-[9px] font-mono tracking-wider uppercase block mb-1">
                        {item.categoryLabel}
                      </span>
                      <h3 className="text-white text-xs sm:text-sm md:text-base font-serif font-medium group-hover:text-accent transition-colors leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-white/60 text-[10px] sm:text-xs leading-relaxed font-light line-clamp-2" style={{ fontFamily: '"Spectral", serif' }}>
                      {item.description}
                    </p>

                    <div className="pt-1.5 sm:pt-2 border-t border-white/5 flex items-center justify-between text-[8px] sm:text-[10px] font-mono text-accent/70">
                      <span>View Story</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

      </div>

      {/* Museum-Grade Interactive Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-8 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative w-full max-w-5xl bg-[#140606] border border-accent/40 rounded-sm shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-accent transition-colors"
              aria-label="Close Archival Viewer"
            >
              <X size={18} />
            </button>

            {/* Left Image Viewport */}
            <div className="relative md:w-3/5 h-64 sm:h-96 md:h-auto min-h-[300px] md:min-h-[500px] bg-black flex items-center justify-center overflow-hidden">
              <Image
                src={selectedImage.src}
                alt={`${selectedImage.title} (${selectedImage.era})`}
                fill
                className="object-contain p-2"
                priority
              />
              
              {/* Prev / Next Modal Controls */}
              <button
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white/80 hover:text-accent hover:border-accent transition-all"
                aria-label="Previous Archival Photo"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white/80 hover:text-accent hover:border-accent transition-all"
                aria-label="Next Archival Photo"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Right Editorial Story & Historic Record */}
            <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-none space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-accent/10 border border-accent/30 text-accent text-[10px] font-mono tracking-widest uppercase rounded-sm">
                    {selectedImage.era}
                  </span>
                  <span className="text-white/50 text-[10px] font-mono tracking-widest uppercase">
                    {selectedImage.categoryLabel}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl text-white font-serif font-medium leading-snug">
                  {selectedImage.title}
                </h3>

                <div className="w-12 h-px bg-accent/40" />

                <p className="text-[#E8E0D0]/80 text-sm md:text-base leading-relaxed font-light" style={{ fontFamily: '"Spectral", serif' }}>
                  {selectedImage.description}
                </p>

                <div className="p-4 bg-black/50 border-l-2 border-accent rounded-sm space-y-1">
                  <span className="text-accent text-[9px] font-mono tracking-widest uppercase block">Historical Significance</span>
                  <p className="text-white/70 text-xs leading-relaxed font-light italic">
                    {selectedImage.significance}
                  </p>
                </div>
              </div>

              {/* Bottom Archival Metadata */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40">
                <span>MF.KHAN ARCHIVES</span>
                <span>REDNAM GARDENS • EST. 1940</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
