import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'measurements.json');

function getLocalMeasurements() {
  try {
    if (!fs.existsSync(dataFilePath)) {
      fs.writeFileSync(dataFilePath, JSON.stringify({ measurements: [] }, null, 2), 'utf-8');
      return [];
    }
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    const measurements = data.measurements || [];
    measurements.sort((a: any, b: any) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime());
    return measurements;
  } catch (error) {
    console.error("Error reading local measurements:", error);
    return [];
  }
}

function saveLocalMeasurements(measurements: any[]) {
  try {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify({ measurements }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error("Error writing local measurements:", error);
    return false;
  }
}

export async function GET() {
  try {
    const measurements = getLocalMeasurements();
    return NextResponse.json(measurements);
  } catch (error: any) {
    console.error("GET Measurements Error: ", error);
    return NextResponse.json({ error: 'Failed to fetch measurements' }, { status: 500 });
  }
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
    
    measurements.push(newEntry);
    const saved = saveLocalMeasurements(measurements);
    
    if (!saved) {
      throw new Error("Failed to save measurement data to local file");
    }
    
    return NextResponse.json(newEntry, { status: 201 });
  } catch (error: any) {
    console.error("POST Measurements Error: ", error);
    return NextResponse.json({ error: 'Failed to submit measurement details' }, { status: 500 });
  }
}
