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
  title: 'Diecast Model Shop in Trivandrum | BMW, Challenger & Skyline GTR – GIFT AND GEAR',
  description:
    'Shop BMW E30, BMW M4, Dodge Challenger, Skyline GTR, Porsche, Defender & Lamborghini diecast model cars in Trivandrum, Kerala at GIFT AND GEAR Nellimoodu.',
  alternates: {
    canonical: '/diecast-model-cars-trivandrum',
  },
  openGraph: {
    title: 'Diecast Model Shop in Trivandrum | BMW, Challenger & Skyline GTR – GIFT AND GEAR',
    description:
      'Miniature car collection & diecast model shop in Trivandrum with instant colour switching and WhatsApp delivery across Kerala.',
    url: '/diecast-model-cars-trivandrum',
    type: 'website',
  },
};

const FAQS: FaqItem[] = [
  {
    question: 'Which diecast car models are available at GIFT AND GEAR Trivandrum?',
    answer:
      'Our miniature car collection includes BMW E30, BMW M4, Dodge Challenger, Skyline GTR (R34), Porsche 911 GT3 RS, Defender, Lamborghini, Supra MK4, Premium Thar Roxx, and scale bikes like Royal Enfield Bullet and Suzuki Hayabusa.',
  },
  {
    question: 'Can I choose the exact colour of my diecast car online?',
    answer:
      'Yes. Models with multiple finishes display circular colour swatches—clicking Black, Red, White, Orange, Green, Purple, or Blue immediately shows that exact variant photo.',
  },
  {
    question: 'How do I order diecast models in Thiruvananthapuram?',
    answer:
      'Add your chosen diecast models and colours to your bag, enter your delivery address on the Checkout page, and send your prefilled order on WhatsApp to +91 88911 88924.',
  },
];

export default function DiecastModelCarsTrivandrumPage() {
  const diecastProducts = PRODUCTS.filter(
    (p) => p.category === 'Diecast Cars' || p.category === 'Scale Bikes'
  );

  return (
    <>
      <JsonLd
        data={buildItemListJsonLd(
          'Diecast Model Cars in Trivandrum – GIFT AND GEAR',
          diecastProducts,
          '/diecast-model-cars-trivandrum'
        )}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          {
            name: 'Diecast Model Cars in Trivandrum',
            path: '/diecast-model-cars-trivandrum',
          },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(FAQS)} />

      <LocalLandingPage
        badge="Diecast Model Shop in Trivandrum"
        h1="Diecast Model Cars & Miniature Collection in Trivandrum"
        intro="Built for automotive enthusiasts across Thiruvananthapuram and Kerala. Explore BMW diecast models (E30 & M4), Dodge Challenger diecast cars with scissor doors, Skyline GTR diecast models, Porsche, Defender, and scale motorcycles—with real studio photos for every colour finish."
        sectionTitle="BMW, Challenger, Skyline GTR & Scale Vehicles"
        sectionSubtitle="Tap any colour swatch to preview that exact finish before adding to your bag or ordering on WhatsApp."
        products={diecastProducts}
        highlightsTitle="What Makes Our Trivandrum Diecast Collection Stand Out"
        highlights={[
          {
            title: 'Iconic JDM, Euro & Muscle Lineup',
            body: 'From ₹300 BMW E30 and Skyline GTR desk models to ₹1,350 widebody Dodge Challengers and ₹2,300 Premium Supra MK4 editions.',
          },
          {
            title: 'True Variant Photography',
            body: 'No generic stock guesses—every colour swatch displays the genuine photograph of that specific model finish.',
          },
          {
            title: 'Scale Bikes & SUVs Too',
            body: 'Includes Defender (Black, Green & Combo), Premium Thar Roxx, Royal Enfield Bullet Red, and Suzuki Hayabusa Black.',
          },
        ]}
        faqs={FAQS}
        breadcrumbLabel="Diecast Model Cars Trivandrum"
        relatedGuides={[
          {
            title: 'Collectible Toy Shop in Kerala',
            description: '3D motorsport wall frames, Coca-Cola editions, and collector figurines.',
            href: '/collectible-toys-kerala',
          },
          {
            title: 'Toy Shop in Nellimoodu',
            description: 'Budget metal cars, drift RC cars, and everyday kids toys.',
            href: '/toy-shop-nellimoodu',
          },
          {
            title: 'Gift Shop in Nellimoodu',
            description: 'Birthday keepsakes, lamps, and custom gift hampers.',
            href: '/gift-shop-nellimoodu',
          },
        ]}
      />
    </>
  );
}
