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
  title: 'Gift Shop in Nellimoodu | Birthday & Keepsake Gifts Trivandrum – GIFT AND GEAR',
  description:
    'Discover unique birthday gifts, glowing angel dolls, table lamps, framed motorsport art, and affordable gifts in Nellimoodu, Thiruvananthapuram at GIFT AND GEAR.',
  alternates: {
    canonical: '/gift-shop-nellimoodu',
  },
  openGraph: {
    title: 'Gift Shop in Nellimoodu | Birthday & Keepsake Gifts Trivandrum – GIFT AND GEAR',
    description:
      'Toys and gifts shop in Nellimoodu, Trivandrum offering affordable keepsakes, table lamps, wall frames, and custom hampers.',
    url: '/gift-shop-nellimoodu',
    type: 'website',
  },
};

const FAQS: FaqItem[] = [
  {
    question: 'What affordable birthday gifts are available at GIFT AND GEAR?',
    answer:
      'We carry thoughtful gifts starting at ₹200—including Angel Doll Small night lamps (₹200), Fish Bottle decor (₹200), Mini Floating Gifts (₹300), Table Lamps (₹400), Cute Teddy With Ring (₹1,350), and framed BMW or Porsche wall art.',
  },
  {
    question: 'Can I build a custom gift hamper for someone in Trivandrum?',
    answer:
      'Yes! Use the Build a Hamper button on our website to combine diecast cars, framed art, and keepsakes with your preferred colour variants, then send the bundle directly to our WhatsApp team.',
  },
  {
    question: 'Where is the gift shop situated in Thiruvananthapuram?',
    answer:
      'You can visit us at New Higher Secondary School Road, Nellimoodu, Thiruvananthapuram, Kerala – 695524.',
  },
];

export default function GiftShopNellimooduPage() {
  const giftProducts = PRODUCTS.filter(
    (p) =>
      p.category === 'Dolls & Plush' ||
      p.category === 'Gifts & Decor' ||
      p.category === 'Wall Frames'
  );

  return (
    <>
      <JsonLd
        data={buildItemListJsonLd(
          'Gift Shop in Nellimoodu – GIFT AND GEAR Collection',
          giftProducts,
          '/gift-shop-nellimoodu'
        )}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Gift Shop in Nellimoodu', path: '/gift-shop-nellimoodu' },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(FAQS)} />

      <LocalLandingPage
        badge="Gift Shop in Nellimoodu & Trivandrum"
        h1="Curated Gift Shop in Nellimoodu, Thiruvananthapuram"
        intro="Whether you are shopping for birthday gifts, anniversary surprises, or desk decor, GIFT AND GEAR is your local toys and gifts shop in Nellimoodu offering glowing keepsakes, framed automotive wall art, lamps, and affordable gifts across Kerala."
        sectionTitle="Birthday Gifts, Lamps & Framed Keepsakes"
        sectionSubtitle="Every gift piece is photographed directly from our store stock so you can pick the exact colour before ordering."
        products={giftProducts}
        highlightsTitle="Gifting Made Simple in Thiruvananthapuram"
        highlights={[
          {
            title: 'Affordable Gifts in Kerala',
            body: 'Thoughtful presents starting at ₹200 including glowing Angel Dolls, Fish Bottle desk pieces, and pastel Table Lamps in Blue, Green, and Sandal.',
          },
          {
            title: 'Statement Wall Frames',
            body: 'Surprise car enthusiasts with 3D shadow-box frames like BMW M4 Frame (₹1,300), BMW M4 Dragon Frame (₹1,300), and Porsche Frame (₹599).',
          },
          {
            title: 'Easy WhatsApp Gifting',
            body: 'Include custom gift notes during checkout and coordinate delivery or local Nellimoodu pickup directly with our team.',
          },
        ]}
        faqs={FAQS}
        breadcrumbLabel="Gift Shop in Nellimoodu"
        relatedGuides={[
          {
            title: 'Toy Shop in Nellimoodu',
            description: 'Low-price metal cars, drift RC cars, and kids toys from ₹199.',
            href: '/toy-shop-nellimoodu',
          },
          {
            title: 'Diecast Model Shop in Trivandrum',
            description: 'Detailed BMW, Dodge Challenger, Skyline GTR & Defender diecasts.',
            href: '/diecast-model-cars-trivandrum',
          },
          {
            title: 'Collectible Toy Shop in Kerala',
            description: 'Premium scale collectibles, frames, and limited editions.',
            href: '/collectible-toys-kerala',
          },
        ]}
      />
    </>
  );
}
