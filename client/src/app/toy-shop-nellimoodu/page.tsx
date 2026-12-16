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
  title: 'Toy Shop in Nellimoodu | Affordable Toys & RC Cars – GIFT AND GEAR',
  description:
    'Visit GIFT AND GEAR, the trusted toy shop in Nellimoodu, Thiruvananthapuram for low price toys starting at ₹199, drift RC cars, metal cars, scale bikes, and collectible toys.',
  alternates: {
    canonical: '/toy-shop-nellimoodu',
  },
  openGraph: {
    title: 'Toy Shop in Nellimoodu | Affordable Toys & RC Cars – GIFT AND GEAR',
    description:
      'All-collection toy shop in Nellimoodu, Trivandrum featuring metal cars from ₹199, drift RC cars, and kids collectibles. Order on WhatsApp or visit our store.',
    url: '/toy-shop-nellimoodu',
    type: 'website',
  },
};

const FAQS: FaqItem[] = [
  {
    question: 'What is the starting price for toys at GIFT AND GEAR Nellimoodu?',
    answer:
      'Budget metal scale cars start at ₹199, mini floating gifts and miniature cars start around ₹200–₹300, and remote-control drift cars range from ₹850 to ₹3,599.',
  },
  {
    question: 'Do you sell remote-control drift cars in Nellimoodu?',
    answer:
      'Yes. We stock Mini Drift RC Cars (₹999), F1 RC Car With Smoke (₹850), Mustang Drift RC Cars (₹1,599–₹1,800), Mini RC Bus Coca Cola Edition (₹1,200), and Premium E30 Drift RC Car (₹3,599).',
  },
  {
    question: 'Can I pick up toys directly from your Nellimoodu shop?',
    answer:
      'Yes, you can visit GIFT AND GEAR on New Higher Secondary School Road, Nellimoodu, Thiruvananthapuram, or confirm stock ahead of time via WhatsApp at +91 88911 88924.',
  },
];

export default function ToyShopNellimooduPage() {
  const toyProducts = PRODUCTS.filter(
    (p) =>
      p.category === 'RC Cars' ||
      p.category === 'Diecast Cars' ||
      p.category === 'Scale Bikes' ||
      p.slug === 'mini-games' ||
      p.slug === 'angel-doll-small'
  );

  return (
    <>
      <JsonLd
        data={buildItemListJsonLd(
          'Toy Shop in Nellimoodu – GIFT AND GEAR Collection',
          toyProducts,
          '/toy-shop-nellimoodu'
        )}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Toy Shop in Nellimoodu', path: '/toy-shop-nellimoodu' },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(FAQS)} />

      <LocalLandingPage
        badge="Toy Shop in Nellimoodu, Trivandrum"
        h1="All-Collection Toy Shop in Nellimoodu, Thiruvananthapuram"
        intro="Looking for a dependable toy shop in Nellimoodu with both low-price toys and standout RC drift cars? GIFT AND GEAR brings together metal pocket cars from ₹199, illuminated scale models, drift RC cars, scale motorcycles, and handheld mini games under one roof on New Higher Secondary School Road."
        sectionTitle="Toys, RC Cars & Miniature Models"
        sectionSubtitle="Compare real studio photos, switch colours instantly, and order via WhatsApp or pick up in Nellimoodu."
        products={toyProducts}
        highlightsTitle="Why Families & Collectors Choose GIFT AND GEAR in Nellimoodu"
        highlights={[
          {
            title: 'Affordable Toys From ₹199',
            body: 'From Budget Metal Cars (₹199) and Mini Games (₹230) to ₹300 miniature cars, we keep everyday low-price toys in Trivandrum accessible without sacrificing finish.',
          },
          {
            title: 'RC Drift & Smoke Cars',
            body: 'Explore remote-control favourites including F1 RC Car With Smoke, Mini Drift RC Cars in Blue & Pink, and Mustang Drift RC editions.',
          },
          {
            title: 'Verified Local Store',
            body: 'Located right on New Higher Secondary School Road, Nellimoodu (695524) with instant WhatsApp stock confirmation on +91 88911 88924.',
          },
        ]}
        faqs={FAQS}
        breadcrumbLabel="Toy Shop in Nellimoodu"
        relatedGuides={[
          {
            title: 'Gift Shop in Nellimoodu',
            description: 'Birthday gifts, glowing angel dolls, table lamps, and keepsakes from ₹200.',
            href: '/gift-shop-nellimoodu',
          },
          {
            title: 'Diecast Model Shop in Trivandrum',
            description: 'BMW E30, Dodge Challenger, Skyline GTR, Porsche & Defender scale models.',
            href: '/diecast-model-cars-trivandrum',
          },
          {
            title: 'Collectible Toy Shop in Kerala',
            description: 'Framed BMW M4 art, collector editions, and display figurines.',
            href: '/collectible-toys-kerala',
          },
        ]}
      />
    </>
  );
}
