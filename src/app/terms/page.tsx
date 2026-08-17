import { Metadata } from 'next';
import Link from 'next/link';
import { FileText, Award, Scale, CheckCircle2, ArrowLeft, Phone, MapPin, Scissors } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service | MF.Khan International',
  description: 'Terms of Service and bespoke tailoring guidelines for MF.Khan International, Vizag’s premier destination for custom menswear since 1940.',
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/terms',
  },
  openGraph: {
    title: 'Terms of Service | MF.Khan International',
    description: 'Bespoke tailoring and store terms for MF.Khan International.',
    url: 'https://www.mfkhaninternational.com/terms',
  },
};

export default function TermsOfServicePage() {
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
            <Scale size={14} className="text-accent" />
            <span className="text-[10px] gold-text font-mono uppercase tracking-widest">Sartorial Agreement</span>
          </div>
          <h1 
            className="text-3xl md:text-5xl font-serif gold-text tracking-wide mb-4"
            style={{ fontFamily: '"Cinzel", "Playfair Display", serif' }}
          >
            Terms of Service
          </h1>
          <p className="text-white/60 text-sm md:text-base font-light leading-relaxed max-w-2xl">
            Welcome to MF.Khan International. These terms govern your use of our digital platforms, showroom services, bespoke tailoring consultations, and garment commissions.
          </p>
          <p className="text-xs font-mono text-white/40 mt-4">
            Effective Date: August 2026
          </p>
        </header>

        {/* Main Content Sections */}
        <div className="space-y-12 text-white/80 leading-relaxed text-sm md:text-base">

          {/* Section 1 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">01.</span> Brand Legacy & Service Overview
            </h2>
            <p className="text-white/70">
              MF.Khan International (established in 1940) provides high-end men&apos;s formalwear, wedding attire, bespoke tailoring, designer sherwanis, tuxedos, and curated luxury fabric cuts. By browsing our website, booking appointments, or commissioning garments, you agree to comply with these terms.
            </p>
          </section>

          {/* Section 2 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">02.</span> Bespoke Tailoring & Fitting Process
            </h2>
            <p className="text-white/70">
              Every custom suit, sherwani, or ceremonial garment at MF.Khan International is handcrafted to the client&apos;s unique measurements:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 pl-2">
              <li><strong className="text-white">Measurements & Fittings:</strong> Accurate measurements are recorded during showroom trials. We recommend attending scheduled fitting sessions to ensure optimal silhouette and drape.</li>
              <li><strong className="text-white">Adjustments & Alterations:</strong> Minor fitting refinements are included with bespoke commissions to guarantee a flawless finish prior to final delivery.</li>
              <li><strong className="text-white">Lead Times:</strong> Production timelines vary based on fabric complexity, hand-embroidery, and seasonal demand. Expected trial and completion dates will be communicated during order booking.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">03.</span> Fabric Selection & Color Variations
            </h2>
            <p className="text-white/70">
              We source natural wool, silk, linen, velvet, and luxury blended fabrics. Due to natural textile dye lots, screen displays, and lighting conditions during digital consultations, subtle variations in shade or texture may occur between sample swatches and the finished garment.
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">04.</span> Order Confirmations & Cancellation Policy
            </h2>
            <p className="text-white/70">
              Because custom-made garments are individually pattern-cut and prepared to your personal specifications:
            </p>
            <ul className="list-disc list-inside space-y-2 text-white/70 pl-2">
              <li>Custom tailoring orders cannot be canceled once fabric cutting or embroidery work has commenced.</li>
              <li>Appointments and consultations may be rescheduled by notifying our showroom concierge at least 24 hours in advance.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">05.</span> Intellectual Property & Heritage
            </h2>
            <p className="text-white/70">
              All branding elements, trade names (&ldquo;MF.Khan International&rdquo;), logos, imagery, digital assets, and bespoke garment designs showcased on this website or in our store remain the exclusive intellectual property of MF.Khan International. Unauthorized copying, reproduction, or commercial distribution is strictly prohibited.
            </p>
          </section>

          {/* Section 6 */}
          <section className="bg-white/[0.02] border border-white/5 rounded-sm p-6 md:p-8 space-y-4">
            <h2 className="text-xl font-serif text-white gold-text flex items-center gap-3">
              <span className="text-xs font-mono text-accent">06.</span> Jurisdiction & Governing Law
            </h2>
            <p className="text-white/70">
              These terms are governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with our services or showroom orders shall be subject to the exclusive jurisdiction of the courts in Visakhapatnam, Andhra Pradesh.
            </p>
          </section>

          {/* Section 7 - Contact */}
          <section className="border-t border-accent/20 pt-8 mt-12">
            <h2 className="text-xl font-serif text-white gold-text mb-4">Concierge & Customer Relations</h2>
            <p className="text-white/70 mb-6">
              Should you require assistance regarding an active order, fitting appointment, or terms clarification, please contact us:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-black/60 border border-white/10 p-6 rounded-sm">
              <div className="flex items-start gap-4">
                <MapPin className="text-accent shrink-0 mt-1" size={18} />
                <div className="text-xs font-mono text-white/80">
                  <p className="text-white font-bold mb-1">MF.KHAN INTERNATIONAL SHOWROOM</p>
                  <p>10-12-1, Jail Road, Rednam Gardens</p>
                  <p>Visakhapatnam, AP, 530002</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 justify-center text-xs font-mono text-white/80">
                <a href="tel:+919182167662" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Phone className="text-accent shrink-0" size={16} />
                  <span>+91 91821 67662</span>
                </a>
                <a href="https://wa.me/919182167662" target="_blank" className="flex items-center gap-3 hover:text-accent transition-colors">
                  <Scissors className="text-accent shrink-0" size={16} />
                  <span>Book Fitting / Consultation</span>
                </a>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
