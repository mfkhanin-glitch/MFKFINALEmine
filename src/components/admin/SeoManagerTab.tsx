'use client';
import { useState, useEffect, useRef } from 'react';
import { SUPABASE_SEO_SQL } from '@/lib/seo-constants';

export function SeoManagerTab() {
  const [seoRecords, setSeoRecords] = useState<any[]>([]);
  const [loadingSeo, setLoadingSeo] = useState(false);
  const [selectedSeoPath, setSelectedSeoPath] = useState<string>('/');
  const [seoSearchTerm, setSeoSearchTerm] = useState('');
  const [savingSeo, setSavingSeo] = useState(false);
  const [syncingSupabase, setSyncingSupabase] = useState(false);
  const [supabaseConnected, setSupabaseConnected] = useState(false);
  const [sqlSchema, setSqlSchema] = useState('');
  const [showSqlModal, setShowSqlModal] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [seoNotification, setSeoNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [seoFormData, setSeoFormData] = useState({
    page_path: '/',
    meta_title: '',
    meta_description: '',
    keywords: '',
    og_image: '',
    canonical_url: ''
  });
  const ogFileInputRef = useRef<HTMLInputElement>(null);

  const fetchSeo = async () => {
    setLoadingSeo(true);
    try {
      const res = await fetch('/api/seo');
      if (res.ok) {
        const json = await res.json();
        const records = json.data || [];
        setSeoRecords(records);
        setSupabaseConnected(Boolean(json.supabaseConnected));
        if (json.sqlSchema) setSqlSchema(json.sqlSchema);

        const current = records.find((r: any) => r.page_path === selectedSeoPath) || records[0];
        if (current) {
          selectSeoRecord(current);
        }
      }
    } catch (e) {
      console.error('Failed to fetch SEO records:', e);
    }
    setLoadingSeo(false);
  };

  const selectSeoRecord = (record: any) => {
    setSelectedSeoPath(record.page_path);
    setSeoNotification(null);
    setSeoFormData({
      page_path: record.page_path || '/',
      meta_title: record.meta_title || '',
      meta_description: record.meta_description || '',
      keywords: Array.isArray(record.keywords) ? record.keywords.join(', ') : (record.keywords || ''),
      og_image: record.og_image || '/og-image.jpg',
      canonical_url: record.canonical_url || ('https://www.mfkhaninternational.com' + (record.page_path === '/' ? '' : record.page_path))
    });
  };

  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoFormData.meta_title.trim() || !seoFormData.meta_description.trim()) {
      alert('Please provide both the Blue Title Link and the Description Matter.');
      return;
    }
    setSavingSeo(true);
    setSeoNotification(null);
    try {
      const res = await fetch('/api/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seoFormData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSeoNotification({
          message: data.savedToSupabase 
            ? 'Saved directly to Supabase & Live Website!' 
            : 'Saved to Local Cache & Live Website (Supabase table not connected yet).',
          type: 'success'
        });
        setSeoRecords(prev => {
          const idx = prev.findIndex(r => r.page_path === seoFormData.page_path);
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = { ...copy[idx], ...data.data };
            return copy;
          }
          return [...prev, data.data];
        });
      } else {
        setSeoNotification({ message: data.error || 'Failed to save SEO.', type: 'error' });
      }
    } catch (err: any) {
      setSeoNotification({ message: err.message || 'Error occurred while saving.', type: 'error' });
    }
    setSavingSeo(false);
  };

  const handleSyncToSupabase = async () => {
    if (!confirm('This will push all current website SEO titles and descriptions into your Supabase database table. Proceed?')) return;
    setSyncingSupabase(true);
    try {
      const res = await fetch('/api/seo/sync', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        alert(data.message);
        fetchSeo();
      } else {
        alert('Sync failed: ' + (data.error || data.message || 'Check your Supabase credentials') + '\n\nHint: ' + (data.hint || ''));
      }
    } catch (e: any) {
      alert('Failed to sync: ' + e.message);
    }
    setSyncingSupabase(false);
  };

  const handleAddNewPageSeo = () => {
    const newPath = prompt('Enter the new page route path (e.g. /summer-collection or /offers):');
    if (!newPath) return;
    const cleanPath = newPath.startsWith('/') ? newPath : ('/' + newPath);
    const newRecord = {
      page_path: cleanPath,
      meta_title: 'Luxury Menswear | MF Khan International',
      meta_description: 'Explore custom tailoring and bespoke menswear collections in Visakhapatnam at MF Khan International.',
      keywords: 'mf khan, vizag, menswear',
      og_image: '/og-image.jpg',
      canonical_url: 'https://www.mfkhaninternational.com' + cleanPath
    };
    setSeoRecords(prev => [newRecord, ...prev]);
    selectSeoRecord(newRecord);
  };

  const handleDeleteSeo = async (pagePath: string) => {
    if (pagePath === '/') {
      alert('The home page (/) cannot be deleted.');
      return;
    }
    if (!confirm('Are you sure you want to delete custom SEO for ' + pagePath + '?')) return;
    try {
      await fetch('/api/seo?path=' + encodeURIComponent(pagePath), { method: 'DELETE' });
      const remaining = seoRecords.filter(r => r.page_path !== pagePath);
      setSeoRecords(remaining);
      if (selectedSeoPath === pagePath && remaining.length > 0) {
        selectSeoRecord(remaining[0]);
      }
    } catch (err) {
      alert('Failed to delete.');
    }
  };

  const handleOgImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      try {
        const form = new FormData();
        form.append('file', file);
        form.append('folder', 'mfk-seo');
        const res = await fetch('/api/upload', { method: 'POST', body: form });
        if (res.ok) {
          const json = await res.json();
          setSeoFormData(prev => ({ ...prev, og_image: json.url }));
        } else {
          alert('Upload failed.');
        }
      } catch (err) {
        alert('Image upload failed.');
      } finally {
        e.target.value = '';
      }
    }
  };

  useEffect(() => {
    fetchSeo();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header / Actions Bar */}
      <div className="bg-[#12100e] border border-white/10 p-6 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-serif text-[#E8E0D0]">Google Search Snippets &amp; SEO Links</h2>
            <span className="bg-blue-900/40 text-blue-300 text-[10px] font-mono uppercase px-2 py-0.5 border border-blue-500/30">
              Live CMS
            </span>
          </div>
          <p className="text-sm text-white/60 font-light mt-1">
            Manage the <strong className="text-blue-400 font-medium">Blue Title Link</strong>, <strong className="text-emerald-400 font-medium">Page URL</strong>, and <strong className="text-white/80 font-medium">Description Snippet Matter</strong> for all pages. Updates take effect without redeploying.
          </p>
          <div className="flex items-center gap-4 mt-3 text-xs font-mono">
            <span className="text-white/40">Database:</span>
            {supabaseConnected ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Supabase Connected
              </span>
            ) : (
              <span className="text-amber-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Local JSON Cache (Supabase Setup Ready)
              </span>
            )}
            <span className="text-white/30">•</span>
            <span className="text-white/60">{seoRecords.length} Total Pages Configured</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowSqlModal(true)}
            className="px-4 py-2 border border-white/20 hover:border-accent text-white/80 hover:text-white text-xs uppercase font-mono tracking-wider transition-colors"
          >
            Supabase SQL Setup
          </button>
          <button
            onClick={handleSyncToSupabase}
            disabled={syncingSupabase}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-accent/40 text-accent hover:text-white text-xs uppercase font-mono tracking-wider transition-colors disabled:opacity-50"
          >
            {syncingSupabase ? 'Syncing...' : 'Sync All to Supabase'}
          </button>
          <button
            onClick={handleAddNewPageSeo}
            className="px-4 py-2 bg-accent hover:bg-accent/90 text-black text-xs uppercase font-bold tracking-wider transition-colors"
          >
            + Add Custom URL
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {seoNotification && (
        <div className={`p-4 border text-xs font-mono flex items-center justify-between ${
          seoNotification.type === 'success' 
            ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' 
            : 'bg-red-950/40 border-red-500/40 text-red-300'
        }`}>
          <span>{seoNotification.message}</span>
          <button onClick={() => setSeoNotification(null)} className="text-white/60 hover:text-white ml-4">✕</button>
        </div>
      )}

      {/* Main SEO Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Pages List */}
        <div className="lg:col-span-4 bg-[#0e0c0b] border border-white/10 p-5 rounded-sm space-y-4 max-h-[850px] flex flex-col">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-white/50">
              <span>SELECT PAGE TO EDIT</span>
              <span>{seoRecords.filter(r => r.page_path.toLowerCase().includes(seoSearchTerm.toLowerCase()) || (r.meta_title && r.meta_title.toLowerCase().includes(seoSearchTerm.toLowerCase()))).length} PAGES</span>
            </div>
            <input
              type="text"
              placeholder="Search by URL path or keyword..."
              value={seoSearchTerm}
              onChange={(e) => setSeoSearchTerm(e.target.value)}
              className="w-full bg-black/60 border border-white/15 px-3 py-2 text-xs text-white placeholder-white/30 focus:border-accent focus:outline-none"
            />
          </div>

          <div className="overflow-y-auto space-y-1.5 flex-1 pr-1 custom-scrollbar">
            {seoRecords
              .filter(r => 
                r.page_path.toLowerCase().includes(seoSearchTerm.toLowerCase()) ||
                (r.meta_title && r.meta_title.toLowerCase().includes(seoSearchTerm.toLowerCase()))
              )
              .map((record) => {
                const isSelected = selectedSeoPath === record.page_path;
                return (
                  <div
                    key={record.page_path}
                    onClick={() => selectSeoRecord(record)}
                    className={`p-3 border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-accent/15 border-accent text-white shadow-sm'
                        : 'bg-black/30 border-white/5 hover:border-white/20 text-white/70 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-accent truncate">
                        {record.page_path === '/' ? '/ (Home Page)' : record.page_path}
                      </span>
                      {record.page_path !== '/' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDeleteSeo(record.page_path); }}
                          className="text-[10px] text-white/30 hover:text-red-400 transition-colors"
                          title="Delete custom SEO"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-white/60 line-clamp-1 mt-1 font-serif">
                      {record.meta_title || 'No title set'}
                    </p>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Right Column: Live Google SERP Preview & Edit Form */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Live Google Search Snippet Preview Box */}
          <div className="bg-[#141210] border border-white/15 p-6 rounded-sm space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-accent">Google Search SERP Preview</span>
                <span className="text-[10px] bg-white/10 text-white/60 px-2 py-0.5 font-mono">Desktop &amp; Mobile</span>
              </div>
              <span className="text-[11px] text-white/40 font-mono">Real-time simulator</span>
            </div>

            {/* Simulated Google Card */}
            <div className="bg-[#202124] p-5 rounded-lg border border-white/5 shadow-xl space-y-1.5 font-sans">
              <div className="flex items-center gap-2 text-xs text-[#bdc1c6]">
                <div className="w-5 h-5 rounded-full bg-[#303134] flex items-center justify-center text-[10px] text-accent font-bold">
                  MF
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-white text-[12px] font-medium">MF Khan International</span>
                  <span className="text-[#bdc1c6] text-[11px] truncate max-w-lg font-mono">
                    https://www.mfkhaninternational.com{seoFormData.page_path === '/' ? '' : seoFormData.page_path}
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <h3 className="text-[#8ab4f8] hover:underline cursor-pointer text-lg md:text-xl font-normal leading-snug line-clamp-2">
                  {seoFormData.meta_title || 'Enter your Page Title here...'}
                </h3>
              </div>

              <p className="text-[#bdc1c6] text-sm leading-relaxed line-clamp-3 pt-0.5">
                {seoFormData.meta_description || 'Enter your description snippet matter here to see how Google renders your page summary...'}
              </p>
            </div>

            {/* Counters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-black/40 p-3 border border-white/5 space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Blue Title Length:</span>
                  <span className={`font-bold ${
                    seoFormData.meta_title.length >= 45 && seoFormData.meta_title.length <= 65
                      ? 'text-emerald-400'
                      : seoFormData.meta_title.length > 65
                      ? 'text-amber-400'
                      : 'text-white/60'
                  }`}>
                    {seoFormData.meta_title.length} / 60 characters
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      seoFormData.meta_title.length >= 45 && seoFormData.meta_title.length <= 65
                        ? 'bg-emerald-400'
                        : seoFormData.meta_title.length > 65
                        ? 'bg-amber-400'
                        : 'bg-blue-400'
                    }`}
                    style={{ width: `${Math.min(100, (seoFormData.meta_title.length / 60) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-white/40 block">Recommended: 50-60 chars for complete display.</span>
              </div>

              <div className="bg-black/40 p-3 border border-white/5 space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/60">Snippet Matter Length:</span>
                  <span className={`font-bold ${
                    seoFormData.meta_description.length >= 130 && seoFormData.meta_description.length <= 165
                      ? 'text-emerald-400'
                      : seoFormData.meta_description.length > 165
                      ? 'text-amber-400'
                      : 'text-white/60'
                  }`}>
                    {seoFormData.meta_description.length} / 160 characters
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      seoFormData.meta_description.length >= 130 && seoFormData.meta_description.length <= 165
                        ? 'bg-emerald-400'
                        : seoFormData.meta_description.length > 165
                        ? 'bg-amber-400'
                        : 'bg-blue-400'
                    }`}
                    style={{ width: `${Math.min(100, (seoFormData.meta_description.length / 160) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-white/40 block">Recommended: 140-160 chars for optimal CTR.</span>
              </div>
            </div>
          </div>

          {/* Direct Edit Form */}
          <form onSubmit={handleSaveSeo} className="bg-[#12100e] border border-white/10 p-6 rounded-sm space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-mono uppercase tracking-wider text-[#E8E0D0]">
                Edit SEO Metadata for <span className="text-accent">{seoFormData.page_path}</span>
              </h3>
              <span className="text-xs text-white/40 font-mono">Instant Live Update</span>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-white/70 block">Page Route Path</label>
              <input
                type="text"
                value={seoFormData.page_path}
                disabled={seoFormData.page_path === '/'}
                onChange={(e) => setSeoFormData({ ...seoFormData, page_path: e.target.value })}
                className="w-full bg-black/60 border border-white/15 px-3 py-2 text-xs font-mono text-white focus:border-accent focus:outline-none disabled:opacity-50"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-mono text-blue-300 block">
                  Blue Title Link <span className="text-white/40 font-normal">(&lt;title&gt;)</span>
                </label>
                <span className="text-[10px] font-mono text-white/40">{seoFormData.meta_title.length} chars</span>
              </div>
              <input
                type="text"
                required
                placeholder="e.g. Royal Groom Sherwanis in Visakhapatnam | MF Khan International"
                value={seoFormData.meta_title}
                onChange={(e) => setSeoFormData({ ...seoFormData, meta_title: e.target.value })}
                className="w-full bg-black/60 border border-white/15 px-3 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-mono text-emerald-300 block">
                  Description Snippet Matter <span className="text-white/40 font-normal">(&lt;meta name=&quot;description&quot;&gt;)</span>
                </label>
                <span className="text-[10px] font-mono text-white/40">{seoFormData.meta_description.length} chars</span>
              </div>
              <textarea
                required
                rows={3}
                placeholder="Write an enticing summary for search engine users..."
                value={seoFormData.meta_description}
                onChange={(e) => setSeoFormData({ ...seoFormData, meta_description: e.target.value })}
                className="w-full bg-black/60 border border-white/15 p-3 text-xs leading-relaxed text-white focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-white/70 block">
                Target Keywords <span className="text-white/40 font-normal">(comma-separated)</span>
              </label>
              <input
                type="text"
                placeholder="wedding suits vizag, groom sherwani visakhapatnam, best tailor vizag"
                value={seoFormData.keywords}
                onChange={(e) => setSeoFormData({ ...seoFormData, keywords: e.target.value })}
                className="w-full bg-black/60 border border-white/15 px-3 py-2 text-xs text-white focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-white/70 block">
                Social Share Image URL <span className="text-white/40 font-normal">(for WhatsApp, Facebook previews)</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="/og-image.jpg or https://..."
                  value={seoFormData.og_image}
                  onChange={(e) => setSeoFormData({ ...seoFormData, og_image: e.target.value })}
                  className="flex-1 bg-black/60 border border-white/15 px-3 py-2 text-xs text-white focus:border-accent focus:outline-none"
                />
                <input
                  type="file"
                  ref={ogFileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={handleOgImageUpload}
                />
                <button
                  type="button"
                  onClick={() => ogFileInputRef.current?.click()}
                  className="px-4 py-2 border border-white/20 hover:border-accent text-white/80 hover:text-white text-xs font-mono transition-colors"
                >
                  Upload
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-white/70 block">
                Canonical URL Link
              </label>
              <input
                type="text"
                value={seoFormData.canonical_url}
                onChange={(e) => setSeoFormData({ ...seoFormData, canonical_url: e.target.value })}
                className="w-full bg-black/60 border border-white/15 px-3 py-2 text-xs font-mono text-white/80 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="pt-3 flex items-center justify-between">
              <span className="text-[11px] text-white/40 font-mono">
                {supabaseConnected ? '✓ Syncs to Supabase & Web server' : '✓ Saved to Web server cache'}
              </span>
              <button
                type="submit"
                disabled={savingSeo}
                className="px-8 py-3 bg-accent hover:bg-accent/90 text-black font-bold uppercase tracking-[0.2em] text-xs transition-all disabled:opacity-50 shadow-md"
              >
                {savingSeo ? 'Saving Changes...' : 'Save Snippet & Link Matter'}
              </button>
            </div>
          </form>

        </div>
      </div>

      {/* Supabase SQL Setup Modal */}
      {showSqlModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#181513] border border-white/20 p-6 rounded-sm max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-serif text-[#E8E0D0]">Supabase Table Setup</h3>
              <button onClick={() => setShowSqlModal(false)} className="text-white/60 hover:text-white text-sm">✕</button>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-light">
              To persist your Google Blue Links and Snippet Matter directly in Supabase, simply paste this SQL in your{' '}
              <a href="https://supabase.com/dashboard/project/_/sql" target="_blank" rel="noreferrer" className="text-accent underline">
                Supabase SQL Editor
              </a>
              . Once run, click <strong>&quot;Sync All to Supabase&quot;</strong> to upload all 31 pages at once!
            </p>
            <pre className="bg-black/80 border border-white/10 p-4 text-[11px] font-mono text-emerald-300 overflow-x-auto whitespace-pre rounded-sm">
              {sqlSchema || SUPABASE_SEO_SQL}
            </pre>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(sqlSchema || SUPABASE_SEO_SQL);
                  setCopiedSql(true);
                  setTimeout(() => setCopiedSql(false), 2000);
                }}
                className="px-5 py-2 bg-accent text-black text-xs uppercase font-bold tracking-wider hover:bg-accent/90 transition-colors"
              >
                {copiedSql ? '✓ Copied to Clipboard!' : 'Copy SQL Script'}
              </button>
              <button
                onClick={() => setShowSqlModal(false)}
                className="px-5 py-2 border border-white/20 text-white/70 text-xs uppercase font-mono hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
