"use client";

import React, { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';

export function CustomMeasurements() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    orderId: '',
    // Jacket
    jacketLength: '',
    jacketShoulder: '',
    jacketChest: '',
    jacketSleeves: '',
    jacketStomach: '',
    jacketHip: '',
    jacketSuitLength: '',
    // Pants
    pantsWaist: '',
    pantsHips: '',
    pantsKnee: '',
    pantsThigh: '',
    pantsBottom: '',
    pantsRise: '',
    pantsLength: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/measurements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to submit measurements.');
      }

      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        mobile: '',
        orderId: '',
        jacketLength: '',
        jacketShoulder: '',
        jacketChest: '',
        jacketSleeves: '',
        jacketStomach: '',
        jacketHip: '',
        jacketSuitLength: '',
        pantsWaist: '',
        pantsHips: '',
        pantsKnee: '',
        pantsThigh: '',
        pantsBottom: '',
        pantsRise: '',
        pantsLength: ''
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Error sending measurement details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="process" className="py-24 md:py-32 px-6 md:px-12 bg-black border-t border-white/10 text-[#E8E0D0] scroll-mt-28">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Header & Intro */}
        <FadeIn className="text-center">
          <span className="text-accent/80 font-semibold text-[10px] tracking-widest uppercase mb-4 inline-block">The Perfect Fit</span>
          <h2 className="text-3xl md:text-5xl text-white font-serif mb-6">Custom Mens Tailoring Measurements</h2>
          <p className="text-[#E8E0D0]/60 max-w-2xl mx-auto font-light leading-relaxed" style={{ fontFamily: '"Spectral", serif' }}>
            A precise understanding of your frame ensures the garment drapes flawlessly. Below are our standard benchmarks along with our digital measurement portal.
          </p>
        </FadeIn>

        {/* Anatomy of a Suit Compact Showcase */}
        <FadeIn delay={100} className="space-y-6 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-4 gap-4">
            <div>
              <span className="text-accent text-[10px] uppercase tracking-widest font-mono">Visual Guide 01</span>
              <h3 className="text-2xl md:text-3xl text-white font-serif mt-1">Anatomy of a Suit</h3>
            </div>
            <p className="text-xs text-white/50 font-light max-w-md">
              Reference our golden anatomical diagram below when taking your custom measurements for Jacket (#1 to #7) and Trouser benchmarks.
            </p>
          </div>
          <div className="max-w-3xl mx-auto border border-accent/20 bg-[#070707] rounded-lg p-4 md:p-6 shadow-2xl flex items-center justify-center group overflow-hidden">
             <img 
               src="/images/measuremented.png" 
               onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/images/suit-measurement-guide.png"; }}
               alt="Anatomy of a Suit Measurement Guide" 
               className="max-h-[450px] w-auto object-contain opacity-95 group-hover:opacity-100 transition-all duration-700 scale-[0.99] group-hover:scale-100" 
             />
          </div>
          <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between text-[10px] text-accent/70 uppercase tracking-widest font-mono pt-2">
            <span>[1] Chest &bull; [2] Stomach &bull; [3] Waist &bull; [4] Hip &bull; [5] Shoulder &bull; [6] Sleeves &bull; [7] Length</span>
            <span>Pants: Waist/Hip &bull; Rise &bull; Inseam &bull; Bottom Ankle &bull; Full Length</span>
          </div>
        </FadeIn>

        {/* Size Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start pt-10 border-t border-white/5">
          {/* Size Charts */}
          <FadeIn delay={200} className="space-y-12 lg:col-span-2">
            <h3 className="text-accent text-sm tracking-widest uppercase font-serif border-b border-white/10 pb-4">Standard Size Charts</h3>
            
            <div className="space-y-8">
              {/* Indian Suit Size Chart */}
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs font-mono border-collapse border border-white/20">
                  <caption className="text-white/80 text-[10px] uppercase tracking-widest mb-3 text-left">Indian Suit Size Chart</caption>
                  <thead className="bg-accent/10">
                    <tr>
                      <th className="border border-white/20 py-3 text-accent font-normal">Size</th>
                      <th className="border border-white/20 py-3 text-accent font-normal">Chest</th>
                      <th className="border border-white/20 py-3 text-accent font-normal">Length</th>
                      <th className="border border-white/20 py-3 text-accent font-normal">Sleeve</th>
                      <th className="border border-white/20 py-3 text-accent font-normal">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/60">
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">36</td><td className="border border-white/20 py-2">38</td><td className="border border-white/20 py-2">28</td><td className="border border-white/20 py-2">25</td><td className="border border-white/20 py-2">17.5</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">38</td><td className="border border-white/20 py-2">40</td><td className="border border-white/20 py-2">28.5</td><td className="border border-white/20 py-2">25.5</td><td className="border border-white/20 py-2">18</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">40</td><td className="border border-white/20 py-2">42</td><td className="border border-white/20 py-2">29</td><td className="border border-white/20 py-2">26</td><td className="border border-white/20 py-2">18.5</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">42</td><td className="border border-white/20 py-2">44</td><td className="border border-white/20 py-2">29.5</td><td className="border border-white/20 py-2">26.5</td><td className="border border-white/20 py-2">19</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">44</td><td className="border border-white/20 py-2">46</td><td className="border border-white/20 py-2">30</td><td className="border border-white/20 py-2">26.5</td><td className="border border-white/20 py-2">19.5</td></tr>
                  </tbody>
                </table>
              </div>

              {/* Indian Pant Size Chart */}
              <div className="overflow-x-auto">
                <table className="w-full text-center text-xs font-mono border-collapse border border-white/20">
                  <caption className="text-white/80 text-[10px] uppercase tracking-widest mb-3 text-left">Indian Pant Size Chart</caption>
                  <thead className="bg-accent/10">
                    <tr>
                      <th className="border border-white/20 py-3 text-accent font-normal">Size</th>
                      <th className="border border-white/20 py-3 text-accent font-normal">Waist</th>
                      <th className="border border-white/20 py-3 text-accent font-normal">Length</th>
                      <th className="border border-white/20 py-3 text-accent font-normal">Thigh</th>
                    </tr>
                  </thead>
                  <tbody className="text-white/60">
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">32</td><td className="border border-white/20 py-2">33</td><td className="border border-white/20 py-2">42</td><td className="border border-white/20 py-2">24</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">34</td><td className="border border-white/20 py-2">35</td><td className="border border-white/20 py-2">42</td><td className="border border-white/20 py-2">25</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">36</td><td className="border border-white/20 py-2">37</td><td className="border border-white/20 py-2">42</td><td className="border border-white/20 py-2">26</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">38</td><td className="border border-white/20 py-2">39</td><td className="border border-white/20 py-2">42</td><td className="border border-white/20 py-2">27</td></tr>
                    <tr className="hover:bg-white/5 transition-colors"><td className="border border-white/20 py-2 text-white">40</td><td className="border border-white/20 py-2">41</td><td className="border border-white/20 py-2">42</td><td className="border border-white/20 py-2">28</td></tr>
                  </tbody>
                </table>
              </div>

            </div>
          </FadeIn>
        </div>

        {/* Digital Measurement Submission Form */}
        <FadeIn delay={300} className="pt-16 border-t border-white/10">
          <div className="bg-[#111110] border border-white/10 p-8 md:p-14 rounded-sm shadow-2xl relative">
            <div className="max-w-3xl mx-auto space-y-10">
              <div className="text-center space-y-3">
                <span className="text-accent text-xs uppercase tracking-[0.3em] font-mono">Artisanal Tailoring Portal</span>
                <h3 className="text-3xl md:text-4xl font-serif text-white">Submit Your Custom Dimensions</h3>
                <p className="text-white/60 text-sm font-light">
                  Input your anatomical dimensions in centimeters below. Our master pattern cutters examine every submission directly inside the Atelier Dashboard prior to drafting your silhouette.
                </p>
              </div>

              {submitted ? (
                <div className="bg-accent/10 border border-accent p-8 text-center space-y-4">
                  <h4 className="text-2xl font-serif text-accent">Dimensions Received with Honor</h4>
                  <p className="text-white/80 text-sm max-w-xl mx-auto">
                    Your custom measurements have been securely registered in our Atelier database. We look forward to crafting an extraordinary garment tailored specifically for your anatomy.
                  </p>
                  <button 
                    type="button" 
                    onClick={() => setSubmitted(false)} 
                    className="mt-4 px-6 py-2 border border-white/20 text-xs uppercase tracking-widest text-white hover:border-accent transition-colors"
                  >
                    Submit Another Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  {errorMsg && (
                    <div className="bg-red-950/50 border border-red-500/50 p-4 text-red-300 text-xs text-center">
                      {errorMsg}
                    </div>
                  )}

                  {/* Section 1: User Details */}
                  <div className="space-y-6">
                    <h4 className="text-accent text-xs tracking-[0.25em] uppercase font-mono border-b border-white/10 pb-2">01. User Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Full Name *</label>
                        <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Alexander Khan" className="w-full bg-black border border-white/20 text-white p-3.5 outline-none focus:border-accent transition-colors text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Email Address *</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="alexander@domain.com" className="w-full bg-black border border-white/20 text-white p-3.5 outline-none focus:border-accent transition-colors text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Mobile No . *</label>
                        <input required type="tel" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="+91 98765 43210" className="w-full bg-black border border-white/20 text-white p-3.5 outline-none focus:border-accent transition-colors text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Order ID (Optional)</label>
                        <input type="text" name="orderId" value={formData.orderId} onChange={handleChange} placeholder="e.g. MFK-ORD-8821" className="w-full bg-black border border-white/20 text-white p-3.5 outline-none focus:border-accent transition-colors text-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Men's Jacket Size */}
                  <div className="space-y-6">
                    <h4 className="text-accent text-xs tracking-[0.25em] uppercase font-mono border-b border-white/10 pb-2">02. Men&apos;s Jacket Size (cm)</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Length *</label>
                        <input required type="number" step="0.5" name="jacketLength" value={formData.jacketLength} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Shoulder *</label>
                        <input required type="number" step="0.5" name="jacketShoulder" value={formData.jacketShoulder} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Chest *</label>
                        <input required type="number" step="0.5" name="jacketChest" value={formData.jacketChest} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Sleeves *</label>
                        <input required type="number" step="0.5" name="jacketSleeves" value={formData.jacketSleeves} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Stomach *</label>
                        <input required type="number" step="0.5" name="jacketStomach" value={formData.jacketStomach} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Hip *</label>
                        <input required type="number" step="0.5" name="jacketHip" value={formData.jacketHip} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Suit (Length) *</label>
                        <input required type="number" step="0.5" name="jacketSuitLength" value={formData.jacketSuitLength} onChange={handleChange} placeholder="Total Suit Length in cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Men's Pants Size */}
                  <div className="space-y-6">
                    <h4 className="text-accent text-xs tracking-[0.25em] uppercase font-mono border-b border-white/10 pb-2">03. Men&apos;s Pants Size (cm)</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Waist</label>
                        <input type="number" step="0.5" name="pantsWaist" value={formData.pantsWaist} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Hips *</label>
                        <input required type="number" step="0.5" name="pantsHips" value={formData.pantsHips} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Knee *</label>
                        <input required type="number" step="0.5" name="pantsKnee" value={formData.pantsKnee} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Thigh *</label>
                        <input required type="number" step="0.5" name="pantsThigh" value={formData.pantsThigh} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Bottom *</label>
                        <input required type="number" step="0.5" name="pantsBottom" value={formData.pantsBottom} onChange={handleChange} placeholder="Ankle round (cm)" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Rise *</label>
                        <input required type="number" step="0.5" name="pantsRise" value={formData.pantsRise} onChange={handleChange} placeholder="cm" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs uppercase tracking-widest text-white/60 block mb-2 font-mono">Length *</label>
                        <input required type="number" step="0.5" name="pantsLength" value={formData.pantsLength} onChange={handleChange} placeholder="Total Pant Length (cm)" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent text-center font-mono text-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 text-center">
                    <button 
                      type="submit" 
                      disabled={submitting} 
                      className="hero-btn-secondary w-full md:w-auto px-12 py-4 text-sm tracking-[0.25em] font-medium"
                    >
                      {submitting ? 'Transmitting to Atelier...' : 'Submit Custom Dimensions'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
