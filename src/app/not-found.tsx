import Link from 'next/link';
import { PrimaryBrandLogo } from '@/components/brand/PrimaryBrandLogo';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a09] text-white flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden">
      {/* Background ambient gold glow */}
      <div className="absolute w-[500px] h-[500px] bg-accent/5 rounded-full blur-[140px] pointer-events-none -top-24 -left-24" />
      <div className="absolute w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -bottom-24 -right-24" />

      <div className="relative z-10 max-w-xl mx-auto text-center space-y-8">
        {/* Brand Logo */}
        <div className="flex justify-center mb-6">
          <PrimaryBrandLogo />
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-medium">Page Not Found — 404</p>
          <h1 
            className="text-3xl md:text-5xl font-light text-[#E8E0D0] tracking-wide"
            style={{ fontFamily: '"Cormorant Garamond", "Times New Roman", serif' }}
          >
            A Piece of Timeless Craft
          </h1>
          <p className="text-sm md:text-base text-white/60 font-light leading-relaxed max-w-md mx-auto">
            The page or garment link you requested is currently unavailable or has been archived. Explore our curated collections below.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/"
            className="w-full sm:w-auto px-8 py-3.5 bg-accent text-black text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white transition-colors duration-300"
          >
            Return to Atelier
          </Link>
          <Link
            href="/wedding/designer-suits"
            className="w-full sm:w-auto px-8 py-3.5 border border-white/20 text-[#E8E0D0] text-xs uppercase tracking-[0.2em] hover:border-accent hover:text-accent transition-colors duration-300"
          >
            Wedding Suits
          </Link>
          <Link
            href="/custom-tailoring"
            className="w-full sm:w-auto px-8 py-3.5 border border-white/20 text-[#E8E0D0] text-xs uppercase tracking-[0.2em] hover:border-accent hover:text-accent transition-colors duration-300"
          >
            Custom Tailoring
          </Link>
        </div>
      </div>
    </div>
  );
}
