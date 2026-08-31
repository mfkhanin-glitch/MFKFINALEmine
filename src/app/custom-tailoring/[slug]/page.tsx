import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COLLECTIONS_LIST, FABRICS_LIBRARY } from '@/lib/tailoring-data';
import { FadeIn } from '@/components/animations/FadeIn';
import { CustomTailoringStudio } from '@/components/sections/CustomTailoringStudio';
import { getCategories } from '@/lib/categories-store';
import { CheckCircle2 } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface GarmentSeoPageProps {
  params: Promise<{ slug: string }>;
}

const SEO_GARMENTS_MAP: Record<string, {
  title: string;
  subtitle: string;
  metaDesc: string;
  collectionSlug: string;
  heroImage: string;
  features: string[];
}> = {
  'wedding-suits': {
    title: 'Bespoke Custom Wedding Suits & Tuxedos',
    subtitle: 'Hand-Drafted Groom Suiting & Ceremonial Barathea Weaves',
    metaDesc: 'Explore bespoke custom wedding suits in Visakhapatnam at MFKhan International. Hand-cut canvas, silk linings, and master fitting for grooms.',
    collectionSlug: 'three-piece-suits',
    heroImage: '/images/fitting-tailored.jpg',
    features: ['Floating Full Canvas Chest Piece', 'Pure Silk Barathea & Velvet Linings', 'Hand-stitched Pick Lapel Edge', 'Hand-Carved Metallic Buttons'],
  },
  'tuxedos': {
    title: 'Custom Tuxedos & Black Tie Tailoring',
    subtitle: 'Midnight Silk Barathea & Satin Peaked Dinner Jackets',
    metaDesc: 'Custom tuxedo tailoring in Visakhapatnam. Satin lapel dinner jackets, velvet tuxedos, and black-tie consultation at MFKhan International.',
    collectionSlug: 'tuxedos',
    heroImage: '/images/fitting-slim.jpg',
    features: ['Pure Silk Grosgrain Lapels', 'Single Button Stance', 'Satin Trimmed Trousers', 'Hand-Monogrammed Lining'],
  },
  'three-piece-suits': {
    title: 'Custom Three Piece Suits',
    subtitle: 'Structured Vest & Sculpted Italian Wool Jackets',
    metaDesc: 'Custom 3-piece suit tailoring in Visakhapatnam. Tailored waistcoats and executive power suiting by MFKhan International.',
    collectionSlug: 'three-piece-suits',
    heroImage: '/images/fitting-tailored.jpg',
    features: ['Adjustable Back Waistcoat', 'Double Side Vents', 'Flat Front Side-Adjuster Trousers', 'Super 150s Australian Wool'],
  },
  'sherwanis': {
    title: 'Custom Sherwani Tailoring & Hand Embroidery',
    subtitle: 'Benarasi Raw Silk & Handcrafted Zardozi Artistry',
    metaDesc: 'Custom wedding sherwanis in Visakhapatnam. Royal Benarasi silk, zardozi embroidery, and bespoke groom fittings at MFKhan International.',
    collectionSlug: 'sherwanis',
    heroImage: '/images/wedding-sherwani.jpg',
    features: ['Authentic Benarasi Raw Silk', 'Handcrafted Zardozi Embellishments', 'Structured Canvas Interfacing', 'Custom Safa & Stole Pairings'],
  },
  'indo-western': {
    title: 'Indo Western Tailoring',
    subtitle: 'Asymmetric Draping & Contemporary Heritage Layers',
    metaDesc: 'Custom Indo-Western tailoring in Visakhapatnam. Asymmetric jackets, chest crests, and celebratory sangeet wear by MFKhan International.',
    collectionSlug: 'indo-western',
    heroImage: '/images/wedding-embroidery.jpg',
    features: ['Asymmetric Button Placket', 'Layered Draped Silhouette', 'Italian Wool-Silk Blends', 'Hand-Polished Brass Buttons'],
  },
  'bandhgalas': {
    title: 'Bespoke Bandhgala Tailoring',
    subtitle: 'Classic Indian Military Neckband Collar & Barathea Wool',
    metaDesc: 'Bespoke Bandhgala tailoring in Visakhapatnam. Classic mandarin collar jackets crafted in silk brocades and Barathea wool.',
    collectionSlug: 'bandhgalas',
    heroImage: '/images/handwork-lapel1.jpg',
    features: ['Stiffened Mandarin Collar', 'Concealed Inner Placket', 'Pure Silk Pocket Square Trim', 'Biella Barathea Weaves'],
  },
  'custom-blazers': {
    title: 'Bespoke Custom Blazers',
    subtitle: 'Unstructured Smart Tailoring & Lightweight Worsted Tweeds',
    metaDesc: 'Custom blazer tailoring in Visakhapatnam. Single and double breasted smart blazers for corporate and cocktail occasions.',
    collectionSlug: 'custom-blazers',
    heroImage: '/images/wedding-navy-blazer.jpg',
    features: ['Unstructured Soft Shoulder', 'Patch or Flap Pocket Styling', 'Horn or Metallic Buttons', 'Crease-Resistant High-Twist Wool'],
  },
  'double-breasted-suits': {
    title: 'Double Breasted Suits',
    subtitle: 'Commanding 6x2 Stance & Bold Peak Lapel Architecture',
    metaDesc: 'Bespoke double breasted suits in Visakhapatnam. Command presence with 6x2 button stance and Italian merino wool suiting.',
    collectionSlug: 'double-breasted-suits',
    heroImage: '/images/fitting-classic.jpg',
    features: ['Sharp Wide Peak Lapels', 'Full Canvas Floating Chest', 'Side Adjuster Trousers', 'Executive Glen Plaid & Stripes'],
  },
  'custom-shirts': {
    title: 'Bespoke Custom Shirts',
    subtitle: '200s Egyptian Giza Cotton & Single-Needle Stitching',
    metaDesc: 'Custom shirt tailoring in Visakhapatnam. Single-needle stitched Egyptian Giza cotton shirts crafted to your posture.',
    collectionSlug: 'custom-shirts',
    heroImage: '/images/fitting-slim.jpg',
    features: ['100% Giza 87 Egyptian Cotton', 'Removable German Interlining Collar Stays', 'Hand-stitched French Cuffs', 'Custom Monogramming'],
  },
  'custom-trousers': {
    title: 'Custom Bespoke Trousers',
    subtitle: 'Side Adjusters, Pleats & Hand-Cut Extended Waistbands',
    metaDesc: 'Custom trousers in Visakhapatnam. Hand-cut trousers with side adjusters, pleats, and Italian gabardine twills by MFKhan International.',
    collectionSlug: 'custom-trousers',
    heroImage: '/images/fitting-classic.jpg',
    features: ['Extended Gurkha Waistband', 'Side Adjusters (No Belt Loops)', 'Internal Rubber Shirt Grip Tape', 'Hand-turned Turn Up Cuffs'],
  },
};

export async function generateMetadata({ params }: GarmentSeoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = SEO_GARMENTS_MAP[slug];
  if (!config) return { title: 'Custom Tailoring | MF Khan International' };

  return {
    title: `${config.title} | MF Khan International Visakhapatnam`,
    description: config.metaDesc,
    keywords: [slug.replace('-', ' '), 'custom tailoring Visakhapatnam', 'MF Khan International', 'MF.Khan International', 'bespoke suiting'],
  };
}

export default async function GarmentSeoPage({ params }: GarmentSeoPageProps) {
  const { slug } = await params;
  const config = SEO_GARMENTS_MAP[slug];

  if (!config) {
    notFound();
  }

  const allCategories = await getCategories();
  const catConfig = allCategories.find(c => c.id === `custom-tailoring/${slug}` || c.slug === slug);
  const heroImage = catConfig?.coverImage || catConfig?.hubImage || config.heroImage;
  const pageTitle = catConfig?.title || config.title;
  const pageSubtitle = catConfig?.subtitle || config.subtitle;

  const collection = COLLECTIONS_LIST.find(c => c.slug === config.collectionSlug) || COLLECTIONS_LIST[0];

  return (
    <div className="min-h-screen pt-36 pb-24 bg-[#0a0a09]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        {/* ── Editorial Hero ── */}
        <FadeIn className="text-center space-y-6 mb-20 border-b border-white/10 pb-16">
          <span className="text-accent text-[11px] uppercase tracking-[0.4em] font-mono">
            Bespoke Garment Specification
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#E8E0D0] font-light max-w-4xl mx-auto">
            {pageTitle}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            {pageSubtitle}
          </p>

          <div className="pt-4 flex justify-center gap-4">
            <Link href="/custom-tailoring#studio-stepper" className="hero-btn-primary">
              Begin Tailoring Enquiry
            </Link>
            <a href="tel:+919988393389" className="hero-btn-secondary">
              Book Showroom Fitting
            </a>
          </div>
        </FadeIn>

        {/* ── Key Craftsmanship Features ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative h-[450px] w-full border border-white/10">
            <Image
              src={heroImage}
              alt={pageTitle}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-accent text-[10px] uppercase tracking-[0.3em] font-mono">Craftsmanship Benchmarks</span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#E8E0D0]">Master Pattern Drafting & Canvas Structure</h2>
              <p className="text-white/60 font-light text-sm leading-relaxed">
                Every {collection.name} is individually hand-cut onto heavy drafting paper according to your anatomical posture. Never mass-produced or machine-graded off the rack.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {config.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/5 p-4 border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span className="text-xs font-mono text-white/80">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Interactive 7-Step Funnel Embed ── */}
        <div className="border-t border-white/10 pt-16">
          <CustomTailoringStudio />
        </div>

      </div>
    </div>
  );
}
