import fs from 'fs';
import path from 'path';
import { FooterData, DEFAULT_FOOTER_DATA } from '@/lib/footer-constants';
export type { FooterData };
export { DEFAULT_FOOTER_DATA };

const dataFilePath = path.join(process.cwd(), 'data', 'footer.json');
let memoryCache: FooterData | null = null;

export function getFooterData(): FooterData {
  if (memoryCache !== null) return memoryCache;
  try {
    if (fs.existsSync(dataFilePath)) {
      const content = fs.readFileSync(dataFilePath, 'utf-8');
      const parsed = JSON.parse(content);
      const result: FooterData = { ...DEFAULT_FOOTER_DATA, ...parsed };
      memoryCache = result;
      return result;
    }
  } catch (err) {
    console.error("Error reading data/footer.json:", err);
  }
  return DEFAULT_FOOTER_DATA;
}

export function saveFooterData(data: Partial<FooterData>): { success: boolean; data: FooterData } {
  const current = getFooterData();
  const updated: FooterData = {
    ...current,
    ...data,
  };
  memoryCache = updated;
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(updated, null, 2), 'utf-8');
    return { success: true, data: updated };
  } catch (err) {
    console.warn("Vercel serverless read-only filesystem check: saved to memory cache instead:", err);
    return { success: true, data: updated };
  }
}
