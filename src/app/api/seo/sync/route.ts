import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalSeoRecords } from '@/lib/seo';

export async function POST() {
  if (!supabase) {
    return NextResponse.json({
      success: false,
      message: "Supabase client is not initialized. Please verify your NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables."
    }, { status: 400 });
  }

  const records = getLocalSeoRecords();
  if (!records || records.length === 0) {
    return NextResponse.json({ success: false, message: "No local SEO records found to sync." }, { status: 400 });
  }

  try {
    const formatted = records.map(r => ({
      page_path: r.page_path,
      meta_title: r.meta_title,
      meta_description: r.meta_description,
      keywords: Array.isArray(r.keywords) ? r.keywords : (r.keywords ? [r.keywords] : []),
      og_title: r.og_title || r.meta_title,
      og_description: r.og_description || r.meta_description,
      og_image: r.og_image || '/og-image.jpg',
      canonical_url: r.canonical_url || `https://www.mfkhaninternational.com${r.page_path === '/' ? '' : r.page_path}`,
      updated_at: new Date().toISOString()
    }));

    const { data, error } = await supabase
      .from('page_seo')
      .upsert(formatted, { onConflict: 'page_path' })
      .select();

    if (error) {
      return NextResponse.json({
        success: false,
        error: error.message,
        hint: "Make sure you created the 'page_seo' table in your Supabase SQL editor first."
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: `Successfully synced ${formatted.length} pages to Supabase!`,
      count: formatted.length,
      data
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
