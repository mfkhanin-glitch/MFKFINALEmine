'use client';
import { useState, useEffect } from 'react';
import { DEFAULT_FOOTER_DATA, FooterData } from '@/lib/footer-constants';
import { Check, Save, RotateCcw, Building2, Phone, Clock, Share2, FileText } from 'lucide-react';

export function FooterManagerTab() {
  const [formData, setFormData] = useState<FooterData>(DEFAULT_FOOTER_DATA);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    fetch('/api/footer')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setFormData(data.data);
        }
      })
      .catch(err => console.error('Failed to load footer data:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (field: keyof FooterData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotification(null);
    try {
      const res = await fetch('/api/footer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        setNotification({
          message: 'Footer description matter & store info updated successfully!',
          type: 'success',
        });
      } else {
        setNotification({
          message: result.error || 'Failed to save footer changes.',
          type: 'error',
        });
      }
    } catch (err: any) {
      setNotification({ message: err.message || 'Error saving changes.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleResetToDefault = () => {
    if (confirm('Are you sure you want to reset all footer fields to the default MF.Khan settings?')) {
      setFormData(DEFAULT_FOOTER_DATA);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <p className="text-accent uppercase tracking-widest text-xs animate-pulse">Loading Footer Settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h2 className="text-2xl font-serif text-white tracking-wide">Footer & Brand Text Manager</h2>
          <p className="text-xs text-white/50 tracking-wider mt-1">
            Easily edit the MF.Khan description paragraph, store address, contact numbers, and social links.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetToDefault}
            className="flex items-center gap-2 px-4 py-2 border border-white/20 text-xs text-white/60 hover:text-white hover:border-white/40 uppercase tracking-widest transition-colors"
          >
            <RotateCcw size={13} />
            <span>Reset</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 bg-accent text-black font-semibold text-xs uppercase tracking-widest hover:bg-white transition-colors disabled:opacity-50"
          >
            {saving ? <span className="animate-pulse">Saving...</span> : (
              <>
                <Save size={14} />
                <span>Save Footer</span>
              </>
            )}
          </button>
        </div>
      </div>

      {notification && (
        <div
          className={`p-4 rounded text-xs flex items-center gap-3 ${
            notification.type === 'success'
              ? 'bg-emerald-950/60 border border-emerald-500/30 text-emerald-300'
              : 'bg-red-950/60 border border-red-500/30 text-red-300'
          }`}
        >
          <Check size={16} />
          <span>{notification.message}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* 1. MF.Khan Brand Description Matter */}
        <div className="bg-[#141412] border border-white/10 rounded-sm p-6 space-y-4">
          <div className="flex items-center gap-2 text-accent border-b border-white/5 pb-3">
            <FileText size={16} />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              MF.Khan Brand Description Matter (Bottom Footer Paragraph)
            </h3>
          </div>
          <p className="text-xs text-white/60 leading-relaxed">
            This paragraph appears at the very bottom of every page on the entire website, right above the copyright bar.
          </p>
          <div className="space-y-2">
            <textarea
              rows={5}
              value={formData.description}
              onChange={e => handleChange('description', e.target.value)}
              placeholder="Enter the official MF.Khan description paragraph..."
              className="w-full bg-black/60 border border-white/15 p-4 text-sm text-[#E8E0D0] leading-relaxed rounded-sm focus:border-accent focus:outline-none transition-colors"
            />
            <div className="flex justify-between items-center text-[10px] text-white/40 font-mono">
              <span>Supports plain text or HTML links like &lt;a href=&quot;/contact&quot;&gt;MF.Khan&lt;/a&gt;</span>
              <span>{formData.description.length} characters</span>
            </div>
          </div>

          {/* Live Preview */}
          <div className="mt-4 pt-4 border-t border-white/5">
            <p className="text-[10px] text-accent uppercase tracking-widest font-mono mb-2">Live Website Preview</p>
            <div className="bg-black/90 p-4 border border-white/5 rounded-sm">
              <p className="text-[#E8E0D0]/60 text-xs leading-relaxed max-w-4xl font-sans">
                {formData.description}
              </p>
            </div>
          </div>
        </div>

        {/* 2. Brand Tagline */}
        <div className="bg-[#141412] border border-white/10 rounded-sm p-6 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white border-b border-white/5 pb-3">
            Brand Tagline (Under Logo)
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Heritage Tagline</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={e => handleChange('tagline', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-4 py-2.5 text-sm text-white rounded-sm focus:border-accent focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 3. Showroom Address & Timings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#141412] border border-white/10 rounded-sm p-6 space-y-4">
            <div className="flex items-center gap-2 text-accent border-b border-white/5 pb-3">
              <Building2 size={16} />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Showroom Address</h3>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Full Address</label>
              <textarea
                rows={4}
                value={formData.address}
                onChange={e => handleChange('address', e.target.value)}
                className="w-full bg-black/60 border border-white/15 p-3 text-sm text-white rounded-sm focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-[#141412] border border-white/10 rounded-sm p-6 space-y-4">
            <div className="flex items-center gap-2 text-accent border-b border-white/5 pb-3">
              <Clock size={16} />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Showroom Timings</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Operating Hours</label>
                <input
                  type="text"
                  value={formData.timings}
                  onChange={e => handleChange('timings', e.target.value)}
                  placeholder="e.g. 10AM - 9:30PM"
                  className="w-full bg-black/60 border border-white/15 px-4 py-2 text-sm text-white rounded-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Timings Subtitle / Note</label>
                <input
                  type="text"
                  value={formData.timingsNote}
                  onChange={e => handleChange('timingsNote', e.target.value)}
                  placeholder="e.g. ALL YEAR LONG"
                  className="w-full bg-black/60 border border-white/15 px-4 py-2 text-sm text-white rounded-sm focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4. Contact Numbers */}
        <div className="bg-[#141412] border border-white/10 rounded-sm p-6 space-y-4">
          <div className="flex items-center gap-2 text-accent border-b border-white/5 pb-3">
            <Phone size={16} />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Direct Contact Numbers</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">Telephone Number</label>
              <input
                type="text"
                value={formData.phone}
                onChange={e => handleChange('phone', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-4 py-2.5 text-sm text-white rounded-sm focus:border-accent focus:outline-none font-mono"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">WhatsApp Number (e.g. +91 99883 93389)</label>
              <input
                type="text"
                value={formData.whatsapp}
                onChange={e => handleChange('whatsapp', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-4 py-2.5 text-sm text-white rounded-sm focus:border-accent focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* 5. Social Media Links */}
        <div className="bg-[#141412] border border-white/10 rounded-sm p-6 space-y-4">
          <div className="flex items-center gap-2 text-accent border-b border-white/5 pb-3">
            <Share2 size={16} />
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Social Media & Online Presence</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-white/60 uppercase tracking-wider mb-1.5">Instagram URL</label>
              <input
                type="text"
                value={formData.instagram}
                onChange={e => handleChange('instagram', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-3.5 py-2 text-white/90 rounded-sm focus:border-accent focus:outline-none font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-white/60 uppercase tracking-wider mb-1.5">Facebook URL</label>
              <input
                type="text"
                value={formData.facebook}
                onChange={e => handleChange('facebook', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-3.5 py-2 text-white/90 rounded-sm focus:border-accent focus:outline-none font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-white/60 uppercase tracking-wider mb-1.5">YouTube URL</label>
              <input
                type="text"
                value={formData.youtube}
                onChange={e => handleChange('youtube', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-3.5 py-2 text-white/90 rounded-sm focus:border-accent focus:outline-none font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-white/60 uppercase tracking-wider mb-1.5">Pinterest URL</label>
              <input
                type="text"
                value={formData.pinterest}
                onChange={e => handleChange('pinterest', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-3.5 py-2 text-white/90 rounded-sm focus:border-accent focus:outline-none font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-white/60 uppercase tracking-wider mb-1.5">X (Twitter) URL</label>
              <input
                type="text"
                value={formData.twitter}
                onChange={e => handleChange('twitter', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-3.5 py-2 text-white/90 rounded-sm focus:border-accent focus:outline-none font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-white/60 uppercase tracking-wider mb-1.5">LinkedIn URL</label>
              <input
                type="text"
                value={formData.linkedin}
                onChange={e => handleChange('linkedin', e.target.value)}
                className="w-full bg-black/60 border border-white/15 px-3.5 py-2 text-white/90 rounded-sm focus:border-accent focus:outline-none font-mono text-xs"
              />
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3.5 bg-accent text-black font-semibold text-xs uppercase tracking-widest hover:bg-white transition-colors shadow-lg disabled:opacity-50"
          >
            {saving ? <span className="animate-pulse">Saving Changes...</span> : (
              <>
                <Save size={15} />
                <span>Save All Footer Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
