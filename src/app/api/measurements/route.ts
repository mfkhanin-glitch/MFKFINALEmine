import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'measurements.json');

// Memory cache to maintain submissions during Vercel serverless session when read-only mode prevents disk writes
let memoryCacheMeasurements: any[] | null = null;

function getLocalMeasurements(): any[] {
  if (memoryCacheMeasurements !== null) return memoryCacheMeasurements;
  try {
    if (!fs.existsSync(dataFilePath)) {
      try { fs.writeFileSync(dataFilePath, JSON.stringify({ measurements: [] }, null, 2), 'utf-8'); } catch (e) {}
      memoryCacheMeasurements = [];
      return memoryCacheMeasurements || [];
    }
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    const measurements = data.measurements || [];
    measurements.sort((a: any, b: any) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime());
    memoryCacheMeasurements = measurements;
    return memoryCacheMeasurements || [];
  } catch (error) {
    console.error("Error reading local measurements:", error);
    return memoryCacheMeasurements || [];
  }
}

function saveLocalMeasurements(measurements: any[]) {
  memoryCacheMeasurements = measurements;
  try {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify({ measurements }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.warn("Vercel read-only filesystem check: saved measurements to memory cache instead of disk:", error);
    return false;
  }
}

export async function GET() {
  // 1. Try Supabase Database if configured
  if (supabase) {
    try {
      const { data, error } = await supabase.from('measurements').select('*').order('submitted_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return NextResponse.json(data);
      }
    } catch (supaErr) {
      console.warn("Supabase GET measurements error:", supaErr);
    }
  }

  const measurements = getLocalMeasurements();
  return NextResponse.json(measurements);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const measurements = getLocalMeasurements();
    
    const newEntry = {
      ...body,
      id: `msm-${Date.now()}-${Math.round(Math.random() * 1000)}`,
      submittedAt: new Date().toISOString()
    };
    
    // 1. Try Supabase Database if configured
    if (supabase) {
      try {
        const { data, error } = await supabase.from('measurements').insert(newEntry).select().single();
        if (!error && data) {
          return NextResponse.json(data, { status: 201 });
        }
      } catch (supaErr) {
        console.warn("Supabase POST measurement error:", supaErr);
      }
    }

    measurements.push(newEntry);
    saveLocalMeasurements(measurements);
    
    return NextResponse.json(newEntry, { status: 201 });
  } catch (error: any) {
    console.error("POST Measurements Error: ", error);
    return NextResponse.json({ error: 'Failed to submit measurement details' }, { status: 500 });
  }
}
