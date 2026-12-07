import { getCollection } from 'astro:content';

export async function getEssays() {
  const all = await getCollection('essays', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// "NOV 18 2026" — the stamped-date format
export function stamp(d: Date) {
  const m = d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase();
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${m} ${day} ${d.getUTCFullYear()}`;
}

// Small, stable tilt per essay so stamps look hand-applied
export function tilt(seed: string) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((Math.abs(h) % 7) - 3) * 0.5;
}
