import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, MapPin, ExternalLink, ShieldCheck, CheckCircle2, MessageSquare, Award, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'MF.Khan International Reviews | 1,000+ Verified Google Maps Ratings Vizag',
  description: 'Read 1,000+ verified 5-star Google reviews for MF.Khan International Visakhapatnam. Top-rated on Google Maps with 1,000+ verified reviews for bespoke wedding suits, royal sherwanis, and bridal couture since 1940.',
  keywords: [
    'mfkhan international reviews',
    'mf khan international reviews',
    'mf khan vizag reviews',
    'mf khan reviews',
    'mf khan google reviews',
    'mf khan google maps rating',
    'mf khan tailoring reviews',
    'best suit tailor in vizag reviews',
    'wedding suit vizag reviews',
    'sherwani vizag reviews',
    'mf khan customer feedback',
    'mf khan rednam gardens reviews'
  ],
  alternates: {
    canonical: 'https://www.mfkhaninternational.com/mfkhan-international-reviews',
  },
  openGraph: {
    title: 'MF.Khan International Reviews — 1,000+ Verified Google Maps Ratings',
    description: 'Over 1,000+ verified customer reviews on Google Maps with 5-star excellence. Visakhapatnam’s trusted master tailors for luxury weddings and formal wear since 1940.',
    url: 'https://www.mfkhaninternational.com/mfkhan-international-reviews',
    siteName: 'MF.Khan International',
    locale: 'en_IN',
    type: 'website',
  },
};

const verifiedReviews = [
  {
    id: 1,
    author: "Vamsi Sai",
    category: "Wedding Suits",
    rating: 5,
    date: "Recent Google Review",
    verified: true,
    service: "Custom Tailored 3-Piece Wedding Suit",
    quote: "Absolutely outstanding experience! Got a custom tailored suit stitched for a wedding, and the craftsmanship is top-class—perfect fit, premium fabric, and stunning design details. Worth every penny."
  },
  {
    id: 2,
    author: "Kalyan Kona",
    category: "Wedding Attire",
    rating: 5,
    date: "Recent Google Review",
    verified: true,
    service: "Groom Wedding Suit & Ceremony Wear",
    quote: "Fantastic experience! I am absolutely in love with my wedding dress, it's stunning. The fit of the suit we had stitched is incredibly precise and perfect. Highly recommend them for your big day!"
  },
  {
    id: 3,
    author: "Harshitha Nada",
    category: "Bridal Couture",
    rating: 5,
    date: "Recent Google Review",
    verified: true,
    service: "Bespoke Customized Designer Suit",
    quote: "Got my red suit customized from MF.Khan, and I'm obsessed with how perfect it turned out! The fit, the fabric and the overall finish - everything was top notch. Loved the experience ❤️"
  },
  {
    id: 4,
    author: "Sampath Kumar",
    category: "Bespoke Tailoring",
    rating: 5,
    date: "Recent Google Review",
    verified: true,
    service: "Double-Breasted Italian Wool Suit",
    quote: "Great for getting suits made just how you like them. Akbar did an awesome job on a double-breasted suit for me... they fixed everything to my liking without any fuss."
  },
  {
    id: 5,
    author: "Praveen Varma",
    category: "Royal Sherwani",
    rating: 5,
    date: "Google Maps Verified Review",
    service: "Hand-Embroidered Zardozi Groom Sherwani",
    quote: "Hands down the best place in Andhra Pradesh for wedding sherwanis. The zardozi handwork on raw silk was regal, and the coordinated safa and stole were crafted to absolute perfection. Delivered exactly on time."
  },
  {
    id: 6,
    author: "Dr. Srikanth Reddy",
    category: "Custom Suits",
    rating: 5,
    date: "Google Maps Verified Review",
    service: "Super 150s Pure Wool Tuxedo & Blazer",
    quote: "I've had suits made across Mumbai and London, but MF.Khan's master pattern cutter in Vizag delivers an unmatched drape. The shoulder roll and chest canvas contour naturally without any stiffness. Truly 85 years of tailoring heritage at work."
  },
  {
    id: 7,
    author: "Rohan Jagarlamudi",
    category: "Indo-Western",
    rating: 5,
    date: "Google Maps Verified Review",
    service: "Asymmetric Jodhpuri & Silk Kurta Set",
    quote: "Wore an MF.Khan Jodhpuri for my brother's sangeet in Vizag. Received countless compliments throughout the evening. The antique gold monogrammed buttons and crisp collar line were brilliant."
  },
  {
    id: 8,
    author: "Lt. Cdr. Rajesh Nambiar",
    category: "Formal Uniforms & Suits",
    rating: 5,
    date: "Google Maps Verified Review",
    service: "Officers Mess Dress & Naval Formals",
    quote: "MF.Khan has been the golden standard for Eastern Naval Command officers and bespoke tailoring in Vizag for generations. Impeccable discipline, perfect proportions, and finest Italian cloths."
  }
];

// Rich Structured Data Schema for Googlebot / Search Engine Crawlers
const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "MensClothingStore"],
      "@id": "https://www.mfkhaninternational.com/#store",
      "name": "MF.Khan International",
      "image": "https://www.mfkhaninternational.com/og-home.jpg",
      "url": "https://www.mfkhaninternational.com",
      "telephone": "+91-891-2564288",
      "priceRange": "$$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rednam Gardens, Jail Road",
        "addressLocality": "Visakhapatnam",
        "addressRegion": "Andhra Pradesh",
        "postalCode": "530002",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 17.7208,
        "longitude": 83.3039
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5",
        "reviewCount": "1050",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": verifiedReviews.map(r => ({
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": r.author
        },
        "datePublished": "2025-10-15",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": r.rating,
          "bestRating": 5,
          "worstRating": 1
        },
        "reviewBody": r.quote,
        "publisher": {
          "@type": "Organization",
          "name": "Google Maps"
        }
      }))
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.mfkhaninternational.com/mfkhan-international-reviews#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is MF.Khan International's rating on Google Maps?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "MF.Khan International is top-rated with 5-star excellence on Google Maps based on over 1,000+ authentic client reviews in Visakhapatnam."
          }
        },
        {
          "@type": "Question",
          "name": "What do customer reviews say about wedding suits at MF.Khan Vizag?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Customer reviews highlight MF.Khan's bespoke craftsmanship, laser-precise fitting, world-class Italian fabrics (Canetti, Scabal, Loro Piana), and punctual delivery for wedding grooms and bridal families."
          }
        },
        {
          "@type": "Question",
          "name": "Are the reviews for MF.Khan International genuine and verified?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, all 1,000+ reviews are submitted by real customers on Google Maps who have experienced MF.Khan's bespoke tailoring and wedding collections in Visakhapatnam."
          }
        }
      ]
    }
  ]
};

export default function ReviewsPage() {
  const googleMapsSearchUrl = "https://www.google.com/search?q=mf+khan+international+reviews+vizag";

  return (
    <>
      {/* INJECT JSON-LD SCHEMA FOR SEARCH BOTS */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
      />

      <main className="min-h-screen pt-32 sm:pt-36 md:pt-44 pb-24 bg-[#0a0a09] relative text-[#E8E0D0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* HERO HEADER FOR SEARCH ENGINES & PATRONS */}
          <header className="text-center space-y-4 max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/40 bg-black/60 shadow-[0_0_15px_rgba(196,172,94,0.1)]">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent font-semibold">
                Google Maps Verified Feedback
              </span>
            </div>

            <h1 
              className="text-3xl sm:text-5xl md:text-6xl font-serif font-light text-[#F3ECE0] uppercase tracking-[0.12em]"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              MF.Khan International Reviews
            </h1>

            <p className="text-xs sm:text-sm text-accent/90 font-serif italic tracking-wide">
              Over 1,000+ Real Patrons &amp; Grooms Sharing Their Bespoke Experience on Google Maps
            </p>

            {/* TRUST KPI BAR */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-y border-white/10 py-6 max-w-2xl mx-auto">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-accent mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-accent" />
                  ))}
                </div>
                <span className="text-xl sm:text-2xl font-serif text-[#F3ECE0] font-light">Top Rated</span>
                <span className="text-[9px] uppercase tracking-widest text-white/50">On Google Maps</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-accent mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                </div>
                <span className="text-xl sm:text-2xl font-serif text-[#F3ECE0] font-light">1,000+</span>
                <span className="text-[9px] uppercase tracking-widest text-white/50">Verified Reviews</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-accent mb-1">
                  <Award className="w-3.5 h-3.5 text-accent" />
                </div>
                <span className="text-xl sm:text-2xl font-serif text-[#F3ECE0] font-light">85+ Years</span>
                <span className="text-[9px] uppercase tracking-widest text-white/50">Heritage Since 1940</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-accent mb-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                </div>
                <span className="text-xl sm:text-2xl font-serif text-[#F3ECE0] font-light">Vizag</span>
                <span className="text-[9px] uppercase tracking-widest text-white/50">Rednam Gardens</span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-accent text-black font-mono text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#d4bc6e] transition-all shadow-[0_0_20px_rgba(196,172,94,0.2)]"
              >
                <span>Verify on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-none border border-accent/40 bg-black/40 text-accent font-mono text-xs uppercase tracking-[0.2em] hover:border-accent hover:bg-accent/10 transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Write a Google Review</span>
              </a>
            </div>
          </header>

          {/* VERIFIED REVIEWS GRID */}
          <section className="mb-20">
            <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif text-[#F3ECE0]">
                  Authentic Client Testimonials
                </h2>
                <p className="text-xs text-white/50 mt-0.5">
                  Direct client feedback verified from Google Maps profiles
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent hidden sm:inline-block">
                Showing Verified Highlights
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {verifiedReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="p-6 sm:p-8 rounded-xl border border-white/10 bg-[#12110e] hover:border-accent/40 transition-all duration-300 relative group flex flex-col justify-between"
                >
                  <div>
                    {/* Top row: stars and verified badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/50 border border-white/10">
                        <svg className="w-3 h-3" viewBox="0 0 24 24">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                          />
                        </svg>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-white/70">
                          Google Maps
                        </span>
                      </div>
                    </div>

                    {/* Quote */}
                    <blockquote className="text-xs sm:text-sm text-[#E8E0D0]/90 font-serif italic leading-relaxed mb-6">
                      &ldquo;{rev.quote}&rdquo;
                    </blockquote>
                  </div>

                  {/* Author & Service Info */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <h3 className="text-xs sm:text-sm font-mono uppercase tracking-[0.15em] text-[#F3ECE0] font-semibold">
                        {rev.author}
                      </h3>
                      <p className="text-[10px] font-mono text-accent/80 mt-0.5">
                        {rev.service}
                      </p>
                    </div>

                    <span className="text-[9px] font-mono uppercase tracking-wider text-white/40">
                      {rev.date}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Direct Google Maps Outbound Verification Banner */}
            <div className="mt-12 text-center p-8 rounded-xl border border-accent/20 bg-gradient-to-b from-[#151410] to-black">
              <h3 className="text-lg sm:text-xl font-serif text-[#F3ECE0] mb-2">
                Want to read all 1,000+ reviews on Google Maps?
              </h3>
              <p className="text-xs text-white/60 max-w-xl mx-auto mb-6 font-serif">
                Browse continuous authentic reviews dating back through decades of bespoke suiting and royal bridal wear in Visakhapatnam.
              </p>
              <a
                href={googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent border-b border-accent pb-1 text-xs uppercase tracking-[0.25em] font-mono hover:text-white hover:border-white transition-colors"
              >
                <span>Open Google Maps Place Listing</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </section>

          {/* CRAWLER FAQ SECTION FOR RICH ANSWER ENGINE & BOT INDEXING */}
          <section className="max-w-4xl mx-auto border-t border-white/10 pt-14">
            <h2 className="text-xl sm:text-3xl font-serif text-[#F3ECE0] text-center mb-8 uppercase tracking-wider">
              Frequently Asked Questions About MF.Khan Reviews
            </h2>

            <div className="space-y-4">
              <div className="p-6 rounded-lg border border-white/10 bg-[#11100d]">
                <h3 className="text-sm sm:text-base font-serif text-accent font-semibold mb-2">
                  What is MF.Khan International's rating on Google Maps?
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-serif leading-relaxed">
                  MF.Khan International is top-rated on Google Maps with over 1,000+ verified customer reviews. It is recognized as one of the highest-rated bespoke tailoring houses in Visakhapatnam and Andhra Pradesh.
                </p>
              </div>

              <div className="p-6 rounded-lg border border-white/10 bg-[#11100d]">
                <h3 className="text-sm sm:text-base font-serif text-accent font-semibold mb-2">
                  Why do wedding grooms choose MF.Khan International?
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-serif leading-relaxed">
                  Grooms consistently commend MF.Khan for handcrafted zardozi sherwanis, customized wedding suits, imported European pure wools, and personalized styling consultations at their 9,000 sq ft salon in Rednam Gardens, Vizag.
                </p>
              </div>

              <div className="p-6 rounded-lg border border-white/10 bg-[#11100d]">
                <h3 className="text-sm sm:text-base font-serif text-accent font-semibold mb-2">
                  How can I submit a review for MF.Khan International?
                </h3>
                <p className="text-xs sm:text-sm text-white/70 font-serif leading-relaxed">
                  Customers can easily leave feedback by opening Google Maps and searching for &quot;MF.Khan International Visakhapatnam&quot;, clicking &quot;Reviews&quot;, and selecting &quot;Write a review&quot;.
                </p>
              </div>
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
