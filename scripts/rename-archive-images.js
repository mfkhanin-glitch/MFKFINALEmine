const fs = require('fs');
const path = require('path');

const archiveDir = path.join(__dirname, '../public/images/archive');

const mapping = {
  'IMG_8594.JPG.jpeg': 'kapil-dev-1983-world-cup-mf-khan.jpg',
  'IMG_8591.JPG.jpeg': 'kapil-dev-candid-afternoon-mf-khan.jpg',
  'IMG_8589.JPG.jpeg': 'kapil-dev-chairman-ahmed-ali-khan.jpg',
  'IMG_8588.JPG.jpeg': 'mohammad-azharuddin-cricket-captain-mf-khan.jpg',
  'IMG_8604.JPG.jpeg': 'azharuddin-mf-khan-young-blood.jpg',
  'IMG_8612.JPG.jpeg': 'sir-clive-lloyd-west-indies-world-cup-mf-khan.jpg',
  'IMG_8605.JPG.jpeg': 'jackie-shroff-cinema-icon-mf-khan.jpg',
  'IMG_8630.JPG.jpeg': 'sunil-dutt-cancer-march-mf-khan-vizag.jpg',
  'IMG_8639.JPG.jpeg': 'vice-admiral-nadkarni-eastern-naval-command.jpg',
  'IMG_8622.JPG.jpeg': 'dr-k-parvathi-kumar-garu-felicitation-mf-khan.jpg',
  'IMG_8593.JPG.jpeg': 'van-heusen-launch-sports-delegation-vizag.jpg',
  'IMG_8596.JPG.jpeg': 'mf-khan-stadium-championship-address.jpg',
  'IMG_8597.JPG.jpeg': 'mf-khan-inter-school-trophy-presentation.jpg',
  'IMG_8608.JPG.jpeg': 'former-cm-kotla-vijaya-bhaskara-reddy-mf-khan.jpg',
  'IMG_8607.JPG.jpeg': 'distinguished-dignitaries-formal-reception.jpg',
  'IMG_8615.JPG.jpeg': 'international-visitors-vizag-showroom.jpg',
  'IMG_8616.JPG.jpeg': 'foreign-patrons-shopping-mf-khan.jpg',
  'IMG_8635.JPG.jpeg': 'iconic-kotharoad-flagship-storefront.jpg',
  'IMG_8626.JPG.jpeg': 'chairman-ahmed-ali-khan-scooter-khan-dresses-1960.jpg',
  'IMG_8631.JPG.jpeg': '1984-mf-khan-mens-shop-reopening-invitation.jpg',
  'IMG_8601.JPG.jpeg': 'festive-season-rush-mf-khan-mens-shop.jpg',
  'IMG_8633.JPG.jpeg': 'festive-wedding-rush-kotharoad-vizag.jpg',
  'IMG_8632.JPG.jpeg': 'chairman-ahmed-ali-khan-showroom-opening.jpg',
  'IMG_8619.JPG.jpeg': 'grand-new-store-opening-ceremony.jpg',
  'IMG_8637.JPG.jpeg': 'ceremonial-ribbon-cutting-showroom-inauguration.jpg',
  'IMG_8636.JPG.jpeg': 'fabric-showroom-sales-consultants-ready.jpg',
  'IMG_8641.JPG.jpeg': 'digjam-exclusive-showroom-modern-interior.jpg',
  'IMG_8621.JPG.jpeg': 'reid-taylor-flagship-storefront-opening.jpg',
  'IMG_8638.JPG.jpeg': 'mf-khan-king-in-suitings-historic-billboard.jpg',
  'IMG_8603.JPG.jpeg': 'mf-khan-menswear-landmark-outdoor-billboard.jpg',
  'IMG_8634.JPG.jpeg': 'architectural-heritage-kotharoad-storefront.jpg',
  'IMG_8625.JPG.jpeg': 'chairman-maak-diary-bangkok-emerald-buddha.jpg',
  'IMG_8610.JPG.jpeg': 'chairman-maak-diary-london-bespoke-expedition.jpg',
  'IMG_8624.JPG.jpeg': 'chairman-maak-diary-hotel-taipan-singapore.jpg',
  'IMG_8627.JPG.jpeg': 'chairman-maak-diary-sentosa-island.jpg',
  'IMG_8611.JPG.jpeg': 'digjam-luxury-textile-launch-vizag-1998.jpg',
  'IMG_8613.JPG.jpeg': 'reid-taylor-national-fabric-conference-2007.jpg',
  'IMG_8614.JPG.jpeg': 'reid-taylor-international-fashion-showcase.jpg',
  'IMG_8618.JPG.jpeg': 'ceo-akbar-khan-digjam-car-award.jpg',
  'IMG_8620.JPG.jpeg': 'ceo-akbar-khan-digjam-mill-inspection.jpg',
  'IMG_8617.JPG.jpeg': 'chairman-maak-personal-salesmanship-counter.jpg',
  'IMG_8623.JPG.jpeg': 'chairman-workshop-inspection-avn-college-road.jpg',
  'IMG_8606.JPG.jpeg': 'chairman-ahmed-ali-khan-cricket-pitch.jpg',
  'IMG_8600.JPG.jpeg': 'commemorative-house-gathering-associates.jpg',
  'IMG_8595.JPG.jpeg': 'archival-moment-mf-khan-atelier.jpg',
  'IMG_8598.JPG.jpeg': 'client-consultations-mf-khan-shop-floor.jpg',
  'IMG_8599.JPG.jpeg': 'archival-meeting-with-dignitaries.jpg',
  'IMG_8602.JPG.jpeg': 'archival-fellowship-senior-associates-vizag.jpg'
};

let count = 0;
for (const [oldName, newName] of Object.entries(mapping)) {
  const oldPath = path.join(archiveDir, oldName);
  const newPath = path.join(archiveDir, newName);
  if (fs.existsSync(oldPath)) {
    fs.copyFileSync(oldPath, newPath);
    count++;
    console.log(`Copied: ${oldName} -> ${newName}`);
  } else {
    console.warn(`File not found: ${oldName}`);
  }
}

console.log(`Successfully created ${count} descriptive SEO images.`);
