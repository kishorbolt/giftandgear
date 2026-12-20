import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/catalogue';
import { LocalLandingPage } from '@/components/LocalLandingPage';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildItemListJsonLd,
  FaqItem,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Collectible Toy Shop in Kerala | Framed Cars & Premium Collectibles – GIFT AND GEAR',
  description:
    'Explore premium collectible toys in Kerala at GIFT AND GEAR, Nellimoodu, Trivandrum: 3D BMW & Porsche car frames, collector diecast editions, drift RC cars, and keepsakes.',
  alternates: {
    canonical: '/collectible-toys-kerala',
  },
  openGraph: {
    title: 'Collectible Toy Shop in Kerala | Framed Cars & Premium Collectibles – GIFT AND GEAR',
    description:
      'Premium collectible toys, motorsport shadow-box frames, and limited scale cars shipped across Kerala from Nellimoodu, Thiruvananthapuram.',
    url: '/collectible-toys-kerala',
    type: 'website',
  },
};

const FAQS: FaqItem[] = [
  {
    question: 'Does GIFT AND GEAR ship collectible toys across Kerala and India?',
    answer:
      'Yes. Delivery is available all over India—orders confirmed through our WhatsApp checkout (+91 88911 88924) are dispatched from Nellimoodu, Thiruvananthapuram after our team confirms delivery details and charges.',
  },
  {
    question: 'What framed car collectibles do you carry?',
    answer:
      'We stock BMW M4 Frame (₹1,300), BMW M4 Frame Door Open (₹1,300), BMW M4 Dragon Frame (₹1,300), and Porsche Frame (₹599), ready for wall hanging or desk display.',
  },
  {
    question: 'Are the collector editions photographed from actual stock?',
    answer:
      'Yes, all product images on GIFT AND GEAR are direct photographs of our store inventory in Nellimoodu, Thiruvananthapuram.',
  },
];

export default function CollectibleToysKeralaPage() {
  const collectibleProducts = PRODUCTS.filter(
    (p) =>
      p.category === 'Wall Frames' ||
      p.basePrice >= 999 ||
      p.slug === 'buddha' ||
      p.slug === 'ganapathy'
  );

  return (
    <>
      <JsonLd
        data={buildItemListJsonLd(
          'Collectible Toy Shop in Kerala – GIFT AND GEAR',
          collectibleProducts,
          '/collectible-toys-kerala'
        )}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Collectible Toys in Kerala', path: '/collectible-toys-kerala' },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(FAQS)} />

      <LocalLandingPage
        badge="Collectible Toy Shop in Kerala"
        h1="Premium Collectible Toys & Framed Motorsport Art in Kerala"
        intro="From our flagship showroom in Nellimoodu, Thiruvananthapuram, GIFT AND GEAR curates premium collectible toys for enthusiasts across Kerala—spanning 3D BMW & Porsche shadow-box frames, Coca-Cola & GT racing editions, high-detail scale cars, and display keepsakes."
        sectionTitle="Collector Editions, Wall Frames & Display Pieces"
        sectionSubtitle="Curated display collectibles with transparent INR pricing and direct WhatsApp confirmation."
        products={collectibleProducts}
        highlightsTitle="Built for Enthusiasts & Gift Collectors Across Kerala"
        highlights={[
          {
            title: '3D Shadow-Box Wall Frames',
            body: 'Elevate bedrooms, studios, and gaming setups with BMW M4 Frame, BMW M4 Dragon Frame, BMW M4 Frame Door Open, and Porsche Frame.',
          },
          {
            title: 'Limited & Collector Diecasts',
            body: 'Discover BMW E30 Cocacola Edition, BMW M4 GT Edition, Trending Premium BMW M4, Modified Skyline R34, and Premium E30 Drift RC Car.',
          },
          {
            title: 'Direct Store Support',
            body: 'Speak directly with our Nellimoodu store team on WhatsApp (+91 88911 88924) before dispatch.',
          },
        ]}
        faqs={FAQS}
        breadcrumbLabel="Collectible Toys Kerala"
        relatedGuides={[
          {
            title: 'Diecast Model Shop in Trivandrum',
            description: 'Explore all scale cars & bikes from ₹199 to ₹2,300.',
            href: '/diecast-model-cars-trivandrum',
          },
          {
            title: 'Toy Shop in Nellimoodu',
            description: 'Everyday toys, metal pocket cars, and RC drift models.',
            href: '/toy-shop-nellimoodu',
          },
          {
            title: 'Gift Shop in Nellimoodu',
            description: 'Keepsake gifts, lamps, and custom celebration hampers.',
            href: '/gift-shop-nellimoodu',
          },
        ]}
      />
    </>
  );
}
