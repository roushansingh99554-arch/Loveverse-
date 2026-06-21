// app/sitemap.js
import { getSiteUrl } from '../lib/siteUrl';

export default function sitemap() {
  const base = getSiteUrl();
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/create`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
