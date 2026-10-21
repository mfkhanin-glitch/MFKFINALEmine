"use client";

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type Inquiry = { name: string; phone: string; message: string };
const fieldClass = 'bg-transparent border-white/25 text-white h-12 rounded-none focus:border-accent text-base tracking-wide px-4';
const labelClass = 'mb-2 block text-xs uppercase tracking-widest text-white/80';
const whatsAppLink = ({ name, phone, message }: Inquiry) => `https://wa.me/919988393389?text=${encodeURIComponent(
  `Hello MF.Khan International Atelier,\n\nI would like to discuss a consultation.\nName: ${name}\nPhone: ${phone}${message ? `\nRequirements: ${message}` : ''}\n\nPlease let me know consultation and trial availability.`
)}`;

export function ContactInquiryForm() {
  const [loading, setLoading] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<Inquiry | null>(null);
  const [unconfirmedLead, setUnconfirmedLead] = useState<Inquiry | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const data = {
      name: String(values.get('name') || '').trim(),
      phone: String(values.get('phone') || '').trim(),
      message: String(values.get('message') || '').trim(),
    };
    setLoading(true);
    setUnconfirmedLead(null);
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();
    try {
      // Keep both existing storage integrations, but require a confirmed save.
      const localSave = fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal,
      }).then(async response => {
        if (!response.ok) throw new Error('Inquiry service unavailable');
        const result = await response.json();
        if (!result.success || !result.id) throw new Error('Save not confirmed');
      });
      const cloudSave = import('@/lib/inquiries').then(async ({ submitInquiry }) => {
        const result = await submitInquiry(data);
        if (!result.success || !result.id) throw new Error('Save not confirmed');
      });
      await Promise.race([
        Promise.any([localSave, cloudSave]),
        new Promise<never>((_, reject) => {
          timeout = setTimeout(() => reject(new Error('Confirmation timed out')), 15000);
        }),
      ]);
      setSubmittedLead(data);
      form.reset();
    } catch {
      setUnconfirmedLead(data);
    } finally {
      clearTimeout(timeout);
      controller.abort();
      setLoading(false);
    }
  }

  if (submittedLead) {
    return <div role="status" className="bg-[#111] border border-accent/40 p-6 sm:p-8 rounded-sm text-center space-y-6">
      <Check aria-hidden="true" className="mx-auto h-11 w-11 rounded-full border border-accent/40 p-2 text-accent" />
      <div className="space-y-2">
        <h2 className="text-2xl font-serif text-white">Thank you, {submittedLead.name}</h2>
        <p className="text-sm text-white/80 leading-relaxed">Your consultation request has been saved. The atelier will confirm availability with you. You can also start a conversation below.</p>
      </div>
      <a href={whatsAppLink(submittedLead)} target="_blank" rel="noopener noreferrer" className="min-h-11 w-full p-4 bg-[#25D366] hover:bg-[#20bd5a] text-black text-sm rounded flex items-center justify-center">Continue on WhatsApp</a>
      <button type="button" onClick={() => setSubmittedLead(null)} className="min-h-11 text-sm text-white/80 hover:text-white underline underline-offset-4">Send another enquiry</button>
    </div>;
  }

  return <form onSubmit={handleSubmit} className="space-y-5" aria-label="Consultation request" aria-busy={loading}>
    <div>
      <label htmlFor="contact-name" className={labelClass}>Your name</label>
      <Input id="contact-name" name="name" autoComplete="name" required maxLength={120} className={fieldClass} />
    </div>
    <div>
      <label htmlFor="contact-phone" className={labelClass}>Phone number</label>
      <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} className={fieldClass} />
    </div>
    <div>
      <label htmlFor="contact-message" className={labelClass}>Message / requirements (optional)</label>
      <Textarea id="contact-message" name="message" rows={4} maxLength={4000} className="bg-transparent border-white/25 text-white rounded-none focus:border-accent text-base p-4 resize-y" />
    </div>
    {unconfirmedLead && <div role="alert" className="border border-accent/40 rounded p-4 text-sm leading-relaxed text-white/90">
      <p>We couldn’t confirm your request. Your details are still here. Please try again or continue on WhatsApp.</p>
      <a href={whatsAppLink(unconfirmedLead)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">Continue on WhatsApp</a>
    </div>}
    <Button type="submit" disabled={loading} className="w-full border border-accent/40 bg-accent/15 hover:bg-accent hover:text-black h-12 text-xs uppercase tracking-[0.2em] font-bold rounded-none text-white">
      {loading ? 'Sending…' : 'Request a consultation'}
    </Button>
    <p className="text-sm text-white/70 leading-relaxed">We’ll use these details to respond to your enquiry. Sending this request does not confirm an appointment or place an order.</p>
  </form>;
}
