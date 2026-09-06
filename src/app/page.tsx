import { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { CollectionsPreview } from '@/components/sections/CollectionsPreview';
import { GenderSelector } from '@/components/sections/GenderSelector';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { Testimonials } from '@/components/sections/Testimonials';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { FadeIn } from '@/components/animations/FadeIn';
import Link from 'next/link';
import Image from 'next/image';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { LuxuryDivider } from '@/components/ui/LuxuryDivider';

export const metadata: Metadata = {
  title: "MF.Khan International | Wedding Suits & Sherwanis, Vizag",
  description: "MF.Khan International — Vizag's most trusted destination for luxury wedding suits, designer sherwanis, Indo-Western wear, and tuxedos since 1940. 9,000 sq ft showroom at Rednam Gardens, Visakhapatnam.",
  keywords: [
    'mf khan', 'mf.khan', 'mf khan international', 'mf.khan international', 'mf khan vizag',
    'mf khan visakhapatnam', 'mf khan wedding suits', 'mf khan sherwani', 'mf khan suit shop',
    'mf khan rednam gardens', 'mfkhan', 'mfkhaninternational',
    'sherwani vizag', 'sherwani visakhapatnam', 'designer sherwani vizag',
    'indo western vizag', 'indo western visakhapatnam',
    'embroidery suits vizag', 'hand embroidery suits vizag',
    'designer suits vizag', 'designer suits visakhapatnam',
    'wedding suits vizag', 'best wedding suits in visakhapatnam',
    'custom tailoring vizag', 'fine tailoring vizag', 'wedding sherwani visakhapatnam',
    'suit shop in vizag', 'custom made suits visakhapatnam',
    'manyavar vizag', 'manyavar alternative vizag', 'manyavar near me visakhapatnam',
    'ethnic wear vizag', 'ethnic wear visakhapatnam', 'ethnic menswear vizag'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com',
  },
  openGraph: {
    title: "MF.Khan International | Wedding Suits, Sherwanis & Tuxedos in Vizag",
    description: "MF.Khan International — Vizag's most trusted destination for luxury wedding suits, designer sherwanis, and fine tailoring since 1940.",
    url: 'https://www.mfkhaninternational.com',
    siteName: 'MF.Khan International',
    images: ['/og-home.jpg'],
    type: 'website',
  }
};


const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Where is MF Khan in Vizag?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MF.Khan International is located at 10-12-1, Jail Road, Rednam Gardens, Visakhapatnam, Andhra Pradesh 530002. It is Vizag's largest men's wear showroom — a 9,000 sq ft flagship store open 10 AM to 9:30 PM daily."
      }
    },
    {
      "@type": "Question",
      "name": "Who is MF Khan Visakhapatnam?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MF Khan refers to MF.Khan International, founded by Mohammed Faizulla Khan in 1940 in Visakhapatnam. With over 85 years of heritage, MF.Khan International is Vizag's most trusted destination for custom tailored wedding suits, designer sherwanis, Indo-Western wear, and fine tailoring."
      }
    },
    {
      "@type": "Question",
      "name": "What is MF Khan International known for in Vizag?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MF.Khan International is Visakhapatnam's most trusted menswear destination, known for luxury wedding suits, designer sherwanis, Indo-Western wear, and precision custom tailoring. Established in 1940 by Mohammed Faizulla Khan, the showroom at Rednam Gardens spans 9,000 sq ft and has dressed three generations of Vizag grooms."
      }
    },
    {
      "@type": "Question",
      "name": "Does MF Khan International do custom tailoring in Vizag?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. MF.Khan International offers full custom tailoring services in Visakhapatnam — from fabric selection across 200+ international mill fabrics to precision custom tailored fitting. Wedding suits, sherwanis, business suits, and tuxedos can all be custom-made."
      }
    },
    {
      "@type": "Question",
      "name": "Is MF Khan International a Manyavar alternative in Vizag?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "MF.Khan International is the premium local alternative to Manyavar in Visakhapatnam. Unlike Manyavar, MF.Khan International offers custom tailoring, exclusive hand-embroidered pieces, and an in-house fabric library — all within a 9,000 sq ft showroom at Rednam Gardens, Vizag."
      }
    }
  ]
};

export default function Home() {
  return (
    <div className="flex flex-col bg-[#0a0a09]">
      <Hero />

      <GenderSelector />

      <FadeIn>
        <CollectionsPreview />
      </FadeIn>

      <LuxuryDivider />

      {/* Section: Heritage Info */}
      <div className="px-4 md:px-8 py-8 bg-[#0a0a09]">
        <section className="pt-20 pb-16 px-6 md:px-12 bg-[#0d0606] border border-accent/40 rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
            <FadeIn>
              <h2 className="text-[20px] sm:text-2xl md:text-4xl text-[#E8E0D0] font-light leading-snug sm:leading-relaxed font-serif max-w-xl sm:max-w-4xl mx-auto">
                <span className="block sm:inline">Since <span className="italic text-accent">1940</span>, the <Link href="/contact" className="hover:text-accent transition-colors">MF.Khan</Link> name has</span>{' '}
                <span className="block sm:inline">stood for one thing in Visakhapatnam —</span>{' '}
                <span className="block sm:inline font-medium">uncompromising quality.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={100}>
              <p className="text-white/60 text-sm md:text-base leading-loose max-w-3xl mx-auto font-light" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                <span className="text-white/90">MF.Khan International</span> is Vizag&apos;s largest Men&apos;s wear destination — a 9,000 square foot showroom on Jail Road, Visakhapatnam, built to be the city&apos;s definitive destination for the discerning Indian man.
              </p>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-white/60 text-sm md:text-base leading-loose max-w-3xl mx-auto font-light mb-8" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
                Under one roof, every groom finds what his wedding demands from <Link href="/wedding/designer-suits" className="text-accent hover:underline">Designer Suits</Link>, <Link href="/wedding/sherwani" className="text-accent hover:underline">Sherwanis</Link> to <Link href="/wedding/indo-western" className="text-accent hover:underline">Indo-Western</Link> fusion wear, and an extensive International Fabric Collection sourced from the World&apos;s Finest Mills.
                <br /><br />
                Walk in and select from our collections, or commission a garment built to your exact measurements through our fine custom tailoring atelier. Where the <a href="https://maps.app.goo.gl/CvW6fPhqtD71xzRN8" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">MF.Khan International</a> legacy has been practiced without interruption for over eight decades.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <Link href="/heritage" className="hero-btn-secondary inline-flex mt-4">
                Explore Our Legacy
              </Link>
            </FadeIn>
          </div>
        </section>
      </div>

      <LuxuryDivider />

      {/* INSTA Reel Link Section */}
      <section className="py-24 px-6 md:px-12 bg-[#0d0606]">
        <div className="max-w-[1400px] mx-auto space-y-12">
          <FadeIn className="text-center space-y-4">
            <span className="gold-text uppercase tracking-[0.4em] text-[10px]" style={{ fontFamily: '"Spectral", serif' }}>Behind The Scenes</span>
            <h2 className="text-3xl md:text-5xl text-white font-light font-serif">
              Inside the Atelier
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4].map((num) => (
              <FadeIn key={num} delay={num * 150} className="relative aspect-[9/16] overflow-hidden group cursor-pointer border border-white/5 rounded-sm hover:border-accent/40 transition-colors bg-black">
                {/* 
                  Native HTML5 Video for True Silent Autoplay
                  Instagram embeds physically cannot autoplay due to browser cross-origin policies.
                  These now expect local .mp4 files.
                */}
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:scale-105 ease-out pointer-events-none"
                >
                  <source src={`/videos/reel-${num}.mp4`} type="video/mp4" />
                </video>

                {/* Visual Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-xs font-bold uppercase tracking-widest">
                    Inside The Atelier
                  </span>
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex flex-col items-center justify-center backdrop-blur-md">
                    <svg className="w-3 h-3 text-accent" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <LuxuryDivider />

      <ExperienceSection />

      <LuxuryDivider />

      <section className="pt-6 md:pt-10 pb-6 md:pb-12 px-4 md:px-12 bg-[#0a0a09]">
        <div className="max-w-6xl mx-auto space-y-6 md:space-y-10">

          {/* Reputation Section Header */}
          <FadeIn className="text-center flex flex-col items-center mb-0 md:mb-4">
            <h2
              className="gold-text italic"
              style={{
                fontFamily: '"Times New Roman", serif',
                fontSize: 'clamp(26px, 4.5vw, 56px)',
                letterSpacing: '0.0005em',
                fontWeight: 400,
                lineHeight: 1.15,
              }}
            >
              A reputation built<br className="md:hidden" /> over generations.
            </h2>
          </FadeIn>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 md:gap-y-8 max-w-5xl mx-auto">

            {/* Item 1 */}
            <FadeIn delay={100} className="space-y-2 md:space-y-2.5">
              <h3
                className="text-xl md:text-2xl text-white font-light leading-snug"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Craftsmanship <span className="italic text-accent" style={{ fontFamily: '"Times New Roman", serif', fontSize: '1.1em' }}>That Endures</span>
              </h3>
              <p
                className="text-[#E8E0D0]/70 leading-relaxed text-xs md:text-sm"
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
              >
                Every garment at <Link href="/contact" className="hover:text-accent transition-colors text-white/90 underline decoration-accent/40">MF.Khan International</Link> is individually cut, constructed, and finished with the attention that eighty-five years of sartorial practice produces. Not one piece leaves our workroom without it.
              </p>
            </FadeIn>

            {/* Item 2 */}
            <FadeIn delay={200} className="space-y-2 md:space-y-2.5">
              <h3
                className="text-xl md:text-2xl text-white font-light leading-snug"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                A Name <span className="italic text-accent" style={{ fontFamily: '"Times New Roman", serif', fontSize: '1.1em' }}>the City Trusts</span>
              </h3>
              <p
                className="text-[#E8E0D0]/70 leading-relaxed text-xs md:text-sm"
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
              >
                Three generations of Visakhapatnam's families have chosen <Link href="/contact" className="hover:text-accent transition-colors text-white/90 underline decoration-accent/40">MF.Khan International</Link> for their most important occasions. When a father brings his son to us, it is because his own father brought him first.
              </p>
            </FadeIn>

            {/* Item 3 */}
            <FadeIn delay={300} className="space-y-2 md:space-y-2.5">
              <h3
                className="text-xl md:text-2xl text-white font-light leading-snug"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                A Personalized <span className="italic text-accent" style={{ fontFamily: '"Times New Roman", serif', fontSize: '1.1em' }}>Experience</span>
              </h3>
              <p
                className="text-[#E8E0D0]/70 leading-relaxed text-xs md:text-sm"
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
              >
                Every client at <Link href="/contact" className="hover:text-accent transition-colors text-white/90 underline decoration-accent/40">MF.Khan International</Link> is guided through a one-on-one consultation — for fit, for occasion, for intent. M. Akbar Ali Khan personally oversees the experience our wedding clients receive.
              </p>
            </FadeIn>

            {/* Item 4 */}
            <FadeIn delay={400} className="space-y-2 md:space-y-2.5">
              <h3
                className="text-xl md:text-2xl text-white font-light leading-snug"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                Recommended <span className="italic text-accent" style={{ fontFamily: '"Times New Roman", serif', fontSize: '1.1em' }}>by Clients</span>
              </h3>
              <p
                className="text-[#E8E0D0]/70 leading-relaxed text-xs md:text-sm"
                style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}
              >
                We do not measure success in footfall. We measure it in the groom who returns with his younger brother. Our work across Vizag speaks for itself — and our clients speak for us.
              </p>
            </FadeIn>

          </div>
        </div>
      </section>

      <LuxuryDivider />

      <FadeIn>
        <Testimonials />
      </FadeIn>

      <LuxuryDivider />

      <FadeIn>
        <ProcessSteps />
      </FadeIn>

      <LuxuryDivider />

      <FadeIn>
        <BlogPreview />
      </FadeIn>

      <LuxuryDivider />

      <FadeIn>
        <FinalCTA />
      </FadeIn>

      {/* FAQPage Schema — generates rich results in Google SERP for "MF Khan Vizag" queries */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </div>
  );
}
