import type { Metadata } from 'next';
import { CATEGORIES, PRODUCTS } from '@/data/catalogue';
import { StorefrontCatalogue } from '@/components/StorefrontCatalogue';
import { JsonLd } from '@/components/JsonLd';
import { buildFaqJsonLd, HOME_FAQS } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'GIFT AND GEAR | Best Toy & Gift Shop in Nellimoodu, Trivandrum',
  description:
    'Discover toys, diecast model cars, collectibles and unique gifts at GIFT AND GEAR, Nellimoodu, Thiruvananthapuram, Kerala. Explore our collection and order directly through WhatsApp.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'GIFT AND GEAR | Best Toy & Gift Shop in Nellimoodu, Trivandrum',
    description:
      'Discover toys, diecast model cars, collectibles and unique gifts at GIFT AND GEAR, Nellimoodu, Thiruvananthapuram, Kerala. Explore our collection and order directly through WhatsApp.',
    url: '/',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
      <StorefrontCatalogue initialProducts={PRODUCTS} categories={CATEGORIES} />
    </>
  );
}
