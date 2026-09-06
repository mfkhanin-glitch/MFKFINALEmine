import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalSeoRecords, saveLocalSeoRecords, PageSeoRecord, SUPABASE_SEO_SQL } from '@/lib/seo';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pathParam = searchParams.get('path');

  // 1. If path is requested specifically
  if (pathParam) {
    const normalized = pathParam === '' ? '/' : (pathParam.startsWith('/') ? pathParam : `/${pathParam}`);
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('page_seo')
          .select('*')
          .eq('page_path', normalized)
          .maybeSingle();

        if (!error && data) {
          return NextResponse.json({ success: true, data, source: 'supabase' });
        }
      } catch (err) {
        console.warn("Supabase query error:", err);
      }
    }

    const localList = getLocalSeoRecords();
    const found = localList.find(r => r.page_path === normalized);
    return NextResponse.json({ success: true, data: found || null, source: 'local' });
  }

  const localList = getLocalSeoRecords();

  // 2. Fetch all SEO records and merge with local
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('page_seo')
        .select('*')
        .order('page_path', { ascending: true });

      if (!error && data) {
        const dbMap = new Map(data.map((r: any) => [r.page_path, r]));
        // Merge: Base is all local SEO paths, augmented with cloud edits
        const merged = localList.map(loc => {
          const fromDb = dbMap.get(loc.page_path);
          return fromDb ? { ...loc, ...fromDb } : loc;
        });

        // Append any paths created in Supabase directly
        data.forEach((dbItem: any) => {
          if (!merged.some(m => m.page_path === dbItem.page_path)) {
            merged.push(dbItem);
          }
        });

        return NextResponse.json({
          success: true,
          data: merged,
          source: 'merged',
          supabaseConnected: true,
          sqlSchema: SUPABASE_SEO_SQL
        });
      }
    } catch (supaErr) {
      console.warn("Supabase GET all seo error:", supaErr);
    }
  }

  // Fall back to local records
  return NextResponse.json({
    success: true,
    data: localList,
    source: 'local',
    supabaseConnected: Boolean(supabase),
    sqlSchema: SUPABASE_SEO_SQL
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Handle bulk sync all 31 pages to Supabase
    if (body.sync_all && Array.isArray(body.records)) {
      if (supabase) {
        for (const rec of body.records) {
          try {
            await supabase.from('page_seo').upsert({
              page_path: rec.page_path,
              meta_title: rec.meta_title,
              meta_description: rec.meta_description,
              keywords: Array.isArray(rec.keywords) ? rec.keywords : (typeof rec.keywords === 'string' ? rec.keywords.split(',').map((s: string) => s.trim()).filter(Boolean) : []),
              og_title: rec.og_title || rec.meta_title,
              og_description: rec.og_description || rec.meta_description,
              og_image: rec.og_image || '/og-image.jpg',
              canonical_url: rec.canonical_url,
              updated_at: new Date().toISOString()
            }, { onConflict: 'page_path' });
          } catch (e) {}
        }
      }
      saveLocalSeoRecords(body.records);
      return NextResponse.json({ success: true, count: body.records.length, syncedToSupabase: Boolean(supabase) });
    }
    let { page_path, meta_title, meta_description, keywords, og_title, og_description, og_image, canonical_url } = body;

    if (!page_path || !meta_title || !meta_description) {
      return NextResponse.json(
        { error: 'page_path, meta_title, and meta_description are required' },
        { status: 400 }
      );
    }

    const normalizedPath = page_path === '' ? '/' : (page_path.startsWith('/') ? page_path : `/${page_path}`);
    const keywordsArray = Array.isArray(keywords)
      ? keywords
      : (typeof keywords === 'string' ? keywords.split(',').map(s => s.trim()).filter(Boolean) : []);

    const updatedRecord: PageSeoRecord = {
      page_path: normalizedPath,
      meta_title: meta_title.trim(),
      meta_description: meta_description.trim(),
      keywords: keywordsArray,
      og_title: (og_title || meta_title).trim(),
      og_description: (og_description || meta_description).trim(),
      og_image: og_image || '/og-image.jpg',
      canonical_url: canonical_url || `https://www.mfkhaninternational.com${normalizedPath === '/' ? '' : normalizedPath}`,
      updated_at: new Date().toISOString()
    };

    let supabaseSaved = false;
    let supabaseError: any = null;

    // 1. Save to Supabase if configured
    if (supabase) {
      try {
        const { error } = await supabase
          .from('page_seo')
          .upsert({
            page_path: updatedRecord.page_path,
            meta_title: updatedRecord.meta_title,
            meta_description: updatedRecord.meta_description,
            keywords: updatedRecord.keywords,
            og_title: updatedRecord.og_title,
            og_description: updatedRecord.og_description,
            og_image: updatedRecord.og_image,
            canonical_url: updatedRecord.canonical_url,
            updated_at: updatedRecord.updated_at
          }, { onConflict: 'page_path' });

        if (!error) {
          supabaseSaved = true;
        } else {
          supabaseError = error.message;
          console.warn("Supabase upsert warning:", error);
        }
      } catch (err: any) {
        supabaseError = err.message;
        console.warn("Supabase upsert exception:", err);
      }
    }

    // 2. Always persist to local cache / data/seo.json as fallback
    const localRecords = getLocalSeoRecords();
    const existingIndex = localRecords.findIndex(r => r.page_path === normalizedPath);
    if (existingIndex >= 0) {
      localRecords[existingIndex] = { ...localRecords[existingIndex], ...updatedRecord };
    } else {
      localRecords.push(updatedRecord);
    }
    saveLocalSeoRecords(localRecords);

    return NextResponse.json({
      success: true,
      data: updatedRecord,
      savedToSupabase: supabaseSaved,
      supabaseError: supabaseError,
      savedToLocal: true
    });
  } catch (err: any) {
    console.error("Error saving SEO:", err);
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pathParam = searchParams.get('path');
    if (!pathParam) {
      return NextResponse.json({ error: 'path is required' }, { status: 400 });
    }

    const normalized = pathParam === '' ? '/' : (pathParam.startsWith('/') ? pathParam : `/${pathParam}`);

    if (supabase) {
      try {
        await supabase.from('page_seo').delete().eq('page_path', normalized);
      } catch (e) {}
    }

    const localRecords = getLocalSeoRecords().filter(r => r.page_path !== normalized);
    saveLocalSeoRecords(localRecords);

    return NextResponse.json({ success: true, message: `Deleted SEO for ${normalized}` });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
