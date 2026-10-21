"use client";

import { FadeIn } from "@/components/animations/FadeIn";
import { ContactInquiryForm } from "./ContactInquiryForm";

export function ContactMain() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a09] pt-44 md:pt-52">
      <section aria-labelledby="contact-heading" className="flex-grow flex items-center justify-center py-16 px-6">
        <div className="max-w-lg w-full">
          <FadeIn className="text-center mb-8">
            <span className="gold-text font-medium tracking-[0.3em] uppercase text-[10px] mb-2 block">Direct Access</span>
            <h1 id="contact-heading" className="text-3xl md:text-4xl font-serif font-light text-white mb-6">Concierge <span className="italic gold-text">Service</span></h1>
            
            <a 
              href="https://wa.me/919988393389" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba59] text-black px-5 py-3.5 min-h-11 rounded-full transition-all hover:scale-105 shadow-xl shadow-green-600/20 mb-10 text-center"
            >
              <span className="font-bold tracking-widest uppercase text-xs">CONTACT US VIA WHATSAPP</span>
            </a>

            <div className="h-px bg-white/10 w-24 mx-auto mb-8" />
            <p className="text-[#E8E0D0]/75 text-xs uppercase tracking-[0.2em] mb-6">Or leave a consultation request below</p>
          </FadeIn>

          <FadeIn delay={200}>
            <ContactInquiryForm />
          </FadeIn>

          {/* ── Flagship Atelier Google Map Location & Directions ── */}
          <FadeIn delay={400} className="mt-14 pt-8 border-t border-white/10 space-y-6">
            <div className="text-center space-y-1">
              <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-semibold block">
                Flagship Destination
              </span>
              <h2 className="text-xl sm:text-2xl font-serif text-white">
                Visit Our Visakhapatnam Atelier
              </h2>
              <p className="text-xs text-white/60 max-w-xl mx-auto leading-relaxed">
                10-12-1, Jail Rd, opposite SBI Main Branch, near Pages Book Shop, Rednam Alcazar, Rednam Gardens, Ram Nagar, Visakhapatnam, Andhra Pradesh 530002
              </p>
            </div>

            {/* Embedded Google Map Iframe */}
            <div className="w-full aspect-[16/10] sm:aspect-[16/8] rounded-xl overflow-hidden border border-white/15 relative shadow-2xl bg-black">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.523256604631!2d83.30408237594467!3d17.719967593137586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3943aed9b1eaef%3A0x51b161c6a4d0adb6!2sMF.Khan%20International!5e0!3m2!1sen!2sin!4v1788175851393!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="MF.Khan International Flagship Showroom Visakhapatnam"
                className="w-full h-full"
              />
            </div>

            {/* Quick Actions & Store Timings */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 bg-white/[0.02] border border-white/10 rounded text-center">
                <span className="text-[11px] uppercase tracking-wider text-white/70 block mb-0.5">Showroom Timings</span>
                <span className="text-xs text-white/90 font-medium">10:00 AM – 9:30 PM</span>
                <span className="text-[11px] text-accent block mt-0.5">Open All 7 Days</span>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/10 rounded text-center">
                <span className="text-[11px] uppercase tracking-wider text-white/70 block mb-0.5">Concierge Phone</span>
                <a href="tel:+919182167662" className="text-xs text-white/90 hover:text-accent font-medium transition-colors block">
                  +91 91821 67662
                </a>
                <span className="text-[11px] text-white/70 block mt-0.5">Direct Store Line</span>
              </div>

              <a
                href="https://www.google.com/maps/dir//MF.Khan+International+Rednam+Gardens+Visakhapatnam"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-accent text-black font-semibold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-1.5 hover:bg-white transition-colors shadow-md"
              >
                <span>Get Directions →</span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
