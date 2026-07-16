import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'measurements.json');

function getLocalMeasurements() {
  try {
    if (!fs.existsSync(dataFilePath)) return [];
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    return data.measurements || [];
  } catch (error) {
    console.error("Error reading local measurements:", error);
    return [];
  }
}

function saveLocalMeasurements(measurements: any[]) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify({ measurements }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error("Error writing local measurements:", error);
    return false;
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = (await params).id;
    const measurements = getLocalMeasurements();
    const index = measurements.findIndex((m: any) => m.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Measurement not found' }, { status: 404 });
    }
    measurements.splice(index, 1);
    saveLocalMeasurements(measurements);
    return NextResponse.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to delete measurement entry' }, { status: 500 });
  }
}
