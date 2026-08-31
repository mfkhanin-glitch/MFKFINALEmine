import { Metadata } from 'next';
import { CustomTailoringFabricsView } from '@/components/sections/CustomTailoringFabricsView';

export const metadata: Metadata = {
  title: 'Custom Tailoring Fabrics | Italian Wool, Silk & Cashmere - MF.Khan Vizag',
  description: 'Explore the bespoke fabric library at MF.Khan International Visakhapatnam. Select from Super 120s to Super 160s Italian wool, English worsteds, pure Banarasi brocades, and raw silks.',
  keywords: [
    'custom tailoring fabrics vizag', 'italian wool fabric visakhapatnam', 'suit cloth vizag',
    'bespoke suiting fabrics', 'sherwani fabric visakhapatnam', 'mf khan fabrics'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/custom-tailoring/fabrics',
  },
};

export default function CustomTailoringFabricsPage() {
  return <CustomTailoringFabricsView />;
}
