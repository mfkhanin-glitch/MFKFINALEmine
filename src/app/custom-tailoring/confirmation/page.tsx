import { Metadata } from 'next';
import { CustomTailoringConfirmationView } from '@/components/sections/CustomTailoringConfirmationView';

export const metadata: Metadata = {
  title: 'Custom Tailored Order Reserved | MF.Khan Vizag',
  description: 'Your custom tailoring order at MF.Khan International Visakhapatnam is reserved. Connect with our master tailor concierge.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CustomTailoringConfirmationPage() {
  return <CustomTailoringConfirmationView />;
}
