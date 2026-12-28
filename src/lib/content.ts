import videosJson from '../data/videos.json';
import { conditions, regions, type Condition, type RegionId } from '../data/conditions';

export interface Video { id: string; title: string; lang: 'bn' | 'hi'; date: string; duration: number; views: number; condition: string; kind: string; modalities: string[] }
const ACRONYMS = new Set(['TKR', 'ACL', 'PIVD', 'COPD', 'OA', 'CP', 'TENS', 'IFT', 'UST', 'SWD', 'KAFO']);
const SMALL = new Set(['for', 'of', 'and', 'or', 'after', 'a', 'in', 'the', 'with']);
/** Tidy the channel's titles for display: consistent title case, keep acronyms, fix "(OA)" spacing. */
export function displayTitle(t: string): string {
  return t.replace(/(\w)\(/g, '$1 (').split(' ').map((w, i) => {
    const bare = w.replace(/[^A-Za-z.']/g, '');
    if (ACRONYMS.has(bare.replace(/\./g, '')) || /^([A-Z]\.)+[A-Z]?\.?$/.test(bare)) return w;
    const lower = w.toLowerCase();
    if (i > 0 && SMALL.has(lower)) return lower;
    if (lower === 'laser') return 'LASER';
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }).join(' ').replace(/Part- ?/g, 'Part ').replace(/\(([a-z])/g, (_m, c) => `(${c.toUpperCase()}`);
}
export const videos = (videosJson as Video[]).map((v) => ({ ...v, title: displayTitle(v.title) }));

export const conditionBySlug = (slug: string) => conditions.find((c) => c.slug === slug);
export const videosFor = (slug: string) =>
  videos.filter((v) => v.condition === slug).sort((a, b) => (a.lang === b.lang ? b.views - a.views : a.lang === 'bn' ? -1 : 1));
export const conditionsIn = (region: RegionId) => conditions.filter((c) => c.region === region);
export const regionOf = (c: Condition) => regions.find((r) => r.id === c.region)!;
export const videoCountIn = (region: RegionId) => conditionsIn(region).reduce((n, c) => n + videosFor(c.slug).length, 0);
export const topVideos = (n: number) => [...videos].sort((a, b) => b.views - a.views).slice(0, n);
export const totalViews = videos.reduce((n, v) => n + v.views, 0);
export const firstVideoYear = videos.map((v) => v.date.slice(0, 4)).sort()[0];
export { conditions, regions };
