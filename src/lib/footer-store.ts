import fs from 'fs';
import path from 'path';

export interface FooterData {
  description: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  timings: string;
  timingsNote: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  pinterest: string;
  twitter: string;
  youtube: string;
  threads: string;
}

export const DEFAULT_FOOTER_DATA: FooterData = {
  description: "MF.Khan International is Vizag's largest Men's wedding wear destination — a 9,000 square foot showroom on Jail Road, Visakhapatnam, built to be the city's definitive destination for the discerning Indian man. Established in 1940, the MF.Khan International legacy has been practiced without interruption for over eight decades.",
  tagline: "Quality conscious since 1940",
  address: "10-12-1, Jail Rd, opp. SBI Main Branch,\nnear Pages Book Shop, Rednam Alcazar,\nRednam Gardens, Ram Nagar,\nVisakhapatnam, AP 530002",
  phone: "+91 91821 67662",
  whatsapp: "+91 99883 93389",
  timings: "10AM - 9:30PM",
  timingsNote: "ALL YEAR LONG",
  instagram: "https://instagram.com/mfkhaninternational",
  facebook: "https://www.facebook.com/saniaMfkhanInternational",
  linkedin: "https://www.linkedin.com/company/mfkhan-international/?originalSubdomain=in",
  pinterest: "https://in.pinterest.com/mfkhaninternational/",
  twitter: "https://x.com/mfkhan_suits?s=11",
  youtube: "https://www.youtube.com/@Mfkhaninternational",
  threads: "https://www.threads.com/@mfkhaninternational"
};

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
