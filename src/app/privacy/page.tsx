import { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, Eye, FileText, ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | MF.Khan International',
  description: 'Learn how MF.Khan International collects, protects, and handles your personal information for custom tailoring, appointments, and store inquiries.',
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | MF.Khan International',
    description: 'Our commitment to protecting your privacy and personal data at MF.Khan International.',
    url: 'https://www.mfkhaninternational.com/privacy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-accent selection:text-black pt-28 pb-20 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Top Back Nav */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-white/50 hover:text-accent text-xs font-mono tracking-widest uppercase mb-10 transition-colors"
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>

        {/* Page Header */}
        <header className="mb-16 border-b border-white/10 pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/30 rounded-full mb-4">
            <ShieldCheck size={14} className="text-accent" />
            <span className="text-[10px] gold-text font-mono uppercase tracking-widest">Legal & Data Protection</span>
          </div>
          <h1 
            className="text-3xl md:text-5xl font-serif gold-text tracking-wide mb-4"
            style={{ fontFamily: '"Cinzel", "Playfair Display", serif' }}
          >
            Privacy Policy
          </h1>
          <p className="text-white/60 text-sm md:text-base font-light leading-relaxed max-w-2xl">
            At MF.Khan International (Quality Conscious Since 1940), protecting your privacy and ensuring the confidentiality of your personal and measurement data is foundational to our heritage.
          </p>
          <p className="text-xs font-mono text-white/40 mt-4">
            Last Updated: August 2026
          </p>
        </header>

        {/* Main Content Sections */}
        <div className="space-y-12 text-white/80 leading-relaxed text-sm md:text-base">

          {/* Section 1 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">01.</span> Information We Collect
            </h2>
            <p className="text-white/70">
              We collect information that allows us to provide you with custom tailoring, appointment scheduling, and personalized style consultations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 pl-2">
              <li><strong className="text-white">Personal Contact Details:</strong> Name, phone number, email address, and delivery location provided during inquiries or store visits.</li>
              <li><strong className="text-white">Custom Fit & Measurements:</strong> Tailoring measurements, style preferences, posture records, and garment customization specifications.</li>
              <li><strong className="text-white">Consultation Communications:</strong> Details shared via our online inquiry forms, direct calls, or WhatsApp consultations.</li>
              <li><strong className="text-white">Website Analytics:</strong> Anonymous technical data including IP address, browser type, device details, and pages viewed to optimize user experience.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">02.</span> How We Use Your Information
            </h2>
            <p className="text-white/70">
              Your data is strictly used to serve your sartorial requirements. Specifically, we use your information to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 pl-2">
              <li>Process and craft custom tailored suits, sherwanis, and custom tailoring orders.</li>
              <li>Schedule, confirm, and update showroom trials, fittings, and appointments.</li>
              <li>Communicate order statuses, fabric availability, and delivery timelines.</li>
              <li>Provide tailored garment recommendations based on your historical preferences.</li>
              <li>Maintain high standards of security and prevent unauthorized access or fraud.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">03.</span> Confidentiality & Non-Disclosure
            </h2>
            <p className="text-white/70">
              <strong className="text-white">We do not sell, rent, or trade your personal data or measurements to any third parties.</strong>
            </p>
            <p className="text-white/70">
              Your measurement profiles and customer records are accessible exclusively by authorized master tailors and senior consultants at MF.Khan International for the sole purpose of servicing your orders. Third-party service providers (such as logistics partners or website analytics tools) receive only necessary information and are bound by strict non-disclosure obligations.
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">04.</span> Cookies & Tracking Technologies
            </h2>
            <p className="text-white/70">
              Our website uses essential cookies and performance analytics (such as Vercel Analytics) to ensure smooth navigation, fast loading times, and to understand visitor interaction with our collections. You may choose to disable cookies through your browser settings, though certain interactive features may be limited as a result.
            </p>
          </section>

          {/* Section 5 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">05.</span> Data Security & Storage
            </h2>
            <p className="text-white/70">
              We implement industry-standard encryption, secure databases, and operational controls to safeguard your digital and physical records against unauthorized access, alteration, or disclosure.
            </p>
          </section>

          {/* Section 6 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">06.</span> Your Privacy Rights
            </h2>
            <p className="text-white/70">
              You have full rights over your data stored with MF.Khan International. At any time, you may request:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 pl-2">
              <li>A copy of your recorded tailoring measurements and customer profile.</li>
              <li>Corrections or updates to your contact information.</li>
              <li>Permanent deletion of your personal records from our system.</li>
            </ul>
          </section>

          {/* Section 7 - Contact */}
          <section className="border-t border-accent/20 pt-8 mt-12">
            <h2 className="text-xl font-serif text-white gold-text mb-4">Privacy Inquiries & Support</h2>
            <p className="text-white/70 mb-6">
              For any questions regarding this Privacy Policy or your personal data, please reach out to our concierge team:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/60 border border-white/10 p-6 rounded-sm">
              <div className="flex items-start gap-4">
                <MapPin className="text-accent shrink-0 mt-1" size={18} />
                <div className="text-xs font-mono text-white/80">
                  <p className="text-white font-bold mb-1">MF.KHAN INTERNATIONAL</p>
                  <p>10-12-1, Jail Road, Rednam Gardens</p>
                  <p>Visakhapatnam, AP, 530002</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 justify-center text-xs font-mono text-white/80">
                <a href="tel:+919182167662" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Phone className="text-accent shrink-0" size={16} />
                  <span>+91 91821 67662</span>
                </a>
                <a href="https://wa.me/919988393389" target="_blank" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Mail className="text-accent shrink-0" size={16} />
                  <span>Contact Store Concierge</span>
                </a>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
