import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { FloatingActions } from '@/components/FloatingActions';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { JsonLd } from '@/components/JsonLd';
import { BRAND_LOGO_PATH } from '@/data/catalogue';
import { getSiteBaseUrl } from '@/lib/business';
import { buildToyStoreJsonLd } from '@/lib/seo';

const siteUrl = getSiteBaseUrl();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'GIFT AND GEAR | Best Toy & Gift Shop in Nellimoodu, Trivandrum',
    template: '%s',
  },
  description:
    'Discover toys, diecast model cars, collectibles and unique gifts at GIFT AND GEAR, Nellimoodu, Thiruvananthapuram, Kerala. Explore our collection and order directly through WhatsApp.',
  keywords: [
    'Toy Shop in Nellimoodu',
    'Best Toy Shop in Nellimoodu',
    'Gift Shop in Nellimoodu',
    'Toys and Gifts Shop in Nellimoodu',
    'Toy Shop in Thiruvananthapuram',
    'Gift Shop in Thiruvananthapuram',
    'Best Gift Shop in Trivandrum',
    'Affordable Toy Shop in Nellimoodu',
    'Low Price Toys in Trivandrum',
    'Collectible Toy Shop in Kerala',
    'Diecast Model Shop in Trivandrum',
    'All Collection Toy Shop in Nellimoodu',
  ],
  icons: {
    icon: [{ url: BRAND_LOGO_PATH, type: 'image/jpeg' }],
    apple: [{ url: BRAND_LOGO_PATH, type: 'image/jpeg' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'GIFT AND GEAR',
    url: siteUrl,
    title: 'GIFT AND GEAR | Best Toy & Gift Shop in Nellimoodu, Trivandrum',
    description:
      'Discover toys, diecast model cars, collectibles and unique gifts at GIFT AND GEAR, Nellimoodu, Thiruvananthapuram, Kerala.',
    images: [
      {
        url: encodeURI(BRAND_LOGO_PATH),
        width: 1024,
        height: 1024,
        alt: 'GIFT AND GEAR — Toy, Diecast Model & Gift Shop in Nellimoodu, Trivandrum',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GIFT AND GEAR | Best Toy & Gift Shop in Nellimoodu, Trivandrum',
    description:
      'Toys, diecast model cars, collectibles and unique gifts in Nellimoodu, Thiruvananthapuram, Kerala.',
    images: [encodeURI(BRAND_LOGO_PATH)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-950 antialiased">
        <JsonLd data={buildToyStoreJsonLd()} />
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <WishlistDrawer />
          <FloatingActions />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
