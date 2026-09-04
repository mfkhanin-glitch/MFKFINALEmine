import { Metadata } from 'next';
import { CustomTailoringMeasurementsView } from '@/components/sections/CustomTailoringMeasurementsView';

export const metadata: Metadata = {
  title: 'Custom Tailoring Measurements & Fitting | MF.Khan Vizag',
  description: 'Submit your custom tailored anatomical measurements online or schedule a master baste fitting trial at our 9,000 sq ft flagship atelier at Rednam Gardens, Visakhapatnam.',
  keywords: [
    'custom tailoring measurements vizag', 'suit fitting visakhapatnam', 'sherwani trial fitting',
    'baste fitting vizag', 'mf khan flagship appointment'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/custom-tailoring/measurements',
  },
};

export default function CustomTailoringMeasurementsPage() {
  return <CustomTailoringMeasurementsView />;
}
