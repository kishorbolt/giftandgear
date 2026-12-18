import { BRAND_LOGO_PATH, PRODUCTS } from '@/data/catalogue';
import {
  BUSINESS_NAME,
  GOOGLE_MAPS_SHARE_URL,
  INSTAGRAM_URL,
  STORE_ADDRESS,
  WHATSAPP_NUMBER,
  getSiteBaseUrl,
} from '@/lib/business';
import { Product } from '@/types/product';

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Where is the GIFT AND GEAR shop located in Nellimoodu?',
    answer:
      'GIFT AND GEAR is located at New Higher Secondary School Road, Nellimoodu, Thiruvananthapuram, Kerala – 695524, India. You can use the Get Directions link on our website to open our verified Google Maps location.',
  },
  {
    question: 'What toys, diecast models, and gifts can I buy at GIFT AND GEAR?',
    answer:
      'We stock scale diecast cars (including BMW E30, BMW M4, Dodge Challenger, Skyline GTR, Porsche, Lamborghini, and Defender), drift RC cars, scale motorcycles, framed motorsport wall art, glowing angel dolls, table lamps, and keepsake gifts starting from ₹199.',
  },
  {
    question: 'How does WhatsApp ordering work at GIFT AND GEAR?',
    answer:
      'Choose your product and preferred colour swatch, add items to your shopping bag, and fill in your delivery details at checkout. Clicking Place Order prepares a complete message with product links, colours, quantities, and total amount to send directly to +91 88911 88924 on WhatsApp.',
  },
  {
    question: 'Do multi-colour diecast cars show actual photos for each colour?',
    answer:
      'Yes. Models such as BMW E30, Dodge Challenger, Skyline GTR, Porsche, BMW M4, Defender, and Angel Doll Small include individual studio photos for every colour variant. Clicking a circular swatch switches the image immediately.',
  },
  {
    question: 'Does GIFT AND GEAR deliver across Thiruvananthapuram and Kerala?',
    answer:
      'Yes, orders placed via WhatsApp can be arranged for delivery across Nellimoodu, Thiruvananthapuram (Trivandrum), and Kerala, or collected directly from our Nellimoodu store. Free delivery applies on orders above ₹1,499.',
  },
];

function getPriceRange(): string {
  if (PRODUCTS.length === 0) return '₹199 - ₹3,599';
  const min = Math.min(...PRODUCTS.map((p) => p.minPrice));
  const max = Math.max(...PRODUCTS.map((p) => p.maxPrice));
  return `₹${min.toLocaleString('en-IN')} - ₹${max.toLocaleString('en-IN')}`;
}

export function buildToyStoreJsonLd() {
  const baseUrl = getSiteBaseUrl();
  const logoUrl = `${baseUrl}${encodeURI(BRAND_LOGO_PATH)}`;
  const sampleImages = PRODUCTS.slice(0, 4).map((p) => {
    const def =
      p.variants.find((v) => v.colorSlug === p.defaultVariantColor) || p.variants[0];
    return `${baseUrl}${encodeURI(def?.imageUrl || BRAND_LOGO_PATH)}`;
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'ToyStore',
    '@id': `${baseUrl}/#toystore`,
    name: BUSINESS_NAME,
    description:
      'GIFT AND GEAR is a toy shop, gift shop, and diecast model store in Nellimoodu, Thiruvananthapuram, Kerala offering collectible scale cars, RC drift cars, framed motorsport art, and affordable gifts.',
    url: baseUrl,
    logo: logoUrl,
    image: [logoUrl, ...sampleImages],
    telephone: `+${WHATSAPP_NUMBER}`,
    priceRange: getPriceRange(),
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'New Higher Secondary School Road, Nellimoodu',
      addressLocality: 'Thiruvananthapuram',
      addressRegion: 'Kerala',
      postalCode: '695524',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'Place', name: 'Nellimoodu' },
      { '@type': 'City', name: 'Thiruvananthapuram' },
      { '@type': 'State', name: 'Kerala' },
    ],
    hasMap: GOOGLE_MAPS_SHARE_URL,
    sameAs: [INSTAGRAM_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${WHATSAPP_NUMBER}`,
      contactType: 'customer service',
      availableLanguage: ['English', 'Malayalam'],
    },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  const baseUrl = getSiteBaseUrl();
  const productUrl = `${baseUrl}/products/${product.slug}`;
  const images = product.variants.map((v) => `${baseUrl}${encodeURI(v.imageUrl)}`);

  const offers = product.variants.map((v) => {
    const variantUrl =
      v.colorSlug && v.colorSlug !== 'standard'
        ? `${productUrl}?color=${encodeURIComponent(v.colorSlug)}`
        : productUrl;

    return {
      '@type': 'Offer',
      url: variantUrl,
      priceCurrency: 'INR',
      price: v.price,
      availability: v.available
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'ToyStore',
        name: BUSINESS_NAME,
        address: STORE_ADDRESS.full,
      },
    };
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.slug,
    category: product.category,
    image: images,
    url: productUrl,
    brand: {
      '@type': 'Brand',
      name: BUSINESS_NAME,
    },
    offers:
      offers.length === 1
        ? offers[0]
        : {
            '@type': 'AggregateOffer',
            priceCurrency: 'INR',
            lowPrice: product.minPrice,
            highPrice: product.maxPrice,
            offerCount: offers.length,
            offers,
          },
  };
}

export function buildItemListJsonLd(name: string, products: Product[], pagePath: string) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url: `${baseUrl}${pagePath}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.slice(0, 20).map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${baseUrl}/products/${product.slug}`,
        name: product.name,
      })),
    },
  };
}
