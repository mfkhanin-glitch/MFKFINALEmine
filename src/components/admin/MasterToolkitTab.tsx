"use client";

import React, { useState } from 'react';
import { Download, Upload, ShieldCheck, FileSpreadsheet, ExternalLink, Sparkles, BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';

export function MasterToolkitTab() {
  const [downloading, setDownloading] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [restoreStatus, setRestoreStatus] = useState<string | null>(null);
  const [exportingLeads, setExportingLeads] = useState(false);

  // 1. Download Master Backup JSON
  const handleDownloadBackup = async () => {
    try {
      setDownloading(true);
      const res = await fetch('/api/admin/backup');
      if (!res.ok) throw new Error('Failed to generate backup');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const dateStr = new Date().toISOString().split('T')[0];
      a.download = `mfkhan-master-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (e: any) {
      alert('Backup download error: ' + (e.message || 'Unknown error'));
    } finally {
      setDownloading(false);
    }
  };

  // 2. Restore Master Backup from File
  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!confirm(`Are you sure you want to restore website data from "${file.name}"? This will update local products, categories, fabrics, and SEO to the state inside this file.`)) {
      e.target.value = '';
      return;
    }

    try {
      setRestoring(true);
      setRestoreStatus('Reading backup file...');
      const text = await file.text();
      const json = JSON.parse(text);

      setRestoreStatus('Restoring database & configurations...');
      const res = await fetch('/api/admin/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(json)
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Restore failed');

      setRestoreStatus(`✓ Success! ${result.message}`);
      alert(`Restore completed successfully! ${result.message}`);
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (err: any) {
      alert('Restore error: ' + (err.message || 'Failed to parse or restore file'));
      setRestoreStatus(null);
    } finally {
      setRestoring(false);
      e.target.value = '';
    }
  };

  // 3. Export Customer Appointments to Excel / CSV
  const handleExportLeadsCSV = async () => {
    try {
      setExportingLeads(true);
      const res = await fetch('/api/inquiries');
      if (!res.ok) throw new Error('Failed to load inquiries');
      const leads = await res.json();

      if (!Array.isArray(leads) || leads.length === 0) {
        alert('No customer inquiries found to export.');
        return;
      }

      // Convert to CSV
      const headers = ['ID', 'Date', 'Client Name', 'Phone', 'Email', 'Service / Interest', 'Notes'];
      const rows = leads.map(l => [
        l.id || '',
        l.timestamp ? new Date(l.timestamp).toLocaleDateString('en-IN') : '',
        `"${(l.name || '').replace(/"/g, '""')}"`,
        `"${(l.phone || '').replace(/"/g, '""')}"`,
        `"${(l.email || '').replace(/"/g, '""')}"`,
        `"${(l.service || l.category || '').replace(/"/g, '""')}"`,
        `"${(l.message || l.notes || '').replace(/"/g, '""')}"`
      ]);

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const dateStr = new Date().toISOString().split('T')[0];
      a.download = `mfkhan-customer-leads-${dateStr}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (e: any) {
      alert('Export error: ' + e.message);
    } finally {
      setExportingLeads(false);
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#17120a] via-[#111] to-[#0a0a09] border border-accent/35 p-6 md:p-8 rounded-xl shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-mono font-bold">
                Owner Independence Cockpit
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif text-[#E8E0D0]">
              Master Website Toolkit &amp; Hacks
            </h2>
            <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-2xl font-light">
              Everything you need to run, back up, export, and edit your website on your own terms forever — no coding or AI subscription required.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadBackup}
              disabled={downloading}
              className="px-5 py-3 bg-accent text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-lg flex items-center gap-2 rounded-sm cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Downloading...' : '1-Click Master Backup (.json)'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: 2 Big Action Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Panel A: Complete Store Backup & Restore */}
        <div className="bg-[#121212] border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif text-white">Full Website Backup &amp; Instant Restore</h3>
              <p className="text-xs text-white/50">Save your entire catalog, fabrics, categories, and SEO into one portable file.</p>
            </div>
          </div>

          <p className="text-xs text-white/70 leading-relaxed">
            Download your entire business catalog into a single JSON file. If your cloud database ever sleeps, or you move hosting servers, this file restores everything in 2 seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleDownloadBackup}
              disabled={downloading}
              className="flex-1 py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-accent" />
              <span>{downloading ? 'Generating...' : 'Download Backup (.json)'}</span>
            </button>

            <label className="flex-1 py-3 px-4 bg-accent/10 hover:bg-accent/20 border border-accent/40 text-accent font-mono text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer text-center">
              <Upload className="w-4 h-4" />
              <span>{restoring ? 'Restoring...' : 'Restore from File'}</span>
              <input
                type="file"
                accept=".json,application/json"
                onChange={handleRestoreFile}
                disabled={restoring}
                className="hidden"
              />
            </label>
          </div>

          {restoreStatus && (
            <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{restoreStatus}</span>
            </div>
          )}
        </div>

        {/* Panel B: Customer Leads & Appointments Export */}
        <div className="bg-[#121212] border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif text-white">Client Appointments &amp; WhatsApp Leads</h3>
              <p className="text-xs text-white/50">Export all customer contact details directly to Excel / CSV.</p>
            </div>
          </div>

          <p className="text-xs text-white/70 leading-relaxed">
            Download all incoming tailoring consultations, bridal requests, phone numbers, and customer names to open directly in Microsoft Excel, Google Sheets, or Apple Numbers.
          </p>

          <div className="pt-2">
            <button
              onClick={handleExportLeadsCSV}
              disabled={exportingLeads}
              className="w-full py-3 px-4 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 font-mono text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>{exportingLeads ? 'Exporting...' : 'Export Inquiries to Excel (.csv)'}</span>
            </button>
          </div>
        </div>

      </div>

      {/* Free Webmaster Hacks & Tools Directory */}
      <div className="bg-[#121212] border border-white/10 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-white/10 pb-4">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-xl font-serif text-white">Essential Free Webmaster Tools (Bookmark These!)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          <a
            href="https://tinypng.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-black/50 border border-white/10 hover:border-accent rounded-lg transition-all group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white group-hover:text-accent flex items-center gap-1.5">
                  TinyPNG
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded">Free</span>
              </div>
              <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                Compress product photos before uploading. Reduces 3MB camera images down to 300KB with zero visible quality loss.
              </p>
            </div>
            <span className="text-[11px] text-accent/80 font-mono">tinypng.com →</span>
          </a>

          <a
            href="https://www.photopea.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-black/50 border border-white/10 hover:border-accent rounded-lg transition-all group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white group-hover:text-accent flex items-center gap-1.5">
                  Photopea (Photoshop in Browser)
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded">100% Free</span>
              </div>
              <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                Free browser Photoshop clone. Crop suits and lehengas to vertical 2:3 or banner 16:9 aspect ratios without installing anything.
              </p>
            </div>
            <span className="text-[11px] text-accent/80 font-mono">photopea.com →</span>
          </a>

          <a
            href="https://www.erase.bg"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-black/50 border border-white/10 hover:border-accent rounded-lg transition-all group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white group-hover:text-accent flex items-center gap-1.5">
                  Erase.bg / Remove.bg
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded">Free AI</span>
              </div>
              <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                Remove backgrounds from mannequins, suit cutouts, or fabric swatches to make clean transparent product images.
              </p>
            </div>
            <span className="text-[11px] text-accent/80 font-mono">erase.bg →</span>
          </a>

          <a
            href="https://supabase.com/dashboard/project/_/editor"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-black/50 border border-white/10 hover:border-accent rounded-lg transition-all group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white group-hover:text-accent flex items-center gap-1.5">
                  Supabase Table Editor
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-blue-950 text-blue-300 rounded">Database</span>
              </div>
              <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                Edit products, categories, or SEO rows directly in a spreadsheet-like grid on the cloud whenever you need bulk edits.
              </p>
            </div>
            <span className="text-[11px] text-accent/80 font-mono">supabase.com/dashboard →</span>
          </a>

          <a
            href="https://search.google.com/search-console"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-black/50 border border-white/10 hover:border-accent rounded-lg transition-all group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white group-hover:text-accent flex items-center gap-1.5">
                  Google Search Console
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-amber-950 text-amber-300 rounded">SEO</span>
              </div>
              <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                See exact Google search queries people type in Visakhapatnam to find your shop (e.g., &quot;wedding suits in vizag&quot;).
              </p>
            </div>
            <span className="text-[11px] text-accent/80 font-mono">search.google.com →</span>
          </a>

          <a
            href="https://vercel.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-black/50 border border-white/10 hover:border-accent rounded-lg transition-all group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white group-hover:text-accent flex items-center gap-1.5">
                  Vercel Live Deployments
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-purple-950 text-purple-300 rounded">Hosting</span>
              </div>
              <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                Check deployment status, instant build logs, custom domain certificates, and bandwidth usage for your live site.
              </p>
            </div>
            <span className="text-[11px] text-accent/80 font-mono">vercel.com/dashboard →</span>
          </a>

        </div>
      </div>

      {/* Step-by-step Owner's Manual */}
      <div className="bg-[#121212] border border-white/10 rounded-xl p-6 md:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-white/10 pb-4">
          <BookOpen className="w-5 h-5 text-accent" />
          <h3 className="text-xl font-serif text-white">Owner&apos;s 30-Second Publishing Cheatsheet</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          
          <div className="bg-black/60 border border-white/10 p-4 rounded-lg space-y-2">
            <span className="w-6 h-6 rounded-full bg-accent text-black font-bold flex items-center justify-center font-mono text-xs">1</span>
            <h4 className="font-semibold text-white text-sm">Add or Edit in Admin</h4>
            <p className="text-white/60 leading-relaxed">
              Upload photos, add new designer suits or lehengas, or tweak titles right here in this Admin panel.
            </p>
          </div>

          <div className="bg-black/60 border border-white/10 p-4 rounded-lg space-y-2">
            <span className="w-6 h-6 rounded-full bg-accent text-black font-bold flex items-center justify-center font-mono text-xs">2</span>
            <h4 className="font-semibold text-white text-sm">Open GitHub Desktop</h4>
            <p className="text-white/60 leading-relaxed">
              Open the GitHub Desktop app on your PC. It will automatically show your changes highlighted in green.
            </p>
          </div>

          <div className="bg-black/60 border border-white/10 p-4 rounded-lg space-y-2">
            <span className="w-6 h-6 rounded-full bg-accent text-black font-bold flex items-center justify-center font-mono text-xs">3</span>
            <h4 className="font-semibold text-white text-sm">Click Commit &amp; Push</h4>
            <p className="text-white/60 leading-relaxed">
              Click the blue <strong>&quot;Commit to main&quot;</strong> button at the bottom left, then click <strong>&quot;Push origin&quot;</strong> at the top.
            </p>
          </div>

          <div className="bg-black/60 border border-white/10 p-4 rounded-lg space-y-2">
            <span className="w-6 h-6 rounded-full bg-accent text-black font-bold flex items-center justify-center font-mono text-xs">4</span>
            <h4 className="font-semibold text-white text-sm">Live in 60 Seconds</h4>
            <p className="text-white/60 leading-relaxed">
              Vercel automatically detects the push and deploys the new images and data globally within 60 seconds.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
