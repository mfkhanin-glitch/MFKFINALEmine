import { Metadata } from 'next';
import { CustomTailoringCustomiseView } from '@/components/sections/CustomTailoringCustomiseView';

export const metadata: Metadata = {
  title: 'Customise Lapels, Pockets & Monogram | Bespoke Tailoring - MF.Khan Vizag',
  description: 'Personalize every sartorial detail of your custom suit or sherwani at MF.Khan International Visakhapatnam. Select lapel styles, button arrangements, pocket designs, vents, and custom monogramming.',
  keywords: [
    'custom suit lapels vizag', 'bespoke suit customisation', 'tailoring monogram vizag',
    'custom pocket styles', 'double vented suit visakhapatnam'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/custom-tailoring/customise',
  },
};

export default function CustomTailoringCustomisePage() {
  return <CustomTailoringCustomiseView />;
}
