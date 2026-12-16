import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/data/catalogue';
import { PRODUCTION_SITE_URL, getSiteBaseUrl } from '@/lib/business';

export default function sitemap(): MetadataRoute.Sitemap {
  const resolved = getSiteBaseUrl();
  const baseUrl = resolved.includes('giftandgear.in') ? resolved : PRODUCTION_SITE_URL;
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/toy-shop-nellimoodu`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/gift-shop-nellimoodu`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/diecast-model-cars-trivandrum`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/collectible-toys-kerala`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...PRODUCTS.map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];

  // Guarantee zero duplicate URLs
  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
