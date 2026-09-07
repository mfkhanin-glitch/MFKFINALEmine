import { NextResponse } from 'next/server';
import { getFooterData, saveFooterData, FooterData } from '@/lib/footer-store';
import { supabase } from '@/lib/supabase/client';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // If Supabase is connected, optionally check for cloud override
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('*')
          .eq('setting_key', 'footer_data')
          .maybeSingle();

        if (!error && data && data.setting_value) {
          const cloudData = typeof data.setting_value === 'string' 
            ? JSON.parse(data.setting_value) 
            : data.setting_value;
          return NextResponse.json({ success: true, data: cloudData, source: 'supabase' });
        }
      } catch (err) {
        // Fall back gracefully to local
      }
    }

    const localData = getFooterData();
    return NextResponse.json({ success: true, data: localData, source: 'local' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as Partial<FooterData>;

    // 1. Save to local data store
    const result = saveFooterData(body);

    // 2. If Supabase is connected, sync to site_settings table as well
    if (supabase) {
      try {
        await supabase.from('site_settings').upsert({
          setting_key: 'footer_data',
          setting_value: result.data,
          updated_at: new Date().toISOString()
        }, { onConflict: 'setting_key' });
      } catch (err) {
        console.warn("Supabase footer sync notice:", err);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Footer and description matter saved successfully!',
      data: result.data
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  return POST(request);
}
