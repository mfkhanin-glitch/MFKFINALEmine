"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';

export function ContactMain() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{ name: string; phone: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: (formData.get('name') as string || '').trim(),
      phone: (formData.get('phone') as string || '').trim(),
      message: (formData.get('message') as string || '').trim(),
    };

    try {
      // 1. Sync to local API storage
      fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).catch(() => {});

      // 2. Submit to Firestore
      const { submitInquiry } = await import('@/lib/inquiries');
      await submitInquiry(data);

      setSubmittedLead(data);

      toast({
        title: "Inquiry Received",
        description: "Your consultation request has been saved. Opening WhatsApp concierge...",
      });
      
      form.reset();

      // 3. Connect to WhatsApp directly on 9988393389
      const waText = encodeURIComponent(
        `Hello MF.Khan International Atelier,\n\nI just submitted an inquiry on your website.\n• *Name:* ${data.name}\n• *Phone:* ${data.phone}${data.message ? `\n• *Requirements:* ${data.message}` : ''}\n\nPlease let me know consultation and trial availability.`
      );
      if (typeof window !== 'undefined') {
        window.open(`https://wa.me/919988393389?text=${waText}`, '_blank');
      }
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "There was a problem processing your inquiry. Please try again or message us on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a09] pt-44 md:pt-52">
      <main className="flex-grow flex items-center justify-center py-16 px-6">
        <div className="max-w-lg w-full">
          <FadeIn className="text-center mb-8">
            <span className="gold-text font-medium tracking-[0.3em] uppercase text-[10px] mb-2 block">Direct Access</span>
            <h1 className="text-3xl md:text-4xl font-serif font-light text-white mb-6">Concierge <span className="italic gold-text">Service</span></h1>
            
            <a 
              href="https://wa.me/919988393389" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba59] text-white px-10 py-3.5 rounded-full transition-all hover:scale-105 shadow-xl shadow-green-600/20 mb-10 whitespace-nowrap"
            >
              <span className="font-bold tracking-widest uppercase text-xs">CONTACT US VIA WHATSAPP</span>
            </a>

            <div className="h-px bg-white/10 w-24 mx-auto mb-8" />
            <p className="text-[#E8E0D0]/40 text-[10px] uppercase tracking-[0.2em] mb-6">Or leave a consultation request below</p>
          </FadeIn>

          <FadeIn delay={200}>
            {submittedLead ? (
              <div className="bg-[#111] border border-accent/40 p-8 rounded-sm text-center space-y-6 shadow-2xl">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/20 border border-[#25D366]/50 text-[#25D366] flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-accent font-mono">Inquiry Confirmed</span>
                  <h3 className="text-2xl font-serif text-white">Thank you, {submittedLead.name}</h3>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Your request has been logged in our atelier registry. To chat immediately with our master tailoring specialist, connect via WhatsApp below:
                  </p>
                </div>

                <a
                  href={`https://wa.me/919988393389?text=${encodeURIComponent(
                    `Hello MF.Khan International Atelier,\n\nI just submitted an inquiry on your website.\n• *Name:* ${submittedLead.name}\n• *Phone:* ${submittedLead.phone}${submittedLead.message ? `\n• *Requirements:* ${submittedLead.message}` : ''}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-xs uppercase tracking-widest rounded flex items-center justify-center gap-2 transition-all shadow-lg"
                >
                  <span>Chat on WhatsApp (+91 9988393389)</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSubmittedLead(null)}
                  className="text-[10px] uppercase tracking-widest text-white/40 hover:text-white underline pt-2 block mx-auto"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Single Full Name Input */}
                <Input 
                  id="name" 
                  name="name" 
                  required 
                  placeholder="YOUR NAME" 
                  className="bg-transparent border-white/15 text-white h-12 rounded-none focus:border-accent text-xs tracking-widest px-4" 
                />

                {/* Phone Number Input */}
                <Input 
                  id="phone" 
                  type="tel" 
                  name="phone" 
                  required 
                  placeholder="PHONE NUMBER" 
                  className="bg-transparent border-white/15 text-white h-12 rounded-none focus:border-accent text-xs tracking-widest px-4" 
                />

                {/* Simple Message */}
                <Textarea 
                  id="message" 
                  name="message" 
                  rows={3} 
                  placeholder="MESSAGE / REQUIREMENTS (OPTIONAL)" 
                  className="bg-transparent border-white/15 text-white rounded-none focus:border-accent text-xs tracking-widest p-4 resize-none" 
                />
                
                <Button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full border border-accent/40 bg-accent/15 hover:bg-accent hover:text-black h-12 text-xs uppercase tracking-[0.3em] font-bold rounded-none text-white transition-all mt-2"
                >
                  {loading ? "SENDING..." : "SUBMIT INQUIRY"}
                </Button>
              </form>
            )}
          </FadeIn>

          {/* ── Flagship Atelier Google Map Location & Directions ── */}
          <FadeIn delay={400} className="mt-14 pt-8 border-t border-white/10 space-y-6">
            <div className="text-center space-y-1">
              <span className="text-[9px] uppercase tracking-[0.25em] text-accent font-semibold block">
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
                <span className="text-[9px] uppercase tracking-wider text-white/40 block mb-0.5">Showroom Timings</span>
                <span className="text-xs text-white/90 font-medium">10:00 AM – 9:30 PM</span>
                <span className="text-[9px] text-accent block mt-0.5">Open All 7 Days</span>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/10 rounded text-center">
                <span className="text-[9px] uppercase tracking-wider text-white/40 block mb-0.5">Concierge Phone</span>
                <a href="tel:+919182167662" className="text-xs text-white/90 hover:text-accent font-medium transition-colors block">
                  +91 91821 67662
                </a>
                <span className="text-[9px] text-white/50 block mt-0.5">Direct Store Line</span>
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
      </main>
    </div>
  );
}
