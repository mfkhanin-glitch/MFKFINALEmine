import { CustomTailoringStudio } from '@/components/sections/CustomTailoringStudio';
import { CustomMeasurements } from '@/components/sections/CustomMeasurements';
import { FabricCollectionsView } from '@/components/sections/FabricCollectionsView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bespoke Custom Tailoring Experience | MF Khan International Visakhapatnam',
  description: 'Experience bespoke custom tailoring at MF Khan International. Explore curated suiting & sherwani fabrics, personalise every detail, and consult with master pattern cutters.',
  keywords: ['custom tailoring Visakhapatnam', 'bespoke suits Visakhapatnam', 'sherwani tailoring', 'custom tuxedos', 'MF Khan tailoring', 'MF.Khan tailoring'],
};

export default function CustomTailoringPage() {
  return (
    <div className="min-h-screen pt-36 pb-24 bg-[#0a0a09]">
      {/* ── Main Interactive 7-Step Consultation Studio ── */}
      <CustomTailoringStudio />

      {/* ── Fabric Collections Section ── */}
      <div className="border-t border-white/10 pt-20">
        <FabricCollectionsView />
      </div>

      {/* ── Direct Measurement Portal ── */}
      <div className="pt-20">
        <CustomMeasurements />
      </div>
    </div>
  );
}
