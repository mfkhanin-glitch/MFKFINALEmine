import { Metadata } from 'next';
import { CustomTailoringConfirmationView } from '@/components/sections/CustomTailoringConfirmationView';

export const metadata: Metadata = {
  title: 'Bespoke Commission Reserved | MF.Khan Vizag',
  description: 'Your bespoke tailoring commission at MF.Khan International Visakhapatnam is reserved. Connect with our master tailor concierge.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CustomTailoringConfirmationPage() {
  return <CustomTailoringConfirmationView />;
}
